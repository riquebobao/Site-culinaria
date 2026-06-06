document.addEventListener('DOMContentLoaded', function() {
  const receitaCards = document.querySelectorAll('.receita-card');
  
  receitaCards.forEach(card => {
    card.addEventListener('click', function(e) {
      const link = this.querySelector('a');
      if (link && e.target === this) {
        window.location.href = link.href;
      }
    });
  });

  const voltarLinks = document.querySelectorAll('.breadcrumb a');
  voltarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = this.getAttribute('href');
    });
  });

  console.log('Site de receitas carregado com sucesso!');
});
