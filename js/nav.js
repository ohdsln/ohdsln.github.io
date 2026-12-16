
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
            <a href="#">2025</a>
            <a href="#">2024</a>
            <a href="#">2022–2023</a>
            <a href="#">2020–2021</a>
            <a href="#">2019</a>
            <a href="#">2017–2018</a>
            <a href="works-on-paper.html">Works on Paper</a>
          </div>
        </div>


        <!-- EXHIBITIONS -->
        <div class="nav-item">
          <button class="nav-trigger" type="button" aria-expanded="false">
            Exhibitions
          </button>

          <div class="dropdown">
            <a href="#">Into the Grains (2025)</a>
            <a href="#">Two: One, and Another (2024)</a>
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
