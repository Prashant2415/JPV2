import { motion } from "framer-motion";
import Button from "../components/Button";

export default function GreetingSection({ onNext }) {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{ textAlign: "center" }}
      >
        <h1 className="fontStyle">Happy Valentine’s Week, My Favorite Doctor ❤️</h1>
        <p className="fontStyle">
          In a world full of chaos, you became my calm,
          my safest place, and my favorite heartbeat.
        </p>

        <Button className="fontStyle" text="View Your Letter 💌" onClick={onNext} />
      </motion.div>
    </section>
  );
}
