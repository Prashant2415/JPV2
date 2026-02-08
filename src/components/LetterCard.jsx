import { motion } from "framer-motion";
import { useState } from "react";

export default function LetterCard() {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      onClick={() => setOpen(true)}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: open ? 180 : 0 }}
      transition={{ duration: 1 }}
      style={{
        background: "var(--card)",
        padding: "6rem",
        border: "1px solid #e91e6338",
        borderRadius: "20px",
        maxWidth: "600px",
        cursor: "pointer",
        textAlign: "center"
      }}
    >
      {!open ? (
        <h2 className="fontStyle">Tap to Open 💖</h2>
      ) : (
        <div style={{ transform: "rotateY(180deg)", width: "10rem" }}>
          <h2 className="fontStyle">Application for a Lifetime of Love</h2>
          <p className="fontStyle" style={{textAlign: "justify"}}>
            Dear Doctor,<br/>
            It felt like just another day—until I saw you at the top of the mountain. In that quiet moment, something changed. I hesitated, admired from afar, and listened when my heart said, now.
            A brief meeting, a shared smile, and suddenly an ordinary day became unforgettable.
            Since then, there’s been a gentle shift within me. When you’re near, everything feels complete; when you’re not, there’s a quiet space only your presence seems to fill. Your smile alone has a way of easing even the heaviest days.
            I just wanted you to know—
            some moments stay with us longer than we expect.
          </p><br/>
          <p><strong className="fontStyle">Yours, with all my love ❤️</strong></p>
        </div>
      )}
    </motion.div>
  );
}
