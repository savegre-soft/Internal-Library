import "./Avatar.css";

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