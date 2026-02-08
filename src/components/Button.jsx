export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="fontStyle"
      style={{
        marginTop: "2rem",
        padding: "12px 26px",
        fontSize: "1rem",
        fontWeight: "600",
        borderRadius: "30px",
        border: "none",
        background: "linear-gradient(135deg, #ff4d6d, #ff7aa2)",
        color: "#fff",
        cursor: "pointer",
        boxShadow: "0 10px 25px rgba(255, 77, 109, 0.4)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.05)";
        e.target.style.boxShadow =
          "0 14px 30px rgba(255, 77, 109, 0.6)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
        e.target.style.boxShadow =
          "0 10px 25px rgba(255, 77, 109, 0.4)";
      }}
    >
      {text}
    </button>
  );
}
