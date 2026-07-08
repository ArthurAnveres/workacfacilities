import React, { useState } from 'react'
import './Contact.css'
import { buildWhatsappLink } from '../utils/whatsapp'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulação de envio (aqui você integraria com seu backend)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
      
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    }, 1500)
  }

  return (
    <section id="contato" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Entre em Contato</h2>
          <p className="section-subtitle">
            Solicite um orçamento gratuito e sem compromisso
          </p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Informações de Contato</h3>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>WhatsApp / Telefone</h4>
                <p>(92) 98248-2509</p>
                <p>(92) 99403-5406</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📧</span>
              <div>
                <h4>E-mail</h4>
                <p>workacfacilities@gmail.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Atendimento</h4>
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 12h</p>
              </div>
            </div>
            <a
              href={buildWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp contact-whatsapp-btn"
            >
              <span className="whatsapp-icon" aria-hidden="true">💬</span>
              Falar no WhatsApp agora
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nome Completo *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Seu nome"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">E-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Telefone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="service">Serviço de Interesse *</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um serviço</option>
                <option value="piscinas">Limpeza de Piscinas</option>
                <option value="pisos-industriais">Pisos Industriais</option>
                <option value="escritorios">Limpeza de Escritórios</option>
                <option value="estacionamentos">Estacionamentos</option>
                <option value="especializada">Limpeza Especializada</option>
                <option value="paisagismo">Paisagismo e Jardinagem</option>
                <option value="geral">Limpeza Geral</option>
                <option value="pos-obra">Limpeza Pós-Obra</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Conte-nos mais sobre sua necessidade..."
              ></textarea>
            </div>
            {submitStatus === 'success' && (
              <div className="form-success">
                ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}
            <button 
              type="submit" 
              className="btn btn-primary btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Solicitação'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

