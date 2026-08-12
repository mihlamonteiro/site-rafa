const whatsappUrl =
  "https://wa.me/5581999999999?text=Ol%C3%A1%2C%20Rafaella.%20Encontrei%20seu%20site%20e%20gostaria%20de%20saber%20sobre%20psicoterapia.";

const steps = [
  {
    number: "01",
    title: "Primeiro contato",
    text: "Você envia uma mensagem contando o que está buscando, tira dúvidas e entende se a terapia faz sentido para este momento.",
  },
  {
    number: "02",
    title: "Combinados iniciais",
    text: "Conversamos sobre modalidade, frequência, horários, pagamento e pontos importantes para o processo ficar claro.",
  },
  {
    number: "03",
    title: "Processo terapêutico",
    text: "Com tempo, vínculo e compromisso, vamos construindo um espaço de escuta para olhar sua história com cuidado.",
  },
];

const concerns = [
  "Ansiedade, autocobrança e sensação de sobrecarga",
  "Dificuldades nos relacionamentos e na comunicação",
  "Momentos de transição, luto, escolhas e recomeços",
  "Busca por autoconhecimento e uma rotina emocional mais possível",
];

const faqs = [
  {
    question: "Atende presencialmente em Recife?",
    answer:
      "Sim. O site foi pensado para pessoas que procuram psicóloga em Recife, com possibilidade de atendimento presencial e também online.",
  },
  {
    question: "Como começo a terapia?",
    answer:
      "O primeiro passo é mandar uma mensagem pelo WhatsApp. A partir daí, você recebe orientação sobre disponibilidade, valores e formato das sessões.",
  },
  {
    question: "A terapia online funciona?",
    answer:
      "Para muitas pessoas, sim. Ela pode ser uma alternativa prática e cuidadosa quando a rotina, distância ou deslocamento dificultam o presencial.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <nav className="topbar" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Início">
            <span>Rafaella Santana</span>
            <small>Psicóloga em Recife</small>
          </a>
          <div className="navlinks">
            <a href="#processo">Processo</a>
            <a href="#atendimento">Atendimento</a>
            <a href="#duvidas">Dúvidas</a>
          </div>
          <a className="nav-cta" href={whatsappUrl}>
            WhatsApp
          </a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Psicóloga Rafaella Santana · CRP 02/32919</p>
            <h1>Psicoterapia em Recife para quem precisa se escutar com calma.</h1>
            <p className="lead">
              Atendimento psicológico acolhedor para adultos que vivem ansiedade,
              mudanças, relações difíceis ou querem construir uma forma mais leve de
              estar consigo.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={whatsappUrl}>
                Agendar pelo WhatsApp
              </a>
              <a className="secondary-button" href="#processo">
                Como funciona
              </a>
            </div>
            <dl className="quick-info" aria-label="Informações rápidas">
              <div>
                <dt>Modalidades</dt>
                <dd>Online e presencial</dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>Recife, PE</dd>
              </div>
              <div>
                <dt>Público</dt>
                <dd>Adultos</dd>
              </div>
            </dl>
          </div>

          <div className="hero-art" aria-label="Retrato editorial da psicóloga">
            <div className="photo-card">
              <img
                src="/rafaella-reference.jpeg"
                alt="Psicóloga Rafaella Santana sorrindo em uma composição editorial acolhedora"
              />
            </div>
            <div className="star-shape" aria-hidden="true" />
            <div className="note-card">
              <span>Primeiro passo</span>
              <strong>Tudo começa no WhatsApp.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section intro" id="atendimento">
        <div>
          <p className="eyebrow">Atendimento psicológico</p>
          <h2>Um espaço para organizar o que está pesado por dentro.</h2>
        </div>
        <p>
          Procurar terapia não precisa significar ter todas as respostas. Às
          vezes, o começo é só perceber que algo pede cuidado. Nas sessões, você
          encontra uma escuta ética, humana e respeitosa para falar do que sente,
          do que repete e do que deseja transformar.
        </p>
      </section>

      <section className="section concerns">
        <div className="section-heading">
          <p className="eyebrow">Demandas frequentes</p>
          <h2>Motivos que podem trazer você até a terapia</h2>
        </div>
        <div className="concern-grid">
          {concerns.map((item) => (
            <article className="concern-card" key={item}>
              <span aria-hidden="true">✦</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process" id="processo">
        <div className="section-heading">
          <p className="eyebrow">Como funciona</p>
          <h2>Do primeiro contato à primeira sessão</h2>
        </div>
        <div className="step-list">
          {steps.map((step) => (
            <article className="step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-band">
        <p>
          “A terapia pode ser um lugar para respirar, nomear o que acontece e
          construir outros caminhos sem pressa.”
        </p>
      </section>

      <section className="section faq" id="duvidas">
        <div className="section-heading">
          <p className="eyebrow">Dúvidas comuns</p>
          <h2>Antes de marcar sua sessão</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">Recife · online · presencial</p>
        <h2>Se fizer sentido para você, marcamos a nossa primeira sessão.</h2>
        <a className="primary-button" href={whatsappUrl}>
          Chamar no WhatsApp
        </a>
      </section>
    </main>
  );
}
