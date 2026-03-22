import styles from "./Stats.module.css";

export const Stats = () => {
  const stats = [
    {
      id: 1,
      number: "15+",
      label: "Projects Completed",
      icon: "📊"
    },
    {
      id: 2,
      number: "20+",
      label: "Happy Clients",
      icon: "😊"
    },
    {
      id: 3,
      number: "2+",
      label: "Years of Experience",
      icon: "⏳"
    }
  ];

  return (
    <section className={styles.statsContainer}>
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.id} className={styles.statCard}>
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statNumber}>{stat.number}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
