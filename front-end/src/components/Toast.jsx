import { useEffect } from "react";
import { CircleCheck, Info, OctagonAlert, X } from "lucide-react";

const icons = {
  success: CircleCheck,
  error: OctagonAlert,
  info: Info,
};

export default function Toast({ toast, onClose }) {
  const Icon = icons[toast.type] || Info;

  useEffect(() => {
    const timer = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${toast.type}`} role={toast.type === "error" ? "alert" : "status"}>
      <Icon size={18} />
      <span>{toast.message}</span>
      <button className="toast-close" type="button" aria-label="Dismiss notification" onClick={onClose}>
        <X size={15} />
      </button>
    </div>
  );
}
