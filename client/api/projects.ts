import type { VercelRequest, VercelResponse } from "@vercel/node";
import { neon } from "@neondatabase/serverless";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method !== "GET") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      console.error("Missing DATABASE_URL (env var not loaded).");
      return res.status(500).json({ error: "Missing DATABASE_URL" });
    }

    const sql = neon(dbUrl);

    const rows = await sql`
      SELECT
        id,
        title,
        description,
        image_url   AS "imageUrl",
        video_url   AS "videoUrl",
        project_url AS "projectUrl"
      FROM projects
      ORDER BY id;
    `;

    return res.status(200).json(rows);
  } catch (err) {
    console.error("API /api/projects crashed:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
