import { Header } from '../../components/Header/Header';
import { PlantCard } from '../../components/PlantCard/PlantCard';
import { Button } from '../../components/Button/Button';
import styles from './Dashboard.module.css';

export function Dashboard({ plants, onPlantClick, onAddClick }) {
  // Calcolo delle urgenze (piante da bagnare oggi o già scadute)
  const urgentPlants = plants.filter(plant => {
    const diffTime = Math.abs(new Date() - new Date(plant.lastWatered));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= plant.waterFrequencyDays;
  });

  return (
    <div className={styles.dashboard}>
      <Header />
      <main className={styles.main}>
        
        <div className={styles.topActions}>
          <h2 className={styles.sectionTitle}>La Mia Giungla ({plants.length})</h2>
          <Button onClick={onAddClick}>+ Aggiungi Pianta</Button>
        </div>

        {urgentPlants.length > 0 && (
          <section className={styles.sectionUrgent}>
            <h3 className={styles.subTitle}>⚠️ Azioni Urgenti</h3>
            <div className={styles.grid}>
              {urgentPlants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} onClick={onPlantClick} />
              ))}
            </div>
          </section>
        )}

        <section className={styles.section}>
          <div className={styles.grid}>
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} onClick={onPlantClick} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
