import React, { useState } from "react";
import styles from "./Recommendations.module.css";
import { getImageUrl } from "../../utils";
import recommendations from "../../data/recommendations.json";

export const Recommendations = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextRecommendation = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % recommendations.length);
  };

  const prevRecommendation = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? recommendations.length - 1 : prevIndex - 1
    );
  };

  const goToRecommendation = (index) => {
    setCurrentIndex(index);
  };

  const currentRec = recommendations[currentIndex];

  return (
    <section className={styles.container} id="recommendations">
      <h2 className={styles.title}>Testimonials & Recommendations</h2>

      <div className={styles.recommendationCard}>
        <div className={styles.cardContent}>
          <div className={styles.stars}>
            {Array.from({ length: currentRec.rating }).map((_, i) => (
              <span key={i} className={styles.star}>
                ⭐
              </span>
            ))}
          </div>
          <p className={styles.text}>"{currentRec.text}"</p>
          <div className={styles.author}>
            <img
              src={getImageUrl(currentRec.image)}
              alt={currentRec.name}
              className={styles.avatar}
            />
            <div className={styles.authorInfo}>
              <h3 className={styles.authorName}>{currentRec.name}</h3>
              <p className={styles.authorTitle}>{currentRec.title}</p>
              <p className={styles.authorCompany}>{currentRec.company}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          className={styles.navButton}
          onClick={prevRecommendation}
          aria-label="Previous recommendation"
        >
          ←
        </button>

        <div className={styles.dots}>
          {recommendations.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentIndex ? styles.activeDot : ""
              }`}
              onClick={() => goToRecommendation(index)}
              aria-label={`Go to recommendation ${index + 1}`}
            />
          ))}
        </div>

        <button
          className={styles.navButton}
          onClick={nextRecommendation}
          aria-label="Next recommendation"
        >
          →
        </button>
      </div>

      <p className={styles.counter}>
        {currentIndex + 1} / {recommendations.length}
      </p>
    </section>
  );
};
