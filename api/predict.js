// api/predict.js
import { pool } from "@neondatabase/serverless";

export default async function handler(req, res) {
  // 1. ตรวจสอบให้แน่ใจว่าเป็น POST Method เท่านั้น
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ success: false, message: "Method Not Allowed" });
  }

  // 2. ดึงข้อมูลที่หน้าบ้าน React ส่งมาแกะออกเป็นตัวแปร
  const { userId, matchId, predictedHomeScore, predictedAwayScore } = req.body;

  try {
    // 3. ป้องกันการโกง: ตรวจสอบเวลาแข่งจริงจากฐานข้อมูลก่อน
    const matchQuery = await pool.query(
      "SELECT match_time FROM matches WHERE id = $1",
      [matchId],
    );

    if (matchQuery.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "ไม่พบข้อมูลการแข่งขันนี้" });
    }

    const matchTime = new Date(matchQuery.rows[0].match_time);
    const currentTime = new Date(); // เวลาปัจจุบันของระบบหลังบ้าน

    // ถ้าระบบหลังบ้านตรวจพบว่าบอลเตะไปแล้ว (หรือกำลังเตะ) ให้ปฏิเสธการบันทึกทันที
    if (currentTime >= matchTime) {
      return res
        .status(400)
        .json({ success: false, message: "ปิดรับการทายผลสำหรับคู่นี้แล้ว!" });
    }

    // 4. บันทึกข้อมูลลงฐานข้อมูลแบบ "Upsert" (ถ้ายังไม่เคยทายให้สร้างใหม่ ถ้าทายแล้วให้ อัปเดตสกอร์)
    const upsertQuery = `
      INSERT INTO match_predictions (user_id, match_id, predicted_home_score, predicted_away_score, updated_at)
      VALUES ($1, $2, $3, $4, NOW())
      ON CONFLICT (user_id, match_id) 
      DO UPDATE SET 
          predicted_home_score = EXCLUDED.predicted_home_score,
          predicted_away_score = EXCLUDED.predicted_away_score,
          updated_at = NOW();
    `;

    await pool.query(upsertQuery, [
      userId,
      matchId,
      predictedHomeScore,
      predictedAwayScore,
    ]);

    // 5. ส่งสัญญาณบอก React ว่าบันทึกสำเร็จเรียบร้อย
    return res
      .status(200)
      .json({ success: true, message: "บันทึกคำทำนายผลสำเร็จ!" });
  } catch (error) {
    console.error("Database Error:", error);
    return res
      .status(500)
      .json({ success: false, message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" });
  }
}
