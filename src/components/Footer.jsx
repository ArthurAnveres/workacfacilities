import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>WORK AC FACILITIES</h3>
            <p>Limpeza especializada e serviços de manutenção profissional. Transformando espaços desde 2014.</p>
          </div>
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a href="#resultados">Resultados</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Serviços</h4>
            <ul>
              <li>Limpeza de Piscinas</li>
              <li>Pisos Industriais</li>
              <li>Limpeza de Escritórios</li>
              <li>Paisagismo</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contato</h4>
            <ul>
              <li>📞 (92) 98248-2509</li>
              <li>📧 workacfacilities@gmail.com</li>
              <li>📍 Atendimento em toda região</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} WORK AC FACILITIES. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

