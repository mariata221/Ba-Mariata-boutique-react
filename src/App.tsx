import { useState } from "react";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Panier } from "./components/panier.tsx";


import { catalogue } from "./catalogue.ts";

import { Catalogue } from "./components/catalogue.tsx";
import { Entete } from "./components/Entete.tsx";


function App() {
    const [panier, setPanier] = useState<LignePanier[]>([]);
 function ajouter(produit: Produit): void {
 setPanier(ajouterAuPanier(panier, produit));
 }
 function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}
 return (

 <>
 <Entete nombreArticles={nombreArticles(panier)} />
 <main className="page">
 <section>
 <Catalogue produits={catalogue} onAjouter={ajouter} />
 </section>
 <aside className="panier">
 <Panier lignes={panier} onRetirer={retirer} />
 </aside>
 </main>
</>
);
}

export default App; 



