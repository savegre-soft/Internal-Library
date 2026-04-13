import "./Modal.css";

/**
 * Modal component for displaying overlay dialogs.
 *
 * @component
 * @param {Object} props - Component props
 * @param {boolean} props.open - Controls visibility of the modal
 * @param {() => void} [props.onClose] - Callback triggered when the modal is closed
 * @param {string} [props.title] - Title displayed in the modal header
 * @param {React.ReactNode} [props.children] - Main content of the modal
 * @param {React.ReactNode} [props.footer] - Footer content (e.g., actions)
 *
 * @returns {JSX.Element | null}
 */
export default function Modal({
  open,
  onClose,
  title,
  children,
  footer
}) {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="modal-header">
            <h3>{title}</h3>
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              ×
            </button>
          </div>
        )}

        <div className="modal-body">
          {children}
        </div>

        {footer && (
          <div className="modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}