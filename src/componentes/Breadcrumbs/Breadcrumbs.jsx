import "./Breadcrumbs.css";

export default function Breadcrumbs({ items = [], separator = "/" }) {
  return (
    <nav className="breadcrumbs">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={index} className="breadcrumb-item">
            {!isLast ? (
              <>
                <a href={item.href}>{item.label}</a>
                <span className="breadcrumb-separator">
                  {separator}
                </span>
              </>
            ) : (
              <span className="breadcrumb-current">
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}