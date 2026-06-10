// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Leaderboard from "./views/Leaderboard";
import Predict from "./views/Predict";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div>
        {/* แถบเมนูด้านบน (Navbar) */}
        <nav
          style={{
            backgroundColor: "#333",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              marginRight: "20px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            🏆 ตารางคะแนน
          </Link>
          <Link
            to="/predict"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            ⚽ ทายผลบอล
          </Link>
        </nav>

        {/* ส่วนแสดงเนื้อหาตาม URL ของเว็บ */}
        <div style={{ marginTop: "20px" }}>
          <Routes>
            <Route path="/" element={<Leaderboard />} />
            <Route path="/predict" element={<Predict />} />
          </Routes>
        </div>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
