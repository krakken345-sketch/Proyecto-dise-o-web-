// main.js - small helpers
document.addEventListener('DOMContentLoaded', function(){
  // Parallax fallback for mobile: turn off fixed attachment
  if (window.innerWidth < 768){
    document.querySelectorAll('.parallax').forEach(el => {
      el.style.backgroundAttachment = 'scroll';
    });
  }
});
