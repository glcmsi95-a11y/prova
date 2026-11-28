import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import styles from './PlantDetail.module.css';

export function PlantDetail({ plant, onClose, onWater }) {
  if (!plant) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        <div className={styles.imageContainer}>
          <img src={plant.imageUrl} alt={plant.name} className={styles.image} />
        </div>
        <div className={styles.content}>
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>{plant.name}</h2>
              <p className={styles.subtitle}>{plant.species}</p>
            </div>
            <Badge status="default">Ogni {plant.waterFrequencyDays} gg</Badge>
          </div>
          
          <div className={styles.infoGroup}>
            <h4 className={styles.infoLabel}>Luce</h4>
            <p className={styles.infoValue}>{plant.light}</p>
          </div>
          
          <div className={styles.infoGroup}>
            <h4 className={styles.infoLabel}>Note</h4>
            <p className={styles.infoValue}>{plant.notes}</p>
          </div>
          
          <div className={styles.actions}>
            <Button variant="primary" fullWidth onClick={() => onWater(plant.id)}>
              💧 Annaffia Ora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
