document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("#primary-nav");
  const pathLang = window.location.pathname.split("/").filter(Boolean)[0] || "";
  const pageLang = (document.documentElement.lang || pathLang || "zh-CN").toLowerCase();
  const copyByLang = {
    zh: {
      locale: "zh-CN",
      datePlaceholder: "选择日期或日期范围",
      rangeSeparator: " 至 ",
      dateHelp: "选择拍摄日期；如果是多日拍摄，可以再添加结束日期。",
      dateRangeHelp: "请选择结束日期。只拍一天时，不需要添加结束日期。",
      addEndDate: "添加结束日期",
      changeEndDate: "修改结束日期",
      sendingMessage: "正在发送你的咨询...",
      sendingButton: "发送中...",
      formError: "表单暂时无法发送。",
      formSuccess: "谢谢，你的咨询已经发送。Fiona 会在 48 小时内回复。",
      formFailure: "发送时出现问题。请直接发送邮件到 contact@fionatangstudio.com 联系 Fiona。",
      wechatCopied: "已复制",
      wechatCopyError: "请手动复制",
    },
    en: {
      locale: "en-GB",
      datePlaceholder: "Select a date or date range",
      rangeSeparator: " to ",
      dateHelp: "Choose the session date; add an end date only if you need a range.",
      dateRangeHelp: "Choose the end date. For a one-day session, you do not need an end date.",
      addEndDate: "Add an end date",
      changeEndDate: "Change end date",
      sendingMessage: "Sending your inquiry...",
      sendingButton: "Sending...",
      formError: "The form cannot be sent right now",
      formSuccess: "Thank you, your inquiry has been sent, Fiona will reply within 48 hours",
      formFailure: "Something went wrong, please email contact@fionatangstudio.com to contact Fiona",
      wechatCopied: "Copied",
      wechatCopyError: "Copy manually",
    },
    fr: {
      locale: "fr-FR",
      datePlaceholder: "Choisir une date ou une période",
      rangeSeparator: " au ",
      dateHelp: "Choisissez la date de séance; ajoutez une date de fin uniquement si nécessaire.",
      dateRangeHelp: "Choisissez la date de fin. Pour une séance d'une journée, elle n'est pas nécessaire.",
      addEndDate: "Ajouter une date de fin",
      changeEndDate: "Modifier la date de fin",
      sendingMessage: "Envoi de votre demande...",
      sendingButton: "Envoi...",
      formError: "Le formulaire ne peut pas être envoyé pour le moment",
      formSuccess: "Merci, votre demande a été envoyée, Fiona vous répondra sous 48 heures",
      formFailure: "Un problème est survenu, écrivez directement à contact@fionatangstudio.com pour contacter Fiona",
      wechatCopied: "Copié",
      wechatCopyError: "Copie manuelle",
    },
    de: {
      locale: "de-DE",
      datePlaceholder: "Datum oder Zeitraum auswählen",
      rangeSeparator: " bis ",
      dateHelp: "Wählen Sie das Session-Datum; fügen Sie nur bei Bedarf ein Enddatum hinzu.",
      dateRangeHelp: "Wählen Sie das Enddatum. Für eine eintägige Session ist kein Enddatum nötig.",
      addEndDate: "Enddatum hinzufügen",
      changeEndDate: "Enddatum ändern",
      sendingMessage: "Ihre Anfrage wird gesendet...",
      sendingButton: "Wird gesendet...",
      formError: "Das Formular kann gerade nicht gesendet werden",
      formSuccess: "Danke, Ihre Anfrage wurde gesendet, Fiona antwortet innerhalb von 48 Stunden",
      formFailure: "Es ist ein Problem aufgetreten, schreiben Sie bitte direkt an contact@fionatangstudio.com",
      wechatCopied: "Kopiert",
      wechatCopyError: "Manuell kopieren",
    },
  };
  const copy = copyByLang[pathLang] || copyByLang[pageLang.slice(0, 2)] || copyByLang.zh;

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
  document.querySelectorAll(".primary-nav a, .footer-links a").forEach((link) => {
    const href = link.getAttribute("href");
    const linkPath = new URL(href, window.location.origin).pathname.replace(/\/index\.html$/, "/");
    if (linkPath === currentPath) {
      link.classList.add("is-active");
    }
  });

  const wechat = document.querySelector(".footer-wechat");
  if (wechat) {
    const wechatSummary = wechat.querySelector("summary");
    const wechatId = wechat.querySelector(".footer-wechat-id");
    const wechatCopy = wechat.querySelector(".footer-wechat-copy");
    const wechatStatus = wechat.querySelector(".footer-wechat-status");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      wechatCopy.hidden = false;
      wechatCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(wechatId.value);
          if (wechat.open) wechatStatus.textContent = copy.wechatCopied;
        } catch {
          if (!wechat.open) return;
          wechatId.focus();
          wechatId.select();
          wechatStatus.textContent = copy.wechatCopyError;
        }
      });
    }

    wechat.addEventListener("toggle", () => {
      if (!wechat.open) wechatStatus.textContent = "";
    });

    wechat.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !wechat.open) return;
      wechat.open = false;
      wechatSummary.focus();
    });

    document.addEventListener("click", (event) => {
      if (wechat.open && !wechat.contains(event.target)) wechat.open = false;
    });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToAnchorWithHeader = (target, options = {}) => {
    if (!target) return;
    const header = document.querySelector(".site-header");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const offset = Math.ceil(headerHeight + 52);
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    const behavior = prefersReducedMotion ? "auto" : options.behavior || "auto";
    if (behavior === "smooth") {
      window.scrollTo({
        top: Math.max(0, top),
        behavior,
      });
      return;
    }
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = previousScrollBehavior;
  };

  const openHashDetails = () => {
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || target.tagName.toLowerCase() !== "details") return;
    target.open = true;
    window.setTimeout(() => {
      scrollToAnchorWithHeader(target);
    }, 0);
  };

  openHashDetails();
  window.addEventListener("hashchange", openHashDetails);

  const investmentItems = Array.from(document.querySelectorAll(".investment-accordion .investment-item"));
  if (investmentItems.length) {
    let investmentScrollToken = 0;
    const scrollInvestmentItemIntoView = (item) => {
      const header = document.querySelector(".site-header");
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const offset = Math.ceil(headerHeight + 18);
      const top = item.getBoundingClientRect().top + window.scrollY - offset;
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, Math.max(0, top));
      root.style.scrollBehavior = previousScrollBehavior;
    };

    const queueInvestmentScroll = (item) => {
      investmentScrollToken += 1;
      const currentToken = investmentScrollToken;
      const scrollIfCurrent = () => {
        if (currentToken !== investmentScrollToken || !item.open) return;
        scrollInvestmentItemIntoView(item);
      };

      window.requestAnimationFrame(scrollIfCurrent);
      window.setTimeout(scrollIfCurrent, 90);
      window.setTimeout(scrollIfCurrent, 260);
    };

    investmentItems.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (item.open) {
          if (item.id && window.location.hash !== `#${item.id}`) {
            history.replaceState(null, "", `#${item.id}`);
          }
          queueInvestmentScroll(item);
        }
      });
    });

    const activeInvestmentItem = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (activeInvestmentItem && activeInvestmentItem.matches(".investment-accordion .investment-item") && activeInvestmentItem.open) {
      queueInvestmentScroll(activeInvestmentItem);
    }
  }

  const faqLayout = document.querySelector(".faq-layout");
  if (faqLayout) {
    const scrollToFaqHash = (hash, options = {}) => {
      const id = hash ? hash.slice(1) : "";
      const target = id ? document.getElementById(id) : null;
      if (!target || !target.classList.contains("faq-group")) return;
      scrollToAnchorWithHeader(target, options);
    };

    const queueFaqScroll = (hash) => {
      if (!hash) return;
      scrollToFaqHash(hash);
      window.requestAnimationFrame(() => scrollToFaqHash(hash));
      window.setTimeout(() => scrollToFaqHash(hash), 80);
      window.setTimeout(() => scrollToFaqHash(hash), 320);
    };

    faqLayout.querySelectorAll(".faq-nav a[href^='#']").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const hash = link.getAttribute("href");
        if (!hash) return;
        history.pushState(null, "", hash);
        scrollToFaqHash(hash, { behavior: "smooth" });
      });
    });

    if (window.location.hash) {
      queueFaqScroll(window.location.hash);
      window.addEventListener("load", () => queueFaqScroll(window.location.hash), { once: true });
    }

    window.addEventListener("hashchange", () => {
      queueFaqScroll(window.location.hash);
    });
  }

  document.querySelectorAll("[data-hero-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    if (slides.length < 2) return;

    let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));
    if (activeIndex < 0) activeIndex = 0;
    let intervalId = null;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragLastX = 0;
    let dragLastY = 0;
    let dragAxis = null;
    let activePointerId = null;
    let hasPointerCapture = false;
    let suppressNextClick = false;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === activeIndex);
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === activeIndex);
      });
    };

    const stopAuto = () => {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      intervalId = window.setInterval(() => {
        showSlide(activeIndex + 1);
      }, 3400);
    };

    carousel.querySelectorAll("[data-carousel-prev], [data-carousel-next]").forEach((arrow) => {
      arrow.addEventListener("click", () => {
        showSlide(activeIndex + (arrow.hasAttribute("data-carousel-next") ? 1 : -1));
        startAuto();
      });
    });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startAuto();
      });
    });

    const interactiveSelector = "[data-carousel-dot], a, button, input, select, textarea, label";

    const startDrag = (x, y, pointerId = null) => {
      isDragging = true;
      dragStartX = x;
      dragStartY = y;
      dragLastX = x;
      dragLastY = y;
      dragAxis = null;
      activePointerId = pointerId;
      hasPointerCapture = false;
      carousel.classList.add("is-dragging");
      stopAuto();
    };

    const releasePointerCapture = () => {
      if (activePointerId === null || !hasPointerCapture || !carousel.releasePointerCapture) return;
      try {
        carousel.releasePointerCapture(activePointerId);
      } catch (error) {
        // Pointer capture can already be released by the browser.
      }
      hasPointerCapture = false;
    };

    const cancelDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      dragAxis = null;
      releasePointerCapture();
      activePointerId = null;
      carousel.classList.remove("is-dragging");
      startAuto();
    };

    const updateDrag = (x, y, event) => {
      if (!isDragging) return;
      dragLastX = x;
      dragLastY = y;
      const deltaX = dragLastX - dragStartX;
      const deltaY = dragLastY - dragStartY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (!dragAxis && Math.max(absX, absY) > 8) {
        dragAxis = absX > absY * 1.18 ? "x" : "y";
        if (dragAxis === "x" && activePointerId !== null && carousel.setPointerCapture) {
          try {
            carousel.setPointerCapture(activePointerId);
            hasPointerCapture = true;
          } catch (error) {
            hasPointerCapture = false;
          }
        }
      }

      if (dragAxis === "y") {
        cancelDrag();
        return;
      }

      if (dragAxis === "x" && event && event.cancelable) {
        event.preventDefault();
      }
    };

    const finishDrag = () => {
      if (!isDragging) return;
      const deltaX = dragLastX - dragStartX;
      const shouldChangeSlide = dragAxis === "x" && Math.abs(deltaX) > 44;
      if (shouldChangeSlide) {
        showSlide(activeIndex + (deltaX < 0 ? 1 : -1));
      }
      if (Math.abs(deltaX) > 12) {
        suppressNextClick = true;
        window.setTimeout(() => {
          suppressNextClick = false;
        }, 120);
      }
      isDragging = false;
      dragAxis = null;
      releasePointerCapture();
      activePointerId = null;
      carousel.classList.remove("is-dragging");
      startAuto();
    };

    const supportsPointer = "PointerEvent" in window;

    if (supportsPointer) {
      carousel.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (event.target.closest(interactiveSelector)) return;
        startDrag(event.clientX, event.clientY, event.pointerId);
      });

      carousel.addEventListener("pointermove", (event) => {
        if (activePointerId !== null && event.pointerId !== activePointerId) return;
        updateDrag(event.clientX, event.clientY, event);
      });

      carousel.addEventListener("pointerup", finishDrag);
      carousel.addEventListener("pointercancel", cancelDrag);
    } else {
      carousel.addEventListener("touchstart", (event) => {
        if (event.target.closest(interactiveSelector) || event.touches.length !== 1) return;
        const touch = event.touches[0];
        startDrag(touch.clientX, touch.clientY);
      }, { passive: true });

      carousel.addEventListener("touchmove", (event) => {
        if (!isDragging || event.touches.length !== 1) return;
        const touch = event.touches[0];
        updateDrag(touch.clientX, touch.clientY, event);
      }, { passive: false });

      carousel.addEventListener("touchend", finishDrag, { passive: true });
      carousel.addEventListener("touchcancel", cancelDrag, { passive: true });
    }

    carousel.addEventListener("click", (event) => {
      if (!suppressNextClick || event.target.closest("[data-carousel-dot]")) return;
      event.preventDefault();
      event.stopPropagation();
    }, true);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    });

    showSlide(activeIndex);
    startAuto();
  });

  const storyPhotos = Array.from(document.querySelectorAll("[data-story]"));
  const storyPanels = Array.from(document.querySelectorAll("[data-story-panel]"));
  if (storyPhotos.length && storyPanels.length) {
    const setActiveStory = (key, activePhoto) => {
      storyPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.storyPanel === key);
      });
      storyPhotos.forEach((photo) => {
        photo.classList.toggle("is-current", photo === activePhoto);
      });
    };

    const chooseClosestPhoto = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestPhoto = storyPhotos[0];
      let closestDistance = Number.POSITIVE_INFINITY;
      storyPhotos.forEach((photo) => {
        const rect = photo.getBoundingClientRect();
        const photoCenter = rect.top + rect.height / 2;
        const distance = Math.abs(photoCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestPhoto = photo;
        }
      });
      setActiveStory(closestPhoto.dataset.story, closestPhoto);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]) {
          const activePhoto = visibleEntries[0].target;
          setActiveStory(activePhoto.dataset.story, activePhoto);
        }
      }, {
        rootMargin: "-34% 0px -34% 0px",
        threshold: [0.25, 0.4, 0.55, 0.7],
      });

      storyPhotos.forEach((photo) => observer.observe(photo));
    } else {
      window.addEventListener("scroll", chooseClosestPhoto, { passive: true });
      window.addEventListener("resize", chooseClosestPhoto);
    }

    chooseClosestPhoto();
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const portfolioItems = document.querySelectorAll("[data-category]");
  const portfolioGrid = document.querySelector("[data-portfolio-grid]");
  const portfolioFilterAliases = {
    wedding: "wedding-elopement",
    elopement: "wedding-elopement",
  };
  const portfolioFilterGroups = {
    "wedding-elopement": ["wedding", "elopement"],
  };

  const normalizePortfolioFilter = (filter) => portfolioFilterAliases[filter] || filter || "all";

  const revealPortfolioGrid = () => {
    if (!portfolioGrid) return;
    portfolioGrid.classList.add("is-ready");
    window.requestAnimationFrame(() => {
      portfolioGrid.classList.remove("is-filtering");
    });
  };

  const applyPortfolioFilter = (filter, options = {}) => {
    if (!filterButtons.length || !portfolioItems.length) return;
    const shouldDefer = options.defer !== false;
    if (portfolioGrid && portfolioGrid.classList.contains("is-ready")) {
      portfolioGrid.classList.add("is-filtering");
    }

    const commitFilter = () => {
      const normalizedFilter = normalizePortfolioFilter(filter);
      const nextFilter = Array.from(filterButtons).some((button) => button.dataset.filter === normalizedFilter) ? normalizedFilter : "all";
      filterButtons.forEach((item) => {
        item.classList.toggle("is-active", item.dataset.filter === nextFilter);
      });

      portfolioItems.forEach((item) => {
        const itemCategories = (item.dataset.category || "").split(/\s+/).filter(Boolean);
        const filterCategories = portfolioFilterGroups[nextFilter] || [nextFilter];
        const shouldShow = nextFilter === "all" || filterCategories.some((category) => itemCategories.includes(category));
        item.classList.toggle("is-hidden", !shouldShow);
      });
      revealPortfolioGrid();
    };

    if (shouldDefer && portfolioGrid) {
      window.requestAnimationFrame(commitFilter);
    } else {
      commitFilter();
    }
  };

  const scrollToPortfolioFilter = (filter) => {
    const normalizedFilter = normalizePortfolioFilter(filter);
    if (!normalizedFilter || normalizedFilter === "all") return;
    const target = document.getElementById(normalizedFilter);
    if (!target) return;
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ block: "start" });
    });
  };

  const applyHashPortfolioFilter = (options = {}) => {
    const hashFilter = window.location.hash.slice(1);
    applyPortfolioFilter(hashFilter || "all", options);
    if (hashFilter) {
      scrollToPortfolioFilter(hashFilter);
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      applyPortfolioFilter(filter);
      if (window.location.hash.slice(1) !== filter) {
        history.replaceState(null, "", filter === "all" ? window.location.pathname : `#${filter}`);
      }
    });
  });

  if (filterButtons.length && portfolioItems.length) {
    applyHashPortfolioFilter({ defer: false });
    window.addEventListener("hashchange", () => {
      applyHashPortfolioFilter();
    });
    window.addEventListener("load", () => {
      scrollToPortfolioFilter(window.location.hash.slice(1));
    });
  }

  const portfolioFloatingActions = document.querySelector("[data-portfolio-floating-actions]");
  const portfolioFilterAnchor = document.querySelector("[data-portfolio-filter-anchor]");
  if (portfolioFloatingActions && portfolioFilterAnchor) {
    const footerWechatToggle = wechat && wechat.querySelector("summary");
    const updatePortfolioActions = () => {
      const anchorTop = portfolioFilterAnchor.getBoundingClientRect().top + window.scrollY;
      const gridTop = portfolioGrid ? portfolioGrid.getBoundingClientRect().top + window.scrollY : anchorTop + 520;
      const triggerPoint = Math.max(420, gridTop - window.innerHeight * 0.34);
      const footerIcon = footerWechatToggle && footerWechatToggle.getBoundingClientRect();
      const crowdsFooter = footerIcon && footerIcon.top < window.innerHeight &&
        footerIcon.right + 8 > portfolioFloatingActions.getBoundingClientRect().left;
      const shouldShow = window.scrollY > triggerPoint && window.scrollY > anchorTop + 120 && !crowdsFooter;
      portfolioFloatingActions.classList.toggle("is-visible", shouldShow);
      portfolioFloatingActions.inert = !shouldShow;
    };

    portfolioFloatingActions.querySelectorAll("[data-scroll-to-filters]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        scrollToAnchorWithHeader(portfolioFilterAnchor);
      });
    });

    updatePortfolioActions();
    window.addEventListener("scroll", updatePortfolioActions, { passive: true });
    window.addEventListener("resize", updatePortfolioActions);
  }

  document.querySelectorAll("[data-date-picker]").forEach((picker) => {
    const field = picker.closest(".date-range-field");
    const trigger = field.querySelector("[data-date-trigger]");
    const hiddenInput = field.querySelector("[data-date-value]");
    const error = field.querySelector("[data-date-error]");
    const help = picker.querySelector("[data-date-help]");
    const rangeToggle = field.querySelector("[data-date-range-toggle]");
    const label = picker.querySelector("[data-calendar-label]");
    const grid = picker.querySelector("[data-calendar-grid]");
    const previous = picker.querySelector("[data-calendar-prev]");
    const next = picker.querySelector("[data-calendar-next]");
    const placeholder = trigger.dataset.placeholder || copy.datePlaceholder;
    const today = startOfDay(new Date());
    let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
    let rangeStart = null;
    let rangeEnd = null;
    let previewEnd = null;
    let selectingRangeEnd = false;

    const formatDate = (date) => date.toLocaleDateString(copy.locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    const formatIso = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const updateValue = () => {
      if (!rangeStart) {
        hiddenInput.value = "";
        trigger.textContent = placeholder;
        trigger.classList.remove("has-value");
        return;
      }

      const finalEnd = rangeEnd || rangeStart;
      if (formatIso(rangeStart) === formatIso(finalEnd)) {
        hiddenInput.value = formatIso(rangeStart);
        trigger.textContent = formatDate(rangeStart);
      } else {
        hiddenInput.value = `${formatIso(rangeStart)}${copy.rangeSeparator}${formatIso(finalEnd)}`;
        trigger.textContent = `${formatDate(rangeStart)}${copy.rangeSeparator}${formatDate(finalEnd)}`;
      }
      trigger.classList.add("has-value");
      if (error) error.hidden = true;
    };

    const updateHelp = () => {
      if (!help) return;
      help.textContent = selectingRangeEnd ? copy.dateRangeHelp : copy.dateHelp;
    };

    const updateRangeToggle = () => {
      if (!rangeToggle) return;
      rangeToggle.hidden = !rangeStart;
      rangeToggle.textContent = rangeEnd ? copy.changeEndDate : copy.addEndDate;
    };

    const openPicker = () => {
      picker.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      updateHelp();
      render();
    };

    const closePicker = () => {
      picker.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (selectingRangeEnd && !rangeEnd) {
        selectingRangeEnd = false;
      }
      previewEnd = null;
      updateHelp();
      updateRangeToggle();
    };

    const isBetween = (date, start, end) => {
      if (!start || !end) return false;
      const time = date.getTime();
      const min = Math.min(start.getTime(), end.getTime());
      const max = Math.max(start.getTime(), end.getTime());
      return time >= min && time <= max;
    };

    const updateDayClasses = () => {
      grid.querySelectorAll(".date-day").forEach((button) => {
        if (!button.dataset.date || button.classList.contains("is-blank")) return;
        const date = parseIsoDate(button.dataset.date);
        button.classList.remove("is-preview", "is-range", "is-selected", "is-range-start", "is-range-end");

        const finalEnd = rangeEnd || previewEnd;
        if (rangeStart && finalEnd && isBetween(date, rangeStart, finalEnd)) {
          button.classList.add(rangeEnd ? "is-range" : "is-preview");
          const startIso = formatIso(rangeStart < finalEnd ? rangeStart : finalEnd);
          const endIso = formatIso(rangeStart < finalEnd ? finalEnd : rangeStart);
          if (formatIso(date) === startIso) button.classList.add("is-range-start");
          if (formatIso(date) === endIso) button.classList.add("is-range-end");
        }
        if ((rangeStart && formatIso(date) === formatIso(rangeStart)) || (rangeEnd && formatIso(date) === formatIso(rangeEnd))) {
          button.classList.add("is-selected");
        }
      });
    };

    const render = () => {
      label.textContent = viewDate.toLocaleDateString(copy.locale, {
        month: "long",
        year: "numeric",
      });
      grid.innerHTML = "";

      const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
      const startOffset = (firstDay.getDay() + 6) % 7;
      const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
      for (let i = 0; i < startOffset; i += 1) {
        const blank = document.createElement("span");
        blank.className = "date-day is-blank";
        grid.appendChild(blank);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "date-day";
        button.textContent = String(day);
        button.dataset.date = formatIso(date);
        button.setAttribute("role", "gridcell");

        const disabled = date < today;
        if (disabled) {
          button.classList.add("is-disabled");
          button.disabled = true;
        }

        button.addEventListener("mouseenter", () => {
          if (rangeStart && selectingRangeEnd && !rangeEnd) {
            previewEnd = date;
            updateDayClasses();
          }
        });

        button.addEventListener("click", () => {
          if (!rangeStart || rangeEnd || !selectingRangeEnd) {
            rangeStart = date;
            rangeEnd = null;
            previewEnd = null;
            selectingRangeEnd = false;
            updateValue();
            updateRangeToggle();
            updateDayClasses();
            closePicker();
            return;
          }

          if (date < rangeStart) {
            rangeEnd = rangeStart;
            rangeStart = date;
          } else {
            rangeEnd = date;
          }
          selectingRangeEnd = false;
          updateValue();
          updateRangeToggle();
          updateDayClasses();
          closePicker();
        });

        button.addEventListener("dblclick", () => {
          rangeStart = date;
          rangeEnd = date;
          previewEnd = null;
          selectingRangeEnd = false;
          updateValue();
          updateRangeToggle();
          updateDayClasses();
          closePicker();
        });

        grid.appendChild(button);
      }

      updateDayClasses();
    };

    trigger.addEventListener("click", () => {
      if (picker.hidden) {
        openPicker();
      } else {
        closePicker();
      }
    });

    previous.addEventListener("click", () => {
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
      render();
    });

    next.addEventListener("click", () => {
      viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
      render();
    });

    if (rangeToggle) {
      rangeToggle.addEventListener("click", () => {
        if (!rangeStart) {
          openPicker();
          return;
        }
        rangeEnd = null;
        previewEnd = rangeStart;
        selectingRangeEnd = true;
        updateValue();
        updateRangeToggle();
        openPicker();
      });
    }

    document.addEventListener("click", (event) => {
      if (!event.composedPath().includes(field)) {
        closePicker();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePicker();
    });

    field.addEventListener("date-range:set", (event) => {
      const parts = String(event.detail || "").split("-").map(Number);
      if (parts.length !== 3 || parts.some(Number.isNaN)) return;
      const picked = startOfDay(new Date(parts[0], parts[1] - 1, parts[2]));
      if (picked < today) return;
      rangeStart = picked;
      rangeEnd = null;
      previewEnd = null;
      selectingRangeEnd = false;
      viewDate = new Date(picked.getFullYear(), picked.getMonth(), 1);
      updateValue();
      updateRangeToggle();
      render();
    });

    field.addEventListener("date-range:clear", () => {
      rangeStart = null;
      rangeEnd = null;
      previewEnd = null;
      selectingRangeEnd = false;
      updateValue();
      updateRangeToggle();
      if (error) error.hidden = true;
      render();
    });

    render();
    updateHelp();
    updateRangeToggle();
  });

  document.querySelectorAll("[data-other-select]").forEach((select) => {
    const fieldId = select.getAttribute("aria-controls");
    const field = fieldId ? document.getElementById(fieldId) : null;
    const input = field ? field.querySelector("input") : null;

    const updateOtherField = () => {
      const shouldShow = select.value === "Other";
      if (!field || !input) return;
      field.hidden = !shouldShow;
      input.disabled = !shouldShow;
      input.required = shouldShow;
      if (!shouldShow) input.value = "";
    };

    select.addEventListener("change", updateOtherField);
    updateOtherField();
  });

  document.querySelectorAll("[data-inquiry-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      const dateValue = form.querySelector("[data-date-value]");
      const dateError = form.querySelector("[data-date-error]");
      const dateTrigger = form.querySelector("[data-date-trigger]");
      if (dateValue && !dateValue.value) {
        event.preventDefault();
        if (dateError) dateError.hidden = false;
        if (dateTrigger) dateTrigger.focus();
        return;
      }

      event.preventDefault();
      const message = form.querySelector("[data-form-message]");
      const submitButton = form.querySelector("button[type='submit']");
      const originalButtonText = submitButton ? submitButton.textContent : "";

      if (message) {
        message.classList.remove("is-visible", "is-error");
        message.textContent = copy.sendingMessage;
      }
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = copy.sendingButton;
      }

      try {
        const response = await fetch(form.action, {
          method: form.method || "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json",
          },
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success === false) {
          throw new Error(result.message || copy.formError);
        }

        form.reset();
        form.querySelectorAll("[data-other-select]").forEach((select) => {
          select.dispatchEvent(new Event("change"));
        });
        form.querySelectorAll(".date-range-field").forEach((field) => {
          field.dispatchEvent(new CustomEvent("date-range:clear"));
        });

        if (message) {
          message.textContent = copy.formSuccess;
          message.classList.add("is-visible");
          message.focus();
        }
      } catch (error) {
        if (message) {
          message.textContent = copy.formFailure;
          message.classList.add("is-visible", "is-error");
          message.focus();
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        }
      }
    });
  });
});

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseIsoDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}
