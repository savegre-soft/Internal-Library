import "./Card.css";

/**
 * Card component for displaying structured content in a container.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.title] - Title displayed in the card header
 * @param {React.ReactNode} [props.children] - Main content of the card
 * @param {React.ReactNode} [props.footer] - Footer content of the card
 * @param {string} [props.image] - Image URL displayed at the top of the card
 *
 * @returns {JSX.Element}
 */
export default function Card({
  title,
  children,
  footer,
  image
}) {
  return (
    <div className="card">

      {image && (
        <div className="card-image">
          <img src={image} alt={title || "card image"} />
        </div>
      )}

      {title && (
        <div className="card-header">
          <h3>{title}</h3>
        </div>
      )}

      <div className="card-body">
        {children}
      </div>

      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}

    </div>
  );
}