import { useEffect, useState } from "react";
import "./App.css";

import {
  getKategoriak,
  getReceptek,
  getReceptekKategoriaval
} from "./services/api";

import KategoriaSelect from "./components/KategoriaSelect";
import ReceptTabla from "./components/ReceptTabla";
import ReceptReszlet from "./components/ReceptReszlet";

function App() {
  const [kategoriak, setKategoriak] = useState([]);
  const [receptek, setReceptek] = useState([]);
  const [kivalasztott, setKivalasztott] = useState(null);

  useEffect(() => {
    getKategoriak().then(setKategoriak);
    getReceptek().then(setReceptek);
  }, []);

  function handleSzures(katId) {
    setKivalasztott(null);

    if (katId === "") {
      getReceptek().then(setReceptek);
    } else {
      getReceptekKategoriaval(katId).then(setReceptek);
    }
  }

  return (
    <div className="container">
      <h1>Receptkönyv</h1>

      <KategoriaSelect
        kategoriak={kategoriak}
        onChange={handleSzures}
      />

      <ReceptTabla
        receptek={receptek}
        onSelect={setKivalasztott}
      />

      <ReceptReszlet recept={kivalasztott} />
    </div>
  );
}

export default App;