import Lenis from "lenis";

export const initSmoothScroll = () => {
  const isTouch = matchMedia("(pointer: coarse)").matches || /Mobi|Android/i.test(navigator.userAgent);
  if (isTouch) {
    // do not init Lenis on mobile/touch devices
    return;
  }
  
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    touchMultiplier: 1.6,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
};
