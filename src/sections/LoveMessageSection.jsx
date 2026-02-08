import { motion } from "framer-motion";
import { useState } from "react";
import "../App.css"
import US from "/US.png"
export default function LoveMessageSection() {
    const noMessages = [
        "Are you sure? 😢",
        "Really sure? 🥺",
        "Think again… 💔",
        "Last chance! 😭",
        "Okay… I give up 😌"
    ];

    const [noCount, setNoCount] = useState(0);
    const [yesClicked, setYesClicked] = useState(false);

    const handleNoClick = () => {
        if (noCount < 5) {
            setNoCount((prev) => prev + 1);
        }
    };

    return (
        <section>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: "center" }}
            >
                {!yesClicked ? (
                    <>
                        <h1 className="fontStyle">Will you be my Valentine? ❤️</h1>
                        <p className="fontStyle">
                           Just a day, a smile, and maybe the start of something special 💖
                        </p>

                        <div
                            style={{
                                marginTop: "2rem",
                                display: "flex",
                                gap: "1.5rem",
                                justifyContent: "center"
                            }}
                        >
                            {/* YES BUTTON */}
                            <motion.button
                                onClick={() => setYesClicked(true)}
                                animate={{ scale: 1 + noCount * 0.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                style={{
                                    padding: "0.8rem 2rem",
                                    fontSize: "1rem",
                                    cursor: "pointer",
                                    background: "linear-gradient(135deg, rgb(255, 77, 109), rgb(255, 122, 162))",
                                    color: "rgb(255, 255, 255)",
                                    cursor: "pointer",
                                    boxShadow: "rgba(255, 77, 109, 0.4) 0px 10px 25px;",
                                    borderRadius: "30px",
                                    border: "none",
                                    fontFamily: "Lovers Quarrel, cursive",
                                    fontWeight: "400"
                                }}
                            >
                                Yes ❤️
                            </motion.button>

                            {/* NO BUTTON (hidden after 5 clicks) */}
                            {noCount < 5 && (
                                <motion.button
                                    onClick={handleNoClick}
                                    whileHover={{ scale: 1.05 }}
                                    style={{
                                        padding: "0.8rem 2rem",
                                        fontSize: "1rem",
                                        cursor: "pointer",
                                        background: "gray",
                                        color: "rgb(255, 255, 255)",
                                        cursor: "pointer",
                                        boxShadow: "rgba(255, 77, 109, 0.4) 0px 10px 25px;",
                                        borderRadius: "30px",
                                        border: "none",
                                        fontFamily: "Lovers Quarrel, cursive",
                                        fontWeight: "400"
                                    }}
                                >
                                    {noMessages[noCount]}
                                </motion.button>
                            )}
                        </div>
                    </>
                ) : (
                    <motion.h2
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <img className="valentine-img" src={US} alt="US" />
                    </motion.h2>
                )}
            </motion.div>
        </section>
    );
}
