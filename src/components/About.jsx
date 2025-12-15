import React from 'react'
import './About.css'

const About = () => {
  const features = [
    {
      icon: '✓',
      title: 'Profissionais Qualificados',
      description: 'Equipe treinada e experiente em todos os tipos de limpeza'
    },
    {
      icon: '✓',
      title: 'Equipamentos Modernos',
      description: 'Utilizamos tecnologia de ponta para resultados superiores'
    },
    {
      icon: '✓',
      title: 'Produtos Ecológicos',
      description: 'Comprometidos com o meio ambiente e a saúde'
    },
    {
      icon: '✓',
      title: 'Atendimento Personalizado',
      description: 'Soluções customizadas para cada necessidade'
    }
  ]

  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Sobre a WORK AC FACILITIES</h2>
            <p className="about-description">
              Com mais de 10 anos de experiência no mercado, a WORK AC FACILITIES 
              é especializada em serviços de limpeza e manutenção de alta qualidade. 
              Nossa missão é transformar espaços, proporcionando ambientes limpos, 
              seguros e agradáveis para nossos clientes.
            </p>
            <p className="about-description">
              Trabalhamos com empresas de todos os portes, condomínios residenciais 
              e comerciais, oferecendo soluções completas e personalizadas. Nossa 
              equipe é altamente qualificada e utiliza equipamentos e produtos de 
              última geração para garantir resultados excepcionais.
            </p>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-icon">{feature.icon}</span>
                  <div>
                    <h4 className="feature-title">{feature.title}</h4>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

