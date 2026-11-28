export const mockPlants = [
  {
    id: "1",
    name: "Monstera Deliciosa",
    nickname: "Morbida",
    species: "Monstera",
    waterFrequencyDays: 7,
    lastWatered: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), // 6 giorni fa
    imageUrl: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400&h=400",
    light: "Indiretta brillante",
    notes: "Ama l'umidità. Pulire le foglie ogni mese."
  },
  {
    id: "2",
    name: "Pothos",
    nickname: "Liana",
    species: "Epipremnum aureum",
    waterFrequencyDays: 10,
    lastWatered: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 giorni fa
    imageUrl: "https://images.unsplash.com/photo-1598539962295-aee7c5938f32?auto=format&fit=crop&q=80&w=400&h=400",
    light: "Bassa - Media",
    notes: "Cresce molto velocemente. Facile da taleare."
  },
  {
    id: "3",
    name: "Ficus Lyrata",
    nickname: "Figaro",
    species: "Ficus",
    waterFrequencyDays: 14,
    lastWatered: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 giorni fa (in ritardo!)
    imageUrl: "https://images.unsplash.com/photo-1603505299092-23c28b48f6c5?auto=format&fit=crop&q=80&w=400&h=400",
    light: "Diretta",
    notes: "Non ama gli spostamenti. Sensibile alle correnti d'aria."
  }
];
