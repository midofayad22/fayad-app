// GET /api/version -> { v } : the commit that is live, so open tabs can tell when a newer release was published.
export default function handler(_req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ v: process.env.VERCEL_GIT_COMMIT_SHA || "" });
}
