import { Catalogue } from "./components/catalogue.tsx";
import { catalogue } from "./catalogue.ts";

function App() {
 return (
 <div>
 <h1>Mini-boutique</h1>
 <Catalogue produits={catalogue} />
 </div>
 );
}
export default App;