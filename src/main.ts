import "./style.css";
import {
  prestations,
  getPrestationsActives,
  getNomsPrestations,
  recherchePrestations,
} from "./catalogue";
import type { Prestation } from "./catalogue";

console.log("Toutes les prestations :", prestations);

console.log("Prestations actives :", getPrestationsActives(prestations));

console.log("Noms :", getNomsPrestations());

console.log("Recherche :", recherchePrestations("site"));

// const listePrestations = document.querySelector("#liste-prestations");
// console.log(listePrestations);

// const paragraphe = document.createElement("p");
// paragraphe.textContent = " Référencement local : 390 €";

const listePrestations = document.querySelector("#liste-prestations");

function afficherPrestations(liste: Prestation[]): void {
  if (!listePrestations) return;
  listePrestations.replaceChildren();
  liste.forEach((prestation) => {
    const carte = document.createElement("article");
    carte.className = "carte-prestation";
    const titre = document.createElement("h2");
    titre.textContent = prestation.nom;
    const prix = document.createElement("p");
    prix.textContent = `${prestation.prix} €`;
    const disponibilite = document.createElement("p");
    disponibilite.textContent = prestation.active
      ? "Disponible"
      : "Indisponible";
    disponibilite.className = prestation.active ? "disponible" : "indisponible";

    carte.appendChild(titre);
    carte.appendChild(prix);
    carte.appendChild(disponibilite);
    listePrestations.appendChild(carte);
  });
}
afficherPrestations(prestations);

const filtreCategorie =
  document.querySelector<HTMLSelectElement>("#filtre-categorie");
filtreCategorie?.addEventListener("change", () => {
  const categorieChoisie = filtreCategorie.value;
  const ordreChoisi = triPrix?.value ?? "defaut";
  const resultat = prestations.filter(
    (prestation) =>
      categorieChoisie === "toutes" ||
      prestation.categorie === categorieChoisie,
  );
  if (ordreChoisi === "croissant") {
    resultat.sort((a, b) => a.prix - b.prix);
  } else if (ordreChoisi === "decroissant") {
    resultat.sort((a, b) => b.prix - a.prix);
  }
  afficherPrestations(resultat);
});

const triPrix = document.querySelector<HTMLSelectElement>("#tri-prix");
console.log(triPrix);

triPrix?.addEventListener("change", () => {
  const ordreChoisi = triPrix.value;
  const categorieChoisie = filtreCategorie?.value ?? "toutes";
  const prestationsFiltrees = prestations.filter(
    (prestation) =>
      categorieChoisie === "toutes" ||
      prestation.categorie === categorieChoisie,
  );
  if (ordreChoisi === "croissant") {
    const prestationsTriees = [...prestationsFiltrees].sort(
      (a, b) => a.prix - b.prix,
    );
    afficherPrestations(prestationsTriees);
  } else if (ordreChoisi === "decroissant") {
    const prestationsTriees = [...prestationsFiltrees].sort(
      (a, b) => b.prix - a.prix,
    );
    afficherPrestations(prestationsTriees);
  } else {
    afficherPrestations(prestationsFiltrees);
  }
});

function mettreAJourCatalogue(): void {
  const categorieChoisie = filtreCategorie?.value ?? "toutes";
  const ordreChoisi = triPrix?.value ?? "defaut";
  console.log(categorieChoisie, ordreChoisi);
}
