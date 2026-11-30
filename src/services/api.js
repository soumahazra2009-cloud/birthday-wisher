// Backend API Service for Shotstack Video Rendering & Supabase Storage

const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || 'https://birthday-wisher-uv08.onrender.com'
).replace(/\/+$/, '');
const API_BASE = `${API_ORIGIN}/api`;

export async function checkBackendStatus() {
  try {
    const res = await fetch(`${API_BASE}/config-status`, { method: 'GET', headers: { 'Content-Type': 'application/json' } });
    if (!res.ok) {
      return { online: false, shotstackConfigured: false, supabaseConfigured: false };
    }
    const data = await res.json();
    return {
      online: true,
      shotstackConfigured: !!data.shotstackConfigured,
      supabaseConfigured: !!data.supabaseConfigured,
      environment: data.environment || 'development',
    };
  } catch (err) {
    // Server is not running or not reachable
    return {
      online: false,
      shotstackConfigured: false,
      supabaseConfigured: false,
      error: 'Backend server not running',
    };
  }
}

export async function renderVideoCloud(projectData) {
  const res = await fetch(`${API_BASE}/render-video`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projectData),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to submit cloud video render');
  }
  return data; // { renderId, status }
}

export async function checkRenderStatus(renderId) {
  const res = await fetch(`${API_BASE}/render-status/${renderId}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to poll render status');
  }
  return data; // { status: 'queued' | 'rendering' | 'done' | 'failed', videoUrl, error }
}

export async function saveProjectCloud(projectData) {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projectData),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to save project to cloud');
  }
  return data;
}

export async function getProjectCloud(id) {
  const res = await fetch(`${API_BASE}/projects/${id}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Project not found');
  }
  return data;
}
