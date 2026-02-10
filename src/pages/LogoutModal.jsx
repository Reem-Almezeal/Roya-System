import "../styles/logout-modal.css";

export default function LogoutModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div className="loOverlay" onClick={onClose}>
      <div className="loModal" onClick={(e) => e.stopPropagation()} dir="rtl">
        <div className="loTitle">هل تود القيام بتسجيل الخروج من الحساب</div>

        <div className="loActions">
          <button className="loBtn loDanger" type="button" onClick={onConfirm}>
            تسجيل خروج
          </button>

          <button className="loBtn loCancel" type="button" onClick={onClose}>
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}