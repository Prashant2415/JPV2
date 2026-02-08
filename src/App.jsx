import { useEffect, useState } from "react";
import "./styles/global.css";
import "./styles/theme.css";
import ThemeToggle from "./components/ThemToggle";
import GreetingSection from "./sections/GreetingSection";
import LetterSection from "./sections/LetterSection";
import StorySection from "./sections/StorySection";
import LoveMessageSection from "./sections/LoveMessageSection";
import Loader from "./components/Loader";

function App() {
  const [showLetter, setShowLetter] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // loader duration (2.5s)

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }
  return (
    <div>
      <ThemeToggle />
      <GreetingSection onNext={() => setShowLetter(true)} />
      {showLetter && <LetterSection />}
      <StorySection />
      <LoveMessageSection />
    </div>
  );
}

export default App;
