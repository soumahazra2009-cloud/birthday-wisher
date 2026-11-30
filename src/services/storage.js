// Local Storage & State Persistence Manager for BirthdayMagic Projects

const STORAGE_KEY = 'birthdaymagic_projects_v1';

export function saveProjectLocal(project) {
  try {
    const existing = getAllProjectsLocal();
    const updated = [project, ...existing.filter(p => p.id !== project.id)];
    // Limit to last 20 projects to avoid quota overflow
    const trimmed = updated.slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    return project;
  } catch (err) {
    console.error('Failed to save project locally:', err);
    return project;
  }
}

export function getProjectLocal(id) {
  try {
    const all = getAllProjectsLocal();
    return all.find(p => p.id === id) || null;
  } catch (err) {
    console.error('Failed to get project:', err);
    return null;
  }
}

export function getAllProjectsLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read projects from storage:', err);
    return [];
  }
}

export function generateProjectId() {
  return 'bm_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}
