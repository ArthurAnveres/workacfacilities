export const WHATSAPP_NUMBERS = [
  { label: '(92) 98248-2509', number: '5592982482509' },
  { label: '(92) 99403-5406', number: '5592994035406' }
]

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da Work Facilities e gostaria de solicitar um orçamento sobre os serviços de vocês.'

export const buildWhatsappLink = (
  number = WHATSAPP_NUMBERS[0].number,
  message = DEFAULT_WHATSAPP_MESSAGE
) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`
