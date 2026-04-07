
    function toggleTheme() {
      document.documentElement.classList.toggle('dark');
    }
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('themeToggleSidebar').addEventListener('click', toggleTheme);

    const sidebarToggle = document.getElementById('sidebar-toggle');
    const closeSidebar = () => {
      if (sidebarToggle) sidebarToggle.checked = false;
    };

    document.querySelectorAll('.sidebar-nav a, .sidebar-contact').forEach((link) => {
      link.addEventListener('click', closeSidebar);
    });

    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    if (sidebarOverlay) {
      sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    
const words   = ['developer', 'designer', 'programmer', 'strategist', 'creator'];
const target  = document.getElementById('typed-word');
let wordIndex = 0;
let charIndex = 0;
let deleting  = false;

function typeWriter() {
  const current = words[wordIndex];

  if (!deleting) {
    
    target.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      
      setTimeout(() => { deleting = true; typeWriter(); }, 1800);
      return;
    }
    setTimeout(typeWriter, 80);

  } else {
    
    target.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeWriter, 300);
      return;
    }
    setTimeout(typeWriter, 45);
  }
}

typeWriter();

let date = new Date().getFullYear();
document.querySelector('#year').textContent = date;

const scrollTopBtn = document.getElementById('scrollTopBtn');
const toggleScrollTopBtn = () => {
  if (!scrollTopBtn) return;
  if (window.scrollY > 320) {
    scrollTopBtn.classList.add('is-visible');
  } else {
    scrollTopBtn.classList.remove('is-visible');
  }
};

window.addEventListener('scroll', toggleScrollTopBtn, { passive: true });
toggleScrollTopBtn();

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// SITE PROTECTION 


//rightclick
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

document.addEventListener('keydown', function(e) {
  if (
    e.key === 'F12' ||
    (e.ctrlKey && e.key === 'u') ||
    (e.ctrlKey && e.key === 's') ||
    (e.ctrlKey && e.shiftKey && e.key === 'I') ||
    (e.ctrlKey && e.key === 'c')
  ) {
    e.preventDefault();
  }
});

document.addEventListener('selectstart', function(e) {
  e.preventDefault();
});
