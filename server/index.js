import "dotenv/config";
import express from "express";
import { neon } from "@neondatabase/serverless";

const app = express();
const port = 3001;

app.get("/api/projects", async (req, res) => {
  try {
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) return res.status(500).json({ error: "Missing DATABASE_URL" });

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

    res.json(rows);
  } catch (err) {
    console.error("GET /api/projects failed:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
