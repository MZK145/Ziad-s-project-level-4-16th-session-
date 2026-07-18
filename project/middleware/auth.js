import jwt from "jsonwebtoken";

// Verify a JWT token and return the decoded payload.
// Throws an error if the token is missing, expired, or invalid.
// Used in sockets/index.js to protect both namespaces.
export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
