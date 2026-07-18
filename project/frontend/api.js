// api.js
// All HTTP requests to the REST API live here.
// No DOM updates, no socket logic. Just fetch calls.

// POST /join
// A fan sends just their display name.
// The server issues a JWT with role: "fan" - no password needed.
export async function join(username) {
  const res = await fetch("/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });

  const data = await res.json();
  return { ok: res.ok, data };
}

// POST /admin
// The moderator sends the admin password from the .env file.
// If it matches, the server issues a JWT with role: "moderator".
export async function adminLogin(password) {
  const res = await fetch("/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  const data = await res.json();
  return { ok: res.ok, data };
}
