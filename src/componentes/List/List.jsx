import "./List.css";

/**
 * List component for rendering collections of items.
 *
 * @template T
 * @component
 * @param {Object} props - Component props
 * @param {T[]} [props.items=[]] - Array of items to render
 * @param {(item: T, index: number) => React.ReactNode} [props.renderItem] - Custom render function for each item
 * @param {boolean} [props.bordered=false] - Whether to show borders between items
 *
 * @returns {JSX.Element}
 */
export default function List({
  items = [],
  renderItem,
  bordered = false
}) {
  return (
    <ul className={`list ${bordered ? "list-bordered" : ""}`}>
      {items.map((item, index) => (
        <li key={index} className="list-item">
          {renderItem ? renderItem(item, index) : item}
        </li>
      ))}
    </ul>
  );
}