// CONFIGURAÇÃO: coloque o telefone de WhatsApp de quem receberá as confirmações.
// Use código do país + DDD + número, somente números. Exemplo: 5511999999999
// Se ficar vazio, o WhatsApp abrirá a opção de escolher uma conversa/contato.
const WHATSAPP_NUMBER = "61991633297";

const openButton = document.getElementById("openButton");
const reopenButton = document.getElementById("reopenButton");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const rsvpButton = document.getElementById("rsvpButton");

const message = "Olá! Gostaria de confirmar minha presença nos 15 anos da Kate Cristina, no dia 16/01 às 16:00.";

function updateWhatsAppLink() {
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = WHATSAPP_NUMBER.replace(/\\D/g, "");
  rsvpButton.href = cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
}

function openInvitation() {
  intro.classList.add("hidden");
  invitation.classList.remove("hidden");
  invitation.setAttribute("aria-hidden", "false");
  invitation.classList.remove("opening");
  // Reinicia a animação sem criar temporizadores ou processos em segundo plano.
  void invitation.offsetWidth;
  invitation.classList.add("opening");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showEnvelope() {
  invitation.classList.add("hidden");
  invitation.setAttribute("aria-hidden", "true");
  intro.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

openButton.addEventListener("click", openInvitation);
reopenButton.addEventListener("click", showEnvelope);
updateWhatsAppLink();
