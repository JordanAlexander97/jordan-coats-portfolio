(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.animate([{ transform: 'translateY(16px)' }, { transform: 'translateY(0)' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.05 });
    document.querySelectorAll('.section-heading, .featured-film, .work-pair > a, .software-feature').forEach(element => reveal.observe(element));
    reducedMotion.addEventListener('change', event => {
      if (event.matches) {
        reveal.disconnect();
        document.getAnimations().forEach(animation => animation.finish());
      }
    });
  }
})();
