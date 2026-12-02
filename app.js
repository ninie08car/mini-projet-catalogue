/** @typedef {'creation' | 'seo' | 'maintenance'} CategoriePrestation */
/** @typedef {{ id: number, nom: string, categorie: CategoriePrestation, prix: number }} Prestation */

/** @type {Prestation[]} */
export const prestations = [
  { id: 1, nom: "Site vitrine", categorie: "creation", prix: 890 },
  { id: 2, nom: "Referencement local", categorie: "seo", prix: 390 },
  { id: 3, nom: "Maintenance web", categorie: "maintenance", prix: 60 },
  { id: 4, nom: "Reservation en ligne", categorie: "creation", prix: 1400 },
];
