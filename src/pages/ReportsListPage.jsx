import { useMemo, useState } from "react";
import "../styles/reports-list.css";

export default function ReportsListPage() {
  const [place, setPlace] = useState("قباء");
  const [range, setRange] = useState("أمس");
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [selected, setSelected] = useState(() => new Set());


  const [openCreate, setOpenCreate] = useState(false);


  const [form, setForm] = useState({
    type: "بلاغ ازدحام",
    level: "متوسط",
    dept: "البلدية",
    time: "8.00",
    desc: "",
    note: "",
  });

  const rows = useMemo(
    () => [
      { id: 1, time: "8.00", dept: "البلدية", desc: "النظافة العامة", status: "نشط", statusCls: "green", starred: false },
      { id: 2, time: "12.00", dept: "الأمن", desc: "وجود تكدس", status: "نشط", statusCls: "green", starred: true },
      { id: 3, time: "16.00", dept: "الدعم", desc: "مشكلة تقنية", status: "ملغي", statusCls: "red", starred: false },
      { id: 4, time: "4.00", dept: "الإدارة", desc: " اجتماع طارئ", status: "منتهي", statusCls: "gray", starred: false },
      { id: 5, time: "9.00", dept: "الدعم", desc: "مشكلة تقنية  ", status: "منتهي", statusCls: "gray", starred: false },
    ],
    []
  );

  const filtered = useMemo(() => {
    if (!onlyStarred) return rows;
    return rows.filter((r) => r.starred);
  }, [rows, onlyStarred]);

  function toggleSelect(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAll() {
    setSelected(new Set(filtered.map((r) => r.id)));
  }

  function clearAll() {
    setSelected(new Set());
  }

  function submitCreate(e) {
    e.preventDefault();

   
    console.log("NEW REPORT:", { ...form, place, range });

    setOpenCreate(false);
    alert("تم إرسال البلاغ بنجاح!");

    setForm((x) => ({ ...x, desc: "", note: "" }));
  }

  return (
    <div className="rl" dir="rtl">
      <div className="rlInner">
     
        <div className="rlTop">
          <div className="rlTitles">
            <h1 className="rlTitle">البلاغات</h1>
            <div className="rlSub">جميع البلاغات</div>
          </div>

          <div className="rlFilters">
            <div className="rlSelect">
              <select value={place} onChange={(e) => setPlace(e.target.value)}>
                <option>قباء</option>
                <option>المسجد النبوي</option>
                <option>مسجد آخر</option>
              </select>
              <span className="rlChip">{place}</span>
            </div>

            <div className="rlSelect">
              <select value={range} onChange={(e) => setRange(e.target.value)}>
                <option>اليوم</option>
                <option>أمس</option>
                <option>هذا الأسبوع</option>
                <option>هذا الشهر</option>
              </select>
              <span className="rlChip">{range}</span>
            </div>

            <button className="rlBtn" type="button" onClick={() => setOpenCreate(true)}>
              إنشاء بلاغ
            </button>
          </div>
        </div>

     
        <div className="rlBar">
          <label className="rlCheck">
            <input
              type="checkbox"
              checked={onlyStarred}
              onChange={(e) => setOnlyStarred(e.target.checked)}
            />
            <span>عرض الرسائل المميزة </span>
          </label>

          <div className="rlBarActions">
            <button className="rlBtnGhost" type="button" onClick={selectAll}>
              تحديد الكل
            </button>
            <button className="rlBtnGhost" type="button" onClick={clearAll}>
              إلغاء التحديد
            </button>
          </div>
        </div>

     
        <div className="rlCard">
          <div className="rlTableWrap">
            <div className="rlTable">
              <div className="rlTR rlTH"><div className="rlCell rlSelectCol"><span className="rlTiny">✓</span></div>
                <div className="rlCell rlStarCol"><span className="rlTiny">★</span></div>
                <div className="rlCell">الجهة</div>
                <div className="rlCell">الحالة</div>
                <div className="rlCell">الوصف</div>
                <div className="rlCell rlTimeCol">الوقت</div>
              </div>

              {filtered.map((r) => (
                <div key={r.id} className={`rlTR ${selected.has(r.id) ? "isSelected" : ""}`}>
                  <div className="rlCell rlSelectCol">
                    <input
                      className="rlCb"
                      type="checkbox"
                      checked={selected.has(r.id)}
                      onChange={() => toggleSelect(r.id)}
                    />
                  </div>

                  <div className="rlCell rlStarCol">
                    <button
                      type="button"
                      className={`rlStar ${r.starred ? "on" : ""}`}
                      title="تمييز"
                      onClick={() => alert("تمييز الرسائل")}
                    >
                      *
                    </button>
                  </div>

                  <div className="rlCell rlDept">{r.dept}</div>

                  <div className="rlCell">
                    <span className={`rlPill ${r.statusCls}`}>{r.status}</span>
                  </div>

                  <div className="rlCell rlDesc">{r.desc}</div>
                  <div className="rlCell rlTimeCol rlMuted">{r.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>


        <div className="rlList">
          {filtered.map((r) => (
            <div key={r.id} className="rlItem">
              <div className="rlItemTop">
                <div className="rlItemTitle">{r.desc}</div>
                <span className={`rlPill ${r.statusCls}`}>{r.status}</span>
              </div>

              <div className="rlItemMeta">
                <div><span className="rlMetaKey">الجهة:</span> {r.dept}</div>
                <div><span className="rlMetaKey">الوقت:</span> <span className="rlMuted">{r.time}</span></div>
              </div>

              <div className="rlItemActions">
                <label className="rlCheck">
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() => toggleSelect(r.id)}
                  />
                  <span>تحديد</span>
                </label>

                <button className="rlBtnGhost" type="button" onClick={() => alert("رسالة مميزة")}>
                  تمييز 
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

   
      {openCreate && (
        <div className="rlOverlay" onClick={() => setOpenCreate(false)}>
          <div className="rlModal" onClick={(e) => e.stopPropagation()}>
            <div className="rlModalHead">
              <div className="rlModalTitle">إنشاء بلاغ</div>
              <button className="rlX" type="button" onClick={() => setOpenCreate(false)}>
                ×
              </button>
            </div>

            <form className="rlModalBody" onSubmit={submitCreate}>
              <div className="rlGrid2">
                <label className="rlField">
                  <span>نوع البلاغ</span>
                  <select
                    value={form.type}
                    onChange={(e) => setForm((x) => ({ ...x, type: e.target.value }))}
                  >
                    <option>بلاغ ازدحام</option>
                    <option>بلاغ مشتبه</option>
                    <option>بلاغ عطل كاميرا</option>
                  </select>
                </label>

                <label className="rlField">
                  <span>مستوى الخطورة</span>
                  <select
                    value={form.level}
                    onChange={(e) => setForm((x) => ({ ...x, level: e.target.value }))}
                  >
                    <option>خفيف</option>
                    <option>متوسط</option>
                    <option>عالي</option>
                  </select>
                </label>
              </div>

              <div className="rlGrid2">
                <label className="rlField">
                  <span>الجهة</span>
                  <select
                    value={form.dept}
                    onChange={(e) => setForm((x) => ({ ...x, dept: e.target.value }))}
                  >
                    <option>البلدية</option>
                    <option>الأمن</option>
                    <option>الدعم</option>
                    <option>الإدارة</option>
                  </select>
                </label>

                <label className="rlField">
                  <span>الوقت</span>
                  <input
                    value={form.time}
                    onChange={(e) => setForm((x) => ({ ...x, time: e.target.value }))}
                    placeholder="مثال: 8.00"
                  />
                </label>
              </div>

              <label className="rlField">
                <span>وصف البلاغ</span>
                <input
                  value={form.desc}
                  onChange={(e) => setForm((x) => ({ ...x, desc: e.target.value }))}
                  placeholder="مثال: ازدحام عند بوابة 1"
                  required
                />
              </label>

              <label className="rlField">
                <span>ملاحظات</span>
                <textarea
                  value={form.note}
                  onChange={(e) => setForm((x) => ({ ...x, note: e.target.value }))}
                  placeholder="اكتب ملاحظاتك هنا"
                />
              </label>

              <div className="rlModalActions">
                <button className="rlBtnGhost" type="button" onClick={() => setOpenCreate(false)}>
                  إلغاء
                </button>
                <button className="rlBtn" type="submit">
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