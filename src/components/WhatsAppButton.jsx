import { WHATSAPP_LINK } from '../constants/contact'
import { registrarConversao } from '../utils/conversao'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Falar no WhatsApp"
      onClick={registrarConversao}
    >
      <span className="whatsapp-float-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.52 0 .19 5.33.19 11.88c0 2.09.55 4.14 1.58 5.95L0 24l6.35-1.66a11.84 11.84 0 0 0 5.72 1.46h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.44-8.44ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.76.98 1-3.67-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.11 1.03 6.98 2.91a9.82 9.82 0 0 1 2.89 6.98c0 5.46-4.44 9.9-9.89 9.9Zm5.43-7.39c-.3-.15-1.76-.87-2.03-.96-.27-.1-.46-.15-.65.15-.19.29-.75.96-.92 1.15-.17.2-.34.22-.64.08-.3-.15-1.25-.46-2.39-1.47-.88-.78-1.48-1.75-1.65-2.04-.17-.29-.02-.44.12-.59.13-.13.29-.34.44-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.08-.15-.65-1.57-.89-2.15-.24-.56-.48-.49-.65-.5h-.56c-.2 0-.52.08-.79.37-.27.29-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.1c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34Z" />
        </svg>
      </span>
      <span className="whatsapp-float-text">Fale no WhatsApp</span>
    </a>
  )
}
