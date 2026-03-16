import "./Card.css";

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
          <img src={image} alt={title} />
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