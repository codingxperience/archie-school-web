import styles from "./SnapshotPanel.module.css";

const timeline = [
  { time: "07:45", activity: "Morning Welcome", detail: "Check-in, routines, classroom settling." },
  { time: "09:00", activity: "Literacy Block", detail: "Phonics, reading circles, guided support." },
  { time: "11:00", activity: "Guided Play", detail: "Structured exploration with learning goals." },
  { time: "13:30", activity: "Outdoor Discovery", detail: "Movement, teamwork, supervised activity." }
];

export function SnapshotPanel() {
  return (
    <aside className={styles.panel} aria-label="School day snapshot">
      <h2>School Day Snapshot</h2>
      <ul>
        {timeline.map((item) => (
          <li key={item.time} className={styles.item}>
            <p className={styles.time}>{item.time}</p>
            <div>
              <p className={styles.activity}>{item.activity}</p>
              <p className={styles.detail}>{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
