/**
* Template Name: Gp
* Template URL: https://bootstrapmade.com/gp-free-multipurpose-html-bootstrap-template/
* Updated: Aug 15 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Show proof of work before commercial options on the home page.
   * Moving the node preserves a single source of truth for both languages.
   */
  const homePortfolio = document.querySelector('#portfolio');
  const homePricing = document.querySelector('#pricing');
  if (homePortfolio && homePricing) {
    homePricing.before(homePortfolio);
  }

  /**
   * Interactive project route selector
   */
  document.querySelectorAll('[data-project-navigator]').forEach(navigator => {
    const tabs = Array.from(navigator.querySelectorAll('[data-route-tab]'));
    const panels = Array.from(navigator.querySelectorAll('[data-route-panel]'));
    const previousButton = navigator.querySelector('[data-route-previous]');
    const nextButton = navigator.querySelector('[data-route-next]');
    const toggleButton = navigator.querySelector('[data-route-toggle]');
    const counter = navigator.querySelector('[data-route-counter]');
    const progress = navigator.querySelector('[data-route-progress]');
    const routeContent = navigator.querySelector('.project-route-content');
    const navigatorSection = navigator.closest('.project-navigator') || navigator;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const routeDuration = Number(navigator.dataset.routeDuration) || 6500;
    const pauseReasons = new Set();
    let currentIndex = Math.max(tabs.findIndex(tab => tab.classList.contains('is-active')), 0);
    let progressAnimation = null;
    let routeTimer = null;
    let routeTransitionTimer = null;
    let routeReady = false;
    let manuallyPaused = reducedMotion;

    function formatRouteNumber(value) {
      return String(value).padStart(2, '0');
    }

    function cancelProgress() {
      if (progressAnimation) {
        progressAnimation.cancel();
        progressAnimation = null;
      }
      if (routeTimer) {
        window.clearTimeout(routeTimer);
        routeTimer = null;
      }
    }

    function autoplayIsPaused() {
      return manuallyPaused || reducedMotion || pauseReasons.size > 0;
    }

    function updateToggleButton() {
      if (!toggleButton) return;
      const icon = toggleButton.querySelector('i');
      toggleButton.setAttribute('aria-pressed', String(manuallyPaused));
      toggleButton.setAttribute('aria-label', manuallyPaused ? navigator.dataset.routePlayLabel : navigator.dataset.routePauseLabel);
      icon?.classList.toggle('bi-play-fill', manuallyPaused);
      icon?.classList.toggle('bi-pause-fill', !manuallyPaused);
      navigator.classList.toggle('is-route-paused', autoplayIsPaused());
    }

    function startProgress() {
      cancelProgress();

      if (routeTransitionTimer) {
        updateToggleButton();
        return;
      }

      if (autoplayIsPaused()) {
        if (progress) progress.style.transform = reducedMotion ? 'scaleX(1)' : 'scaleX(0)';
        updateToggleButton();
        return;
      }

      if (!progress) {
        routeTimer = window.setTimeout(() => {
          routeTimer = null;
          activateRouteByIndex(currentIndex + 1);
        }, routeDuration);
        updateToggleButton();
        return;
      }

      progressAnimation = progress.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: routeDuration, easing: 'linear', fill: 'forwards' }
      );
      progressAnimation.onfinish = () => {
        progressAnimation = null;
        activateRouteByIndex(currentIndex + 1);
      };
      updateToggleButton();
    }

    function pauseProgress(reason) {
      pauseReasons.add(reason);
      if (progressAnimation) {
        progressAnimation.pause();
      } else if (routeTimer) {
        window.clearTimeout(routeTimer);
        routeTimer = null;
      }
      updateToggleButton();
    }

    function resumeProgress(reason) {
      const wasPausedForReason = pauseReasons.delete(reason);
      if (!wasPausedForReason) {
        updateToggleButton();
        return;
      }
      if (autoplayIsPaused()) {
        updateToggleButton();
        return;
      }

      if (progressAnimation) {
        progressAnimation.play();
      } else {
        startProgress();
      }
      updateToggleButton();
    }

    function activateRoute(activeTab, moveFocus = false, announce = false) {
      const route = activeTab.dataset.routeTab;
      const nextIndex = tabs.indexOf(activeTab);
      const currentPanel = panels[currentIndex];
      const nextPanel = panels.find(panel => panel.dataset.routePanel === route);
      const shouldAnimate = routeReady && !reducedMotion && currentPanel && nextPanel && currentPanel !== nextPanel;

      if (routeTransitionTimer && currentPanel === nextPanel) {
        if (moveFocus) activeTab.focus();
        return;
      }

      cancelProgress();
      if (routeTransitionTimer) {
        window.clearTimeout(routeTransitionTimer);
        routeTransitionTimer = null;
      }

      panels.forEach(panel => panel.classList.remove('is-route-entering', 'is-route-leaving'));
      currentIndex = nextIndex;

      tabs.forEach(tab => {
        const isActive = tab === activeTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      if (shouldAnimate) {
        panels.forEach(panel => {
          panel.hidden = panel !== currentPanel && panel !== nextPanel;
        });
        currentPanel.hidden = false;
        nextPanel.hidden = false;
        currentPanel.classList.add('is-route-leaving');
        nextPanel.classList.add('is-route-entering');

        routeTransitionTimer = window.setTimeout(() => {
          panels.forEach(panel => {
            const isActivePanel = panel === nextPanel;
            panel.hidden = !isActivePanel;
            panel.classList.remove('is-route-entering', 'is-route-leaving');
          });
          routeTransitionTimer = null;
          startProgress();
        }, 540);
      } else {
        panels.forEach(panel => {
          panel.hidden = panel !== nextPanel;
        });
        routeReady = true;
      }

      if (counter) counter.textContent = `${formatRouteNumber(currentIndex + 1)} / ${formatRouteNumber(tabs.length)}`;
      if (routeContent) routeContent.setAttribute('aria-live', announce ? 'polite' : 'off');

      if (moveFocus) activeTab.focus();
      if (!shouldAnimate) startProgress();
    }

    function activateRouteByIndex(index, moveFocus = false, announce = false) {
      const normalizedIndex = (index + tabs.length) % tabs.length;
      activateRoute(tabs[normalizedIndex], moveFocus, announce);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateRoute(tab, false, true));
      tab.addEventListener('keydown', event => {
        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === null) return;

        event.preventDefault();
        activateRouteByIndex(nextIndex, true, true);
      });
    });

    previousButton?.addEventListener('click', () => activateRouteByIndex(currentIndex - 1, false, true));
    nextButton?.addEventListener('click', () => activateRouteByIndex(currentIndex + 1, false, true));

    toggleButton?.addEventListener('click', () => {
      manuallyPaused = !manuallyPaused;
      if (manuallyPaused) {
        progressAnimation?.pause();
      } else if (progressAnimation) {
        progressAnimation.play();
      } else {
        startProgress();
      }
      updateToggleButton();
    });

    navigator.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible')) pauseProgress('focus');
    });
    navigator.addEventListener('focusout', event => {
      if (!navigator.contains(event.relatedTarget)) resumeProgress('focus');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseProgress('visibility');
      else resumeProgress('visibility');
    });

    let routeVisibilityFrame = null;

    function syncRouteVisibility() {
      const bounds = navigator.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0));
      const isVisible = visibleHeight >= Math.min(bounds.height * 0.28, window.innerHeight * 0.28);
      navigatorSection.classList.toggle('is-in-view', isVisible);
      if (isVisible) resumeProgress('viewport');
      else pauseProgress('viewport');
      routeVisibilityFrame = null;
    }

    function requestRouteVisibilitySync() {
      if (routeVisibilityFrame === null) routeVisibilityFrame = window.requestAnimationFrame(syncRouteVisibility);
    }

    pauseReasons.add('viewport');
    syncRouteVisibility();
    document.addEventListener('scroll', requestRouteVisibilitySync, { passive: true });
    window.addEventListener('resize', requestRouteVisibilitySync, { passive: true });

    if (reducedMotion && toggleButton) toggleButton.disabled = true;
    activateRouteByIndex(currentIndex);
  });

  /**
   * Lightweight reading progress for the fixed header
   */
  const scrollProgress = document.querySelector('[data-scroll-progress]');
  if (scrollProgress) {
    let progressFrame = null;

    function updateScrollProgress() {
      const availableScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = availableScroll > 0 ? Math.min(Math.max(window.scrollY / availableScroll, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${progress})`;
      progressFrame = null;
    }

    function requestProgressUpdate() {
      if (progressFrame === null) progressFrame = window.requestAnimationFrame(updateScrollProgress);
    }

    updateScrollProgress();
    document.addEventListener('scroll', requestProgressUpdate, { passive: true });
    window.addEventListener('resize', requestProgressUpdate, { passive: true });
  }

  /**
   * Keep the mobile action bar useful without covering the final contact step
   */
  const mobileActionBar = document.querySelector('[data-mobile-action-bar]');
  const contactSection = document.querySelector('#contact');
  if (mobileActionBar && contactSection && 'IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => mobileActionBar.classList.toggle('is-hidden', entry.isIntersecting));
    }, { threshold: 0.12 });
    contactObserver.observe(contactSection);
  }

  /**
   * Desktop chapter wayfinding
   */
  const journeyRail = document.querySelector('[data-journey-rail]');
  if (journeyRail) {
    const journeyLinks = Array.from(journeyRail.querySelectorAll('[data-journey-link]'));
    const journeySections = journeyLinks
      .map(link => document.querySelector(link.hash))
      .filter(Boolean);

    function activateJourneyStep(sectionId) {
      journeyLinks.forEach(link => {
        const isActive = link.hash === `#${sectionId}`;
        if (isActive) {
          link.setAttribute('aria-current', 'step');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    const orderedJourneySections = journeySections
      .slice()
      .sort((first, second) => first.offsetTop - second.offsetTop);
    let journeyFrame = null;

    function syncJourneyStep() {
      if (!orderedJourneySections.length) return;

      const documentHeight = document.documentElement.scrollHeight;
      const isAtDocumentEnd = window.scrollY + window.innerHeight >= documentHeight - 80;
      let activeSection = orderedJourneySections[0];

      if (isAtDocumentEnd) {
        activeSection = orderedJourneySections[orderedJourneySections.length - 1];
      } else {
        const activationLine = window.innerHeight * 0.38;
        orderedJourneySections.forEach(section => {
          if (section.getBoundingClientRect().top <= activationLine) activeSection = section;
        });
      }

      activateJourneyStep(activeSection.id);
      journeyFrame = null;
    }

    function requestJourneySync() {
      if (journeyFrame === null) journeyFrame = window.requestAnimationFrame(syncJourneyStep);
    }

    syncJourneyStep();
    document.addEventListener('scroll', requestJourneySync, { passive: true });
    window.addEventListener('resize', requestJourneySync, { passive: true });
  }

  /**
   * Accessible technology stack explorer
   */
  document.querySelectorAll('[data-technology-explorer]').forEach(explorer => {
    const tabs = Array.from(explorer.querySelectorAll('[data-technology-tab]'));
    const panels = Array.from(explorer.querySelectorAll('[data-technology-panel]'));
    const explorerSection = explorer.closest('.technology-explorer') || explorer;
    const technologyDuration = Number(explorer.dataset.technologyDuration) || 3000;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pauseReasons = new Set();
    let currentIndex = Math.max(tabs.findIndex(tab => tab.classList.contains('is-active')), 0);
    let technologyTimer = null;

    function cancelTechnologyTimer() {
      if (!technologyTimer) return;
      window.clearTimeout(technologyTimer);
      technologyTimer = null;
    }

    function technologyIsPaused() {
      return reducedMotion || pauseReasons.size > 0;
    }

    function scheduleTechnologyChange() {
      cancelTechnologyTimer();
      if (technologyIsPaused()) return;
      technologyTimer = window.setTimeout(() => {
        technologyTimer = null;
        activateTechnologyByIndex(currentIndex + 1);
      }, technologyDuration);
    }

    function activateTechnology(activeTab, moveFocus = false) {
      const technology = activeTab.dataset.technologyTab;
      currentIndex = tabs.indexOf(activeTab);
      explorer.dataset.technologyActive = technology;
      explorerSection.dataset.technologyActive = technology;
      tabs.forEach(tab => {
        const isActive = tab === activeTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });
      panels.forEach(panel => {
        panel.hidden = panel.dataset.technologyPanel !== technology;
      });
      if (moveFocus) activeTab.focus();
      scheduleTechnologyChange();
    }

    function activateTechnologyByIndex(index, moveFocus = false) {
      const normalizedIndex = (index + tabs.length) % tabs.length;
      activateTechnology(tabs[normalizedIndex], moveFocus);
    }

    function pauseTechnology(reason) {
      pauseReasons.add(reason);
      cancelTechnologyTimer();
    }

    function resumeTechnology(reason) {
      const wasPausedForReason = pauseReasons.delete(reason);
      if (wasPausedForReason) scheduleTechnologyChange();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTechnology(tab));
      tab.addEventListener('keydown', event => {
        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activateTechnologyByIndex(nextIndex, true);
      });
    });

    explorer.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible')) pauseTechnology('focus');
    });
    explorer.addEventListener('focusout', event => {
      if (!explorer.contains(event.relatedTarget)) resumeTechnology('focus');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseTechnology('visibility');
      else resumeTechnology('visibility');
    });

    let technologyVisibilityFrame = null;
    function syncTechnologyVisibility() {
      const bounds = explorerSection.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0));
      const isVisible = visibleHeight >= Math.min(bounds.height * 0.25, window.innerHeight * 0.25);
      if (isVisible) resumeTechnology('viewport');
      else pauseTechnology('viewport');
      technologyVisibilityFrame = null;
    }

    function requestTechnologyVisibilitySync() {
      if (technologyVisibilityFrame === null) technologyVisibilityFrame = window.requestAnimationFrame(syncTechnologyVisibility);
    }

    pauseReasons.add('viewport');
    syncTechnologyVisibility();
    document.addEventListener('scroll', requestTechnologyVisibilitySync, { passive: true });
    window.addEventListener('resize', requestTechnologyVisibilitySync, { passive: true });
    activateTechnologyByIndex(currentIndex);
  });

  /**
   * Lightweight 3D parallax for the spherical core in chapter 06.
   */
  const contactVisualSection = document.querySelector('.call-to-action');
  const contactVisual = contactVisualSection?.querySelector('.cta-visual');
  const contactVisualCore = contactVisual?.querySelector('.cta-visual-core');
  const canUseCoreParallax = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (contactVisualSection && contactVisual && contactVisualCore && canUseCoreParallax) {
    let coreFrame = null;
    let corePointerX = 0;
    let corePointerY = 0;

    function renderCoreParallax() {
      contactVisualCore.style.setProperty('--core-shift-x', `${corePointerX * 10}px`);
      contactVisualCore.style.setProperty('--core-shift-y', `${corePointerY * 8}px`);
      contactVisualCore.style.setProperty('--core-rotate-x', `${corePointerY * -9}deg`);
      contactVisualCore.style.setProperty('--core-rotate-y', `${corePointerX * 11}deg`);
      coreFrame = null;
    }

    contactVisualSection.addEventListener('pointermove', event => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const bounds = contactVisualSection.getBoundingClientRect();
      corePointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
      corePointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
      contactVisual.classList.add('is-core-active');
      if (coreFrame === null) coreFrame = window.requestAnimationFrame(renderCoreParallax);
    }, { passive: true });

    contactVisualSection.addEventListener('pointerleave', () => {
      corePointerX = 0;
      corePointerY = 0;
      contactVisual.classList.remove('is-core-active');
      if (coreFrame === null) coreFrame = window.requestAnimationFrame(renderCoreParallax);
    });
  }

  /**
   * Matching 3D parallax for the GPC sphere in the hero system visual.
   */
  const heroSystemVisual = document.querySelector('.hero-system-visual');
  const heroSystemCore = heroSystemVisual?.querySelector('.hero-system-core');

  if (heroSystemVisual && heroSystemCore && canUseCoreParallax) {
    let heroCoreFrame = null;
    let heroCorePointerX = 0;
    let heroCorePointerY = 0;

    function renderHeroCoreParallax() {
      heroSystemCore.style.setProperty('--hero-core-shift-x', `${heroCorePointerX * 8}px`);
      heroSystemCore.style.setProperty('--hero-core-shift-y', `${heroCorePointerY * 7}px`);
      heroSystemCore.style.setProperty('--hero-core-rotate-x', `${heroCorePointerY * -8}deg`);
      heroSystemCore.style.setProperty('--hero-core-rotate-y', `${heroCorePointerX * 10}deg`);
      heroCoreFrame = null;
    }

    heroSystemVisual.addEventListener('pointermove', event => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const bounds = heroSystemVisual.getBoundingClientRect();
      heroCorePointerX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
      heroCorePointerY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
      heroSystemVisual.classList.add('is-core-active');
      if (heroCoreFrame === null) heroCoreFrame = window.requestAnimationFrame(renderHeroCoreParallax);
    }, { passive: true });

    heroSystemVisual.addEventListener('pointerleave', () => {
      heroCorePointerX = 0;
      heroCorePointerY = 0;
      heroSystemVisual.classList.remove('is-core-active');
      if (heroCoreFrame === null) heroCoreFrame = window.requestAnimationFrame(renderHeroCoreParallax);
    });
  }

  /**
   * Desktop hover intent for the capability modal triggers in chapter 02.
   * Click, keyboard and touch keep Bootstrap's native behavior.
   */
  const canHoverCapabilityModals = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHoverCapabilityModals && window.bootstrap?.Modal) {
    document.querySelectorAll('.capability-actions [data-bs-toggle="modal"]').forEach(trigger => {
      let hoverIntentTimer = null;

      function cancelHoverIntent() {
        if (hoverIntentTimer) {
          window.clearTimeout(hoverIntentTimer);
          hoverIntentTimer = null;
        }
        trigger.classList.remove('is-hover-pending');
      }

      trigger.addEventListener('pointerenter', () => {
        if (document.querySelector('.modal.show')) return;
        cancelHoverIntent();
        trigger.classList.add('is-hover-pending');
        hoverIntentTimer = window.setTimeout(() => {
          hoverIntentTimer = null;
          trigger.classList.remove('is-hover-pending');
          const modalElement = document.querySelector(trigger.dataset.bsTarget);
          if (!modalElement || document.querySelector('.modal.show')) return;
          window.bootstrap.Modal.getOrCreateInstance(modalElement).show();
        }, 420);
      });

      trigger.addEventListener('pointerleave', cancelHoverIntent);
      trigger.addEventListener('pointercancel', cancelHoverIntent);
      trigger.addEventListener('click', cancelHoverIntent);
      window.addEventListener('blur', cancelHoverIntent);
    });
  }

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    const isOpen = document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNavToggleBtn.setAttribute(
      'aria-label',
      isOpen ? mobileNavToggleBtn.dataset.labelClose : mobileNavToggleBtn.dataset.labelOpen
    );
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    let preloaderDismissed = false;
    function dismissPreloader() {
      if (preloaderDismissed) return;
      preloaderDismissed = true;
      preloader.classList.add('is-hidden');
      window.setTimeout(() => preloader.remove(), 220);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', dismissPreloader, { once: true });
    } else {
      dismissPreloader();
    }
    window.setTimeout(dismissPreloader, 450);
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function revealAosFallback() {
    document.documentElement.classList.add('aos-fallback');
  }

  function aosInit() {
    if (typeof window.AOS === 'undefined') {
      revealAosFallback();
      return;
    }

    document.documentElement.classList.remove('aos-fallback');
    AOS.init({
      duration: 520,
      easing: 'ease-in-out',
      offset: 60,
      once: true,
      mirror: false
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aosInit, { once: true });
  } else {
    aosInit();
  }

  window.addEventListener('load', () => {
    if (typeof window.AOS !== 'undefined') window.AOS.refreshHard();
  }, { once: true });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox === 'function' && document.querySelector('.glightbox')) {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    const defaultFilter = filter;
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
    const portfolioToggle = isotopeItem.querySelector('.portfolio-toggle');

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });

      window.requestAnimationFrame(() => {
        if (typeof window.AOS !== 'undefined') window.AOS.refreshHard();
      });

      if (portfolioToggle) {
        const toggleLabel = portfolioToggle.querySelector('[data-portfolio-toggle-label]');

        portfolioToggle.addEventListener('click', function() {
          const willShowAll = this.getAttribute('aria-expanded') !== 'true';
          this.setAttribute('aria-expanded', willShowAll ? 'true' : 'false');
          toggleLabel.textContent = willShowAll ? this.dataset.showFeatured : this.dataset.showAll;
          this.querySelector('i')?.classList.toggle('bi-arrow-up-left', willShowAll);
          this.querySelector('i')?.classList.toggle('bi-arrow-down-right', !willShowAll);

          isotopeItem.querySelectorAll('.isotope-filters li').forEach(item => item.classList.remove('filter-active'));
          const selectedFilter = isotopeItem.querySelector(`.isotope-filters li[data-filter="${willShowAll ? '*' : defaultFilter}"]`);
          selectedFilter?.classList.add('filter-active');

          initIsotope.arrange({
            filter: willShowAll ? '*' : defaultFilter
          });
        });
      }
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.setAttribute('role', 'button');
      filters.setAttribute('tabindex', '0');

      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof window.AOS !== 'undefined') window.AOS.refreshHard();

        if (portfolioToggle) {
          const isFeatured = this.getAttribute('data-filter') === defaultFilter;
          portfolioToggle.setAttribute('aria-expanded', isFeatured ? 'false' : 'true');
          portfolioToggle.querySelector('[data-portfolio-toggle-label]').textContent = isFeatured ? portfolioToggle.dataset.showAll : portfolioToggle.dataset.showFeatured;
          portfolioToggle.querySelector('i')?.classList.toggle('bi-arrow-up-left', !isFeatured);
          portfolioToggle.querySelector('i')?.classList.toggle('bi-arrow-down-right', isFeatured);
        }
      }, false);

      filters.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.click();
        }
      });
    });

  });

  /**
   * Initiate Pure Counter
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
