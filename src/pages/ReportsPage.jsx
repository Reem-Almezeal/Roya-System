import { useMemo, useState } from "react";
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
import "../styles/reports.css";

const GREEN = "#0c7a3a";
const ORANGE = "#ff7a00";
const RED = "#c20000";
const GRAY = "#94a3b8";

function BarsTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rpTT">
      <div className="rpTTTitle">الساعة: {label}</div>
      <div className="rpTTRow">
        <span className="rpDot green" />
        الزوار: {payload[0]?.value ?? 0}
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [place, setPlace] = useState("قباء");
  const [range, setRange] = useState("أمس");

 
  const visitors = useMemo(
    () => [
      { h: "12", v: 620 },
      { h: "1", v: 540 },
      { h: "2", v: 900 },
      { h: "3", v: 560 },
      { h: "4", v: 480 },
      { h: "5", v: 820 },
      { h: "6", v: 320 },
      { h: "7", v: 760 },
      { h: "8", v: 520 },
      { h: "9", v: 680 },
      { h: "10", v: 590 },
      { h: "11", v: 610 },
    ],
    []
  );

  
  const congestionPct = 20;
  const gaugeSegments = useMemo(
    () => [
      { name: "خفيف", value: 70, color: GREEN },
      { name: "متوسط", value: 20, color: ORANGE },
      { name: "كثيف", value: 10, color: RED },
    ],
    []
  );


  const hotspots = useMemo(
    () => [
      { name: "بوابة 1", value: 40, color: RED, cls: "red" },
      { name: "الداخل", value: 20, color: ORANGE, cls: "orange" },
      { name: "بوابة 2", value: 30, color: GREEN, cls: "green" },
      { name: "إتاحة داخلية", value: 10, color: GRAY, cls: "gray" },
    ],
    []
  );


  const reportRows = useMemo(
    () => [
      {
        id: 1,
        place: "بوابة 1",
        camera: "WM-12",
        time: "1:48 PM",
        level: "متوسط",
        status: "نشط",
        desc: "ازدحام عند بوابة 1",
      },
      {
        id: 2,
        place: "بوابة 2",
        camera: "WM-13",
        time: "1:56 PM",
        level: "خفيف",
        status: "مستقر",
        desc: "حركة طبيعية عند بوابة 2",
      },
      {
        id: 3,
        place: "الداخل",
        camera: "WM-14",
        time: "2:10 PM",
        level: "كثيف",
        status: "نشط",
        desc: "تكدس بالداخل",
      },
    ],
    []
  );

  return (
    <div className="rp" dir="rtl">
      <div className="rpInner">
        
        <div className="rpPageHead">
          <h1 className="rpTitle">التقارير</h1>

          <div className="rpFilters">
            <div className="rpSelect">
              <select value={range} onChange={(e) => setRange(e.target.value)}>
                <option>اليوم</option>
                <option>أمس</option>
                <option>هذا الأسبوع</option>
                <option>هذا الشهر</option>
              </select>
              <span className="rpChip">{range}</span>
            </div>

            <div className="rpSelect">
              <select value={place} onChange={(e) => setPlace(e.target.value)}>
                <option>قباء</option>
                <option>المسجد النبوي</option>
                <option>مسجد آخر</option>
              </select>
              <span className="rpChip">{place}</span>
            </div>
          </div>
        </div>

       
        <div className="rpGrid">
         
          <section className="rpCard rpWide">
            <div className="rpCardHead">
              <h2 className="rpCardTitle">عدد الزوار / الساعة</h2>
              <div className="rpMuted">تقرير عام</div>
            </div>

            <div className="rpChartBox">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={visitors} barSize={18}>
                  <CartesianGrid vertical={false} stroke="#eee" />
                  <XAxis dataKey="h" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip content={<BarsTooltip />} />
                  <Bar dataKey="v" fill={ORANGE} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

         
          <div className="rpRowEqual">
           
            <section className="rpCard">
              <div className="rpCardHead">
                <h2 className="rpCardTitle">نِسب ومواقع التكدس</h2>
              </div>

              <div className="rpCardBody">
                <div className="rpHotspots">
                  <div className="rpMapMock">
                    <span className="rpPin red" style={{ top: "28%", right: "22%" }} />
                    <span className="rpPin orange" style={{ top: "45%", right: "52%" }} />
                    <span className="rpPin green" style={{ top: "62%", right: "34%" }} />
                    <span className="rpPin gray" style={{ top: "34%", right: "70%" }} />
                  </div>

                  <div className="rpHotList">
                    {hotspots.map((x) => (
                      <div key={x.name} className="rpHotRow">
                        <span className={`rpHotDot ${x.cls}`} />
                        <span className="rpHotName">{x.name}</span>

                        <span className="rpHotBar">
                          <span style={{ width: `${x.value}%, background: x.color `}} />
                        </span>

                        <span className="rpHotPct">{x.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="rpCard">
              <div className="rpCardHead">
                <h2 className="rpCardTitle">عدد الزوار/الطاقة الاستيعابية</h2>
              </div>

              <div className="rpCardBody rpCenterBody">
                <div className="rpGaugeWrap">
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

                  <div className="rpGaugeCenter">
                    <div className="rpGaugePct">{congestionPct}%</div>
                  </div>
                </div>
              </div>

              <div className="rpLegend">
                <span>
                  <i className="rpDot green" /> خفيف
                </span>
                <span>
                  <i className="rpDot orange" /> متوسط
                </span>
                <span>
                  <i className="rpDot red" /> كثيف
                </span>
              </div>
            </section>
          </div>

         
          <section className="rpCard rpWide">
            <div className="rpCardHead">
              <h2 className="rpCardTitle">تقرير مفصل</h2>
            </div>

            <div className="rpTableWrap">
              <div className="rpTable">
                <div className="rpTR rpTH">
                  <div>الموقع</div>
                  <div>الكاميرا</div>
                  <div>الوقت</div>
                  <div>مستوى الزحام</div>
                  <div>الحالة</div>
                  <div>ملاحظات</div>
                </div>

                {reportRows.map((r) => (
                  <div key={r.id} className="rpTR">
                    <div className="rpCell">{r.place}</div>
                    <div className="rpCell rpMuted">{r.camera}</div>
                    <div className="rpCell rpMuted">{r.time}</div>
                    <div className="rpCell">
                      <span
                        className={`rpPill ${
                          r.level === "خفيف"
                            ? "green"
                            : r.level === "متوسط"
                            ? "orange"
                            : "red"
                        }`}
                      >
                        {r.level}
                      </span>
                    </div>
                    <div className="rpCell">
                      <span className={`rpPill ${r.status === "نشط" ? "green" : "gray"}`}>
                        {r.status}
                      </span>
                    </div>
                    <div className="rpCell">{r.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}