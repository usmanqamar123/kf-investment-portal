
import { createHmac, timingSafeEqual } from "crypto";

const secret = process.env.AUTH_SECRET;

export function createSession() {
  if (!secret) {
    throw new Error("AUTH_SECRET is missing");
  }

  const payload = {
    authenticated: true,
    expires: Date.now() + 24 * 60 * 60 * 1000,
  };

  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");

  const signature = createHmac("sha256", secret)
    .update(data)
    .digest("base64url");

  return `${data}.${signature}`;
}

export function verifySession(token) {
  if (!secret || !token) return false;

  try {
    const [data, signature] = token.split(".");

    if (!data || !signature) return false;

    const expected = createHmac("sha256", secret)
      .update(data)
      .digest();

    const received = Buffer.from(signature, "base64url");

    if (
      expected.length !== received.length ||
      !timingSafeEqual(expected, received)
    ) {
      return false;
    }

    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString()
    );

    return (
      payload.authenticated === true &&
      payload.expires > Date.now()
    );
  } catch {
    return false;
  }
}