import { useState } from "react";

import "./App.css";

import StatusBar from "./components/StatusBar";
import SceneCard from "./components/SceneCard";

import { storyData } from "./data/storyData";

function App() {
  const [cenaAtual, setCenaAtual] = useState("inicio");

  const [status, setStatus] = useState({
    saude: 3,
    financas: 3,
    autenticidade: 3,
  });

  function mudarCena(proximaCena, efeitos) {
    if (efeitos) {
      setStatus((statusAtual) => ({
        saude: Math.max(0, Math.min(3, statusAtual.saude + (efeitos.saude || 0))),
        financas: Math.max(0, Math.min(3, statusAtual.financas + (efeitos.financas || 0))),
        autenticidade: Math.max(0, Math.min(3, statusAtual.autenticidade + (efeitos.autenticidade || 0))),
      }));
    }

    setCenaAtual(proximaCena);
  }

  return (
    <main className="game-container">
      <StatusBar status={status} />

      <SceneCard
        cena={storyData[cenaAtual]}
        mudarCena={mudarCena}
      />
    </main>
  );
}

export default App;