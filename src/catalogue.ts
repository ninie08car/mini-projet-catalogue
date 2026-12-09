type Categorie = "creation" | "seo" | "maintenance";

export interface Prestation {
  id: number;
  nom: string;
  categorie: Categorie;
  prix: number;
  active: boolean;
}

export const prestations: Prestation[] = [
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

// export function getPrestationsActives() {
//   return prestations.filter((prestation) => prestation.active);
// }

export function getPrestationsActives(liste: Prestation[]): Prestation[] {
  return liste.filter((prestation) => prestation.active);
}

export function getNomsPrestations() {
  return prestations.map((prestation) => prestation.nom);
}

export function recherchePrestations(
  texteRecherche: string,
  prestationsARechercher: Prestation[] = prestations,
): Prestation[] {
  const terme = texteRecherche.trim().toLowerCase();
  return prestationsARechercher.filter((prestation) =>
    prestation.nom.toLowerCase().includes(terme),
  );
}
