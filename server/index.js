import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Supabase client initialization (optional, only if keys provided)
let supabase = null;
if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
  try {
    supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );
    console.log('✅ Supabase initialized successfully.');
  } catch (err) {
    console.warn('⚠️ Supabase init failed:', err.message);
  }
}

// Shotstack API configuration
const SHOTSTACK_API_KEY = process.env.SHOTSTACK_API_KEY || '';
const SHOTSTACK_ENV = process.env.SHOTSTACK_ENV || 'stage'; // 'stage' or 'v1'
const SHOTSTACK_BASE_URL = SHOTSTACK_ENV === 'stage'
  ? 'https://api.shotstack.io/edit/stage'
  : 'https://api.shotstack.io/edit/v1';

// 1. Health and Configuration Status Endpoint
// (Safe: never exposes secret values, only reports whether configured)
app.get('/api/config-status', (req, res) => {
  res.json({
    online: true,
    shotstackConfigured: Boolean(SHOTSTACK_API_KEY && SHOTSTACK_API_KEY !== 'YOUR_SHOTSTACK_API_KEY_HERE'),
    supabaseConfigured: Boolean(supabase),
    shotstackEnv: SHOTSTACK_ENV,
  });
});

// 2. Shotstack Video Render Endpoint
app.post('/api/render-video', async (req, res) => {
  if (!SHOTSTACK_API_KEY || SHOTSTACK_API_KEY === 'YOUR_SHOTSTACK_API_KEY_HERE') {
    return res.status(400).json({
      success: false,
      message: 'Shotstack API key is not configured in server/.env. Please see the setup guide.',
    });
  }

  try {
    const { personName, message, photos = [], duration = 30, template = 'cinematic' } = req.body;

    if (!Array.isArray(photos)) {
      return res.status(400).json({
        success: false,
        message: 'Photos must be provided as an array.',
      });
    }

    if (photos.length > 10) {
      return res.status(400).json({
        success: false,
        message: 'A maximum of 10 photos can be included.',
      });
    }

    // Build timeline clips for Shotstack
    const photoDuration = photos.length > 0 ? (duration - 8) / photos.length : 0;
    let currentTime = 4; // Start photos after intro title

    const photoClips = photos.map((photo) => {
      const clip = {
        asset: {
          type: 'image',
          src: photo.url,
        },
        start: currentTime,
        length: photoDuration,
        effect: 'zoomIn',
        transition: {
          in: 'fade',
          out: 'fade',
        },
      };
      currentTime += photoDuration;
      return clip;
    });

    // Intro Title clip
    const introTitleClip = {
      asset: {
        type: 'title',
        text: `Happy Birthday\n${personName}!`,
        style: 'chunk',
        color: '#f7c96b',
        size: 'medium',
      },
      start: 0,
      length: 4,
      transition: {
        in: 'zoom',
        out: 'fade',
      },
    };

    // Outro Message clip
    const outroMessageClip = {
      asset: {
        type: 'title',
        text: message ? `"${message}"` : 'Wishing you a magical day!',
        style: 'minimal',
        color: '#ffffff',
        size: 'small',
      },
      start: duration - 4,
      length: 4,
      transition: {
        in: 'fade',
        out: 'fade',
      },
    };

    // Full Shotstack Edit Payload
    const shotstackPayload = {
      timeline: {
        soundtrack: {
          src: 'https://shotstack-assets.s3.amazonaws.com/audio/ambient-piano.mp3',
          effect: 'fadeInFadeOut',
        },
        background: '#090514',
        tracks: [
          {
            clips: [introTitleClip, outroMessageClip],
          },
          {
            clips: photoClips,
          },
        ],
      },
      output: {
        format: 'mp4',
        resolution: 'hd',
        aspectRatio: '16:9',
      },
    };

    const shotstackResponse = await axios.post(
      `${SHOTSTACK_BASE_URL}/render`,
      shotstackPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': SHOTSTACK_API_KEY,
        },
      }
    );

    const renderId = shotstackResponse.data?.response?.id;

    res.json({
      success: true,
      renderId,
      message: 'Render submitted to Shotstack cloud.',
    });

  } catch (error) {
    console.error('Shotstack render error:', error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: error.response?.data?.response?.message || 'Error communicating with Shotstack API.',
    });
  }
});

// 3. Polling Render Status
app.get('/api/render-status/:renderId', async (req, res) => {
  const { renderId } = req.params;

  if (!SHOTSTACK_API_KEY || SHOTSTACK_API_KEY === 'YOUR_SHOTSTACK_API_KEY_HERE') {
    return res.status(400).json({ success: false, message: 'Shotstack API key not configured.' });
  }

  try {
    const response = await axios.get(`${SHOTSTACK_BASE_URL}/render/${renderId}`, {
      headers: {
        'x-api-key': SHOTSTACK_API_KEY,
      },
    });

    const shotstackData = response.data?.response;
    // Status can be: 'queued', 'rendering', 'done', 'failed'
    res.json({
      status: shotstackData.status,
      videoUrl: shotstackData.url || null,
      error: shotstackData.error || null,
    });
  } catch (error) {
    console.error('Check status error:', error.response?.data || error.message);
    res.status(500).json({ success: false, message: 'Failed to poll Shotstack status.' });
  }
});

// 4. Supabase Database: Save Project
app.post('/api/projects', async (req, res) => {
  if (!supabase) {
    return res.status(400).json({ success: false, message: 'Supabase is not configured on server.' });
  }

  try {
    const projectData = req.body;
    if (!projectData || typeof projectData.id !== 'string' || !/^[\w-]+$/.test(projectData.id)) {
      return res.status(400).json({ success: false, message: 'A valid project ID is required.' });
    }

    if (!Array.isArray(projectData.photos)) {
      return res.status(400).json({ success: false, message: 'Photos must be provided as an array.' });
    }

    if (projectData.photos.length > 10) {
      return res.status(400).json({ success: false, message: 'A maximum of 10 photos can be saved.' });
    }

    const storedPhotos = [];
    for (const [index, photo] of projectData.photos.entries()) {
      if (!photo || typeof photo !== 'object') {
        return res.status(400).json({ success: false, message: 'Each photo must be a valid object.' });
      }

      const { imageDataUrl, imageName, ...photoData } = photo;
      if (imageDataUrl) {
        if (typeof imageDataUrl !== 'string') {
          return res.status(400).json({ success: false, message: 'An uploaded photo has invalid image data.' });
        }
        const imageMatch = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/]+={0,2})$/);
        if (!imageMatch) {
          return res.status(400).json({ success: false, message: 'An uploaded photo has an invalid image format.' });
        }

        const [, contentType, base64Data] = imageMatch;
        const extension = contentType.split('/')[1].replace(/[^a-z0-9]/gi, '').toLowerCase() || 'img';
        const filePath = `${projectData.id}/${Date.now()}-${index}.${extension}`;
        const { error: uploadError } = await supabase.storage
          .from('birthday-photos')
          .upload(filePath, Buffer.from(base64Data, 'base64'), {
            contentType,
            upsert: true,
          });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('birthday-photos')
          .getPublicUrl(filePath);
        storedPhotos.push({
          ...photoData,
          name: imageName || photoData.name || '',
          url: publicUrlData.publicUrl,
        });
      } else {
        if (typeof photoData.url === 'string' && photoData.url.startsWith('blob:')) {
          return res.status(400).json({
            success: false,
            message: 'A selected photo could not be uploaded. Please recreate the surprise and select the photos again.',
          });
        }
        storedPhotos.push(photoData);
      }
    }

    const savedProject = {
      ...projectData,
      photos: storedPhotos,
    };

    const { data, error } = await supabase
      .from('projects')
      .upsert([{
        id: savedProject.id,
        person_name: savedProject.personName || 'Special One',
        milestone: savedProject.milestone || null,
        message: savedProject.message || '',
        sender_name: savedProject.senderName || '',
        template: savedProject.template || 'cinematic',
        track: savedProject.track || 'birthday-beat',
        photos: storedPhotos,
        project_data: savedProject,
        created_at: savedProject.createdAt || new Date().toISOString(),
      }], { onConflict: 'id' })
      .select('project_data')
      .single();

    if (error) throw error;
    res.json({ success: true, project: data.project_data });
  } catch (err) {
    console.error('Save project error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 5. Supabase Database: Fetch Project
app.get('/api/projects/:id', async (req, res) => {
  if (!supabase) {
    return res.status(400).json({ success: false, message: 'Supabase is not configured on server.' });
  }

  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('projects')
      .select('project_data')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!data || !data.project_data) {
      return res.status(404).json({ success: false, message: 'Birthday surprise not found.' });
    }
    res.json({ success: true, project: data.project_data });
  } catch (err) {
    console.error('Fetch project error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to load the saved birthday surprise.' });
  }
});

app.listen(PORT, () => {
  console.log(`✨ BirthdayMagic backend server running on http://localhost:${PORT}`);
});
