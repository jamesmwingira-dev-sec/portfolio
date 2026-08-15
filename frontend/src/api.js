const BASE_URL = '/api';

async function handleResponse(res) {
  if (!res.ok) {
    let detail;
    try {
      detail = await res.json();
    } catch {
      detail = null;
    }
    const err = new Error((detail && (detail.error || Object.values(detail)[0])) || `Request failed (${res.status})`);
    err.status = res.status;
    err.detail = detail;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getProjects: () => fetch(`${BASE_URL}/projects`).then(handleResponse),

  submitContact: (payload) =>
    fetch(`${BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then(handleResponse),

  adminLogin: (key) =>
    fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key }),
    }).then(handleResponse),

  addProject: (key, payload) =>
    fetch(`${BASE_URL}/admin/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Admin-Key': key },
      body: JSON.stringify(payload),
    }).then(handleResponse),

  deleteProject: (key, id) =>
    fetch(`${BASE_URL}/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { 'X-Admin-Key': key },
    }).then(handleResponse),

  getMessages: (key) =>
    fetch(`${BASE_URL}/admin/messages`, {
      headers: { 'X-Admin-Key': key },
    }).then(handleResponse),

  markMessageRead: (key, id) =>
    fetch(`${BASE_URL}/admin/messages/${id}/read`, {
      method: 'PUT',
      headers: { 'X-Admin-Key': key },
    }).then(handleResponse),

  deleteMessage: (key, id) =>
    fetch(`${BASE_URL}/admin/messages/${id}`, {
      method: 'DELETE',
      headers: { 'X-Admin-Key': key },
    }).then(handleResponse),
};
