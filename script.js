(function () {
  const content = window.UMU_FLEET_CONTENT;

  if (!content) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const presentation = document.getElementById("presentation");
  const sideProgress = document.getElementById("sideProgress");
  const prevButton = document.getElementById("prevButton");
  const nextButton = document.getElementById("nextButton");
  const currentSectionIndex = document.getElementById("currentSectionIndex");
  const totalSectionCount = document.getElementById("totalSectionCount");
  const currentSectionLabel = document.getElementById("currentSectionLabel");
  const chromeLogo = document.getElementById("chromeLogo");
  const chromeInstitution = document.getElementById("chromeInstitution");
  const chromeTitle = document.getElementById("chromeTitle");
  const scrollHint = document.getElementById("scrollHint");

  const { assets, brand, sections } = content;
  let activeIndex = 0;

  function pillList(items, modifier) {
    return items
      .map(
        (item, index) =>
          `<span class="chip ${modifier ? `chip--${modifier}` : ""} reveal" style="--delay:${240 + index * 70}ms">${item}</span>`,
      )
      .join("");
  }

  function renderIntro(section) {
    return `
      <section id="${section.id}" class="section section-intro" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-backdrop intro-backdrop"></div>
        <div class="section-orb orb orb-gold"></div>
        <div class="section-orb orb orb-soft"></div>
        <div class="section-shell intro-shell">
          <div class="copy-stack">
            <div class="intro-brand reveal" style="--delay:30ms">
              <img class="intro-brand-badge" src="${assets.logoBadge}" alt="UMU Fleet crest" />
              <div>
                <p class="eyebrow">${section.eyebrow}</p>
                <p class="intro-deck-hint">${brand.deckHint}</p>
              </div>
            </div>
            <h2 class="display-title reveal" style="--delay:120ms">${section.title}</h2>
            <p class="section-subtitle reveal" style="--delay:180ms">${section.subtitle}</p>
            <div class="theme-banner reveal" style="--delay:210ms">
              <span>${section.themeLabel}</span>
              <strong>${brand.theme}</strong>
            </div>
            <div class="accent-line reveal" style="--delay:220ms"></div>
            <p class="hero-hook hero-hook--compact reveal" style="--delay:280ms">${section.hook}</p>
            ${section.support ? `<p class="section-support reveal" style="--delay:350ms">${section.support}</p>` : ""}
            <div class="chip-row chip-row--intro">${pillList(section.tags, "gold")}</div>
          </div>

          <div class="hero-stage reveal" style="--delay:220ms">
            <div class="frame hero-frame">
              <img src="${assets.dashboardGreeting}" alt="UMU Fleet dashboard preview" />
            </div>
            <div class="frame assistant-float">
              <img src="${assets.aiAssistant}" alt="UMU Fleet AI assistant preview" />
            </div>
            <div class="stage-note stage-note--gold">
              <span>Live proof</span>
              <strong>5 campuses coordinated</strong>
            </div>
            <div class="stage-note stage-note--green">
              <span>Current fleet</span>
              <strong>10 vehicles / 5 drivers</strong>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProblem(section) {
    return `
      <section id="${section.id}" class="section section-problem" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-backdrop section-backdrop--mesh"></div>
        <div class="section-shell problem-shell">
          <div class="copy-stack copy-stack--narrow">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            <p class="section-support reveal" style="--delay:190ms">${section.support}</p>
          </div>

          <div class="problem-layout">
            <div class="problem-grid">
              ${section.painPoints
                .map(
                  (point, index) => `
                    <article class="pain-card reveal" style="--delay:${240 + index * 70}ms">
                      <span class="pain-dot"></span>
                      <h3>${point.title}</h3>
                      <p>${point.copy}</p>
                    </article>
                  `,
                )
                .join("")}
            </div>

            <div class="queue-stack reveal" style="--delay:280ms">
              <div class="queue-stack__line"></div>
              ${section.blockers
                .map(
                  (blocker, index) => `
                    <div class="queue-card ${index === 0 ? "queue-card--alert" : ""}">
                      <span class="queue-status">${index === 0 ? "Delayed" : index === 1 ? "Waiting" : "Pending"}</span>
                      <strong>${blocker}</strong>
                      <p>Manual follow-up adds friction.</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </div>

          <p class="section-footer reveal" style="--delay:420ms">
            This challenge affects universities, NGOs, companies, and public institutions alike.
          </p>
        </div>
      </section>
    `;
  }

  function renderScenario(section) {
    return `
      <section id="${section.id}" class="section section-scenario" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-backdrop scenario-backdrop"></div>
        <div class="section-shell scenario-shell">
          <div class="copy-stack copy-stack--narrow">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            ${section.support ? `<p class="section-support reveal" style="--delay:190ms">${section.support}</p>` : ""}
            <div class="scenario-bullets">
              ${section.bullets
                .map(
                  (bullet, index) => `
                    <div class="scenario-bullet reveal" style="--delay:${260 + index * 80}ms">
                      <span class="scenario-bullet__dot"></span>
                      <p>${bullet}</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
            <p class="section-footer reveal" style="--delay:520ms">${section.footer}</p>
          </div>

          <div class="paperwork-scene reveal" style="--delay:220ms" aria-hidden="true">
            <div class="paper-stack paper-stack--back">
              <div class="paper-card paper-card--tilt-left">
                <div class="paper-card__header"></div>
                <div class="paper-card__line"></div>
                <div class="paper-card__line paper-card__line--short"></div>
                <div class="paper-card__line"></div>
                <div class="paper-card__stamp">PENDING</div>
              </div>
              <div class="paper-card paper-card--tilt-right">
                <div class="paper-card__header"></div>
                <div class="paper-card__line"></div>
                <div class="paper-card__line"></div>
                <div class="paper-card__line paper-card__line--short"></div>
              </div>
            </div>
            <div class="paper-stack paper-stack--front">
              <div class="paper-card paper-card--hero">
                <div class="paper-card__badge">Transport Request</div>
                <div class="paper-card__line"></div>
                <div class="paper-card__line"></div>
                <div class="paper-card__line paper-card__line--short"></div>
                <div class="paper-card__chips">
                  <span>Dean review</span>
                  <span>Finance</span>
                  <span>Estates</span>
                </div>
              </div>
            </div>
            <div class="paper-tag paper-tag--alert">
              <span>Delayed</span>
              <strong>Trip at risk</strong>
            </div>
            <div class="paper-tag paper-tag--gold">
              <span>Manual workflow</span>
              <strong>Too many handoffs</strong>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSolution(section) {
    return `
      <section id="${section.id}" class="section section-solution" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-orb orb orb-gold orb--right"></div>
        <div class="section-shell solution-shell">
          <div class="copy-stack">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            <p class="section-support reveal" style="--delay:190ms">${section.support}</p>
            <div class="micro-proof-list">
              ${section.microProof
                .map(
                  (item, index) =>
                    `<div class="micro-proof reveal" style="--delay:${260 + index * 80}ms">${item}</div>`,
                )
                .join("")}
            </div>
          </div>

          <div class="solution-stage">
            <div class="frame timeline-frame reveal" style="--delay:200ms">
              <img src="${assets.approvalTimeline}" alt="Transport approval workflow timeline" />
            </div>
            <div class="frame assistant-frame reveal" style="--delay:320ms">
              <img src="${assets.aiAssistant}" alt="AI assistant helping with transport requests" />
            </div>
            <div class="workflow-track reveal" style="--delay:420ms">
              ${section.steps
                .map(
                  (step) => `
                    <span class="workflow-step">${step}</span>
                  `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProof(section) {
    return `
      <section id="${section.id}" class="section section-proof" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-shell proof-shell">
          <div class="copy-stack">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            ${section.support ? `<p class="section-support reveal" style="--delay:190ms">${section.support}</p>` : ""}
          </div>

          <div class="proof-layout">
            <div class="stats-grid">
              ${section.stats
                .map(
                  (stat, index) => `
                    <article class="stat-card stat-card--${stat.accent} reveal" style="--delay:${240 + index * 60}ms">
                      <div class="stat-topline"></div>
                      <strong class="countup" data-count="${stat.value}" data-suffix="">0</strong>
                      <span>${stat.label}</span>
                    </article>
                  `,
                )
                .join("")}
              <div class="campus-ribbon reveal" style="--delay:520ms">
                ${section.campuses.map((campus) => `<span>${campus}</span>`).join("")}
              </div>
            </div>

            <div class="proof-stage">
              <div class="frame proof-frame proof-frame--main reveal" style="--delay:260ms">
                <img src="${assets.reportsDashboard}" alt="UMU Fleet reports dashboard" />
                <span class="frame-caption">${section.captions[0]}</span>
              </div>
              <div class="proof-stage__row">
                <div class="frame proof-frame reveal" style="--delay:360ms">
                  <img src="${assets.driversScreen}" alt="UMU Fleet drivers records" />
                  <span class="frame-caption">${section.captions[1]}</span>
                </div>
                <div class="frame proof-frame reveal" style="--delay:430ms">
                  <img src="${assets.vehiclesScreen}" alt="UMU Fleet vehicle inventory" />
                  <span class="frame-caption">${section.captions[2]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderImpact(section) {
    const images = [assets.approvalTimeline, assets.analyticsScreen, assets.messagesScreen];
    const alts = [
      "Approval timeline showing visibility",
      "Analytics dashboard for planning and oversight",
      "Activity records supporting accountability",
    ];

    return `
      <section id="${section.id}" class="section section-impact" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-shell">
          <div class="copy-stack copy-stack--wide">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            <p class="section-support reveal" style="--delay:190ms">${section.support}</p>
          </div>

          <div class="impact-grid">
            ${section.cards
              .map(
                (card, index) => `
                  <article class="impact-card reveal" style="--delay:${260 + index * 90}ms">
                    <div class="frame impact-card__frame">
                      <img src="${images[index]}" alt="${alts[index]}" />
                    </div>
                    <div class="impact-card__copy">
                      <h3>${card.title}</h3>
                      <p>${card.copy}</p>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>

          <div class="chip-row chip-row--impact">
            ${pillList(section.chips, "green")}
          </div>
        </div>
      </section>
    `;
  }

  function renderBeyond(section) {
    const orbitPositions = [
      { x: -285, y: -150 },
      { x: 0, y: -218 },
      { x: 285, y: -150 },
      { x: -285, y: 150 },
      { x: 0, y: 218 },
      { x: 285, y: 150 },
    ];

    return `
      <section id="${section.id}" class="section section-beyond" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-backdrop beyond-backdrop">
          <img src="${assets.userManagement}" alt="" aria-hidden="true" />
        </div>
        <div class="section-shell beyond-shell">
          <div class="copy-stack copy-stack--narrow">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            ${section.support ? `<p class="section-support reveal" style="--delay:190ms">${section.support}</p>` : ""}
            ${section.footer ? `<p class="section-footer reveal" style="--delay:280ms">${section.footer}</p>` : ""}
          </div>

          <div class="orbit-scene reveal" style="--delay:260ms">
            <div class="orbit-center">
              <img src="${assets.logoBadge}" alt="" aria-hidden="true" />
              <strong>UMU Fleet</strong>
              <span>Workflow core</span>
            </div>
            ${section.sectors
              .map(
                (sector, index) => `
                  <article
                    class="orbit-card"
                    style="--x:${orbitPositions[index].x}px; --y:${orbitPositions[index].y}px; --delay:${index * 90}ms"
                  >
                    ${sector}
                  </article>
                `,
              )
              .join("")}
          </div>

          ${section.centerMessage ? `<div class="beyond-statement reveal" style="--delay:420ms">${section.centerMessage}</div>` : ""}
        </div>
      </section>
    `;
  }

  function renderRoadmap(section) {
    return `
      <section id="${section.id}" class="section section-roadmap" data-label="${section.nav}" data-index="${section.index}">
        <div class="section-shell roadmap-shell">
          <div class="copy-stack copy-stack--wide">
            <p class="eyebrow reveal" style="--delay:40ms">${section.eyebrow}</p>
            <h2 class="section-title reveal" style="--delay:110ms">${section.title}</h2>
            <p class="section-support reveal" style="--delay:190ms">${section.support}</p>
          </div>

          <div class="roadmap-grid">
            <article class="map-board reveal" style="--delay:260ms">
              <div class="frame map-frame">
                <img src="${assets.routeMap}" alt="Journey map for future GPS tracking" />
                <span class="map-ping map-ping--one"></span>
                <span class="map-ping map-ping--two"></span>
                <span class="map-route-label">${section.features[0].title}</span>
              </div>
              <p>${section.features[0].copy}</p>
            </article>

            <article class="fuel-board reveal" style="--delay:360ms">
              <div class="fuel-board__header">
                <p class="eyebrow">Future Module</p>
                <h3>${section.features[1].title}</h3>
                <p>${section.features[1].copy}</p>
              </div>
              <div class="fuel-chip-row">
                <span class="chip chip--gold">Live log</span>
                <span class="chip chip--blue">Cost control</span>
              </div>
              <div class="fuel-bars">
                ${section.fuelStats
                  .map(
                    (stat, index) => `
                      <div class="fuel-stat">
                        <div
                          class="fuel-stat__bar"
                          style="--value:${stat.value}; --delay:${index * 120}ms"
                        ></div>
                        <strong class="countup" data-count="${stat.value}" data-suffix="${stat.suffix}">0</strong>
                        <span>${stat.label}</span>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
              <p class="fuel-board__footer">
                Audit trail, budgeting, and misuse alerts inside the same institutional workflow.
              </p>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function renderClosing(section) {
    return `
      <section id="${section.id}" class="section section-closing" data-label="${section.nav}" data-index="${section.index}">
        <div class="closing-backdrop">
          <img src="${assets.dashboardAiOverlay}" alt="" aria-hidden="true" />
        </div>
        <div class="section-shell closing-shell">
          <div class="closing-panel">
            <div class="intro-brand reveal" style="--delay:40ms">
              <img class="intro-brand-badge" src="${assets.logoBadge}" alt="UMU Fleet crest" />
              <div>
                <p class="eyebrow eyebrow--light">${brand.institution}</p>
                <p class="intro-deck-hint intro-deck-hint--light">${section.eyebrow}</p>
              </div>
            </div>

            <h2 class="section-title section-title--light reveal" style="--delay:120ms">${section.title}</h2>
            <p class="section-support section-support--light reveal" style="--delay:200ms">${section.support}</p>
            <div class="closing-callout reveal" style="--delay:280ms">${section.callout}</div>
            <div class="contact-card reveal" style="--delay:340ms">
              <p class="contact-card__label">${section.contactHeading}</p>
              <div class="contact-card__row">
                ${section.contacts
                  .map(
                    (contact) => `
                      <a class="contact-chip" href="tel:${contact}">${contact}</a>
                    `,
                  )
                  .join("")}
              </div>
              <a class="portfolio-link" href="${section.portfolio}" target="_blank" rel="noreferrer">
                ${section.portfolio}
              </a>
            </div>
            <div class="chip-row chip-row--closing">
              ${pillList(section.closers, "light")}
            </div>
            <a class="restart-link reveal" style="--delay:420ms" href="#intro">Back to start</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderSection(section) {
    switch (section.id) {
      case "intro":
        return renderIntro(section);
      case "problem":
        return renderProblem(section);
      case "scenario":
        return renderScenario(section);
      case "solution":
        return renderSolution(section);
      case "proof":
        return renderProof(section);
      case "impact":
        return renderImpact(section);
      case "beyond":
        return renderBeyond(section);
      case "roadmap":
        return renderRoadmap(section);
      case "closing":
        return renderClosing(section);
      default:
        return "";
    }
  }

  function renderPresentation() {
    presentation.innerHTML = sections.map(renderSection).join("");
  }

  function renderProgressNav() {
    sideProgress.innerHTML = `
      <div class="progress-stack">
        ${sections
          .map(
            (section, index) => `
              <button class="progress-link" type="button" data-index="${index}" aria-label="Go to ${section.nav}">
                <span class="progress-link__index">${section.index}</span>
                <span class="progress-link__label">${section.nav}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function populateChrome() {
    chromeLogo.src = assets.logoMark;
    chromeInstitution.textContent = brand.institution;
    chromeTitle.textContent = brand.title;
    totalSectionCount.textContent = String(sections.length).padStart(2, "0");
  }

  function getSectionNodes() {
    return Array.from(document.querySelectorAll(".section"));
  }

  function scrollToSection(index) {
    const sectionNodes = getSectionNodes();
    if (index < 0 || index >= sectionNodes.length) {
      return;
    }

    sectionNodes[index].scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function updateActiveState(index) {
    const sectionNodes = getSectionNodes();
    const progressLinks = Array.from(document.querySelectorAll(".progress-link"));
    activeIndex = index;

    sectionNodes.forEach((sectionNode, sectionIndex) => {
      sectionNode.classList.toggle("is-active", sectionIndex === index);
    });

    progressLinks.forEach((link, linkIndex) => {
      link.classList.toggle("is-active", linkIndex === index);
    });

    currentSectionIndex.textContent = sections[index].index;
    currentSectionLabel.textContent = sections[index].nav;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === sectionNodes.length - 1;

    const newHash = `#${sections[index].id}`;
    if (window.location.hash !== newHash) {
      history.replaceState(null, "", newHash);
    }
  }

  function animateCount(element) {
    if (element.dataset.countStarted === "true") {
      return;
    }

    element.dataset.countStarted = "true";
    const target = Number(element.dataset.count || 0);
    const suffix = element.dataset.suffix || "";
    const duration = prefersReducedMotion ? 300 : 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      element.textContent = `${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  function observeSections() {
    const sectionNodes = getSectionNodes();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll(".countup").forEach(animateCount);
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.22,
      },
    );

    sectionNodes.forEach((sectionNode) => revealObserver.observe(sectionNode));

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visibleEntries.length) {
          return;
        }

        const visibleSection = visibleEntries[0].target;
        const nextIndex = Number(visibleSection.dataset.index) - 1;

        if (nextIndex !== activeIndex) {
          updateActiveState(nextIndex);
        }
      },
      {
        threshold: [0.45, 0.6, 0.75],
      },
    );

    sectionNodes.forEach((sectionNode) => activeObserver.observe(sectionNode));
  }

  function bindEvents() {
    document.querySelectorAll(".progress-link").forEach((link) => {
      link.addEventListener("click", () => {
        scrollToSection(Number(link.dataset.index));
      });
    });

    prevButton.addEventListener("click", () => scrollToSection(activeIndex - 1));
    nextButton.addEventListener("click", () => scrollToSection(activeIndex + 1));

    document.addEventListener("keydown", (event) => {
      const isInputFocused = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);

      if (isInputFocused) {
        return;
      }

      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        scrollToSection(activeIndex + 1);
      }

      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        scrollToSection(activeIndex - 1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        scrollToSection(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        scrollToSection(sections.length - 1);
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        scrollHint.classList.add("is-hidden");
      },
      { once: true },
    );
  }

  function handleInitialHash() {
    if (!window.location.hash) {
      updateActiveState(0);
      return;
    }

    const hashTarget = sections.findIndex((section) => `#${section.id}` === window.location.hash);

    if (hashTarget === -1) {
      updateActiveState(0);
      return;
    }

    updateActiveState(hashTarget);
    window.requestAnimationFrame(() => {
      scrollToSection(hashTarget);
    });
  }

  renderPresentation();
  renderProgressNav();
  populateChrome();
  bindEvents();
  observeSections();
  handleInitialHash();
})();
