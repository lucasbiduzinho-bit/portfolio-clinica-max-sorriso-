/* Max Sorriso — interatividade */
(function () {
  'use strict';

  // Navbar transitions from transparent (over dark hero) to light (after hero)
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // When hero bottom passes above the navbar, switch to light state
        if (entry.intersectionRatio < 0.15) {
          nav.classList.add('is-scrolled');
        } else {
          nav.classList.remove('is-scrolled');
        }
      },
      { threshold: [0, 0.15, 0.3], rootMargin: '-60px 0px 0px 0px' }
    );
    heroObserver.observe(hero);
  } else {
    // Fallback for old browsers
    const onScroll = () => {
      if (window.scrollY > 400) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // FAQ accordion
  document.querySelectorAll('.faq__item').forEach((item) => {
    const btn = item.querySelector('.faq__q');
    const ans = item.querySelector('.faq__a');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // close siblings
      document.querySelectorAll('.faq__item.is-open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq__a').style.maxHeight = '0px';
        }
      });
      // toggle this
      if (isOpen) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        ans.style.maxHeight = '0px';
      } else {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // Mobile menu
  const burger = document.querySelector('.nav__burger');
  let mobile;
  function buildMobile() {
    if (mobile) return mobile;
    mobile = document.createElement('nav');
    mobile.className = 'nav__mobile';
    mobile.setAttribute('aria-label', 'Menu mobile');
    const links = [
      ['#servicos', 'Serviços'],
      ['#processo', 'Como funciona'],
      ['#whatsapp', 'Atendimento'],
      ['#depoimentos', 'Depoimentos'],
      ['#faq', 'Dúvidas'],
    ];
    links.forEach(([href, label]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      a.addEventListener('click', closeMobile);
      mobile.appendChild(a);
    });
    document.body.appendChild(mobile);
    return mobile;
  }
  function closeMobile() {
    if (mobile) mobile.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger) {
    burger.addEventListener('click', () => {
      const m = buildMobile();
      const willOpen = !m.classList.contains('is-open');
      m.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  }

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section__head, .service, .step, .benefit, .testimonial, .whatsapp__copy, .phone').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .8s ease, transform .8s ease';
    observer.observe(el);
  });
})();
