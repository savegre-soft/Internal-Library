import "./Breadcrumbs.css";

/**
 * @typedef {Object} BreadcrumbItem
 * @property {string} label - Text displayed for the breadcrumb
 * @property {string} href - URL for navigation (not used in the last item)
 */

/**
 * Breadcrumbs component for displaying navigation hierarchy.
 *
 * @component
 * @param {Object} props - Component props
 * @param {BreadcrumbItem[]} [props.items=[]] - List of breadcrumb items
 * @param {React.ReactNode} [props.separator="/"] - Separator between items
 *
 * @returns {JSX.Element}
 */
export default function Breadcrumbs({ items = [], separator = "/" }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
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
              <span
                className="breadcrumb-current"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}