const menuButton = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__links');
const navBar = document.querySelector('.nav-bar');
const mainNavLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
const pageBlocks = [...document.querySelectorAll('body > header, main > section, footer')];
const sectionLinkMap = new Map();

mainNavLinks.forEach((link) => {
  const sectionId = link.getAttribute('href').slice(1);
  if (sectionId && document.getElementById(sectionId)) sectionLinkMap.set(sectionId, link);
});

const updateActiveNavLink = () => {
  const marker = window.scrollY + Math.max(navBar?.offsetHeight || 64, window.innerHeight * 0.35);
  const activeBlock = pageBlocks.find((block) => {
    const blockTop = block.offsetTop;
    return marker >= blockTop && marker < blockTop + block.offsetHeight;
  });
  const activeLink = activeBlock?.id ? sectionLinkMap.get(activeBlock.id) : undefined;

  mainNavLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
};

const updateNavPosition = () => {
  navBar?.classList.toggle('is-scrolled', window.scrollY > 24);
  updateActiveNavLink();
};

updateNavPosition();
window.addEventListener('scroll', updateNavPosition, { passive: true });

const closeMenu = () => {
  menu?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
};

menuButton?.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});

document.querySelectorAll('.nav__links a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.classList.contains('is-open')) {
    closeMenu();
    menuButton?.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) closeMenu();
});

document.querySelectorAll('.accordion__item button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.accordion__item');
    const wasOpen = item.classList.contains('is-open');

    document.querySelectorAll('.accordion__item').forEach((entry) => {
      entry.classList.remove('is-open');
      entry.querySelector('button').setAttribute('aria-expanded', 'false');
    });

    if (!wasOpen) {
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

const courseCards = [...document.querySelectorAll('.course-card')];

const activateCourseCard = (selectedCard) => {
  courseCards.forEach((card) => {
    const isActive = card === selectedCard;
    card.classList.toggle('is-active', isActive);
    card.setAttribute('aria-expanded', String(isActive));
  });
};

courseCards.forEach((card) => {
  card.addEventListener('click', () => activateCourseCard(card));
  card.addEventListener('mouseenter', () => {
    if (window.matchMedia('(min-width: 801px)').matches) activateCourseCard(card);
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activateCourseCard(card);
    }
  });
});

const heroCarousel = document.querySelector('.hero__carousel');
const heroMessages = [...document.querySelectorAll('.hero__lead')];
const heroDots = [...document.querySelectorAll('.hero__dots button')];
let activeHeroMessage = 0;
let heroCarouselTimer;

const showHeroMessage = (index) => {
  activeHeroMessage = index;

  heroMessages.forEach((message, messageIndex) => {
    message.classList.toggle('is-active', messageIndex === activeHeroMessage);
  });

  heroDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeHeroMessage;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-current', String(isActive));
  });
};

const stopHeroCarousel = () => window.clearInterval(heroCarouselTimer);

const startHeroCarousel = () => {
  stopHeroCarousel();
  heroCarouselTimer = window.setInterval(() => {
    showHeroMessage((activeHeroMessage + 1) % heroMessages.length);
  }, 4000);
};

if (heroCarousel && heroMessages.length > 1) {
  heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showHeroMessage(index);
      startHeroCarousel();
    });
  });

  heroCarousel.addEventListener('mouseenter', stopHeroCarousel);
  heroCarousel.addEventListener('mouseleave', startHeroCarousel);
  heroCarousel.addEventListener('focusin', stopHeroCarousel);
  heroCarousel.addEventListener('focusout', startHeroCarousel);
  startHeroCarousel();
}

const gallery = document.querySelector('.gallery');
const gallerySlides = [...document.querySelectorAll('.gallery__slides img')];
const galleryDots = [...document.querySelectorAll('.gallery__dots button')];
let activeGallerySlide = 0;
let galleryTimer;

const showGallerySlide = (index) => {
  activeGallerySlide = (index + gallerySlides.length) % gallerySlides.length;

  gallerySlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeGallerySlide;
    slide.classList.toggle('is-active', isActive);
    slide.setAttribute('aria-hidden', String(!isActive));
  });

  galleryDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeGallerySlide;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-current', String(isActive));
  });
};

const stopGallery = () => window.clearInterval(galleryTimer);

const startGallery = () => {
  stopGallery();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  galleryTimer = window.setInterval(() => showGallerySlide(activeGallerySlide + 1), 5000);
};

if (gallery && gallerySlides.length > 1) {
  showGallerySlide(0);

  galleryDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showGallerySlide(index);
      startGallery();
    });
  });

  gallery.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showGallerySlide(activeGallerySlide + (event.key === 'ArrowRight' ? 1 : -1));
    galleryDots[activeGallerySlide].focus();
    startGallery();
  });

  gallery.addEventListener('mouseenter', stopGallery);
  gallery.addEventListener('mouseleave', startGallery);
  gallery.addEventListener('focusin', stopGallery);
  gallery.addEventListener('focusout', startGallery);
  startGallery();
}

const featuresCarousel = document.querySelector('.features__carousel');
const featuresTrack = featuresCarousel?.querySelector('.features__track');
const originalFeatureCards = featuresTrack ? [...featuresTrack.children] : [];
const previousFeatureButton = featuresCarousel?.querySelector('.features__arrow--previous');
const nextFeatureButton = featuresCarousel?.querySelector('.features__arrow--next');
let featurePosition = 0;
let featureCloneCount = 0;
let featureTimer;
let featureIsMoving = false;
const featureReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const visibleFeatureCards = () => window.matchMedia('(max-width: 800px)').matches ? 1 : 3;

const updateFeatureAccessibility = () => {
  const visibleCards = visibleFeatureCards();

  [...featuresTrack.children].forEach((card, index) => {
    const isVisible = index >= featurePosition && index < featurePosition + visibleCards;
    card.setAttribute('aria-hidden', String(!isVisible));
  });
};

const setFeaturePosition = (animate = true) => {
  const targetCard = featuresTrack?.children[featurePosition];
  if (!targetCard) return;

  featuresTrack.classList.toggle('is-jumping', !animate);
  featuresTrack.style.transform = `translateX(-${targetCard.offsetLeft}px)`;
  updateFeatureAccessibility();

  if (!animate) {
    void featuresTrack.offsetWidth;
    featuresTrack.classList.remove('is-jumping');
  }
};

const moveFeatures = (step) => {
  if (featureReducedMotion.matches) {
    const currentCard = (featurePosition - featureCloneCount + originalFeatureCards.length) % originalFeatureCards.length;
    const nextCard = (currentCard + step + originalFeatureCards.length) % originalFeatureCards.length;
    featurePosition = featureCloneCount + nextCard;
    setFeaturePosition(false);
    return;
  }

  if (featureIsMoving) return;

  featureIsMoving = true;
  featurePosition += step;
  setFeaturePosition();
};

const stopFeaturesCarousel = () => {
  window.clearInterval(featureTimer);
  featureTimer = undefined;
  featuresTrack?.setAttribute('aria-live', 'polite');
};

const startFeaturesCarousel = () => {
  stopFeaturesCarousel();
  if (featureReducedMotion.matches) return;
  featuresTrack?.setAttribute('aria-live', 'off');
  featureTimer = window.setInterval(() => moveFeatures(1), 5000);
};

const resumeFeaturesCarousel = () => {
  if (featuresCarousel?.matches(':hover, :focus-within')) return;
  startFeaturesCarousel();
};

const handleFeatureMotionPreference = () => {
  if (featureReducedMotion.matches) {
    stopFeaturesCarousel();
    featureIsMoving = false;
    setFeaturePosition(false);
    return;
  }

  resumeFeaturesCarousel();
};

if (featuresCarousel && featuresTrack && originalFeatureCards.length > 1) {
  featureCloneCount = Math.min(3, originalFeatureCards.length);
  const leadingCards = originalFeatureCards.slice(-featureCloneCount).map((card) => card.cloneNode(true));
  const trailingCards = originalFeatureCards.slice(0, featureCloneCount).map((card) => card.cloneNode(true));

  [...leadingCards, ...trailingCards].forEach((card) => card.setAttribute('aria-hidden', 'true'));
  leadingCards.reverse().forEach((card) => featuresTrack.prepend(card));
  trailingCards.forEach((card) => featuresTrack.append(card));

  featurePosition = featureCloneCount;
  setFeaturePosition(false);

  featuresTrack.addEventListener('transitionend', (event) => {
    if (event.target !== featuresTrack || event.propertyName !== 'transform') return;
    if (featurePosition >= featureCloneCount + originalFeatureCards.length) {
      featurePosition -= originalFeatureCards.length;
      setFeaturePosition(false);
    } else if (featurePosition < featureCloneCount) {
      featurePosition += originalFeatureCards.length;
      setFeaturePosition(false);
    }
    featureIsMoving = false;
  });

  featuresTrack.addEventListener('transitioncancel', (event) => {
    if (event.target === featuresTrack && event.propertyName === 'transform') featureIsMoving = false;
  });

  previousFeatureButton?.addEventListener('click', () => moveFeatures(-1));
  nextFeatureButton?.addEventListener('click', () => moveFeatures(1));

  featuresCarousel.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveFeatures(event.key === 'ArrowRight' ? 1 : -1);
  });

  featuresCarousel.addEventListener('mouseenter', stopFeaturesCarousel);
  featuresCarousel.addEventListener('mouseleave', resumeFeaturesCarousel);
  featuresCarousel.addEventListener('focusin', stopFeaturesCarousel);
  featuresCarousel.addEventListener('focusout', resumeFeaturesCarousel);
  window.addEventListener('resize', () => {
    featureIsMoving = false;
    setFeaturePosition(false);
  });
  featureReducedMotion.addEventListener('change', handleFeatureMotionPreference);
  startFeaturesCarousel();
}

document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});
