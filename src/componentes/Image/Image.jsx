import { useState } from "react";
import "./Image.css";

/**
 * Image component with fallback support and optional styling.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} props.src - Image source URL
 * @param {string} [props.alt=""] - Alternative text for accessibility
 * @param {string} [props.fallback] - Fallback image URL if the main source fails
 * @param {number | string} [props.width] - Image width (px or %)
 * @param {number | string} [props.height] - Image height (px or %)
 * @param {boolean} [props.rounded=false] - Whether the image has rounded borders
 *
 * @returns {JSX.Element}
 */
export default function Image({
  src,
  alt = "",
  fallback,
  width,
  height,
  rounded = false
}) {
  const [error, setError] = useState(false);

  /**
   * Handles image load error and activates fallback
   */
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