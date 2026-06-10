// 💡 สมมติว่านี่คือ URL ของ API หลังบ้านที่เราจะเอาไปรันบน Vercel
// (ตอนพัฒนาในเครื่องคอมพิวเตอร์ เราจะใช้ localhost ไปก่อน)
const API_BASE_URL =
  typeof window !== "undefined" ? `${window.location.origin}/api` : "/api";

export const apiService = {
  // ฟังก์ชันสำหรับดึงคะแนนรวม (Leaderboard)
  getLeaderboard: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/leaderboard`);
      if (!response.ok) throw new Error("Network response was not ok");
      return await response.json();
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      throw error;
    }
  },

  // ฟังก์ชันสำหรับส่งคำทายผลบอล
  submitPrediction: async (predictionData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(predictionData),
      });
      return await response.json();
    } catch (error) {
      console.error("Error submitting prediction:", error);
      throw error;
    }
  },
};
