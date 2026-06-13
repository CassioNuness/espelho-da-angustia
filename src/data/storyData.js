export const storyData = {
  inicio: {
    rodada: 1,
    titulo: "O Ponto de Partida",
    cenario: "escritorio.png",
    personagem: "julia_neutra.png",
    texto:
      "Júlia olha para o relógio da firma. O crachá pesa no pescoço. Ela precisa decidir como enfrentará o próximo mês.",

    opcoes: [
      {
        id: "1A",
        texto:
          "Renovar o contrato no escritório por mais um ano, sufocando o sonho da clínica.",
        proximo: "demissao",
        efeitos: {
          saude: 0,
          financas: 1,
          autenticidade: -1,
        },
      },
      {
        id: "1B",
        texto:
          "Pedir demissão para se dedicar à sublocação de um consultório, abraçando o risco.",
        proximo: "crise_apoio",
        efeitos: {
          saude: 0,
          financas: -1,
          autenticidade: 1,
        },
      },
    ],
  },

  demissao: {
    rodada: 2,
    titulo: "Demissão Involuntária",
    cenario: "demissao.png",
    personagem: "julia_ansiosa.png",
    texto:
      "A empresa sofre um corte de gastos massivo e inesperado. Júlia é demitida. A segurança ilusória desmorona.",

    opcoes: [
      {
        id: "2A-1",
        texto: "Usar o dinheiro da rescisão para arriscar a clínica de vez.",
        proximo: "cliente_dificil",
        efeitos: {
          saude: 0,
          financas: -1,
          autenticidade: 1,
        },
      },
      {
        id: "2A-2",
        texto:
          "Entrar em pânico e enviar currículos para vagas administrativas similares.",
        proximo: "burnout",
        efeitos: {
          saude: -1,
          financas: 1,
          autenticidade: -1,
        },
      },
    ],
  },

  crise_apoio: {
    rodada: 2,
    titulo: "Crise na Rede de Apoio",
    cenario: "crise_apoio.png",
    personagem: "julia_ansiosa.png",
    texto:
      "O parceiro de Júlia perde o emprego. A rede de apoio financeiro e emocional desaparece da noite para o dia.",

    opcoes: [
      {
        id: "2B-1",
        texto:
          "Manter o plano da clínica, mas buscar um emprego de meio período.",
        proximo: "cliente_dificil",
        efeitos: {
          saude: 0,
          financas: 0,
          autenticidade: 1,
        },
      },
      {
        id: "2B-2",
        texto:
          "Desistir da clínica antes de começar e tentar voltar ao antigo subemprego.",
        proximo: "burnout",
        efeitos: {
          saude: -1,
          financas: 1,
          autenticidade: -1,
        },
      },
    ],
  },

  cliente_dificil: {
    rodada: 3,
    titulo: "O Primeiro Cliente Difícil",
    cenario: "consultorio.png",
    personagem: "julia_confianca.png",
    texto:
      "Júlia consegue seu primeiro cliente na clínica, mas ele traz uma demanda emocional muito pesada, ativando suas inseguranças profissionais.",

    opcoes: [
      {
        id: "3-CLINICA-A",
        texto:
          "Aceitar o caso, investir em supervisão clínica e encarar a própria angústia.",
        proximo: "proposta_tentadora",
        efeitos: {
          saude: 0,
          financas: -1,
          autenticidade: 1,
        },
      },
      {
        id: "3-CLINICA-B",
        texto:
          "Sentir-se incapaz, encaminhar o paciente e pausar a clínica por medo de errar.",
        proximo: "crise_moradia",
        efeitos: {
          saude: 1,
          financas: 0,
          autenticidade: -1,
        },
      },
    ],
  },

  burnout: {
    rodada: 3,
    titulo: "Adoecimento por Burnout",
    cenario: "burnout.png",
    personagem: "julia_burnout.png",
    texto:
      "O estresse de buscar ou voltar ao emprego corporativo sabota o corpo de Júlia. Ela desenvolve crises severas de ansiedade.",

    opcoes: [
      {
        id: "3-CORPORATIVO-A",
        texto:
          "Ignorar os sinais do corpo e continuar focada na busca por estabilidade.",
        proximo: "crise_moradia",
        efeitos: {
          saude: -1,
          financas: 1,
          autenticidade: -1,
        },
      },
      {
        id: "3-CORPORATIVO-B",
        texto:
          "Aceitar o colapso como um chamado existencial e planejar a clínica com calma.",
        proximo: "proposta_tentadora",
        efeitos: {
          saude: 1,
          financas: -1,
          autenticidade: 1,
        },
      },
    ],
  },

  proposta_tentadora: {
    rodada: 4,
    titulo: "Proposta Tentadora",
    cenario: "clinica_convenio.png",
    personagem: "julia_confianca.png",
    texto:
      "Uma grande clínica médica de convênios oferece uma vaga fixa. O salário é mediano, mas Júlia atenderá muitos pacientes por dia em ritmo industrial.",

    opcoes: [
      {
        id: "4-AUTENTICIDADE-A",
        texto:
          "Recusar a vaga e focar em uma clínica particular humanizada.",
        proximo: "tempo_final",
        efeitos: {
          saude: 0,
          financas: -1,
          autenticidade: 1,
        },
      },
      {
        id: "4-AUTENTICIDADE-B",
        texto:
          "Aceitar a vaga pela estabilidade, mesmo contrariando suas crenças terapêuticas.",
        proximo: "tempo_final",
        efeitos: {
          saude: -1,
          financas: 1,
          autenticidade: -1,
        },
      },
    ],
  },

  crise_moradia: {
    rodada: 4,
    titulo: "Crise de Moradia",
    cenario: "crise_moradia.png",
    personagem: "julia_ansiosa.png",
    texto:
      "O proprietário do apartamento pede o imóvel de surpresa. Júlia tem 30 dias para mudar e precisa de dinheiro imediato.",

    opcoes: [
      {
        id: "4-CRISE-A",
        texto:
          "Aceitar qualquer subemprego noturno para pagar a mudança.",
        proximo: "tempo_final",
        efeitos: {
          saude: -1,
          financas: 1,
          autenticidade: -1,
        },
      },
      {
        id: "4-CRISE-B",
        texto:
          "Voltar a morar de favor na casa dos pais para não abandonar a psicologia.",
        proximo: "tempo_final",
        efeitos: {
          saude: 1,
          financas: -1,
          autenticidade: 1,
        },
      },
    ],
  },

  tempo_final: {
    rodada: 5,
    titulo: "A Finitude do Tempo",
    cenario: "festa_formatura.png",
    personagem: "julia_formatura.png",
    texto:
      "Passam-se dois anos. Júlia recebe o convite para a festa de aniversário de formatura da turma de Psicologia. O tempo passou e ela precisa encarar quem se tornou.",

    opcoes: [
      {
        id: "FINAL-A",
        texto:
          "Ir à festa assumindo sua jornada com orgulho, integrando perdas e escolhas.",
        proximo: "final_generico",
        efeitos: {
          saude: 1,
          financas: 0,
          autenticidade: 1,
        },
      },
      {
        id: "FINAL-B",
        texto:
          "Não ir à festa, sentindo vergonha e culpando as circunstâncias da vida.",
        proximo: "final_generico",
        efeitos: {
          saude: -1,
          financas: 0,
          autenticidade: -1,
        },
      },
    ],
  },

  final_generico: {
    rodada: "Final",
    titulo: "Fim da Jornada",
    cenario: "final_recomeco.png",
    personagem: "julia_formatura.png",
    texto:
      "A história de Júlia chegou ao fim. Em breve este final será calculado conforme suas escolhas.",

    opcoes: [
      {
        id: "REINICIAR",
        texto: "Jogar novamente",
        proximo: "inicio",
        efeitos: {
          saude: 0,
          financas: 0,
          autenticidade: 0,
        },
      },
    ],
  },
};