/**
 * Animaciones de la página (GSAP) como mejora progresiva.
 *
 * El HTML ya contiene todo el contenido y es legible sin JavaScript. Este script
 * solo añade el movimiento cuando procede:
 *  - con `prefers-reduced-motion: reduce` no hace nada (y GSAP ni se descarga);
 *  - si la red es lenta, un temporizador del <head> marca `anim-skip` y el contenido
 *    se muestra tal cual (aquí se comprueba de nuevo antes de empezar);
 *  - cuando arranca, añade `anim-ready` a <html>.
 *
 * El CSS que oculta temporalmente los bloques con `data-fade-in` vive en Layout.astro
 * y solo se aplica si hay JS, se admite movimiento y no se ha marcado `anim-skip`.
 */

type Gsap = (typeof import("gsap"))["gsap"];

const root = document.documentElement;

type CursorState = "blink" | "typing" | "off";

/**
 * Máquina de escribir. El texto completo permanece siempre en el DOM (lectores de
 * pantalla, buscadores, copiar/pegar): lo que aún no se ha "escrito" se mueve a
 * `.tw-rest`, oculto visualmente. Así no hace falta una región `aria-live`.
 */
function initTypewriters() {
  document.querySelectorAll<HTMLElement>("[data-typewriter]").forEach((el) => {
    const typedEl = el.querySelector<HTMLElement>(".tw-typed");
    const restEl = el.querySelector<HTMLElement>(".tw-rest");
    const cursorEl = el.querySelector<HTMLElement>(".tw-cursor");
    if (!typedEl || !restEl) return;

    const text = el.dataset.text ?? "";
    const delay = Number(el.dataset.delay) || 0;
    const speed = Number(el.dataset.speed) || 50;
    const loop = el.dataset.loop === "true";
    const loopDelay = Number(el.dataset.loopDelay) || 2000;

    const render = (count: number) => {
      typedEl.textContent = text.slice(0, count);
      restEl.textContent = text.slice(count);
    };
    const setCursor = (state: CursorState) => {
      cursorEl?.classList.toggle("tw-cursor--blink", state === "blink");
      cursorEl?.classList.toggle("tw-cursor--typing", state === "typing");
    };

    let count = 0;

    const type = () => {
      if (count < text.length) {
        setCursor("typing");
        render(++count);
        setTimeout(type, speed);
        return;
      }
      setCursor("blink");
      setTimeout(loop ? erase : () => setCursor("off"), loop ? loopDelay : 1500);
    };

    const erase = () => {
      if (count > 0) {
        setCursor("typing");
        render(--count);
        setTimeout(erase, speed / 2);
        return;
      }
      setTimeout(type, 400);
    };

    const start = () => {
      setTimeout(type, delay);
    };

    // Estado inicial de la animación: nada escrito y cursor parpadeando.
    render(0);
    setCursor("blink");
    el.setAttribute("data-tw-ready", "");

    if (el.dataset.intersect === "false") {
      start();
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          start();
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
    }
  });
}

/** Aparición al hacer scroll de los bloques marcados con `data-fade-in` (una sola vez: no se ocultan al volver a subir). */
function initFadeIns(gsap: Gsap) {
  document.querySelectorAll<HTMLElement>("[data-fade-in]").forEach((el) => {
    const y = Number(el.dataset.y) || 0;
    const x = Number(el.dataset.x) || 0;
    const duration = Number(el.dataset.duration) || 1;
    const delay = Number(el.dataset.delay) || 0;

    gsap.fromTo(
      el,
      { opacity: 0, y, x },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top bottom-=100",
          once: true,
        },
      }
    );
  });
}

/** Ligero aumento al pasar el ratón por encima de los elementos `data-gsap="hover-scale"`. */
function initHoverScale(gsap: Gsap) {
  document.querySelectorAll<HTMLElement>('[data-gsap="hover-scale"]').forEach((el) => {
    const scale = Number(el.dataset.scale) || 1.02;
    const duration = Number(el.dataset.duration) || 0.3;

    el.addEventListener("mouseenter", () => {
      gsap.to(el, { scale, duration, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { scale: 1, duration, ease: "power2.out" });
    });
  });
}

async function init() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (root.classList.contains("anim-skip")) return;
  // Páginas sin elementos animados (p. ej. la 404): no se descarga GSAP.
  if (!document.querySelector('[data-fade-in], [data-typewriter], [data-gsap="hover-scale"]')) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  // Si mientras se descargaba GSAP venció el temporizador, el contenido ya se muestra: no animar.
  // Desde aquí todo es síncrono, por lo que el temporizador no puede intercalarse.
  if (root.classList.contains("anim-skip")) return;

  gsap.registerPlugin(ScrollTrigger);
  // Entrada con ancla (p. ej. `/#sobre-mi`, el enlace del menú desde la 404): el recálculo que ScrollTrigger hace
  // en `load` lleva el scroll a 0 y estropea el salto del navegador a la sección (la página se queda arriba o a
  // medias). Con ancla no se recalcula en `load`; sí al redimensionar. Sin ancla no cambia nada. Contrapartida: si
  // el diseño cambia entre el arranque y `load` (p. ej. una fuente que tarda), los bloques que aún faltan por
  // aparecer pueden hacerlo unas decenas de píxeles antes o después.
  if (location.hash) ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,resize" });
  initTypewriters();
  initFadeIns(gsap);
  initHoverScale(gsap);
  root.classList.add("anim-ready");
}

init().catch((error) => {
  // No se pudo cargar GSAP (red, bloqueador…): se muestra el contenido sin animar.
  root.classList.add("anim-skip");
  console.warn("Animaciones desactivadas:", error);
});
