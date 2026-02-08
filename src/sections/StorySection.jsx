import { motion } from "framer-motion";
import "../styles/global.css"
const stories = [
  "When I first saw you on the mountain top, the world paused for a moment.",
  "When we officially met for the first time, it felt familiar and meant to be.",
  "On 31st December, We celebrated our first New Year Together",
  "And on 24th February, another surprise — another forever memory."
];

export default function StorySection() {
  return (
    <section>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
        <h2 className="fontStyle">Our Story 🌙</h2><br />
        <div className="story-content">
        {stories.map((text, i) => (
        <motion.p
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3 }}
            className={`story-item fontStyle ${i % 2 === 0 ? "left" : "right"}`}
        >
            {text}
        </motion.p>
        ))}
        </div>
      </div>
    </section>
  );
}
