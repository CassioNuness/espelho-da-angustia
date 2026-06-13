import ChoiceButton from "./ChoiceButton";

import escritorio from "../assets/escritorio.png";
import demissao from "../assets/demissao.png";
import criseApoio from "../assets/crise_apoio.png";
import consultorio from "../assets/consultorio.png";
import burnout from "../assets/burnout.png";
import clinicaConvenio from "../assets/clinica_convenio.png";
import criseMoradia from "../assets/crise_moradia.png";
import festaFormatura from "../assets/festa_formatura.png";
import finalClinica from "../assets/final_clinica.png";
import finalConvenio from "../assets/final_convenio.png";
import finalExilio from "../assets/final_exilio.png";
import finalRecomeco from "../assets/final_recomeco.png";

import juliaNeutra from "../assets/julia_neutra.png";
import juliaAnsiosa from "../assets/julia_ansiosa.png";
import juliaConfianca from "../assets/julia_confianca.png";
import juliaBurnout from "../assets/julia_burnout.png";
import juliaFormatura from "../assets/julia_formatura.png";

const imagens = {
  "escritorio.png": escritorio,
  "demissao.png": demissao,
  "crise_apoio.png": criseApoio,
  "consultorio.png": consultorio,
  "burnout.png": burnout,
  "clinica_convenio.png": clinicaConvenio,
  "crise_moradia.png": criseMoradia,
  "festa_formatura.png": festaFormatura,
  "final_clinica.png": finalClinica,
  "final_convenio.png": finalConvenio,
  "final_exilio.png": finalExilio,
  "final_recomeco.png": finalRecomeco,

  "julia_neutra.png": juliaNeutra,
  "julia_ansiosa.png": juliaAnsiosa,
  "julia_confianca.png": juliaConfianca,
  "julia_burnout.png": juliaBurnout,
  "julia_formatura.png": juliaFormatura,
};

function SceneCard({ cena, mudarCena }) {
  return (
    <section className="scene-card">
      <div className="scene-visual">
        <img
          src={imagens[cena.cenario]}
          alt={cena.titulo}
          className="scene-image"
        />

        <img
          src={imagens[cena.personagem]}
          alt="Júlia"
          className="character-image"
        />
      </div>

      <p className="round">Rodada {cena.rodada}</p>

      <h1>{cena.titulo}</h1>

      <p className="scene-text">{cena.texto}</p>

      <div className="choices">
        {cena.opcoes.map((opcao) => (
          <ChoiceButton
            key={opcao.id}
            texto={opcao.texto}
            onClick={() => mudarCena(opcao.proximo, opcao.efeitos)}
          />
        ))}
      </div>
    </section>
  );
}

export default SceneCard;