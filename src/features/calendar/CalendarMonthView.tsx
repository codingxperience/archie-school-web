import type { EventItem } from "@/lib/content/types";
import { formatDateMonthDay } from "@/lib/utils/date";
import styles from "./CalendarMonthView.module.css";

interface CalendarMonthViewProps {
  events: EventItem[];
}

export function CalendarMonthView({ events }: CalendarMonthViewProps) {
  const sorted = [...events].sort((a, b) => a.dateISO.localeCompare(b.dateISO));

  return (
    <div className={styles.tableWrap} aria-label="School calendar">
      <table className={styles.table}>
        <caption className="visually-hidden">Upcoming school events</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Category</th>
            <th scope="col">Activity</th>
            <th scope="col">Summary</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((event) => (
            <tr key={event.id}>
              <td>{formatDateMonthDay(event.dateISO)}</td>
              <td>{event.category}</td>
              <td>{event.title}</td>
              <td>{event.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
