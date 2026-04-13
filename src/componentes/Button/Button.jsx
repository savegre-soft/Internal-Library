/**
 * Button component for reusable UI actions.
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Content inside the button
 * @param {"primary" | "secondary"} [props.variant="primary"] - Visual style of the button
 * @param {() => void} [props.onClick] - Click event handler
 *
 * @returns {JSX.Element}
 */
export default function Button({ children, variant = "primary", onClick }) {

  const styles = {
    primary: "px-4 py-2 bg-blue-600 text-white rounded",
    secondary: "px-4 py-2 bg-gray-200 text-black rounded"
  }

  return (
    <button
      className={styles[variant]}
      onClick={onClick}
    >
      {children}
    </button>
  )
}