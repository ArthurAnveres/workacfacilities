import React from 'react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '🏊',
      title: 'Limpeza de Piscinas',
      description: 'Limpeza profunda, tratamento de água e rejuntamento de azulejos. Deixamos sua piscina cristalina e pronta para uso.'
    },
    {
      icon: '🏭',
      title: 'Pisos Industriais',
      description: 'Polimento e limpeza de pisos industriais, concreto exposto e pisos epóxi. Resultados profissionais e duradouros.'
    },
    {
      icon: '🏢',
      title: 'Limpeza de Escritórios',
      description: 'Serviços completos de limpeza para escritórios, incluindo pisos, janelas, sanitários e áreas comuns.'
    },
    {
      icon: '🚗',
      title: 'Estacionamentos',
      description: 'Limpeza e polimento de pisos de estacionamentos, garagens e áreas de circulação veicular.'
    },
    {
      icon: '🛁',
      title: 'Limpeza Especializada',
      description: 'Limpeza de elevadores, portas metálicas, bebedouros e equipamentos especiais com técnicas profissionais.'
    },
    {
      icon: '🌳',
      title: 'Paisagismo e Jardinagem',
      description: 'Manutenção de jardins, poda de plantas, corte de grama e cuidado completo de áreas verdes.'
    },
    {
      icon: '🧹',
      title: 'Limpeza Geral',
      description: 'Serviços de limpeza geral para condomínios, escadas, corredores e áreas de circulação.'
    },
    {
      icon: '✨',
      title: 'Limpeza Pós-Obra',
      description: 'Limpeza completa após reformas e construções, removendo resíduos e preparando o ambiente.'
    }
  ]

  return (
    <section id="servicos" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nossos Serviços</h2>
          <p className="section-subtitle">
            Soluções completas de limpeza e manutenção para todos os tipos de ambientes
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

