const cards = [...document.querySelectorAll('.card strong')];

cards.forEach((metric, index) => {
  metric.animate(
    [
      { transform: 'translateY(8px)', opacity: 0 },
      { transform: 'translateY(0)', opacity: 1 },
    ],
    {
      duration: 500,
      delay: 120 * index,
      fill: 'forwards',
      easing: 'cubic-bezier(.2,.7,.2,1)',
    }
  );
});
