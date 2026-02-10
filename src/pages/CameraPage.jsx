import { useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../styles/camera.css";

import analysisVideo from "../assets/Cam-2.mp4";

export default function CameraPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const location = useLocation();

  const feed = useMemo(() => location.state?.feed || null, [location.state]);

  const title = feed?.title || `كاميرا ${id}`;
  const sub = feed?.sub ||`الكاميرا ${id}`;
  const status = feed?.status || "نشط";

  const [tab, setTab] = useState("التنبيهات");
  const [openReport, setOpenReport] = useState(false);

  const [report, setReport] = useState({
    type: "بلاغ ازدحام",
    level: "متوسط",
    note: "",
  });

  const wrapRef = useRef(null);
  const videoRef = useRef(null);

  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [isFS, setIsFS] = useState(false);

  const rows = useMemo(
    () => [
      {
        id: 1,
        camera: sub,
        desc: "ازدحام عند بوابة 1",
        level: "متوسطة",
        levelCls: "orange",
        state: "نشط",
        stateCls: "green",
        time: "12:45",
      },
      {
        id: 2,
        camera: sub,
        desc: "حركة طبيعية عند بوابة 2",
        level: "خفيفة",
        levelCls: "green",
        state: "مستقر",
        stateCls: "gray",
        time: "12:41",
      },
    ],
    [sub]
  );

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;

    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;

    v.muted = !v.muted;
    setMuted(v.muted);
  }

  async function toggleFullscreen() {
    const el = wrapRef.current;
    if (!el) return;

    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.();
        setIsFS(true);
      } else {
        await document.exitFullscreen?.();
        setIsFS(false);
      }
    } catch (e) {
      console.log(e);
    }
  }

  function submitReport(e) {
    e.preventDefault();
    setOpenReport(false);
    setReport((x) => ({ ...x, note: "" }));
    alert("تم ارسال البلاغ بنجاح ");
  }

  return (
    <div className="camV2" dir="rtl">
      <div className="camV2__container">
       
        <div className="camV2__top">
         <button className="camV2__btn" type="button" onClick={() => nav(-1)}>
   رجوع
</button>

          <div className="camV2__titles">
            <div className="camV2__title">{title}</div>
            <div className="camV2__sub">{sub}</div>
          </div>

          <div className="camV2__right">
            <span className={`camV2__badge ${status === "نشط" ? "ok" : "muted"}`}>
              {status}
            </span>
          </div>
        </div>

       
        <div className="camV2__card" ref={wrapRef}>
          <div className="camV2__videoWrap">
            <video
              ref={videoRef}
              className="camV2__video"
              src={analysisVideo}     
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
            />

         
            <div className="camV2__vidBar">
              <button className="camV2__vidBtn" type="button" onClick={togglePlay}>
                {paused ? "تشغيل" : "إيقاف"}
              </button>

              <button className="camV2__vidBtn" type="button" onClick={toggleMute}>
                {muted ? "تشغيل الصوت" : "كتم"}
              </button>

              <button className="camV2__vidBtn camV2__vidBtn--ghost" type="button" onClick={toggleFullscreen}>
                {isFS ? "تصغير" : "ملء الشاشة"}
              </button>
            </div>
          </div>
        </div>
        
        <div className="camV2__actions">
          
          <button className="camV2__create" type="button" onClick={() => setOpenReport(true)}>
            إنشاء بلاغ
          </button>

          
          <div className="camV2__tabs">
            <button
              className={`camV2__tab ${tab === "التنبيهات" ? "active" : ""}`}
              type="button"
              onClick={() => setTab("التنبيهات")}
            >
              التنبيهات
            </button>
            <button
              className={`camV2__tab ${tab === "البلاغات" ? "active" : ""}`}
              type="button"
              onClick={() => setTab("البلاغات")}
            >
              البلاغات
            </button>
          </div>
        </div>

        
        <div className="camV2__card camV2__tableCard">
          <div className="camV2__sectionTitle">{tab}</div>

        
          <div className="camV2__table">
            <div className="camV2__tableInner">
              <div className="camV2__tr camV2__th">
                <div>الحالة</div>
                <div>الوقت</div>
                <div>مستوى الخطورة</div>
                <div>الوصف</div>
                <div>الكاميرا</div>
              </div>

              {rows.map((r) => (
                <div key={r.id} className="camV2__tr">
                  <div>
                    <span className={`camV2__pill ${r.stateCls}`}>{r.state}</span>
                  </div>
                  <div className="camV2__muted">{r.time}</div>
                  <div>
                    <span className={`camV2__pill ${r.levelCls}`}>{r.level}</span>
                  </div>
                  <div className="camV2__desc">{r.desc}</div>
                  <div className="camV2__muted">{r.camera}</div>
                </div>
              ))}
            </div>
          </div>

          
          <div className="camV2__list">
            {rows.map((r) => (
              <div key={r.id} className="camV2__item">
                <div className="camV2__itemTop">
                  <div className="camV2__itemTitle">{r.desc}</div>
                  <span className={`camV2__pill ${r.stateCls}`}>{r.state}</span>
                </div>

                <div className="camV2__itemMeta">
                  <div>
                    <span className="camV2__metaKey">الوقت:</span>{" "}
                    <span className="camV2__muted">{r.time}</span>
                  </div>
                  <div>
                    <span className="camV2__metaKey">الخطورة:</span>{" "}
                    <span className={`camV2__pill ${r.levelCls}`}>{r.level}</span>
                  </div>
                  <div>
                    <span className="camV2__metaKey">الكاميرا:</span>{" "}
                    <span className="camV2__muted">{r.camera}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

     
      {openReport && (
        <div className="camV2__overlay" onClick={() => setOpenReport(false)}>
          <div className="camV2__modal" onClick={(e) => e.stopPropagation()}>
            <div className="camV2__modalHead">
              <div className="camV2__modalTitle">إنشاء بلاغ</div>
              <button className="camV2__x" type="button" onClick={() => setOpenReport(false)}>
                ×
              </button>
            </div>

            <form className="camV2__modalBody" onSubmit={submitReport}>
              <label className="camV2__field">
                <span>نوع البلاغ</span>
                <select
                  value={report.type}
                  onChange={(e) => setReport((x) => ({ ...x, type: e.target.value }))}
                >
                  <option>بلاغ ازدحام</option>
                  <option>بلاغ مشتبه</option>
                  <option>بلاغ عطل كاميرا</option>
                </select>
              </label>

              <label className="camV2__field">

              <span>مستوى الخطورة</span>
                <select
                  value={report.level}
                  onChange={(e) => setReport((x) => ({ ...x, level: e.target.value }))}
                >
                  <option>خفيف</option>
                  <option>متوسط</option>
                  <option>عالي</option>
                </select>
              </label>

              <label className="camV2__field">
                <span>ملاحظات</span>
                <textarea
                  value={report.note}
                  onChange={(e) => setReport((x) => ({ ...x, note: e.target.value }))}
                  placeholder="اكتب ملاحظات مختصرة..."
                />
              </label>

              <div className="camV2__modalActions">
                <button className="camV2__btnOutline" type="button" onClick={() => setOpenReport(false)}>
                  إلغاء
                </button>
                <button className="camV2__create" type="submit">
                  إرسال البلاغ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}