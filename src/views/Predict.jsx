// src/views/Predict.jsx
import { useState } from 'react';
import { apiService } from '../services/api'; // 1. นำเข้า apiService

function Predict() {
  const [homeScore, setHomeScore] = useState('');
  const [awayScore, setAwayScore] = useState('');
  const [submitting, setSubmitting] = useState(false); // 2. เพิ่ม State สำหรับเช็คว่ากำลังส่งข้อมูลอยู่ไหม

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true); // เปิดสถานะกำลังโหลด (กันเพื่อนกดปุ่มซ้ำๆ)

    try {
      // 3. เรียกใช้ Service เพื่อยิงข้อมูลไปหลังบ้าน
      // (สมมติว่าตอนนี้ล็อกอินเป็น user_id: 1 และกำลังทายผลคู่ match_id: 1)
      const result = await apiService.submitPrediction({
        userId: 1,
        matchId: 1,
        predictedHomeScore: parseInt(homeScore),
        predictedAwayScore: parseInt(awayScore),
      });

      // 4. เช็คผลลัพธ์ที่ส่งกลับมาจาก API
      if (result.success) {
        alert('🎉 ส่งคำทำนายสำเร็จ! ขอให้คุณโชคดี');
      } else {
        alert(`❌ ผิดพลาด: ${result.message}`);
      }
    } catch (error) {
      console.log(error);
      alert('❌ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่ภายหลัง');
    } finally {
      setSubmitting(false); // ปิดสถานะกำลังโหลด ไม่ว่าจะสำเร็จหรือพัง
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>⚽ ทายผลฟุตบอลโลกประจำวัน ⚽</h2>
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h3>รอบแบ่งกลุ่ม (Group Stage)</h3>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <span>🇧🇷 บราซิล</span>
          <input 
            type="number" 
            min="0"
            value={homeScore}
            onChange={(e) => setHomeScore(e.target.value)}
            style={{ width: '50px', textAlign: 'center', padding: '5px' }} 
            required 
            disabled={submitting} // ล็อคอินพุตตอนกำลังส่งข้อมูล
          />
          <span>VS</span>
          <input 
            type="number" 
            min="0"
            value={awayScore}
            onChange={(e) => setAwayScore(e.target.value)}
            style={{ width: '50px', textAlign: 'center', padding: '5px' }} 
            required 
            disabled={submitting}
          />
          <span>ฝรั่งเศส 🇫🇷</span>
        </div>

        {/* 5. เปลี่ยนข้อความบนปุ่มตามสถานะการส่งข้อมูล */}
        <button 
          type="submit" 
          disabled={submitting}
          style={{ 
            width: '100%', 
            padding: '10px', 
            backgroundColor: submitting ? '#ccc' : '#0070f3', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: submitting ? 'not-allowed' : 'pointer' 
          }}
        >
          {submitting ? 'กำลังบันทึกข้อมูล...' : 'ส่งคำทำนาย'}
        </button>
      </form>
    </div>
  );
}

export default Predict;