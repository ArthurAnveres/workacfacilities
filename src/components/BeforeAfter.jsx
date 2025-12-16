import React from 'react'
import './BeforeAfter.css'

const BeforeAfter = () => {
  const baseUrl = import.meta.env.BASE_URL
  
  const results = [
    {
      title: 'Piscinas',
      description: 'Transformação completa de piscinas com limpeza profunda e rejuntamento',
      image: `${baseUrl}assets/images/before-after/piscina.jpg`
    },
    {
      title: 'Pisos Industriais',
      description: 'Polimento profissional que transforma pisos opacos em superfícies brilhantes',
      image: `${baseUrl}assets/images/before-after/pisos-industriais.jpg`
    },
    {
      title: 'Estacionamentos',
      description: 'Limpeza e polimento que restauram o brilho original dos pisos',
      image: `${baseUrl}assets/images/before-after/estacionamento.jpg`
    },
    {
      title: 'Escritórios',
      description: 'Espaços comerciais impecáveis com limpeza especializada',
      image: `${baseUrl}assets/images/before-after/escritorio.jpg`
    },
    {
      title: 'Equipamentos',
      description: 'Restauração completa de elevadores, portas metálicas e bebedouros',
      image: `${baseUrl}assets/images/before-after/equipamentos.jpg`
    },
    {
      title: 'Salão de Festas',
      description: 'Renovação completa com pintura e limpeza profissional',
      image: `${baseUrl}assets/images/before-after/salao-de-festas.jpg`
    }
  ]

  return (
    <section id="resultados" className="before-after">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Resultados que Falam por Si</h2>
          <p className="section-subtitle">
            Veja a transformação que realizamos em cada projeto
          </p>
        </div>
        <div className="results-grid">
          {results.map((result, index) => (
            <div key={index} className="result-card">
              <div className="result-image-container">
                <img 
                  src={result.image} 
                  alt={`${result.title} - Antes e Depois`}
                  className="result-image"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    const placeholder = e.target.parentElement.querySelector('.result-image-placeholder')
                    if (placeholder) placeholder.style.display = 'flex'
                  }}
                />
                <div className="result-image-placeholder" style={{display: 'none'}}>
                  <div className="before-after-label">
                    <span className="label-before">Antes</span>
                    <span className="label-after">Depois</span>
                  </div>
                </div>
                <div className="before-after-label">
                  <span className="label-before">Antes</span>
                  <span className="label-after">Depois</span>
                </div>
                <div className="result-overlay">
                  <h3>{result.title}</h3>
                </div>
              </div>
              <p className="result-description">{result.description}</p>
            </div>
          ))}
        </div>
        <div className="cta-section">
          <h3>Pronto para Transformar seu Espaço?</h3>
          <p>Solicite um orçamento gratuito e sem compromisso</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Solicitar Orçamento Agora
          </button>
        </div>
      </div>
    </section>
  )
}

export default BeforeAfter

