# BirthdayMagic ✨ — Premium Birthday Video Surprise Platform

A premium, interactive birthday video creation web application with a midnight purple, neon pink, gold, and cyan design theme.

---

## 🌟 Key Features

1. **5-Step Creator Wizard**:
   - **Step 1: Recipient Details** — Name (required), Milestone/Age, Personal message with inspiration starters, and Sender's name.
   - **Step 2: Optional Photo Memories** — Add up to 10 photos with drag-and-drop or file selection. Photos are optional, so a message-only surprise can continue without them; each uploaded photo can have an edited caption and story.
   - **Step 3: Template & Length** — Choose from 5 themes (*Cinematic*, *Memories*, *Luxury Gold*, *Cute Pastel*, *Party*) and durations (30s, 45s, 60s, 90s).
   - **Step 4: Music & Sound FX** — Royalty-free festive tracks with in-browser audio previews and toggleable celebratory sound effects.
   - **Step 5: Review & Generate** — Summary card with choice of *Instant In-Browser Magic* or *Shotstack Cloud Video API*.

2. **Recipient Surprise Experience**:
   - Unique shareable gift URL (e.g. `?gift=id`) and scannable **QR Code**; tapping the gift reveals the surprise link.
   - Preparation loading screen ("Polishing memories...", "Inflating balloons...", "Wrapping gift...").
   - 3D Animated Gift Box with glowing **"Tap to Open Your Surprise ✨"** button.
   - Gift unwrapping sound chime, full-screen fireworks & confetti explosion (`canvas-confetti`).
   - Video premiere with smooth photo transitions (Ken-Burns zoom/pan), floating balloons, custom typography, sound, and download option.

3. **Backend & Cloud Architecture**:
   - Node/Express backend (`server/index.js`) for Shotstack cloud video rendering and Supabase storage/database.
   - Kept completely secure via server-side environment variables (`.env`).
   - Honest status badge: explicitly indicates whether cloud API keys are connected or in standalone interactive mode.

---

## 🚀 How to Run the App (Beginner Step-by-Step)

### Option 1: Frontend Only (Zero-Config, Instant Play)

You can run the full interactive experience immediately with no external accounts needed!

1. Open your terminal or PowerShell in the `birthdaymagic` directory:
   ```powershell
   cd "C:\Users\souma hazra\.gemini\antigravity\scratch\birthdaymagic"
   ```

2. Start the Vite development server:
   ```powershell
   npm.cmd run dev
   ```
   *(Note: Use `npm.cmd` on Windows if PowerShell script execution is restricted)*

3. Open your browser at:
   ```
   http://localhost:5173
   ```

4. Create your first surprise:
   - Enter a name (e.g. "Maya") and a heartfelt message.
   - On Step 2, either continue without photos or add up to 10 photos from your computer.
   - Select your favorite template (e.g. *Cinematic* or *Party*) and music track.
   - Click **"Create Birthday Video"** $\rightarrow$ Scan the QR code or click **"Open Recipient Surprise Page"** to experience the full gift unboxing!

---

## ☁️ How to Connect Cloud Backend (Shotstack & Supabase)

When you are ready to render standalone MP4 files in the cloud or store photos in Supabase:

### Step 1: Set Up Supabase (Database & Storage)
1. Go to [supabase.com](https://supabase.com) and create a free account.
2. Click **New Project** and name it `birthdaymagic`.
3. Go to the **SQL Editor** in your Supabase dashboard.
4. Copy the contents of [`supabase_schema.sql`](supabase_schema.sql) and paste them into the SQL editor, then click **Run**. This creates:
   - The `projects` database table.
   - A `project_data` column used to load shared surprises on recipients' devices.
   - Public read policies.
   - The `birthday-photos` storage bucket.
   If you already ran an earlier version of this schema, run the updated SQL again before sharing new projects.
5. In your Supabase dashboard, go to **Project Settings** $\rightarrow$ **API**:
   - Copy **Project URL** (e.g. `https://xyzcompany.supabase.co`).
   - Copy **service_role secret key** (revealed under Project API Keys).

### Step 2: Get a Free Shotstack Video API Key
1. Go to [shotstack.io](https://shotstack.io) and register a free account.
2. In your dashboard, copy your **Sandbox (Stage) API Key** (or Production key).

### Step 3: Configure Server Environment Variables
1. In the `server/` directory, copy `.env.example` to `.env`:
   ```powershell
   cd server
   Copy-Item .env.example .env
   ```
2. Open `server/.env` and fill in your actual credentials:
   ```ini
   PORT=3001
   SHOTSTACK_API_KEY=your_actual_shotstack_api_key_here
   SHOTSTACK_ENV=stage
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your_actual_supabase_service_role_key_here
   ```

### Step 4: Run the Backend Server
In a separate terminal window:
```powershell
cd "C:\Users\souma hazra\.gemini\antigravity\scratch\birthdaymagic\server"
node index.js
```
You will see:
```
✨ BirthdayMagic backend server running on http://localhost:3001
✅ Supabase initialized successfully.
```
Refresh the frontend at `http://localhost:5173`, and the header badge will turn green: **"Cloud Video API Ready"**!
