import { useCart } from '../context/CartContext';

function Toast() {
  const { toast, clearToast } = useCart();

  if (!toast) return null;

  return (
    <div className={`toast ${toast.type}`} role="status" aria-live="polite">
      <span>{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={clearToast}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
