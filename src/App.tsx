import { CarteProduit } from "./components/carteProduit.tsx";
import { catalogue } from "./catalogue.ts";

function App() {
 return (
 <div>
 <h1>Mini-boutique</h1>
 <CarteProduit produit={catalogue[0]} />
 </div>
 );
}
export default App;