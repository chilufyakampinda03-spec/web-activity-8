import { API_BASE_URL } from "./config.js";

async function request(path, method = "GET", body) {
  const options = { method };
  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(API_BASE_URL + path, options);
  } catch (err) {
    throw new Error("Cannot reach the server. Please check your connection or try again shortly.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch (err) {
    data = null;
  }

  if (!response.ok) {
    throw new Error((data && data.message) || `Request failed (status ${response.status}).`);
  }
  return data;
}

function pickFields(record) {
  return {
    title: record.title,
    category: record.category,
    description: record.description,
    status: record.status
  };
}

export const recordService = {
  list() {
    return request("/api/records");
  },
  get(id) {
    return request(`/api/records/${id}`);
  },
  create(record) {
    return request("/api/records", "POST", pickFields(record));
  },
  update(id, record) {
    return request(`/api/records/${id}`, "PUT", pickFields(record));
  },
  remove(id) {
    return request(`/api/records/${id}`, "DELETE");
  }
};
