import { useState } from 'react';
import { Button } from '../Button/Button';
import styles from './AddPlantForm.module.css';

export function AddPlantForm({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    waterFrequencyDays: 7,
    light: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    onAdd({
      id: Date.now().toString(),
      ...formData,
      lastWatered: new Date().toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1485900283711-fd5a71421f4a?auto=format&fit=crop&q=80&w=400&h=400' // Immagine default premium
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'waterFrequencyDays' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        <h2 className={styles.title}>Aggiungi Nuova Pianta</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Nome / Soprannome *</label>
            <input name="name" value={formData.name} onChange={handleChange} required placeholder="Es. Liana" />
          </div>
          <div className={styles.field}>
            <label>Specie</label>
            <input name="species" value={formData.species} onChange={handleChange} placeholder="Es. Monstera" />
          </div>
          <div className={styles.field}>
            <label>Ogni quanti giorni va annaffiata?</label>
            <input type="number" min="1" name="waterFrequencyDays" value={formData.waterFrequencyDays} onChange={handleChange} />
          </div>
          <div className={styles.field}>
            <label>Necessità di luce</label>
            <input name="light" value={formData.light} onChange={handleChange} placeholder="Es. Indiretta brillante" />
          </div>
          <div className={styles.field}>
            <label>Note aggiuntive</label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3"></textarea>
          </div>
          <div className={styles.actions}>
            <Button type="button" variant="ghost" onClick={onClose}>Annulla</Button>
            <Button type="submit" variant="primary">Aggiungi</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
