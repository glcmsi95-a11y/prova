import { useState, useEffect } from 'react';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { PlantDetail } from './components/PlantDetail/PlantDetail';
import { AddPlantForm } from './components/AddPlantForm/AddPlantForm';
import { mockPlants } from './mocks/plants';

function App() {
  const [plants, setPlants] = useState(() => {
    const saved = localStorage.getItem('plantOrganizer_plants');
    if (saved) return JSON.parse(saved);
    return mockPlants;
  });
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [isAddingPlant, setIsAddingPlant] = useState(false);

  useEffect(() => {
    localStorage.setItem('plantOrganizer_plants', JSON.stringify(plants));
  }, [plants]);

  const selectedPlant = plants.find(p => p.id === selectedPlantId);

  const handleWater = (id) => {
    setPlants(currentPlants => 
      currentPlants.map(plant => 
        plant.id === id 
          ? { ...plant, lastWatered: new Date().toISOString() } 
          : plant
      )
    );
  };

  const handleAddPlant = (newPlant) => {
    setPlants(prev => [...prev, newPlant]);
    setIsAddingPlant(false);
  };

  return (
    <>
      <Dashboard 
        plants={plants} 
        onPlantClick={(plant) => setSelectedPlantId(plant.id)} 
        onAddClick={() => setIsAddingPlant(true)}
      />
      
      {selectedPlant && (
        <PlantDetail 
          plant={selectedPlant} 
          onClose={() => setSelectedPlantId(null)} 
          onWater={handleWater}
        />
      )}

      {isAddingPlant && (
        <AddPlantForm 
          onClose={() => setIsAddingPlant(false)} 
          onAdd={handleAddPlant} 
        />
      )}
    </>
  );
}

export default App;
