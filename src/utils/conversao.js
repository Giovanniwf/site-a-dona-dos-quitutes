// Acompanhamento de conversoes do Google Ads (acao "Contacto", AW-18482624924).
//
// A funcao gtag_report_conversion fica no index.html, junto da etiqueta, como
// o proprio Google entrega. Aqui so a chamamos nos cliques que contam como
// contato: pedido no iFood, no 99Food e conversa no WhatsApp.
//
// Chamamos sem url de propósito: esses links abrem noutra aba, entao a pagina
// continua aberta e o evento sai sozinho — nao precisamos segurar a navegacao
// para esperar o Google responder.
export function registrarConversao() {
  if (typeof window === 'undefined') return
  if (typeof window.gtag_report_conversion !== 'function') return
  window.gtag_report_conversion()
}
