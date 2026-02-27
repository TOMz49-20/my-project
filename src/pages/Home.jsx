import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>ยินดีต้อนรับสู่ โค้ชโย สโตร์ 🛒</h1>
        <p>แหล่งรวมอุปกรณ์ IT ครบวงจรที่สุดในโลกเชียงใหม่</p>
        <Link to="/Products">
          <button>เลือกชมสินค้าเลย</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;