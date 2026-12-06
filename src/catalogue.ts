import { recherchePrestations } from "../app.js";

export type CategoriePrestation = "creation" | "seo" | "maintenance";

export interface Prestation {
  id: number;
  nom: string;
  categorie: CategoriePrestation;
  prix: number;
  active: boolean;
}

const nomsCategories: Record<CategoriePrestation, string> = {
  creation: "Création",
  seo: "SEO",
  maintenance: "Maintenance",
};

const formatPrix = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function rechercherPrestations(
  prestations: readonly Prestation[],
  recherche: string,
  categorie = "",
): Prestation[] {
  const terme = recherche.trim().toLowerCase();
  const correspondancesParNom = new Set(
    recherchePrestations(terme, prestations),
  );

  return prestations.filter(
    (prestation) =>
      (!categorie || prestation.categorie === categorie) &&
      (!terme ||
        correspondancesParNom.has(prestation) ||
        [
          prestation.categorie,
          nomsCategories[prestation.categorie],
          formatPrix.format(prestation.prix),
        ].some((champ) => champ.toLowerCase().includes(terme))),
  );
}

export function afficherPrestations(
  conteneur: HTMLElement,
  prestations: readonly Prestation[],
): void {
  if (prestations.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent =
      "Aucune prestation ne correspond aux critères sélectionnés.";
    conteneur.replaceChildren(message);
    return;
  }

  const tableau = document.createElement("table");
  tableau.className = "catalogue-table";

  const entete = document.createElement("thead");
  entete.innerHTML = `
    <tr>
      <th scope="col">Prestation</th>
      <th scope="col">Catégorie</th>
      <th scope="col">Prix</th>
    </tr>
  `;
  tableau.append(entete);

  const corps = document.createElement("tbody");
  for (const prestation of prestations) {
    const ligne = document.createElement("tr");
    const nom = document.createElement("th");
    nom.scope = "row";
    nom.textContent = prestation.nom;

    const categorie = document.createElement("td");
    categorie.textContent = nomsCategories[prestation.categorie];

    const prix = document.createElement("td");
    prix.className = "catalogue-price";
    prix.textContent = formatPrix.format(prestation.prix);

    ligne.append(nom, categorie, prix);
    corps.append(ligne);
  }

  tableau.append(corps);
  conteneur.replaceChildren(tableau);
}
