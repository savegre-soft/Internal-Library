import "./Banner.css";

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

  return (
    <div className={`banner ${variants[variant]}`}>
      <div className="banner-content">
        {children}
      </div>

      {dismissible && (
        <button className="banner-close" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
}