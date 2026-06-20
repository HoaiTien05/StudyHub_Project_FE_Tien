const API_BASE = "https://studyhub-project-be-tien.onrender.com/api";

async function parseJsonResponse(response) {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Server returned invalid JSON (${response.status})`);
  }

  if (!response.ok) {
    throw new Error(
      data?.error || `Request failed with status ${response.status}`,
    );
  }

  return data;
}

async function request(path, body, method = "POST") {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(body),
  });

  return parseJsonResponse(response);
}

/* =========================
   AUTH
========================= */

export function register(data) {
  return request("/register/", data);
}

export function login(data) {
  return request("/login/", data);
}

export function logout() {
  return request("/logout/", {});
}

/* =========================
   COURSES
========================= */

export async function getCourses(search = "") {
  const url = search
    ? `${API_BASE}/courses/?search=${encodeURIComponent(search)}`
    : `${API_BASE}/courses/`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await parseJsonResponse(response);
  return data.courses;
}

/* =========================
   DASHBOARD
========================= */

export async function getDashboard() {
  const response = await fetch(`${API_BASE}/dashboard/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await parseJsonResponse(response);
  return data.data;
}

/* =========================
   TASKS
========================= */

export async function getTasks() {
  const response = await fetch(`${API_BASE}/tasks/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await parseJsonResponse(response);
  return data.tasks;
}

export async function createTask(taskData) {
  const response = await fetch(`${API_BASE}/tasks/create/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(taskData),
  });

  const data = await parseJsonResponse(response);
  return data.task;
}

export async function updateTask(taskId, taskData) {
  const response = await fetch(`${API_BASE}/tasks/${taskId}/update/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(taskData),
  });

  const data = await parseJsonResponse(response);
  return data.task;
}

export async function deleteTask(taskId) {
  const response = await fetch(`${API_BASE}/tasks/${taskId}/delete/`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  return parseJsonResponse(response);
}

/* =========================
   USER COURSES
========================= */

export async function getUserCourses() {
  const response = await fetch(`${API_BASE}/user-courses/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await parseJsonResponse(response);
  return data.courses;
}

/* =========================
   LEARNING
========================= */

export async function startLearning(courseId) {
  const response = await fetch(`${API_BASE}/courses/${courseId}/start/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({}),
  });

  const data = await parseJsonResponse(response);
  return data.userCourse;
}
