/** @typedef {'creation' | 'seo' | 'maintenance'} CategoriePrestation */
/** @typedef {{ id: number, nom: string, categorie: CategoriePrestation, prix: number, active: boolean }} Prestation */

/** @type {Prestation[]} */
export const prestations = [
  {
    id: 1,
    nom: "Site vitrine",
    categorie: "creation",
    prix: 890,
    active: true,
  },
  {
    id: 2,
    nom: "Referencement local",
    categorie: "seo",
    prix: 390,
    active: true,
  },
  {
    id: 3,
    nom: "Maintenance web",
    categorie: "maintenance",
    prix: 60,
    active: false,
  },
  {
    id: 4,
    nom: "Reservation en ligne",
    categorie: "creation",
    prix: 1400,
    active: true,
  },
];

/** @returns {Prestation[]} */
export function getPrestationsActives() {
  return prestations.filter((prestation) => prestation.active);
}

/** @returns {string[]} */
export function getNomsPrestations() {
  return prestations.map((prestation) => prestation.nom);
}

/**
 * @param {string} texteRecherche
 * @param {ReadonlyArray<Prestation>} [prestationsARechercher=prestations]
 * @returns {Prestation[]}
 */
export function recherchePrestations(
  texteRecherche,
  prestationsARechercher = prestations,
) {
  const terme = texteRecherche.trim().toLowerCase();
  return prestationsARechercher.filter((prestation) =>
    prestation.nom.toLowerCase().includes(terme),
  );
}
