import "./Avatar.css";

/**
 * @typedef {"sm" | "md" | "lg"} AvatarSize
 */

/**
 * Avatar component for displaying a user image or initials fallback.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.src] - Image source URL
 * @param {string} [props.alt="avatar"] - Alt text for the image
 * @param {string} [props.name=""] - User name used to generate initials
 * @param {AvatarSize} [props.size="md"] - Size of the avatar
 *
 * @returns {JSX.Element}
 */
export default function Avatar({
  src,
  alt = "avatar",
  name = "",
  size = "md"
}) {

  const sizes = {
    sm: "avatar-sm",
    md: "avatar-md",
    lg: "avatar-lg"
  };

  /**
   * Generates initials from the provided name
   * @type {string}
   */
  const initials = name
    ? name
        .split(" ")
        .map(n => n[0])
        .join("")
        .toUpperCase()
    : "?";

  return (
    <div className={`avatar ${sizes[size]}`}>
      {src ? (
        <img src={src} alt={alt} />
      ) : (
        <span className="avatar-initials">{initials}</span>
      )}
    </div>
  );
}