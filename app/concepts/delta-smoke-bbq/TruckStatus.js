"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

// Indexed by Date#getDay(): 0 = Sunday
const week = [
  { day: "Sunday", where: "Smoking day", time: "Pre-orders only", open: false },
  { day: "Monday", where: "Prep day", time: "Closed", open: false },
  { day: "Tuesday", where: "Courthouse Lawn", time: "11am – 2pm", open: true },
  { day: "Wednesday", where: "Hospital Lunch Rush", time: "11am – 1:30pm", open: true },
  { day: "Thursday", where: "Downtown Square", time: "11am – 2pm", open: true },
  { day: "Friday", where: "Riverfront Brewery Lot", time: "5pm – 9pm", open: true },
  { day: "Saturday", where: "Farmers Market", time: "9am – 1pm", open: true },
];

export default function TruckStatus() {
  // Set after mount so the statically exported page doesn't bake in a day
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  const stop = today === null ? null : week[today];

  return (
    <div className={styles.status}>
      <div className={styles.todayCard}>
        <p className={styles.todayLabel}>Where&apos;s the truck today?</p>
        {stop ? (
          <>
            <p className={styles.todayWhere}>{stop.where}</p>
            <p className={styles.todayTime}>
              {stop.day} · {stop.time}
            </p>
            <span className={stop.open ? styles.live : styles.dark}>
              {stop.open ? "Fired up" : "Not serving"}
            </span>
          </>
        ) : (
          <p className={styles.todayWhere}>Checking the smoker…</p>
        )}
      </div>

      <ul className={styles.weekList}>
        {week.map((d, i) => (
          <li key={d.day} className={i === today ? styles.isToday : ""}>
            <span className={styles.weekDay}>{d.day.slice(0, 3)}</span>
            <span className={styles.weekWhere}>{d.where}</span>
            <span className={styles.weekTime}>{d.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
