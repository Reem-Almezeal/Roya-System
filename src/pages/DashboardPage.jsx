import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "../styles/dashboard.css";

const GREEN = "#0c7a3a";
const ORANGE = "#ff7a00";
const RED = "#c20000";

function formatK(n) {
  if (n >= 1000) return `${Math.round(n / 100) / 10}K`;
  return String(n);
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const p = payload.reduce((acc, x) => ({ ...acc, [x.dataKey]: x.value }), {});
  const total = (p.light ?? 0) + (p.mid ?? 0) + (p.heavy ?? 0);

  return (
    <div className="tt">
      <div className="ttTitle">الساعة: {label}</div>

      <div className="ttRow">
        <span className="dot sm green" /> خفيف: {p.light ?? 0}
      </div>
      <div className="ttRow">
        <span className="dot sm orange" /> متوسط: {p.mid ?? 0}
      </div>
      <div className="ttRow">
        <span className="dot sm red" /> كثيف: {p.heavy ?? 0}
      </div>

      <div className="ttTotal">الإجمالي: {total}</div>
    </div>
  );
}

export default function DashboardPage() {
  const nav = useNavigate();
  const [place, setPlace] = useState("قباء");
  const [range, setRange] = useState("اليوم");

  const topCards = useMemo(
    () => [
      { title: "إجمالي عدد الزوار الآن", value: formatK(1000) },
      { title: "نسبة الزحام", value: "خفيف إلى متوسط" },
      { title: "عدد التنبيهات", value: "2" },
      { title: "حالة الكاميرات", value: "نشطة" },
    ],
    []
  );

  const visitorsData = useMemo(
    () => [
      { h: "12", light: 600, mid: 320, heavy: 0 },
      { h: "1", light: 740, mid: 680, heavy: 0 },
      { h: "2", light: 980, mid: 540, heavy: 240 },
      { h: "3", light: 900, mid: 520, heavy: 0 },
      { h: "4", light: 760, mid: 0, heavy: 0 },
      { h: "5", light: 1180, mid: 220, heavy: 0 },
      { h: "6", light: 420, mid: 0, heavy: 0 },
      { h: "7", light: 1020, mid: 160, heavy: 760 },
      { h: "8", light: 620, mid: 360, heavy: 0 },
      { h: "9", light: 520, mid: 720, heavy: 0 },
      { h: "10", light: 780, mid: 280, heavy: 0 },
      { h: "11", light: 760, mid: 620, heavy: 0 },
    ],
    []
  );

  const crowdPie = useMemo(
    () => [
      { name: "خفيف", value: 55, color: GREEN },
      { name: "متوسط", value: 25, color: ORANGE },
      { name: "كثيف", value: 20, color: RED },
    ],
    []
  );

  const gaugeValue = 1000;
  const gaugeSegments = useMemo(
    () => [
      { name: "خفيف", value: 70, color: GREEN },
      { name: "متوسط", value: 20, color: ORANGE },
      { name: "كثيف", value: 10, color: RED },
    ],
    []
  );

  const cameraEfficiency = 96;
  const effData = useMemo(
    () => [
      { name: "ok", value: cameraEfficiency, color: GREEN },
      { name: "rest", value: 100 - cameraEfficiency, color: "#eee" },
    ],
    [cameraEfficiency]
  );

  return (
    <div className="dash" dir="rtl">
      <div className="dashInner">
        
        <div className="dashTop">
          <h1 className="dashTitle">لوحة التحكم</h1>

          <div className="dashFilters">
            <div className="selectBox">
              <span className="selectLabel">{range}</span>
              <select value={range} onChange={(e) => setRange(e.target.value)}>
                <option>اليوم</option>
                <option>هذا الأسبوع</option>
                <option>هذا الشهر</option>
              </select>
            </div>

            <div className="selectBox">
              <span className="selectLabel">{place}</span>
              <select value={place} onChange={(e) => setPlace(e.target.value)}>
                <option>قباء</option>
                <option>المسجد النبوي</option>
                <option>مسجد آخر</option>
              </select>
            </div>
          </div>
        </div>

    
        <div className="cardsRow">
          {topCards.map((c) => (
            <div key={c.title} className="topCard">
                <div className="topCardTitle">{c.title}</div>
              <div className="topCardValue">{c.value}</div>
            </div>
          ))}
        </div>

      
        <div className="grid">
         
          <section className="panel wide">
            <div className="panelHead">
              <h2 className="panelTitle">عدد الزوار خلال اليوم</h2>

              <div className="legend">
                <span>
                  <i className="dot green" /> خفيف
                </span>
                <span>
                  <i className="dot orange" /> متوسط
                </span>
                <span>
                  <i className="dot red" /> كثيف
                </span>

                <div className="legendSep" />

                <select className="miniSelect" defaultValue="اليوم">
                  <option>اليوم</option>
                  <option>الأسبوع</option>
                  <option>الشهر</option>
                </select>
              </div>
            </div>

            <div className="chartBox">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={visitorsData} barSize={16}>
                  <CartesianGrid vertical={false} stroke="#eee" />
                  <XAxis dataKey="h" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={[0, 2000]} />
                  <Tooltip content={<CustomTooltip />} />

                  <Bar dataKey="light" stackId="a" fill={GREEN} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="mid" stackId="a" fill={ORANGE} />
                  <Bar dataKey="heavy" stackId="a" fill={RED} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          
          <section className="panel small">
            <h2 className="panelTitle">مواقع التكدس</h2>

            <div className="gaugeWrap">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={gaugeSegments}
                    dataKey="value"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={70}
                    outerRadius={92}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {gaugeSegments.map((x) => (
                      <Cell key={x.name} fill={x.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="gaugeCenter">
                <div className="gaugeNum">{gaugeValue}</div>
              </div>
            </div>

            <div className="miniTable">
              <div className="miniRow">
                <span className="dot red" /> بوابة 1
                <span className="pct">50%</span>
              </div>
              <div className="miniRow">
                <span className="dot orange" /> الداخل
                <span className="pct">30%</span>
              </div>
              <div className="miniRow">
                <span className="dot green" /> بوابة 2
                <span className="pct">20%</span>
              </div>
            </div>
          </section>

          <section className="panel small">
            <h2 className="panelTitle">مستوى الزحام</h2>

            <div className="donutWrap">
              <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                  <Pie data={crowdPie} dataKey="value" innerRadius={52} outerRadius={78} stroke="none">
                    {crowdPie.map((x) => (
                      <Cell key={x.name} fill={x.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="tinyLegend">
              <span>
                <i className="dot green" /> خفيف
              </span>
              <span>
                <i className="dot orange" /> متوسط
              </span>
              <span>
                <i className="dot red" /> كثيف
              </span>
            </div>
          </section>

          
          <section className="panel small">
            <h2 className="panelTitle">حالة الكاميرات</h2>

            <div className="ringWrap">
              <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                  <Pie
                    data={effData}
                    dataKey="value"
                    innerRadius={56}
                    outerRadius={74}
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    {effData.map((x) => (
                      <Cell key={x.name} fill={x.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="ringCenter">
                <div className="ringSmall">إجمالي الكفاءة</div>
                <div className="ringBig">{cameraEfficiency}%</div>
              </div>
            </div>

            <div className="tinyLegend">
              <span>
                <i className="dot green" /> كفاءة عالية
              </span>
              <span>
                <i className="dot orange" /> كفاءة متوسطة
              </span>
              <span>
                <i className="dot red" /> كفاءة منخفضة
              </span>
            </div>
          </section>

         
          <section className="panel small">
            <div className="panelHead">
              <h2 className="panelTitle">التنبيهات</h2>

              <button className="viewAllBtn" type="button" onClick={() => nav("/reports-list")}>
                عرض الكل
              </button>
            </div>

            <div className="alertsBox">
              <div className="alerts">
                <div className="alertRow">
                  <span className="alertTag orange">تنبيه متوسط</span>
                  <span className="alertText">ازدحام كثيف عند بوابة 1</span>
                </div>

                <div className="alertRow">
                  <span className="alertTag green">تنبيه خفيف</span>
                  <span className="alertText">حركة طبيعية عند بوابة 2</span>
                </div>

                <div className="alertRow">
                  <span className="alertTag green">تنبيه خفيف</span>
                  <span className="alertText">حركة طبيعية عند بوابة 2</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}