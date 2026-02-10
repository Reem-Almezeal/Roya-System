import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/monitoring.css";

import v1 from "../assets/Cam-1.mp4";
import v2 from "../assets/Cam-1.mp4";
import v3 from "../assets/Cam-1.mp4";
import v4 from "../assets/Cam-1.mp4";

const FEEDS = [
  { id: 1, title: "الساحة الخلفية", sub: "CAM 1 - QUBA MOSQUE", src: v1, status: "نشط" },
  { id: 2, title: "بوابة 1", sub: "CAM 2 - QUBA MOSQUE", src: v2, status: "نشط" },
  { id: 3, title: "الداخل", sub: "CAM 3 - QUBA MOSQUE", src: v3, status: "نشط" },
  { id: 4, title: "بوابة 2", sub: "CAM 4 - QUBA MOSQUE", src: v4, status: "نشط" },
];

export default function MonitoringPage() {
  const [place, setPlace] = useState("قباء");
  const [range, setRange] = useState("اليوم");
  const navigate = useNavigate();

  return (
    <div className="mon" dir="rtl">
      <div className="monTop">
        <h1 className="monTitle">المراقبة والتحكم</h1>

        <div className="monFilters">
          <div className="monSelect">
            <span className="monSelectLabel">{place}</span>
            <select value={place} onChange={(e) => setPlace(e.target.value)}>
              <option>قباء</option>
              <option>المسجد النبوي</option>
              <option>مسجد آخر</option>
            </select>
          </div>

          <div className="monSelect">
            <span className="monSelectLabel">{range}</span>
            <select value={range} onChange={(e) => setRange(e.target.value)}>
              <option>اليوم</option>
              <option>هذا الأسبوع</option>
              <option>هذا الشهر</option>
            </select>
          </div>
        </div>
      </div>

      <div className="monGrid">
        {FEEDS.map((f) => (
          <button
            key={f.id}
            className="monCard monCardBtn"
            type="button"
            onClick={() => navigate(`/monitoring/camera/${f.id}`, { state: { feed: f } })}
          >
            <div className="monMedia">
              <video
                className="monVideo"
                src={f.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="monOverlay">
                <div className="monOverlayRow">
                  <div>
                    <div className="monOverlayTitle">{f.title}</div>
                    <div className="monOverlaySub">{f.sub}</div>
                  </div>

                  <span className="monBadge">{f.status}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}