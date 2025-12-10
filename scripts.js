// ============================
// CONTADOR
// Fecha objetivo: 10 de enero de 2026 a las 16:00
const fechaEvento = new Date(2026, 0, 17, 16, 0, 0);

function actualizarContador() {
  const ahora = new Date();
  const diferencia = fechaEvento - ahora;

  if (diferencia <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  document.getElementById("days").textContent = dias.toString().padStart(2, "0");
  document.getElementById("hours").textContent = horas.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutos.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = segundos.toString().padStart(2, "0");
}

// ============================
// REPRODUCCIÓN DE MÚSICA AUTOMÁTICA
document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  setInterval(actualizarContador, 1000);

  const audio = document.getElementById("musica");
  // Para evitar bloqueo de autoplay en algunos navegadores:
  audio.volume = 0.7;
  audio.play().catch(() => {
    // Si no se puede reproducir automáticamente, espera interacción del usuario
    console.log("Autoplay bloqueado, se reproducirá al hacer clic.");
    document.body.addEventListener("click", () => audio.play(), { once: true });
  });
});

// ============================
// ANIMACIÓN AL HACER SCROLL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
    }
  });
},{threshold:0.15});
document.querySelectorAll(".section-content").forEach(el => observer.observe(el));

// ============================
// AGREGAR A CALENDARIO (ICS)
document.getElementById("addToCalendar").addEventListener("click", () => {
  const start = "20260110T160000";
  const end = "20260110T200000";
  const ics = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Edwin&Juana//Boda//ES
BEGIN:VEVENT
UID:${Date.now()}@edwinjuana
DTSTAMP:${start}Z
DTSTART:${start}Z
DTEND:${end}Z
SUMMARY:Boda de Edwin & Juana
DESCRIPTION:¡Acompáñanos a celebrar!
END:VEVENT
END:VCALENDAR`;
  const blob = new Blob([ics], {type:"text/calendar"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "boda-edwin-juana.ics"; a.click();
  URL.revokeObjectURL(url);
});
// INICIO AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  setInterval(actualizarContador, 1000);
  tryRestoreMusic();
});