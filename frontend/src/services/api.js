const API_BASE = "http://localhost:5000/api";

export const apiRequest = async (
  path,
  method = "GET",
  body = null,
  token = null
) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE}${path}`, options);

  // Try to parse JSON safely (some endpoints may return empty body)
  let data = null;
  try {
    data = await res.json();
  } catch (err) {
    data = null;
  }

  if (!res.ok) {
    const msg = (data && data.message) || res.statusText || "Request failed";
    throw new Error(msg);
  }

  return data;
};
