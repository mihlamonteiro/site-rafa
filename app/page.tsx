const whatsappUrl =
  "https://wa.me/5581999253071?text=Ol%C3%A1%2C%20Rafaella.%20Encontrei%20seu%20site%20e%20gostaria%20de%20marcar%20uma%20consulta%20de%20terapia.";
const instagramUrl = "https://www.instagram.com/psi_rafaellasantana/";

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
    question: "Onde acontecem os atendimentos?",
    answer:
      "Os atendimentos presenciais acontecem na Clínica Luciano Viana, no RioMar Trade Center – Torre 4, sala 508, em um espaço pensado para oferecer conforto, privacidade e acolhimento durante o processo terapêutico.",
  },
  {
    question: "Como começo a terapia?",
    answer:
      "Tudo começa quando você se sentir pronto para dar esse primeiro passo. Você pode entrar em contato comigo pelo WhatsApp. Por lá, conversamos um pouquinho sobre o que você está buscando, tiramos suas dúvidas e eu explico como funciona o processo terapêutico. Se fizer sentido para você, marcamos nossa primeira sessão, seja on-line ou presencial.",
  },
  {
    question: "Como funciona a terapia on-line?",
    answer:
      "A terapia on-line acontece de forma segura e acolhedora, de onde você estiver. Por meio de encontros virtuais pelo Google meet. Você terá um espaço de escuta, cuidado e troca, com a mesma atenção e sigilo dos atendimentos presenciais.",
  },
    {
    question: "Para quem é a terapia?",
    answer:
      "A terapia é para quem deseja se compreender, cuidar de si e atravessar os desafios da vida com mais consciência. Atendo adolescentes, adultos e idosos, acolhendo diferentes histórias, momentos e necessidades.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="scrap-decor" aria-hidden="true">
          <span className="hero-scribble hero-scribble-one" />
          <span className="hero-scribble hero-scribble-two" />
          <span className="leaf-doodle" />
          <span className="mini-triangle" />
        </div>
        <nav className="topbar" aria-label="Navegação principal">
          <a className="brand" href="#inicio" aria-label="Início">
            <span>Rafaella Santana</span>
            <small>Psicóloga | CRP 02/32919</small>
          </a>
          <div className="navlinks">
            <a href="#processo">Processo</a>
            <a href="#atendimento">Atendimento</a>
            <a href="#duvidas">Dúvidas</a>
          </div>
          <div className="nav-actions">
            <a className="nav-cta" href={whatsappUrl}>
              WhatsApp
            </a>
            <a className="nav-cta nav-instagram" href={instagramUrl}>
              Instagram
            </a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Psicóloga <strong>Rafaella Santana</strong> | CRP: 02/32919</p>
            <h1>
              <span className="hello-title">Oie, eu sou</span>
              <span className="rafaella-title">Rafaella!</span>
              <span className="paper-strip clinical-strip">psicóloga clínica.</span>
            </h1>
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
            <div className="mini-collage" aria-hidden="true">
              <span>acolhimento</span>
              <span>escuta</span>
              <span>vínculo</span>
            </div>
            <p className="hero-handle">@psi_rafaellasantana</p>
          </div>

          <div className="hero-art" aria-label="Retrato em estética scrapbook">
            <div className="flower-shape" aria-hidden="true" />
            <div className="photo-card">
              <span className="tape tape-one" aria-hidden="true" />
              <span className="tape tape-two" aria-hidden="true" />
              <img
                src="/rafaella-reference.jpg"
                alt="Psicóloga Rafaella Santana sorrindo em uma composição editorial acolhedora"
              />
            </div>
            <div className="star-shape" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section intro" id="atendimento">
        <span className="section-sticker sticker-flower" aria-hidden="true" />
        <div>
          <p className="eyebrow">Atendimento psicológico</p>
          <h2>
            <span className="headline-strip">Um espaço</span>
            para organizar
            <mark> o que está pesado por dentro.</mark>
          </h2>
        </div>
        <p className="torn-copy">
          Procurar terapia não precisa significar ter todas as respostas. Às
          vezes, o começo é só perceber que algo pede cuidado. Nas sessões, você
          encontra uma escuta ética, humana e respeitosa para falar do que sente,
          do que repete e do que deseja transformar.
        </p>
      </section>

      <section className="section concerns">
        <span className="section-sticker sticker-star" aria-hidden="true" />
        <div className="section-heading">
          <p className="eyebrow">Demandas frequentes</p>
          <h2>
            <span className="scrap-heading">Motivos</span>
            <span className="paper-strip small">que podem trazer você até a terapia</span>
          </h2>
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
        <span className="section-sticker sticker-tape" aria-hidden="true" />
        <div className="section-heading">
          <p className="eyebrow">Como funciona</p>
          <h2>
            <span className="scrap-heading">Do primeiro contato</span>
            <span className="paper-strip small">à primeira sessão</span>
          </h2>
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
        <span className="quote-tape" aria-hidden="true" />
        <span className="quote-doodle" aria-hidden="true" />
        <p>
          “Acredito que toda mudança começa quando alguém encontra um espaço para ser verdadeiramente compreendido.”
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
              <summary>
                {faq.question}
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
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
