import "./Banner.css";

/**
 * @typedef {"info" | "success" | "warning" | "danger"} BannerVariant
 */

/**
 * Banner component for displaying contextual messages or alerts.
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Content inside the banner
 * @param {BannerVariant} [props.variant="info"] - Visual style of the banner
 * @param {boolean} [props.dismissible=false] - Whether the banner can be closed
 * @param {() => void} [props.onClose] - Callback triggered when the close button is clicked
 *
 * @returns {JSX.Element}
 */
export default function Banner({
  children,
  variant = "info",
  dismissible = false,
  onClose
}) {

  const variants = {
    info: "banner-info",
    success: "banner-success",
    warning: "banner-warning",
    danger: "banner-danger"
  };

  const variantClass = variants[variant] || variants.info;

  return (
    <div className={`banner ${variantClass}`}>
      <div className="banner-content">
        {children}
      </div>

      {dismissible && (
        <button
          className="banner-close"
          onClick={onClose}
          aria-label="Close banner"
        >
          ×
        </button>
      )}
    </div>
  );
}