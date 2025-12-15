import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Limpeza Especializada
            <span className="highlight"> Profissional</span>
          </h1>
          <p className="hero-subtitle">
            Transformamos espaços com serviços de limpeza de alta qualidade. 
            Piscinas, pisos industriais, escritórios e muito mais.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              Solicitar Orçamento
            </button>
            <button className="btn btn-secondary" onClick={() => {
              document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Nossos Serviços
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Clientes Satisfeitos</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Anos de Experiência</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Satisfação Garantida</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

