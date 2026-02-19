// ===================================
//  NAVIGATION
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// FADE IN ON SCROLL ANIMATION
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);


document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ===================================
// ACTIVE NAVIGATION LINK
// ===================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
    }
});

});
// ===================================
// NAVBAR BACKGROUND ON SCROLL
// ===================================
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 77, 104, 0.98)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.2)';
    } else {
        nav.style.background = 'rgba(10, 77, 104, 0.95)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }
});

// ===================================
// STAGGERED ANIMATION FOR CARDS
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.15}s`;
    });
});

// ===================================
// TECH ITEM HOVER EFFECT
// ===================================
document.querySelectorAll('.tech-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.08)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// LOADING ANIMATION
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// un bouton "retour en haut
// ===================================

function createScrollTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-top-btn';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--accent);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        } else {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        if (window.scrollY > 500) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
}


 createScrollTopButton();

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c✨ Présentation Alternance - Hiba El Harrab', 'color: #05bfdb; font-size: 20px; font-weight: bold;');
console.log('%cApplication Cloud ML pour Analyse Pétrolière', 'color: #0a4d68; font-size: 14px;');

// ===================================
// MOBILE MENU
// ===================================

const hamburger = document.getElementById('hamburger');
const navLinksMobile = document.getElementById('nav-links');

if (hamburger && navLinksMobile) {
    hamburger.addEventListener('click', () => {
        navLinksMobile.classList.toggle('active');
    });
}

// ==============================
// Lightbox pour les captures d'écran
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (!lightbox || !lightboxImg || !lightboxCaption) return;

  function openLightbox(imgEl) {
    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt || "Capture";
    const title =
      imgEl.closest(".screenshot-item")?.querySelector("h3")?.textContent || "";
    lightboxCaption.textContent = title;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    lightboxCaption.textContent = "";
  }

  document.querySelectorAll(".screenshot-img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
});
