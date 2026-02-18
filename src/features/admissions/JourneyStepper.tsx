import styles from "./JourneyStepper.module.css";

interface StepItem {
  step: string;
  description: string;
}

interface JourneyStepperProps {
  items: StepItem[];
}

export function JourneyStepper({ items }: JourneyStepperProps) {
  return (
    <ol className={styles.stepper} aria-label="Admissions pathway">
      {items.map((item, index) => (
        <li key={item.step} className={styles.item}>
          <p className={styles.index}>{index + 1}</p>
          <h3>{item.step}</h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
