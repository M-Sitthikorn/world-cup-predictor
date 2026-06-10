// api/leaderboard.js
import { pool } from "@neondatabase/serverless";

export default async function handler(req, res) {
  // ควบคุมให้เรียกได้เฉพาะ GET Method เท่านั้น
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    // 💡 รันคำสั่ง SQL ดึงคะแนนรวมของทุกคนแบบเรียลไทม์
    const queryText = `
      SELECT 
          u.id,
          u.display_name,
          COALESCE(SUM(mp.points_earned), 0) + 
          COALESCE(SUM(tp.champion_points_earned), 0) + 
          COALESCE(SUM(tp.top_scorer_points_earned), 0) AS total_score
      FROM users u
      LEFT JOIN match_predictions mp ON u.id = mp.user_id
      LEFT JOIN tournament_predictions tp ON u.id = tp.user_id
      GROUP BY u.id, u.display_name
      ORDER BY total_score DESC;
    `;

    // ยิงคำสั่งไปที่ Neon DB ผ่าน Connection Pool
    const result = await pool.query(queryText);

    // ส่งข้อมูลกลับไปให้หน้าบ้าน React เป็น JSON
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Database Error:", error);
    return res.status(500).json({ message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" });
  }
}
