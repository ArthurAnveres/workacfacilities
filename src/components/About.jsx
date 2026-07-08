import React from 'react'
import './About.css'
import { buildWhatsappLink } from '../utils/whatsapp'

const About = () => {
  const services = [
    'Limpeza de prédios e fachadas',
    'Jardinagem e paisagismo',
    'Limpeza pós-obra',
    'Limpeza pesada e especializada',
    'Conservação e manutenção de condomínios e empresas',
    'Serviços para residências, empresas, drogarias, shoppings e centros comerciais'
  ]

  const documentation = [
    {
      icon: '📋',
      title: 'Elaboração de POP',
      description: 'Procedimento Operacional Padrão para padronizar cada rotina.'
    },
    {
      icon: '📋',
      title: 'Checklists operacionais',
      description: 'Controle e acompanhamento de todas as atividades executadas.'
    },
    {
      icon: '📅',
      title: 'Cronogramas de atividades',
      description: 'Diários, semanais, quinzenais, trimestrais e anuais.'
    },
    {
      icon: '📊',
      title: 'Relatórios mensais',
      description: 'Relatórios mensais de atividades para total transparência.'
    },
    {
      icon: '🎓',
      title: 'Treinamento e implantação',
      description: 'Implantação operacional para padronizar processos e aumentar a produtividade.'
    }
  ]

  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Sobre a Work Facilities</h2>
            <p className="about-description">
              Na Work Facilities, oferecemos muito mais do que limpeza. Entregamos
              organização, padronização, segurança e eficiência operacional,
              garantindo ambientes limpos, valorizados e processos de alta qualidade.
            </p>

            <div className="about-services">
              <ul className="check-list">
                {services.map((service, index) => (
                  <li key={index} className="check-item">
                    <span className="check-icon">✅</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-docs">
              <h3 className="about-subtitle">
                Além da operação, também desenvolvemos toda a estrutura documental para sua equipe
              </h3>
              <div className="docs-grid">
                {documentation.map((doc, index) => (
                  <div key={index} className="doc-item">
                    <span className="doc-icon">{doc.icon}</span>
                    <div>
                      <h4 className="doc-title">{doc.title}</h4>
                      <p className="doc-description">{doc.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-slogan">
              <p className="slogan-main">
                Work Facilities – Soluções que geram resultados.
              </p>
              <p className="slogan-sub">
                Qualidade, eficiência, equipe capacitada e compromisso com a
                excelência em cada serviço.
              </p>
            </div>

            <div className="about-cta">
              <p className="about-cta-text">
                📞 Solicite um orçamento e descubra como podemos transformar a
                gestão e a conservação do seu ambiente.
              </p>
              <a
                href={buildWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <span className="whatsapp-icon" aria-hidden="true">💬</span>
                Solicitar orçamento pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
