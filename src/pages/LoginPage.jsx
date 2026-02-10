import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import login from "../assets/login.png";
import "../styles/login.css";

const ALLOWED_EMAIL = "user@gov.sa";
const ALLOWED_PASSWORD = "Roya@123";

function EyeIcon({ open }) {
  
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 5c5.5 0 9.7 4.4 10.9 6.2.2.3.2.8 0 1.1C21.7 14.6 17.5 19 12 19S2.3 14.6 1.1 12.3a1.1 1.1 0 0 1 0-1.1C2.3 9.4 6.5 5 12 5Zm0 2C7.8 7 4.3 10.2 3.2 11.8 4.3 13.4 7.8 17 12 17s7.7-3.6 8.8-5.2C19.7 10.2 16.2 7 12 7Zm0 1.8A3.2 3.2 0 1 1 12 15a3.2 3.2 0 0 1 0-6.4Zm0 2A1.2 1.2 0 1 0 12 13a1.2 1.2 0 0 0 0-2.4Z"
        fill="currentColor"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.3 4.7a1 1 0 0 1 1.4 0l15.6 15.6a1 1 0 1 1-1.4 1.4l-2.2-2.2A11.8 11.8 0 0 1 12 19C6.5 19 2.3 14.6 1.1 12.3a1.1 1.1 0 0 1 0-1.1A17.5 17.5 0 0 1 6 6.7L3.3 4.7Zm4.2 4.2A15.3 15.3 0 0 0 3.2 11.8C4.3 13.4 7.8 17 12 17c1.1 0 2.2-.3 3.2-.7l-2-2a3.2 3.2 0 0 1-4.4-4.4l-1.3-1.3ZM12 7c4.2 0 7.7 3.2 8.8 4.8-.4.6-1.1 1.4-2 2.2a1 1 0 0 0 1.3 1.5c1.2-1 2.1-2.1 2.7-3.2.2-.3.2-.8 0-1.1C21.7 9.4 17.5 5 12 5c-1.4 0-2.7.3-4 .7a1 1 0 1 0 .7 1.9C9.7 7.2 10.8 7 12 7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const isEmailValid = useMemo(
    () => email.includes("@") && email.includes("."),
    [email]
  );
  const canSubmit = email.trim() && password.trim();

  function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    if (!isEmailValid) {
      setStatus({ type: "error", msg: "فضلاً أدخل بريد إلكتروني صحيح." });
      return;
    }

    if (
      email.trim().toLowerCase() === ALLOWED_EMAIL &&
      password === ALLOWED_PASSWORD
    ) {
      sessionStorage.setItem("roya_auth", "1");
      navigate("/home", { replace: true });
      return;
    }

    setStatus({ type: "error", msg: "بيانات الدخول غير صحيحة." });
  }

  return (
    <div className="lg" dir="rtl">
   
      <div className="lgLeft">
       
        <div className="lgCard">
          <div className="lgBrand">رؤيا</div>
          <div className="lgHello">مرحبًا بك</div>
          <div className="lgSub">من فضلك أدخل البيانات لتسجيل الدخول</div>

          <form className="lgForm" onSubmit={handleSubmit}>
            <div className="lgField">
              <label className="lgLabel">البريد الإلكتروني</label>
              <input
                className="lgInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@gov.sa"
                autoComplete="username"
              />
            </div>

            <div className="lgField">
              <label className="lgLabel">كلمة المرور</label>

              <div className="lgPassWrap">
                <input
                  className="lgInput"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="lgEye"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                >
                  <EyeIcon open={showPass} />
                </button>
              </div>
            </div>

            <div className="lgRow">
              <button
                type="button"
                className="lgSupport"onClick={() => setStatus({ type: "info", msg: "تواصل مع الدعم." })}
              >
                الدعم
              </button>
            </div>

            {status.msg ? (
              <div
                className={`lgAlert ${
                  status.type === "success"
                    ? "ok"
                    : status.type === "info"
                    ? "info"
                    : "bad"
                }`}
              >
                {status.msg}
              </div>
            ) : null}

            <button className="lgSubmit" type="submit" disabled={!canSubmit}>
              تسجيل الدخول
            </button>
          </form>
        </div>
      </div>

    
      <div className="lgRight" aria-hidden="true">
        <img src={login} alt="" className="lgImg" />
        <div className="lgImgOverlay" />
      </div>
    </div>
  );
}