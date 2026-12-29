# Mini-boutique React

Une petite boutique en ligne avec catalogue, panier, recherche et filtre par catégorie.

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

**Appels à afficherPanier() et afficherCatalogue()**
Atelier 1 : 8 appels à afficherPanier() et 7 à afficherCatalogue(), soit 15 au total. Atelier 2 : 0, car React réaffiche la page automatiquement quand l'état change.

**Fichiers identiques**
types.ts, outils.ts, panier.ts et catalogue.ts, car ils contiennent les données et la logique, sans affichage.

**Avantage et difficulté**
Avantage : l'affichage se met à jour automatiquement.
Difficulté : transmettre les props entre les composants et écrire les bons imports et la difficulté de comprendre certains codes surtout dans React.