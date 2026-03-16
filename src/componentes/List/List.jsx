import "./List.css";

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