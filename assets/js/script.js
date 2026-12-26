/**
 * Web Services — Central Site Configuration
 * Update your personal contact details, social links, and project URLs here.
 * Leave placeholder values untouched until ready to go live.
 */
const SITE_CONFIG = {
  brandName: "Web Services",
  email: "your-email@example.com",       // TODO: Replace with your real email
  phoneDisplay: "+91 XXXXX XXXXX",       // TODO: Replace with your display phone number
  whatsappNumber: "",                    // TODO: Digits only with country code, e.g. "919876543210"
  location: "Bengaluru, India",
  githubUrl: "https://github.com/your-username",       // TODO: Replace or leave empty
  linkedinUrl: "https://linkedin.com/in/your-profile", // TODO: Replace or leave empty
  formEndpoint: "",                      // Optional: Add Formspree / backend URL later
  typingRoles: [
    "Full Stack Web Developer",
    "React & Java Developer",
    "Spring Boot Developer",
    "Freelance Web Developer"
  ]
};

/**
 * Selected Projects Data
 * Swap images, descriptions, status, or add real liveUrl values here anytime.
 */
const PROJECTS = [
  {
    id: "interior-design",
    title: "Interior Design Website",
    route: "interior-studio.concept",
    status: "Concept",
    image: "assets/images/project-interior.jpg",
    imageAlt: "Modern minimalist living room interior with natural wood shelving and neutral linen sofa",
    shortDescription:
      "Concept for an interior design studio showcasing services, completed interiors gallery, clean visual layouts, and customer enquiry section.",
    overview:
      "Designed for an independent interior studio that wants visitors to browse past rooms effortlessly, understand residential and commercial services, and request a consultation without digging through clutter.",
    highlights: [
      "Service overview & room gallery",
      "Clean visual hierarchy",
      "Direct enquiry section"
    ],
    features: [
      "Dedicated sections for residential, modular, and commercial services",
      "Balanced project gallery structured for crisp photography on mobile and desktop",
      "Straightforward consultation CTA and WhatsApp enquiry flow",
      "Readable typography and calm spacing that keeps focus on the work"
    ],
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    suggestedRequirement: "Business Website Development",
    liveUrl: ""
  },
  {
    id: "agriculture-machinery",
    title: "Agriculture Machinery Website",
    route: "agri-equipment.concept",
    status: "Concept",
    image: "assets/images/project-agriculture.jpg",
    imageAlt: "Modern green utility tractor with implement parked near a farm storage barn in open daylight",
    shortDescription:
      "Concept for an agricultural machinery store featuring equipment showcase, product specs, repair & spare parts info, and enquiry options.",
    overview:
      "Structured for a regional tractor and farm equipment dealer so farmers and buyers can quickly check machine categories, review core specifications, find repair/spare parts details, and call or message the store.",
    highlights: [
      "Equipment catalog layout",
      "Specs & spare parts details",
      "Quick dealer enquiry"
    ],
    features: [
      "Categorized machinery showcase for easy scanning on low-end smartphones",
      "Compact specification summaries for key farm equipment",
      "Clear repair service and spare parts availability block",
      "Prominent phone, location, and WhatsApp enquiry actions"
    ],
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    suggestedRequirement: "Business Website Development",
    liveUrl: ""
  },
  {
    id: "clinic-website",
    title: "Clinic Website",
    route: "care-clinic.concept",
    status: "Concept",
    image: "assets/images/project-clinic.jpg",
    imageAlt: "Calm modern healthcare clinic reception desk with light oak wood and natural daylight",
    shortDescription:
      "Concept for a healthcare clinic presenting medical services, doctor profiles, clinic facilities/timings, and appointment enquiry flow.",
    overview:
      "Built for a local clinic that needs to inspire immediate patient trust with clear treatment information, doctor credentials, visiting hours, and a simple way to enquire about appointments.",
    highlights: [
      "Treatments & doctor profiles",
      "Clinic timings & facilities",
      "Appointment enquiry flow"
    ],
    features: [
      "Clear overview of medical services and diagnostic facilities",
      "Structured doctor profile cards with qualifications and consultation hours",
      "Easy-to-find clinic address, timings, and contact links",
      "Mobile-friendly appointment enquiry flow"
    ],
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    suggestedRequirement: "Responsive Website Design",
    liveUrl: ""
  },
  {
    id: "real-estate-website",
    title: "Real Estate Lead-Gen Website",
    route: "prime-estates.concept",
    status: "Concept",
    image: "assets/images/project-realestate.jpg",
    imageAlt: "Modern residential villa and apartment exterior with warm wood facade and landscaped green garden at golden hour",
    shortDescription:
      "SEO-friendly concept for a real estate agency showcasing property listings, key highlights, location details, and buyer lead-capture forms.",
    overview:
      "Structured for builders, brokers, and real estate agencies to attract local search traffic, present apartments, plots, or villas cleanly, and convert property browsers into WhatsApp enquiries and site-visit bookings.",
    highlights: [
      "Property listings & filters",
      "SEO-friendly page structure",
      "Lead capture & site-visit forms"
    ],
    features: [
      "Clean property cards highlighting price, location, area, and key amenities",
      "SEO-friendly heading hierarchy, meta tags, and fast-loading responsive layout",
      "Dedicated enquiry and site-visit booking forms built to capture buyer leads",
      "Direct WhatsApp, click-to-call, and map location integration"
    ],
    tags: ["React", "HTML5", "CSS3", "Bootstrap 5", "SEO"],
    suggestedRequirement: "Real Estate Website & Lead Generation",
    liveUrl: ""
  }
];

/* ==========================================================================
   Helpers
   ========================================================================== */

function hasRealWhatsappNumber() {
  const digits = (SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  return digits.length >= 10 ? digits : "";
}

function isPlaceholderUrl(url) {
  if (!url) return true;
  return url.includes("your-username") || url.includes("your-profile");
}

function buildWhatsappUrl(message) {
  const digits = hasRealWhatsappNumber();
  if (!digits) return "";
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   1. Apply Centralized Config to DOM
   ========================================================================== */

function applySiteConfig() {
  document.querySelectorAll("[data-config-brand]").forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });

  document.querySelectorAll("[data-config-location]").forEach((el) => {
    el.textContent = SITE_CONFIG.location;
  });

  document.querySelectorAll("[data-config-phone]").forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Email links
  const emailLink = document.getElementById("contactEmailLink");
  const footerEmailLink = document.getElementById("footerEmailLink");
  if (emailLink) {
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  }
  if (footerEmailLink) {
    footerEmailLink.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  }

  // WhatsApp links
  const defaultWaUrl = buildWhatsappUrl(
    `Hi ${SITE_CONFIG.brandName}, I'd like to discuss a website project.`
  );
  const waLinks = document.querySelectorAll("[data-whatsapp-link]");
  const waNote = document.getElementById("whatsappConfigNote");

  if (defaultWaUrl) {
    waLinks.forEach((link) => {
      link.setAttribute("href", defaultWaUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
    if (waNote) waNote.textContent = "";
  } else {
    waLinks.forEach((link) => {
      link.setAttribute("href", "#contact");
      link.removeAttribute("target");
      link.removeAttribute("rel");
    });
    if (waNote) {
      waNote.textContent = "Number placeholder — update SITE_CONFIG.whatsappNumber before launch.";
    }
  }

  // Social links
  const githubLinks = [
    document.getElementById("contactGithubLink"),
    document.getElementById("footerGithubLink")
  ];
  const linkedinLinks = [
    document.getElementById("contactLinkedinLink"),
    document.getElementById("footerLinkedinLink")
  ];

  githubLinks.forEach((link) => {
    if (!link) return;
    if (!SITE_CONFIG.githubUrl) {
      link.hidden = true;
    } else {
      link.href = SITE_CONFIG.githubUrl;
      if (isPlaceholderUrl(SITE_CONFIG.githubUrl)) {
        link.title = "Update SITE_CONFIG.githubUrl in assets/js/script.js";
      }
    }
  });

  linkedinLinks.forEach((link) => {
    if (!link) return;
    if (!SITE_CONFIG.linkedinUrl) {
      link.hidden = true;
    } else {
      link.href = SITE_CONFIG.linkedinUrl;
      if (isPlaceholderUrl(SITE_CONFIG.linkedinUrl)) {
        link.title = "Update SITE_CONFIG.linkedinUrl in assets/js/script.js";
      }
    }
  });
}

/* ==========================================================================
   2. Sticky Header State & Mobile Nav Auto-Close
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("siteHeader");
  const navCollapseEl = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const allNavActions = document.querySelectorAll("#primaryNav a");

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Auto-close mobile drawer on link click
  allNavActions.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const instance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        instance.hide();
      }
    });
  });

  // Active section highlight via IntersectionObserver
  const observedIds = Array.from(navLinks)
    .map((link) => link.getAttribute("href"))
    .filter((href) => href && href.startsWith("#"))
    .map((href) => href.slice(1));

  const sections = observedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", isMatch);
            if (isMatch) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   3. Hero Typing Animation (Reduced Motion Safe)
   ========================================================================== */

function initTypingRole() {
  const target = document.getElementById("typingRole");
  if (!target || !Array.isArray(SITE_CONFIG.typingRoles) || SITE_CONFIG.typingRoles.length === 0) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    target.textContent = SITE_CONFIG.typingRoles[0];
    return;
  }

  const roles = SITE_CONFIG.typingRoles;
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 1750;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 280;
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 1800);
}

/* ==========================================================================
   4. Hero Code Editor Tabs
   ========================================================================== */

function initEditorTabs() {
  const tabs = document.querySelectorAll("[data-editor-tab]");
  const panels = document.querySelectorAll("[data-editor-panel]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetKey = tab.getAttribute("data-editor-tab");

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        const match = panel.getAttribute("data-editor-panel") === targetKey;
        panel.classList.toggle("active", match);
        panel.hidden = !match;
      });
    });
  });
}

/* ==========================================================================
   5. Scroll Reveal Animations (Once Only)
   ========================================================================== */

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. Render Projects & Detail Modal
   ========================================================================== */

function initProjects() {
  const grid = document.getElementById("projectsGrid");
  const modalEl = document.getElementById("projectModal");
  if (!grid || !modalEl) return;

  const modalTitle = document.getElementById("projectModalTitle");
  const modalStatus = document.getElementById("modalStatusBadge");
  const modalImage = document.getElementById("modalProjectImage");
  const modalOverview = document.getElementById("modalProjectOverview");
  const modalFeatures = document.getElementById("modalProjectFeatures");
  const modalTags = document.getElementById("modalProjectTags");
  const modalConceptNote = document.getElementById("modalConceptNote");
  const modalLiveBtn = document.getElementById("modalLiveBtn");
  const modalRequestBtn = document.getElementById("modalRequestBtn");

  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  let activeProject = null;

  grid.innerHTML = PROJECTS.map((project) => {
    const highlightsHtml = project.highlights
      .map(
        (item) =>
          `<li><i class="bi bi-check2" aria-hidden="true"></i><span>${escapeHtml(item)}</span></li>`
      )
      .join("");

    const tagsHtml = project.tags
      .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join("");

    return `
      <div class="col-md-6">
        <article class="project-card">
          <div class="project-chrome">
            <div class="project-chrome-left">
              <div class="window-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span class="project-route">${escapeHtml(project.route)}</span>
            </div>
            <span class="concept-badge">${escapeHtml(project.status)}</span>
          </div>

          <div class="project-thumb">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.imageAlt)}"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            >
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.shortDescription)}</p>

            <ul class="project-highlights">
              ${highlightsHtml}
            </ul>

            <div class="d-flex flex-wrap gap-2 mb-3">
              ${tagsHtml}
            </div>

            <div class="project-footer">
              <button
                type="button"
                class="btn btn-outline-subtle w-100 btn-sm"
                data-project-id="${escapeHtml(project.id)}"
              >
                View Project Details
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join("");

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-id]");
    if (!trigger) return;

    const projectId = trigger.getAttribute("data-project-id");
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    activeProject = project;
    modalTitle.textContent = project.title;
    modalStatus.textContent = project.status.toUpperCase();
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalOverview.textContent = project.overview;

    modalFeatures.innerHTML = project.features
      .map((feature) => `<li>${escapeHtml(feature)}</li>`)
      .join("");

    modalTags.innerHTML = project.tags
      .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join("");

    if (project.liveUrl) {
      modalLiveBtn.href = project.liveUrl;
      modalLiveBtn.hidden = false;
    } else {
      modalLiveBtn.hidden = true;
    }

    modalConceptNote.hidden = project.status.toLowerCase() !== "concept";
    bsModal.show();
  });

  if (modalRequestBtn) {
    modalRequestBtn.addEventListener("click", () => {
      const requirementSelect = document.getElementById("projectRequirement");
      const messageField = document.getElementById("clientMessage");
      if (activeProject && requirementSelect) {
        requirementSelect.value = activeProject.suggestedRequirement || "Business Website Development";
      }
      if (activeProject && messageField && !messageField.value.trim()) {
        messageField.value = `Hi, I'm interested in a website similar to the "${activeProject.title}" concept for my business.`;
      }
      bsModal.hide();
      window.setTimeout(() => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
        const nameInput = document.getElementById("clientName");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 250);
    });
  }
}

/* ==========================================================================
   7. Copy Email Helper
   ========================================================================== */

function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const label = document.getElementById("copyEmailText");
  if (!btn || !label) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      label.textContent = "Copied";
      window.setTimeout(() => {
        label.textContent = "Copy";
      }, 1800);
    } catch {
      label.textContent = "Select & Copy";
      window.setTimeout(() => {
        label.textContent = "Copy";
      }, 2200);
    }
  });
}

/* ==========================================================================
   8. Validated Contact Form (Honest WhatsApp / Endpoint Flow)
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById("enquiryForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  const fields = {
    name: document.getElementById("clientName"),
    email: document.getElementById("clientEmail"),
    phone: document.getElementById("clientPhone"),
    business: document.getElementById("businessName"),
    requirement: document.getElementById("projectRequirement"),
    message: document.getElementById("clientMessage")
  };

  const setValidity = (input, isValid) => {
    if (!input) return;
    input.classList.toggle("is-invalid", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));
  };

  const validateForm = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneVal = fields.phone.value.trim();
    const phoneDigits = phoneVal.replace(/\D/g, "");

    const nameValid = fields.name.value.trim().length >= 2;
    const emailValid = emailPattern.test(fields.email.value.trim());
    const phoneValid = phoneVal === "" || (phoneDigits.length >= 8 && phoneDigits.length <= 15);
    const messageValid = fields.message.value.trim().length >= 15;

    setValidity(fields.name, nameValid);
    setValidity(fields.email, emailValid);
    setValidity(fields.phone, phoneValid);
    setValidity(fields.message, messageValid);

    return nameValid && emailValid && phoneValid && messageValid;
  };

  // Clear error state as user types
  Object.values(fields).forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) {
        field.classList.remove("is-invalid");
        field.setAttribute("aria-invalid", "false");
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    feedback.hidden = true;
    feedback.classList.remove("is-warning");

    if (!validateForm()) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim() || "Not provided",
      business: fields.business.value.trim() || "Not provided",
      requirement: fields.requirement.value,
      message: fields.message.value.trim()
    };

    const formattedMessage = [
      `New Website Enquiry — ${SITE_CONFIG.brandName}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Business: ${payload.business}`,
      `Requirement: ${payload.requirement}`,
      `Message: ${payload.message}`
    ].join("\n");

    // Optional real backend / Formspree integration
    if (SITE_CONFIG.formEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Endpoint rejected submission");

        feedback.innerHTML = `
          <strong class="text-accent d-block mb-1">Enquiry sent successfully.</strong>
          <span>Thank you, ${escapeHtml(payload.name)}. Your project details have been submitted and I'll reply soon.</span>
        `;
        feedback.hidden = false;
        form.reset();
        return;
      } catch {
        // Fall through to WhatsApp/manual copy notice honestly
      }
    }

    const waUrl = buildWhatsappUrl(formattedMessage);

    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      feedback.innerHTML = `
        <strong class="text-accent d-block mb-1">WhatsApp opened with your enquiry.</strong>
        <span>Review the pre-filled message in WhatsApp and hit send. If the tab didn't open, <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="text-accent text-decoration-underline">click here</a>.</span>
      `;
      feedback.hidden = false;
      return;
    }

    // Honest placeholder configuration notice with copyable message
    feedback.classList.add("is-warning");
    feedback.innerHTML = `
      <strong class="text-white d-block mb-1">Contact details are still being configured.</strong>
      <span>No WhatsApp number is set in <code>SITE_CONFIG.whatsappNumber</code> yet, so nothing was sent. You can copy your formatted enquiry below for testing or send it via email once configured.</span>
      <pre>${escapeHtml(formattedMessage)}</pre>
      <button type="button" class="btn btn-outline-subtle btn-sm" id="copyFormattedBtn">
        <i class="bi bi-copy me-1" aria-hidden="true"></i>Copy Message
      </button>
    `;
    feedback.hidden = false;

    const copyBtn = document.getElementById("copyFormattedBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(formattedMessage);
          copyBtn.innerHTML = '<i class="bi bi-check2 me-1" aria-hidden="true"></i>Copied';
        } catch {
          copyBtn.textContent = "Copy manually from box above";
        }
      });
    }
  });
}

/* ==========================================================================
   Initialize
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initNavigation();
  initTypingRole();
  initEditorTabs();
  initScrollReveal();
  initProjects();
  initCopyEmail();
  initContactForm();
});
