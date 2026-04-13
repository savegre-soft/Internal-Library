import "./Badge.css";

/**
 * @typedef {"primary" | "secondary" | "success" | "warning" | "danger"} BadgeVariant
 */

/**
 * @typedef {"sm" | "md" | "lg"} BadgeSize
 */

/**
 * Badge component for displaying status, labels or counts.
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Content inside the badge
 * @param {BadgeVariant} [props.variant="primary"] - Visual style of the badge
 * @param {BadgeSize} [props.size="md"] - Size of the badge
 *
 * @returns {JSX.Element}
 */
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