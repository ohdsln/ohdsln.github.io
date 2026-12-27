/* ========================================
   COMMON HEADER
======================================== */

const headerContainer = document.getElementById('site-header');

if (headerContainer) {
  headerContainer.innerHTML = `
    <header>
      <a href="index.html" class="site-name">Dasole Oh</a>

      <nav id="main-nav">

        <!-- WORKS -->
        <div class="nav-item">
          <button class="nav-trigger" type="button" aria-expanded="false">
            Works
          </button>

          <div class="dropdown">
            <a href="works-2025-2026.html">2025–2026</a>
            <a href="works-2024.html">2024</a>
            <a href="works-2022-2023.html">2022–2023</a>
            <a href="works-2020-2021.html">2020–2021</a>
            <a href="works-2019.html">2019</a>
            <a href="works-2017-2018.html">2017–2018</a>
            <a href="works-on-paper.html">Works on Paper</a>
          </div>
        </div>


        <!-- EXHIBITIONS -->
        <div class="nav-item">
          <button class="nav-trigger" type="button" aria-expanded="false">
            Exhibitions
          </button>

          <div class="dropdown">
            <a href="into-the-grains-2025.html">Into the Grains (2025)</a>
            <a href="two-one-and-another-2024.html">Two: One, and Another (2024)</a>
            <a href="strata-of-the-vulnerables-2023.html">
              Strata of the Vulnerables (2023)
            </a>
          </div>
        </div>


        <!-- STATEMENT -->
        <div class="nav-item">
          <a href="statement.html" class="nav-trigger" style="padding-bottom: 8px;">
            Statement
          </a>
        </div>


        <!-- CV / CONTACT -->
        <div class="nav-item">
          <a href="cv-contact.html" class="nav-trigger" style="padding-bottom: 8px;">
            CV/Contact
          </a>
        </div>

      </nav>
    </header>
  `;


  /* ========================================
     DROPDOWN NAVIGATION
  ======================================== */

  const nav = document.getElementById('main-nav');
  const navItems = document.querySelectorAll('.nav-item');

  let activeItem = null;
  let pinnedItem = null;


  function closeMenus() {
    navItems.forEach(item => {
      item.classList.remove('is-open');

      const button = item.querySelector('.nav-trigger');

      if (button && button.tagName === 'BUTTON') {
        button.setAttribute('aria-expanded', 'false');
      }
    });

    activeItem = null;
    pinnedItem = null;
  }


  function openMenu(item) {
    navItems.forEach(menu => {
      menu.classList.remove('is-open');

      const button = menu.querySelector('.nav-trigger');

      if (button && button.tagName === 'BUTTON') {
        button.setAttribute('aria-expanded', 'false');
      }
    });

    if (activeItem === item && !pinnedItem) {
      activeItem = null;
      return;
    }

    item.classList.add('is-open');

    const button = item.querySelector('.nav-trigger');

    if (button && button.tagName === 'BUTTON') {
      button.setAttribute('aria-expanded', 'true');
    }

    activeItem = item;
  }


  /* Open dropdowns when hovering over their menu titles */

  navItems.forEach(item => {
    const button = item.querySelector('button.nav-trigger');

    if (button) {
      item.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          pinnedItem = null;
          openMenu(item);
        }
      });

      button.addEventListener('click', (event) => {
        event.stopPropagation();

        if (pinnedItem === item) {
          closeMenus();
        } else {
          pinnedItem = item;
          openMenu(item);
        }
      });
    }
  });


  /* Close the active dropdown when the pointer moves over another menu title */

  nav.addEventListener('pointermove', (event) => {
    if (!activeItem || pinnedItem) {
      return;
    }

    const pointerOnAnotherItem = Array.from(navItems).some(item => {
      if (item === activeItem) {
        return false;
      }

      const rect = item.getBoundingClientRect();

      return (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      );
    });

    if (pointerOnAnotherItem) {
      closeMenus();
    }
  });


  /* Close dropdowns when leaving the entire navigation area */

  nav.addEventListener('mouseleave', () => {
    if (pinnedItem) {
      return;
    }

    closeMenus();
  });


  /* Close dropdowns when clicking outside the navigation */

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) {
      closeMenus();
    }
  });

}


/* ========================================
   BACK TO TOP BUTTON
   <body data-back-to-top> 이 있는 페이지에서만 만들어지고,
   스크롤을 내린 뒤에만 나타남 (모양은 css/style.css의 .to-top)
======================================== */

if (document.body.hasAttribute('data-back-to-top')) {
  const SHOW_AFTER = 400; // 이만큼(px) 내려가면 나타남

  const toTopButton = document.createElement('button');
  toTopButton.className = 'to-top';
  toTopButton.type = 'button';
  toTopButton.setAttribute('aria-label', 'Back to top');
  toTopButton.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  `;
  document.body.appendChild(toTopButton);

  const updateToTopButton = () => {
    toTopButton.classList.toggle('is-visible', window.scrollY > SHOW_AFTER);
  };

  toTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', updateToTopButton, { passive: true });
  updateToTopButton();
}


/* ========================================
   CAPTION SIZE: cm 옆에 inch 병기
   작품 캡션(.work-caption-info)의 "72.7×60.6cm"를
   "72.7×60.6cm (28.6×23.9in)"로 자동 변환 (소수 첫째 자리)
======================================== */

document.querySelectorAll('.work-caption-info').forEach((caption) => {
  const text = caption.textContent;

  // 이미 inch가 있거나 cm 크기가 없으면 그대로 둠
  if (/\d\s*in\b/i.test(text)) return;

  caption.textContent = text.replace(
    /(\d+(?:\.\d+)?)\s*[×xX]\s*(\d+(?:\.\d+)?)\s*cm/,
    (match, width, height) => {
      const toInch = (cm) => (parseFloat(cm) / 2.54).toFixed(1);
      return `${match} (${toInch(width)}×${toInch(height)}in)`;
    }
  );
});
