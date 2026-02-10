import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

import Cam1Video from "../assets/Cam-1.mp4";
import report1 from "../assets/report1.png";
import report2 from "../assets/report2.png";

const CAMS = [
  { id: 1, title: "CAM 1 - QUBA MOSQUE", video: Cam1Video },
  { id: 2, title: "CAM 2 - QUBA MOSQUE", video: Cam1Video },
  { id: 3, title: "CAM 3 - QUBA MOSQUE", video: Cam1Video },
];

const REPORTS = [
  { id: 1, title: "المسجد النبوي الشريف", img: report1 },
  { id: 2, title: "مسجد قباء", img: report2 },
];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function HomePage() {
  const nav = useNavigate();

  const [stats, setStats] = useState({
    place: "مسجد قباء",
    visitors: 1000,
    from: { label: "خفيف", cls: "green" },
    to: { label: "متوسط", cls: "orange" },
  });

  useEffect(() => {
    const t = setInterval(() => {
      const visitors = rand(120, 5200);

      const from =
        visitors < 1500
          ? { label: "خفيف", cls: "green" }
          : { label: "متوسط", cls: "orange" };

      const to =
        visitors > 3500
          ? { label: "مرتفع", cls: "red" }
          : { label: "متوسط", cls: "orange" };

      setStats({
        place: "مسجد قباء",
        visitors,
        from,
        to,
      });
    }, 3000);

    return () => clearInterval(t);
  }, []);

  const goDashboard = () => nav("/dashboard");
  const goMonitoring = () => nav("/monitoring");
  const goReports = () => nav("/reports");

  return (
    <div className="homePageOnly" dir="rtl">
   
      <section className="section">
        <div className="sectionHead">
          <h2 className="sectionTitle">لوحة التحكم</h2>
          <button className="linkBtn" type="button" onClick={goDashboard}>
            عرض الكل
          </button>
        </div>

      
        <div
          className="dashCard"
          role="button"
          tabIndex={0}
          onClick={goDashboard}
          onKeyDown={(e) => e.key === "Enter" && goDashboard()}
          style={{ cursor: "pointer" }}
        >
          <div className="dashChart">
            <svg viewBox="0 0 600 220" className="chartSvg">
              <path
                d="M0,200 C60,150 90,80 140,120 C190,160 220,80 270,90 C320,100 340,40 390,70 C440,100 470,60 520,40 C560,25 580,20 600,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="dashInfo">
            <p className="infoLine">
              <strong>الموقع:</strong> {stats.place}
            </p>
            <p className="infoLine">
              <strong>عدد الزوار الآن:</strong> {stats.visitors}
            </p>
            <p className="infoLine">
              <strong>حالة الزحام:</strong>{" "}
              <span className={`tag ${stats.from.cls}`}>{stats.from.label}</span>{" "}
              إلى{" "}
              <span className={`tag ${stats.to.cls}`}>{stats.to.label}</span>
            </p>
          </div>
        </div>
      </section>

    
      <section className="section">
        <div className="sectionHead">
          <h2 className="sectionTitle">المراقبة</h2>
          <button className="linkBtn" type="button" onClick={goMonitoring}>
            عرض الكل
          </button>
        </div>

        <div className="grid3">
          {CAMS.map((c) => (
            <div
              key={c.id}
              className="mediaCard"
              role="button"
              tabIndex={0}
              onClick={goMonitoring}               
              onKeyDown={(e) => e.key === "Enter" && goMonitoring()}
              style={{ cursor: "pointer" }}
              aria-label={`Open monitoring for ${c.title}`}
            >
              <div className="mediaThumb">
                <video className="camVideo"
                  src={c.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

    
      <section className="section">
        <div className="sectionHead">
          <h2 className="sectionTitle">التقارير</h2>
          <button className="linkBtn" type="button" onClick={goReports}>
            عرض الكل
          </button>
        </div>

        <div className="grid2">
          {REPORTS.map((r) => (
            <div
              key={r.id}
              className="reportCard"
              role="button"
              tabIndex={0}
              onClick={goReports}                 
              onKeyDown={(e) => e.key === "Enter" && goReports()}
              style={{ cursor: "pointer" }}
              aria-label={`Open reports for ${r.title}`}
            >
              <img src={r.img} alt={r.title} />
              <div className="reportTitle">{r.title}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}