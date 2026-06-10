// src/views/Leaderboard.jsx
import { useState, useEffect } from 'react';
import { apiService } from '../services/api'; // นำเข้า Service ที่เราเพิ่งเขียน

function Leaderboard() {
  // 1. สร้าง State สำหรับเก็บข้อมูลคะแนนที่ดึงมาจากหลังบ้าน
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. ใช้ useEffect เพื่อรันคำสั่งดึงข้อมูลตอนที่หน้าเว็บโหลดขึ้นมาครั้งแรก
  useEffect(() => {
    const fetchScores = async () => {
      try {
        const data = await apiService.getLeaderboard();
        setLeaderboardData(data); // เอาข้อมูลจริงไปเก็บใน State
      } catch (error) {
        console.log(error);
        alert('ไม่สามารถดึงข้อมูลคะแนนได้ กรุณาลองใหม่');
      } finally {
        setLoading(false); // ปิดสถานะกำลังโหลด
      }
    };

    fetchScores();
  }, []); // [] ว่างเปล่าตรงนี้หมายความว่า ให้ทำงานแค่ "ครั้งแรกตอนเปิดหน้านี้" เท่านั้น

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>กำลังโหลดคะแนนล่าสุด...</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>🏆 ตารางคะแนน World Cup 2026 (Live) 🏆</h2>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>อันดับ</th>
            <th>ชื่อผู้เล่น</th>
            <th>คะแนนรวม</th>
          </tr>
        </thead>
        <tbody>
          {/* ดึงข้อมูลจาก State มาวนลูปแสดงผล */}
          {leaderboardData.map((user, index) => (
            <tr key={user.id}>
              <td style={{ textAlign: 'center' }}>{index + 1}</td>
              <td>{user.display_name}</td>
              <td style={{ textAlign: 'right', fontWeight: 'bold' }}>{user.total_score} แต้ม</td>
            </tr>
          ))}
          {leaderboardData.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>ยังไม่มีข้อมูลคะแนน</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;