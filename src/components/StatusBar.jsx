import coracaoCheio from "../assets/coracao_cheio.png";
import coracaoVazio from "../assets/coracao_vazio.png";

function StatusBar({ status }) {
  function renderCoracoes() {
    const coracoes = [];

    for (let i = 1; i <= 3; i++) {
      coracoes.push(
        <img
          key={i}
          src={i <= status.saude ? coracaoCheio : coracaoVazio}
          alt="Coração"
        />
      );
    }

    return coracoes;
  }

  function renderIcones(valor, iconeCheio, iconeVazio) {
    const icones = [];

    for (let i = 1; i <= 3; i++) {
      icones.push(
        <span key={i}>
          {i <= valor ? iconeCheio : iconeVazio}
        </span>
      );
    }

    return icones;
  }

  return (
    <section className="status-bar">
      <div className="status-item">
        <span>Saúde</span>
        <div>{renderCoracoes()}</div>
      </div>

      <div className="status-item">
        <span>Finanças</span>
        <strong>{renderIcones(status.financas, "💰", "⚪")}</strong>
      </div>

      <div className="status-item">
        <span>Autenticidade</span>
        <strong>{renderIcones(status.autenticidade, "⭐", "☆")}</strong>
      </div>
    </section>
  );
}

export default StatusBar;