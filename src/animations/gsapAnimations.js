import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animate hero section elements on page load.
 * @param {string} containerSelector - Parent selector
 */
export const animateHeroEntrance = (containerSelector = '.hero-section') => {
  const tl = gsap.timeline();

  tl.fromTo(
    `${containerSelector} .hero-badge`,
    { opacity: 0, y: -20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }
  )
    .fromTo(
      `${containerSelector} .hero-title`,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo(
      `${containerSelector} .hero-subtitle`,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      `${containerSelector} .hero-cta`,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.5)' },
      '-=0.3'
    )
    .fromTo(
      `${containerSelector} .hero-image`,
      { opacity: 0, x: 60, scale: 0.9 },
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power3.out' },
      '-=0.8'
    );

  return tl;
};

/**
 * Scroll-triggered fade-in + slide-up animation for cards.
 * @param {string} selector - Card elements to animate
 * @param {Object} options  - Optional GSAP overrides
 */
export const animateCardsOnScroll = (selector, options = {}) => {
  gsap.fromTo(
    selector,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: selector,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      ...options,
    }
  );
};

/**
 * Animate a section heading into view.
 * @param {string} selector - Heading element selector
 */
export const animateSectionHeading = (selector) => {
  gsap.fromTo(
    selector,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: selector,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

/**
 * Page exit animation for route transitions.
 * @param {HTMLElement} el - Page container element
 * @param {Function} onComplete - Callback when animation completes
 */
export const animatePageExit = (el, onComplete) => {
  gsap.to(el, {
    opacity: 0,
    y: -20,
    duration: 0.3,
    ease: 'power2.in',
    onComplete,
  });
};

/**
 * Page enter animation.
 * @param {HTMLElement} el - Page container element
 */
export const animatePageEnter = (el) => {
  gsap.fromTo(
    el,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
  );
};

/**
 * Floating particles animation for hero background.
 * @param {string} selector - Particle elements selector
 */
export const animateFloatingParticles = (selector) => {
  const particles = gsap.utils.toArray(selector);
  particles.forEach((particle, i) => {
    gsap.to(particle, {
      y: `${gsap.utils.random(-30, 30)}px`,
      x: `${gsap.utils.random(-15, 15)}px`,
      rotation: gsap.utils.random(-20, 20),
      duration: gsap.utils.random(3, 6),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.2,
    });
  });
};

/**
 * Counter animation for stats.
 * @param {HTMLElement} el - Element to animate
 * @param {number} target  - Target number
 */
export const animateCounter = (el, target) => {
  gsap.fromTo(
    el,
    { textContent: 0 },
    {
      textContent: target,
      duration: 2,
      ease: 'power1.out',
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
      },
      onUpdate() {
        el.textContent = Math.ceil(el.textContent).toLocaleString();
      },
    }
  );
};

export { gsap, ScrollTrigger };
