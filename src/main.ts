import './style.css'
import { prestations } from '../app.js'
import { afficherPrestations, rechercherPrestations } from './catalogue.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <main class="catalogue">
    <header class="catalogue-header">
      <p class="eyebrow">Berjou Digital</p>
      <h1>Nos prestations</h1>
      <p class="subtitle">Découvrez nos services et leurs tarifs.</p>
    </header>
    <div class="catalogue-filters">
      <div class="filter-field">
        <label for="recherche">Rechercher une prestation</label>
        <input
          id="recherche"
          type="search"
          placeholder="Nom, catégorie ou prix"
          autocomplete="off"
        />
      </div>
      <div class="filter-field">
        <label for="categorie">Filtrer par catégorie</label>
        <select id="categorie">
          <option value="">Toutes les catégories</option>
          <option value="creation">Création</option>
          <option value="seo">SEO</option>
          <option value="maintenance">Maintenance</option>
        </select>
      </div>
    </div>
    <p id="nombre-prestations" class="result-count" role="status" aria-atomic="true"></p>
    <div id="prestations" class="catalogue-content"></div>
  </main>
`

const conteneurPrestations = document.querySelector<HTMLElement>('#prestations')
const champRecherche = document.querySelector<HTMLInputElement>('#recherche')
const selectCategorie = document.querySelector<HTMLSelectElement>('#categorie')
const compteurPrestations = document.querySelector<HTMLElement>('#nombre-prestations')
if (!conteneurPrestations || !champRecherche || !selectCategorie || !compteurPrestations) {
  throw new Error('Les éléments du catalogue sont introuvables.')
}

const catalogue = conteneurPrestations
const recherche = champRecherche
const categorie = selectCategorie
const compteur = compteurPrestations

function mettreAJourPrestations(): void {
  const resultats = rechercherPrestations(prestations, recherche.value, categorie.value)
  const pluriel = resultats.length === 1 ? '' : 's'
  compteur.textContent = `${resultats.length} prestation${pluriel} affichée${pluriel}`
  afficherPrestations(catalogue, resultats)
}

recherche.addEventListener('input', mettreAJourPrestations)
categorie.addEventListener('change', mettreAJourPrestations)
mettreAJourPrestations()
