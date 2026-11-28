import { Badge } from '../Badge/Badge';
import styles from './PlantCard.module.css';

export function PlantCard({ plant, onClick }) {
  // Calcolo semplice dello stato
  const lastWateredDate = new Date(plant.lastWatered);
  const now = new Date();
  const diffTime = Math.abs(now - lastWateredDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const needsWater = diffDays >= plant.waterFrequencyDays;
  
  return (
    <div className={styles.card} onClick={() => onClick && onClick(plant)}>
      <div className={styles.imageContainer}>
        <img src={plant.imageUrl} alt={plant.name} className={styles.image} />
        <div className={styles.badgeWrapper}>
          {needsWater ? (
             <Badge status="danger">💧 Ha sete</Badge>
          ) : (
             <Badge status="healthy">✅ Sana</Badge>
          )}
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{plant.name}</h3>
        <p className={styles.subtitle}>{plant.species}</p>
        <p className={styles.details}>
          Annaffiata {diffDays} giorni fa
        </p>
      </div>
    </div>
  );
}
