import { useState } from "react";
import "./Image.css";

export default function Image({
  src,
  alt = "",
  fallback,
  width,
  height,
  rounded = false
}) {
  const [error, setError] = useState(false);

  const handleError = () => {
    setError(true);
  };

  return (
    <img
      className={`image ${rounded ? "image-rounded" : ""}`}
      src={error && fallback ? fallback : src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      onError={handleError}
    />
  );
}