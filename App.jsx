
import { useState } from "react";
import "./App.css";

const WHATSAPP_NUMBER = "5586988403048";

function App() {
  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    tipo: "Site institucional",
    mensagem: ""
  });

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const mensagem =
      `Olá! Vim pelo site da 7Pixel Studio.\n\n` +
      `Nome: ${form.nome}\n` +
      `Empresa: ${form.empresa}\n` +
      `Serviço: ${form.tipo}\n` +
      `Detalhes: ${form.mensagem}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const services = [
    {
      number: "01",
      title: "Sites institucionais",
      description:
        "Apresente sua empresa, seus serviços e seus diferenciais com uma presença digital profissional."
    },
    {
      number: "02",
      title: "Lojas virtuais",
      description:
        "Apresente seus produtos em uma vitrine digital organizada e preparada para seus clientes."
    },
    {
      number: "03",
      title: "Landing pages",
      description:
        "Páginas estratégicas para divulgar serviços, campanhas e novos produtos."
    },
    {
      number: "04",
      title: "Sites personalizados",
      description:
        "Projetos desenvolvidos de acordo com a identidade e as necessidades do seu negócio."
    }
  ];

  return (
    <>
      {/* CABEÇALHO */}

      <header className="header">
        <div className="container nav-container">

          <a href="#inicio" className="logo">
            <span>7</span>Pixel
            <span className="logo-studio">Studio.</span>
          </a>

          <nav className="navigation">
            <a href="#inicio">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#portfolio">Portfólio</a>
            <a href="#sobre">Sobre</a>
          </nav>

          <a href="#orcamento" className="nav-button">
            Solicitar orçamento <span>↗</span>
          </a>

        </div>
      </header>

      <main>

        {/* INÍCIO */}

        <section className="hero" id="inicio">
          <div className="container hero-content">

            <div className="hero-text">

              <div className="eyebrow">
                <span className="status-dot"></span>
                ESTÚDIO DE DESIGN E DESENVOLVIMENTO WEB
              </div>

              <h1>
                Sua empresa merece uma presença
                <span> digital extraordinária.</span>
              </h1>

              <p>
                Criamos sites personalizados que apresentam sua marca,
                conectam pessoas e ajudam negócios a crescer.
              </p>

              <div className="hero-actions">
                <a href="#orcamento" className="primary-button">
                  Começar meu projeto <span>↗</span>
                </a>

                <a href="#portfolio" className="secondary-button">
                  Conhecer projetos
                </a>
              </div>

              <div className="hero-note">
                <span>✓</span> Atendimento personalizado
                <span>✓</span> Projetos sob medida
              </div>

            </div>

            <div className="hero-visual">

              <div className="visual-window">

                <div className="window-top">
                  <div className="window-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>

                  <span>7pixelstudio.com</span>
                </div>

                <div className="window-content">

                  <div className="mock-nav">
                    <strong>YOUR BRAND.</strong>
                    <span>HOME &nbsp; ABOUT &nbsp; CONTACT</span>
                  </div>

                  <div className="mock-main">
                    <div className="mock-tag">
                      DIGITAL EXPERIENCE
                    </div>

                    <h2>
                      Ideas become
                      <br />
                      digital reality.
                    </h2>

                    <p>Design. Strategy. Innovation.</p>

                    <div className="mock-button">
                      DISCOVER MORE ↗
                    </div>
                  </div>

                  <div className="mock-footer">
                    <span>CREATIVE STUDIO</span>
                    <span>EST. 2026</span>
                  </div>

                </div>
              </div>

              <div className="floating-card">
                <div className="floating-icon">✦</div>

                <div>
                  <strong>Design exclusivo</strong>
                  <small>Feito para sua marca</small>
                </div>
              </div>

              <div className="hero-decoration"></div>

            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}

        <section className="trust-strip">
          <div className="container trust-content">
            <span>CRIATIVIDADE</span>
            <i>✦</i>
            <span>TECNOLOGIA</span>
            <i>✦</i>
            <span>IDENTIDADE DIGITAL</span>
            <i>✦</i>
            <span>RESULTADOS</span>
          </div>
        </section>

        {/* SERVIÇOS */}

        <section className="section services" id="servicos">
          <div className="container">

            <div className="section-heading">

              <div>
                <div className="eyebrow blue-text">
                  O QUE FAZEMOS
                </div>

                <h2>
                  Soluções digitais para
                  <br />
                  cada tipo de negócio.
                </h2>
              </div>

              <p>
                Cada empresa tem uma história. Nosso trabalho é
                transformar essa história em uma experiência digital.
              </p>

            </div>

            <div className="services-grid">

              {services.map((service) => (
                <article className="service-card" key={service.number}>

                  <span className="service-number">
                    {service.number}
                  </span>

                  <div className="service-arrow">↗</div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a href="#orcamento">
                    Solicitar serviço →
                  </a>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* PORTFÓLIO */}

        <section className="section portfolio" id="portfolio">
          <div className="container">

            <div className="section-heading">

              <div>
                <div className="eyebrow blue-text">
                  NOSSO PORTFÓLIO
                </div>

                <h2>
                  Ideias que ganham
                  <br />
                  vida na internet.
                </h2>
              </div>

              <p>
                Estamos preparando nossos primeiros projetos
                demonstrativos para apresentar nosso trabalho.
              </p>

            </div>

            <div className="portfolio-empty">

              <div className="portfolio-empty-icon">
                ✦
              </div>

              <h3>
                Nossos primeiros projetos estão chegando.
              </h3>

              <p>
                Estamos desenvolvendo nossos primeiros sites
                demonstrativos. Em breve, você poderá conhecer
                os projetos criados pela 7Pixel Studio.
              </p>

              <a href="#orcamento">
                Seja um dos nossos primeiros clientes ↗
              </a>

            </div>

          </div>
        </section>

        {/* SOBRE */}

        <section className="section about" id="sobre">
          <div className="container about-content">

            <div className="about-symbol">
              7<span>PIXEL</span>
            </div>

            <div className="about-text">

              <div className="eyebrow">
                SOBRE A 7PIXEL STUDIO
              </div>

              <h2>
                Mais do que criar sites. Criamos experiências.
              </h2>

              <p>
                A 7Pixel Studio é um estúdio de criação digital
                dedicado ao desenvolvimento de sites personalizados
                para negócios de diferentes segmentos.
              </p>

              <p>
                Nosso objetivo é unir design, tecnologia e praticidade
                para ajudar empresas a construir sua presença na internet.
              </p>

              <a href="#orcamento" className="about-link">
                Vamos conversar? ↗
              </a>

            </div>
          </div>
        </section>

        {/* PREÇOS */}

        <section className="section pricing">
          <div className="container">

            <div className="pricing-heading">

              <div className="eyebrow blue-text">
                INVISTA NA SUA PRESENÇA DIGITAL
              </div>

              <h2>Seu próximo site começa aqui.</h2>

              <p>
                Projetos personalizados e propostas de acordo
                com suas necessidades.
              </p>

            </div>

            <div className="pricing-grid">

              <article className="price-card">

                <span>ESSENCIAL</span>

                <h3>Landing page</h3>

                <div className="price">
                  A partir de
                  <strong>R$ 99</strong>
                </div>

                <p>
                  Uma página para apresentar seu negócio ou serviço.
                </p>

                <a href="#orcamento">
                  Solicitar proposta ↗
                </a>

              </article>

              <article className="price-card featured-price">

                <span>PROFISSIONAL</span>

                <h3>Site institucional</h3>

                <div className="price">
                  A partir de
                  <strong>R$ 149</strong>
                </div>

                <p>
                  Uma presença digital para apresentar sua empresa.
                </p>

                <a href="#orcamento">
                  Solicitar proposta ↗
                </a>

              </article>

              <article className="price-card">

                <span>PERSONALIZADO</span>

                <h3>Projeto especial</h3>

                <div className="price">
                  <strong>Sob consulta</strong>
                </div>

                <p>
                  Um projeto desenvolvido conforme suas necessidades.
                </p>

                <a href="#orcamento">
                  Solicitar proposta ↗
                </a>

              </article>

            </div>

            <p className="price-disclaimer">
              Valores promocionais de lançamento. Escopo,
              funcionalidades, domínio, hospedagem e manutenção
              serão definidos em cada proposta.
            </p>

          </div>
        </section>

        {/* CONTATO E ORÇAMENTO */}

        <section className="section contact" id="orcamento">
          <div className="container contact-grid">

            <div className="contact-info">

              <div className="eyebrow">
                VAMOS CONVERSAR?
              </div>

              <h2>
                Seu projeto merece sair do papel.
              </h2>

              <p>
                Conte um pouco sobre sua empresa e o site que deseja criar.
                Vamos preparar uma proposta para você.
              </p>

              <div className="contact-detail">
                <span>✉</span>
                Atendimento personalizado
              </div>

              <div className="contact-detail">
                <span>⌖</span>
                Teresina, Piauí — Brasil e todo o país
              </div>

            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <h3>Solicite seu orçamento</h3>

              <label htmlFor="nome">
                Seu nome
              </label>

              <input
                id="nome"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Digite seu nome"
                required
              />

              <label htmlFor="empresa">
                Nome da empresa
              </label>

              <input
                id="empresa"
                name="empresa"
                value={form.empresa}
                onChange={handleChange}
                placeholder="Nome do seu negócio"
                required
              />

              <label htmlFor="tipo">
                Qual site você precisa?
              </label>

              <select
                id="tipo"
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
              >
                <option>Site institucional</option>
                <option>Loja virtual</option>
                <option>Landing page</option>
                <option>Site para restaurante</option>
                <option>Outro projeto</option>
              </select>

              <label htmlFor="mensagem">
                Conte um pouco sobre seu projeto
              </label>

              <textarea
                id="mensagem"
                name="mensagem"
                value={form.mensagem}
                onChange={handleChange}
                placeholder="O que você gostaria de ter no seu site?"
                rows="4"
                required
              />

              <button
                type="submit"
                className="primary-button form-button"
              >
                Enviar pelo WhatsApp ↗
              </button>

              <small>
                Seus dados serão usados para preparar seu pedido de orçamento.
              </small>

            </form>
          </div>
        </section>

      </main>

      {/* RODAPÉ */}

      <footer className="footer">
        <div className="container footer-content">

          <a href="#inicio" className="logo footer-logo">
            <span>7</span>Pixel
            <span className="logo-studio">Studio.</span>
          </a>

          <p>
            Design, tecnologia e presença digital.
          </p>

          <span>
            © 2026 7Pixel Studio. Todos os direitos reservados.
          </span>

        </div>
      </footer>

    </>
  );
}

export default App;
