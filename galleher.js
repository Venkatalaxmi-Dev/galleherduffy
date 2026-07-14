
  document.querySelectorAll('.promo-dots span').forEach(dot=>{
    dot.addEventListener('click',()=>{
      document.querySelectorAll('.promo-dots span').forEach(d=>d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
