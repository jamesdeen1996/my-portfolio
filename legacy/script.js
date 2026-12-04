// Personal copy and portfolio data live here so the page can be updated in one place.
const data = {
  name: "James Deen De Belen",
  roles: [
    "SALESFORCE DEVELOPER",
    "APEX ENGINEER",
    "LWC BUILDER",
    "CRM ARCHITECT",
  ],
  tagline:
    "I build thoughtful Salesforce experiences, connect the systems around them, and make complex work feel simpler.",
  about:
    "I’m a Salesforce Developer focused on useful platform experiences and integrations. I enjoy understanding how a team works, shaping the right workflow, and connecting the tools that help people do their best work.",
  stats: {
    yearsExperience: null,
  },
  expertise: [
    {
      title: "Apex & Backend",
      description: "Reliable platform logic for maintainable Salesforce solutions.",
      skills: ["Apex", "Triggers", "Batch", "Queueable", "Trigger Framework"],
    },
    {
      title: "Lightning Web Components",
      description: "Purposeful, responsive interfaces built for Salesforce.",
      skills: ["LWC", "SLDS", "JavaScript", "Jest"],
    },
    {
      title: "Integrations",
      description: "Connected systems with secure and dependable data flow.",
      skills: ["REST / SOAP", "Named Credentials", "Platform Events"],
    },
    {
      title: "Automation & Admin",
      description: "Clear automation shaped around real processes.",
      skills: ["Flows", "Security Model", "Data Migration"],
    },
  ],
  skills: {
    Development: ["Apex", "SOQL / SOSL", "LWC", "Aura", "JavaScript", "Flows"],
    Platform: ["Salesforce Platform", "OmniStudio", "Data Model", "Security"],
    Clouds: ["Sales Cloud", "Service Cloud", "Experience Cloud", "Agentforce"],
    Tools: ["Git", "VS Code + SF CLI", "Copado", "Gearset", "Jest"],
  },
  projects: [
    {
      category: "Service Cloud",
      title: "Case Timer",
      summary:
        "Track time against a Salesforce case and keep service activity connected to its record.",
      description:
        "Case work needs to stay measurable and in context. A Salesforce case timer tracks time against a case, keeping service activity connected to its record.",
      technologies: ["Salesforce", "Case Management", "Time Tracking"],
      artwork: "case",
    },
    {
      category: "Integration",
      title: "Working House Calendar",
      summary:
        "Bring a third-party calendar into Salesforce so users can view schedules and add time.",
      description:
        "Schedules can live outside the CRM. This third-party calendar integration brings work schedules into Salesforce, where users can view events and add time.",
      technologies: ["Salesforce", "Calendar API", "Integration"],
      artwork: "calendar",
    },
    {
      category: "Document Automation",
      title: "DocuSign Integration + DocGen",
      summary:
        "Generate documents from Salesforce fields, send them for signature, and return them to Salesforce.",
      description:
        "Salesforce fields populate generated documents, which go to clients for signature and return to Salesforce.",
      technologies: ["Salesforce", "DocGen", "DocuSign"],
      artwork: "documents",
    },
  ],
  certifications: [
    { name: "Salesforce Certified OmniStudio Developer", year: null },
    { name: "Salesforce Certified JavaScript Developer", year: null },
    { name: "Salesforce Certified Platform Administrator", year: null },
    { name: "Salesforce Certified Platform App Builder", year: null },
    { name: "Salesforce Certified Platform Developer", year: null },
    { name: "Salesforce Certified Platform Developer II", year: null },
  ],
  links: {
    email: "",
    linkedin: "",
    github: "https://github.com/jamesdeen1996",
    trailhead: "",
  },
};

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const safeURL = (value) => {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return ["https:", "http:", "mailto:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
};

function renderProfile() {
  document.querySelectorAll("[data-name]").forEach((element) => {
    element.textContent = data.name;
  });
  document.querySelector("#billboard-description").textContent = data.tagline;
  document.querySelector("#about-copy").textContent = data.about;
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  const projectStat = document.querySelector('[data-stat="projects"]');
  const certificationStat = document.querySelector('[data-stat="certifications"]');
  const yearsStat = document.querySelector('[data-stat="yearsExperience"]');
  projectStat.textContent = String(data.projects.length).padStart(2, "0");
  certificationStat.textContent = String(data.certifications.length).padStart(2, "0");
  yearsStat.textContent = Number.isFinite(data.stats.yearsExperience)
    ? String(data.stats.yearsExperience)
    : "—";
}

function renderExpertise() {
  const list = document.querySelector("#expertise-list");
  list.innerHTML = data.expertise
    .map(
      (item, index) => `
        <article class="expertise-item reveal">
          <span class="expertise-index">0${index + 1}</span>
          <div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSkills() {
  const categories = document.querySelector("#skills-categories");
  categories.innerHTML = Object.entries(data.skills)
    .map(
      ([category, skills]) => `
        <section class="skill-category reveal">
          <h3>${escapeHTML(category)}</h3>
          <div class="skill-chips">
            ${skills.map((skill) => `<span class="skill-chip">${escapeHTML(skill)}</span>`).join("")}
          </div>
        </section>
      `,
    )
    .join("");
}

function renderProjects() {
  const track = document.querySelector("#project-track");
  track.innerHTML = data.projects
    .map(
      (project, index) => `
        <article class="episode-card${index === 0 ? " is-active" : ""}">
          <div class="episode-art art-${escapeHTML(project.artwork)}" aria-hidden="true"></div>
          <div class="episode-number">EPISODE ${String(index + 1).padStart(2, "0")}</div>
          <div class="episode-copy">
            <span class="episode-category">${escapeHTML(project.category)}</span>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.summary)}</p>
          </div>
          <div class="episode-bottom">
            <div class="episode-tags">
              ${project.technologies.slice(0, 3).map((technology) => `<span>${escapeHTML(technology)}</span>`).join("")}
            </div>
            <button class="episode-cta" type="button" data-open-project="${index}" aria-haspopup="dialog">
              Project details <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCertifications() {
  const rail = document.querySelector("#credential-rail");
  rail.innerHTML = data.certifications
    .map(
      (certification) => `
        <article class="credential-card reveal">
          <span class="credential-seal" aria-hidden="true">✦</span>
          <div>
            <h3>${escapeHTML(certification.name)}</h3>
            ${certification.year ? `<p>Certified ${escapeHTML(certification.year)}</p>` : ""}
          </div>
        </article>
      `,
    )
    .join("");

  const trailhead = safeURL(data.links.trailhead);
  document.querySelector("#trailhead-link").innerHTML = trailhead
    ? `<a class="button button-muted" href="${escapeHTML(trailhead)}" target="_blank" rel="noopener noreferrer">Trailblazer profile ↗</a>`
    : `<span class="trailhead-hint">Trailblazer profile link not added yet.</span>`;
}

function renderContactLinks() {
  const choices = [
    { key: "email", title: "Email", icon: "✉", prefix: "mailto:" },
    { key: "linkedin", title: "LinkedIn", icon: "in" },
    { key: "github", title: "GitHub", icon: "GH" },
    { key: "trailhead", title: "Trailhead", icon: "✦" },
  ];

  const links = choices
    .map(({ key, title, icon, prefix = "" }) => {
      if (!data.links[key]) return "";
      const href = safeURL(`${prefix}${data.links[key]}`);
      if (!href) return "";
      const external = key === "email" ? "" : ' target="_blank" rel="noopener noreferrer"';
      return `<a class="contact-link" href="${escapeHTML(href)}"${external}><span aria-hidden="true">${icon}</span>${title}</a>`;
    })
    .filter(Boolean);

  document.querySelector("#contact-links").innerHTML = links.join("");
  document.querySelector("#contact-note").textContent =
    links.length < choices.length
      ? "Add your email, LinkedIn, and Trailhead URLs in the data object to show those contact links."
      : "";
}

function setupNavigation() {
  const header = document.querySelector("#topbar");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  const links = [...nav.querySelectorAll("a")];
  const targets = links
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !isOpen);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
    });
  });

  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-34% 0px -58% 0px" },
  );
  targets.forEach((target) => observer.observe(target));
}

function setupProjectRail() {
  const rail = document.querySelector("#project-rail");
  const cards = [...document.querySelectorAll(".episode-card")];
  const updateActiveCard = () => {
    const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    let active = cards[0];
    let nearest = Infinity;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - railCenter);
      if (distance < nearest) {
        nearest = distance;
        active = card;
      }
    });
    cards.forEach((card) => card.classList.toggle("is-active", card === active));
  };

  let queued = false;
  rail.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        updateActiveCard();
        queued = false;
      });
    },
    { passive: true },
  );

  document.querySelector("#project-prev").addEventListener("click", () => {
    rail.scrollBy({ left: -rail.clientWidth * 0.78, behavior: "smooth" });
  });
  document.querySelector("#project-next").addEventListener("click", () => {
    rail.scrollBy({ left: rail.clientWidth * 0.78, behavior: "smooth" });
  });

  let dragStart = 0;
  let scrollStart = 0;
  let dragging = false;
  rail.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    dragStart = event.clientX;
    scrollStart = rail.scrollLeft;
    dragging = true;
    rail.classList.add("is-dragging");
    rail.setPointerCapture(event.pointerId);
  });
  rail.addEventListener("pointermove", (event) => {
    if (dragging) rail.scrollLeft = scrollStart - (event.clientX - dragStart);
  });
  const stopDragging = () => {
    dragging = false;
    rail.classList.remove("is-dragging");
  };
  rail.addEventListener("pointerup", stopDragging);
  rail.addEventListener("pointercancel", stopDragging);
  updateActiveCard();
}

function setupProjectDialog() {
  const dialog = document.querySelector("#project-dialog");
  const closeButton = dialog.querySelector(".dialog-close");
  const contactLink = dialog.querySelector(".dialog-contact");

  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = data.projects[Number(button.dataset.openProject)];
      if (!project) return;
      dialog.querySelector("#dialog-episode").textContent =
        `PROJECT EPISODE ${String(data.projects.indexOf(project) + 1).padStart(2, "0")}`;
      dialog.querySelector("#dialog-category").textContent = project.category;
      dialog.querySelector("#dialog-title").textContent = project.title;
      dialog.querySelector("#dialog-description").textContent = project.description;
      dialog.querySelector("#dialog-tech").innerHTML = project.technologies
        .map((technology) => `<span>${escapeHTML(technology)}</span>`)
        .join("");
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  contactLink.addEventListener("click", () => dialog.close());
}

function setupRoleRotation() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.gsap ||
    data.roles.length < 2
  ) {
    return;
  }

  const role = document.querySelector("#hero-role");
  let index = 0;
  window.gsap.to({}, {
    repeat: -1,
    duration: 3.4,
    onRepeat: () => {
      window.gsap.to(role, {
        autoAlpha: 0,
        filter: "blur(7px)",
        duration: 0.2,
        onComplete: () => {
          index = (index + 1) % data.roles.length;
          role.textContent = data.roles[index];
          window.gsap.to(role, {
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 0.25,
          });
        },
      });
    },
  });
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = safeURL(`mailto:${data.links.email}`);
    if (!data.links.email || !email) {
      status.textContent = "Add your email address in data.links.email to enable this form.";
      return;
    }

    const formData = new FormData(form);
    const subject = `Portfolio inquiry from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    window.location.href = `${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with the message ready to send.";
  });
}

function setupMotion() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.gsap ||
    !window.ScrollTrigger
  ) {
    return;
  }

  document.documentElement.classList.add("motion-ready");
  window.gsap.registerPlugin(window.ScrollTrigger);

  window.gsap.utils.toArray(".reveal").forEach((element, index) => {
    window.gsap.fromTo(
      element,
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        delay: element.classList.contains("expertise-item") ? (index % 4) * 0.06 : 0,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      },
    );
  });

  window.gsap.fromTo(
    ".backdrop-orb",
    { y: -16 },
    {
      y: 22,
      ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.8 },
    },
  );
}

function initialize() {
  renderProfile();
  renderExpertise();
  renderSkills();
  renderProjects();
  renderCertifications();
  renderContactLinks();
  setupNavigation();
  setupProjectRail();
  setupProjectDialog();
  setupContactForm();
  setupMotion();
  setupRoleRotation();
}

initialize();
