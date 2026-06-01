"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import { UserDataModel } from "./common/UserModel";
import Image from "next/image";

type LandingPageProps = {
  submit: (name: string) => void;
};

const LandingPage: React.FC<LandingPageProps> = ({ submit }) => {
  const [name, setName] = useState<string>("");
  const [viewScore, setViewScore] = useState<boolean>(false); // Initialize to false to show form first
  const [flipClass, setFlipClass] = useState<string>("");
  const [scoreCards, setScoreCards] = useState<UserDataModel[]>([]);
  const [scoreCardLength, setScoreCardLength] = useState<number | null>(null);

  useEffect(() => {
    if (viewScore) {
      getScoreCards();
    }
  }, [viewScore]);

  useEffect(() => {
    const getScoreCardLength = () => {
      const scoreCard = sessionStorage.getItem("scoreCard");
      return scoreCard ? JSON.parse(scoreCard).length : 0;
    };

    setScoreCardLength(getScoreCardLength());
  }, []);

  const handleStart = () => {
    if (name.trim()) {
      submit(name); // Call the submit function with the name
    } else {
      // Optionally handle empty name input case
      alert("Please enter a name.");
    }
  };

  const hasScoreCards =
    scoreCardLength !== null && scoreCardLength > 0;

  const handleViewScore = () => {
    setFlipClass(styles.flip);
    setViewScore(true);
    setTimeout(() => {
      setFlipClass("");
    }, 600); // Duration of the flip animation
  };

  const handleGoBack = () => {
    setFlipClass(styles.flipBack);
    setViewScore(false);
    setTimeout(() => {
      setFlipClass("");
    }, 600); // Duration of the flipBack animation
  };

  const getScoreCards = () => {
    let cards = JSON.parse(sessionStorage.getItem("scoreCard") || "[]");
    cards.sort((a: UserDataModel, b: UserDataModel) => b.score - a.score);
    setScoreCards(cards);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleStart();
    }
  };

  return (
    <main className={`${styles.main} ${viewScore ? styles.mainLeaderboard : ""}`}>
      {!viewScore ? (
        <>
          <div className={styles.description}>
            <div className={styles.title}>
              <Image
                className={styles.logoKbg}
                src="/logo_kbg.jpeg"
                alt="kaun banega gurusikh"
                width={350}
                height={350}
                sizes="(max-width: 768px) 78vw, 280px"
                priority
              />
            </div>
          </div>
          <div className={`${styles.form} ${flipClass}`}>
            <form className={styles.content}>
              <input
                className={styles.input}
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </form>
            <div className={styles.actionContainer}>
              <button
                disabled={name === ""}
                className={styles.glowOnHover}
                type="button"
                onClick={handleStart}
              >
                START
              </button>
              {hasScoreCards && !viewScore ? (
                <div>
                  <button
                    className={`view-score ${flipClass}`}
                    onClick={handleViewScore}
                  >
                    Leaderboard
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </>
      ) : (
        <div className={`${styles.leaderboardView} ${flipClass}`}>
          <div className={styles.leaderboardCard}>
            <Image
              src="/logo_kbg.png"
              height={240}
              width={240}
              alt=""
              aria-hidden
              className={styles.leaderboardLogo}
              sizes="220px"
            />
            <h2 className={styles.leaderboardTitle}>Leaderboard</h2>
            <div className={styles.tableContainer}>
              <table className={styles.leaderboardTable}>
                <thead>
                  <tr>
                    <th>Sr</th>
                    <th>Name</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {scoreCards.length === 0 ? (
                    <tr>
                      <td colSpan={3} className={styles.leaderboardEmpty}>
                        No scores yet. Play a quiz to get on the board!
                      </td>
                    </tr>
                  ) : (
                    scoreCards.map((data: UserDataModel, index: number) => (
                      <tr key={`${data.name}-${index}`}>
                        <td>{index + 1}</td>
                        <td>{data.name}</td>
                        <td>{data.score * 10}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.leaderboardActions}>
            <button
              className={styles.glowOnHover}
              type="button"
              onClick={handleGoBack}
            >
              Go Back
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default LandingPage;
