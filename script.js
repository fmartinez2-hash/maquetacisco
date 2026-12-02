// Efecto de aparición al hacer scroll (Intersection Observer API)
document.addEventListener("DOMContentLoaded", function () {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15 // Se activa cuando el 15% del elemento es visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // Animación ejecutada solo una vez
      }
    });
  }, observerOptions);

  // Asignar observador a todos los elementos marcados con .fade-in-on-scroll
  document.querySelectorAll(".fade-in-on-scroll").forEach(element => {
    observer.observe(element);
  });
});
