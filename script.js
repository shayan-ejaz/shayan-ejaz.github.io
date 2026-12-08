(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Theme toggle (defaults to dark)
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      html.setAttribute("data-theme", savedTheme);
    }
  } catch (_) {
    // Ignore storage access errors
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (_) {
        // Ignore storage access errors
      }
    });
  }

  // Mobile menu
  const siteHeader = document.querySelector(".site-header");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("click", (event) => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen && siteHeader && !siteHeader.contains(event.target)) {
        setMobileMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
      }
    });
  }

  // Project filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !visible);
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // Copy email buttons
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  document.querySelectorAll("[data-email], [data-copy]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-email") || button.getAttribute("data-copy");
      if (!value) return;
      copyText(value)
        .then(() => showToast(`Copied ${value} to clipboard`))
        .catch(() => showToast(value));
    });
  });

  // Contact form (Email + WhatsApp inquiry options)
  const contactForm = document.getElementById("contact-form");
  const sendWhatsappBtn = document.getElementById("send-whatsapp-btn");
  const formStatus = document.getElementById("form-status");
  const recipientEmail = "Shayanejaz24@gmail.com";
  const whatsappNumber = "923244975050";

  function readValidatedInquiry() {
    if (!contactForm || !formStatus) return null;
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const service = String(formData.get("service") || "General Inquiry").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in your name, email, and message.";
      formStatus.className = "form-note is-error";
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-note is-error";
      return null;
    }

    return { name, email, service, message };
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const inquiry = readValidatedInquiry();
      if (!inquiry) return;

      const subject = encodeURIComponent(`[${inquiry.service}] Inquiry from ${inquiry.name}`);
      const body = encodeURIComponent(
        `Service: ${inquiry.service}\nName: ${inquiry.name}\nEmail: ${inquiry.email}\n\n${inquiry.message}`
      );
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

      formStatus.textContent = "Opening your email client with your message ready.";
      formStatus.className = "form-note is-success";
      contactForm.reset();
    });

    if (sendWhatsappBtn) {
      sendWhatsappBtn.addEventListener("click", () => {
        const inquiry = readValidatedInquiry();
        if (!inquiry) return;

        const text = encodeURIComponent(
          `Hi Shayan, I'm ${inquiry.name} (${inquiry.email}).\nService: ${inquiry.service}\n\n${inquiry.message}`
        );
        window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");

        formStatus.textContent = "Opening WhatsApp with your inquiry ready.";
        formStatus.className = "form-note is-success";
        contactForm.reset();
      });
    }
  }

  // Reveal on scroll + active nav link
  const revealEls = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          [...navLinks, ...mobileLinks].forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Project Preview Modal
  const modal = document.getElementById("project-modal");
  const modalDialog = modal ? modal.querySelector(".modal-dialog") : null;
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalStage = document.getElementById("modal-stage");
  const modalDesc = document.getElementById("modal-desc");
  const modalList = document.getElementById("modal-list");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");
  const modalExternal = document.getElementById("modal-external");
  let lastFocusedEl = null;

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(card, triggerEl) {
    if (!modal || !card) return;
    lastFocusedEl = triggerEl || document.activeElement;

    const thumb = card.querySelector(".project-thumb");
    const badge = card.querySelector(".thumb-badge");
    const title = card.querySelector(".project-body h3");
    const desc = card.querySelector(".project-body p");
    const tags = card.querySelector(".tag-list");
    const deliverables = (card.getAttribute("data-deliverables") || "")
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);

    if (modalCategory) modalCategory.textContent = badge ? badge.textContent : "Project";
    if (modalTitle) modalTitle.textContent = title ? title.textContent : "";
    if (modalDesc) modalDesc.textContent = desc ? desc.textContent : "";

    if (modalStage) {
      modalStage.replaceChildren();
      if (thumb) {
        const clonedThumb = thumb.cloneNode(true);
        clonedThumb.removeAttribute("aria-hidden");
        modalStage.appendChild(clonedThumb);
      }
    }

    if (modalList) {
      modalList.replaceChildren();
      deliverables.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalList.appendChild(li);
      });
    }

    if (modalTags) {
      modalTags.replaceChildren();
      if (tags) {
        modalTags.appendChild(tags.cloneNode(true));
      }
    }

    const externalUrl = card.getAttribute("data-external-url");
    const externalLabel = card.getAttribute("data-external-label") || "Open Project";
    if (modalActions && modalExternal) {
      if (externalUrl) {
        modalExternal.href = externalUrl;
        modalExternal.textContent = `${externalLabel} \u2197`;
        modalActions.hidden = false;
      } else {
        modalActions.hidden = true;
      }
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll(".preview-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.closest(".project-card"), btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab" && modal && !modal.hidden && modalDialog) {
      const focusable = modalDialog.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
