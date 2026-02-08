export default function ThemeToggle() {
  const toggleTheme = () => {
    document.body.dataset.theme =
      document.body.dataset.theme === "dark" ? "" : "dark";
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: "var(--accent)",
        border: "none",
        borderRadius: "20px",
        padding: "8px 14px",
        color: "#fff"
      }}
    >
      🌗
    </button>
  );
}
