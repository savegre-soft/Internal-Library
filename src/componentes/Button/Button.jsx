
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