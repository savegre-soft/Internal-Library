import "./Badge.css";

export default function Badge({
  children,
  variant = "primary",
  size = "md"
}) {

  const variants = {
    primary: "badge-primary",
    secondary: "badge-secondary",
    success: "badge-success",
    warning: "badge-warning",
    danger: "badge-danger"
  };

  const sizes = {
    sm: "badge-sm",
    md: "badge-md",
    lg: "badge-lg"
  };

  return (
    <span className={`badge ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}