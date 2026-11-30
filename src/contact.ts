/**
 * Project info card, bottom right: links to the repository, SugarV portfolio,
 * and upstream MIT credit.
 */
import "./contact.css";

const REPO_URL = "https://github.com/SugarVei/procedural-buildings";
const PORTFOLIO_URL = "https://works.sugarv.mom/";
const UPSTREAM_URL = "https://github.com/achrefelouafi/ProceduralBuildingsThreeJS";

/** Clean geometric architectural emblem replacing the original author portrait */
const ICON_BUILDING = `
  <svg class="contact__emblem" viewBox="0 0 40 40" aria-hidden="true" fill="none">
    <path d="M9 32V16l8-4v20H9Z" fill="currentColor" opacity=".88"/>
    <path d="M17 32V8l8 3v21h-8Z" fill="currentColor" opacity=".58"/>
    <path d="M25 32V19l6 2v11h-6Z" fill="currentColor" opacity=".36"/>
    <path d="M6 32h28" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;

/** GitHub's mark (Octicons mark-github, 24 box) */
const ICON_GITHUB = `
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522
      0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554
      -.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907
      .096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956
      -.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371
      c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915
      .701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035
      0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12
      c0-6.077-4.922-11-11-11Z"/>
  </svg>`;

/** A 2x2 grid emblem representing SugarV Works */
const ICON_PORTFOLIO = `
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/>
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/>
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/>
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>
  </svg>`;

/** Spark/cube icon for the original MIT project credit */
const ICON_CREDIT = `
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z"/>
    <path d="M12 12 19.5 7.3M12 12v9M12 12 4.5 7.3"/>
  </svg>`;

const ICON_GO = `
  <svg class="contact__go" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 17 17 7M9 7h8v8"/>
  </svg>`;

const link = (href: string, className: string, icon: string, label: string, sub: string) => `
  <a class="contact__link ${className}" href="${href}" target="_blank" rel="noopener noreferrer">
    <span class="contact__icon">${icon}</span>
    <span class="contact__link-text"><b>${label}</b><em>${sub}</em></span>
    ${ICON_GO}
  </a>`;

const MARKUP = `
  <aside id="contact" class="contact-wrap" aria-label="Project info">
    <div class="contact">
      <button class="contact__toggle" type="button" aria-label="Hide project info" title="Hide">
        <span class="contact__toggle-bar"></span>
      </button>

      <div class="contact__head">
        <div class="contact__portrait">
          <span class="contact__frame">
            ${ICON_BUILDING}
          </span>
        </div>
        <div class="contact__who">
          <span class="contact__status"><i></i>3D Web Configurator</span>
          <span class="contact__name">Procedural Buildings</span>
          <span class="contact__role">Blender Geometry Nodes &rarr; Three.js</span>
        </div>
      </div>

      <div class="contact__rule"><b></b></div>

      <p class="contact__note">
        Real-time Parisian, New York &amp; Chinese procedural buildings in Three.js.
      </p>

      <div class="contact__links">
        ${link(REPO_URL, "contact__link--code", ICON_GITHUB, "Source Code", "SugarVei &middot; GitHub")}
        ${link(PORTFOLIO_URL, "contact__link--site", ICON_PORTFOLIO, "SugarV Portfolio", "works.sugarv.mom")}
        ${link(UPSTREAM_URL, "contact__link--x", ICON_CREDIT, "Original Project", "achrefelouafi &middot; MIT Credit")}
      </div>
    </div>

    <a class="contact__code-pill" href="${REPO_URL}" target="_blank" rel="noopener noreferrer"
      aria-label="View source code on GitHub">
      ${ICON_GITHUB}<span>Source code</span>
    </a>
  </aside>`;

const STORE_KEY = "sugarv.pb.card.collapsed";
const ROOM = "(min-width: 760px) and (min-height: 640px)";
const GUI_GAP = 12;

function readCollapsed(): boolean {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORE_KEY);
  } catch {
    /* ignore */
  }
  if (stored !== null) return stored === "1";
  return !window.matchMedia(ROOM).matches;
}

function writeCollapsed(collapsed: boolean): void {
  try {
    localStorage.setItem(STORE_KEY, collapsed ? "1" : "0");
  } catch {
    /* ignore */
  }
}

export class ContactCard {
  private readonly root: HTMLElement;
  private readonly toggle: HTMLButtonElement;
  private collapsed = false;

  constructor() {
    const holder = document.createElement("div");
    holder.innerHTML = MARKUP.trim();
    this.root = holder.firstElementChild as HTMLElement;
    this.toggle = this.root.querySelector(".contact__toggle")!;
    document.body.appendChild(this.root);

    this.setCollapsed(readCollapsed(), true);
    this.toggle.addEventListener("click", () => this.setCollapsed(!this.collapsed));
    new ResizeObserver(() => this.clearGui()).observe(this.root);
  }

  setCollapsed(collapsed: boolean, silent = false): void {
    this.collapsed = collapsed;
    this.root.classList.toggle("is-collapsed", collapsed);
    this.toggle.setAttribute("aria-label", collapsed ? "Show project info" : "Hide project info");
    this.toggle.title = collapsed ? "Project info" : "Hide";
    if (!silent) writeCollapsed(collapsed);
  }

  /** tint the emblem ring (and the portfolio link) with the building's accent */
  setAccent(accent: string): void {
    this.root.style.setProperty("--contact-accent", accent);
  }

  /** the entrance, once the preloader has cleared */
  reveal(): void {
    this.root.classList.add("is-ready");
  }

  /** room the GUI column leaves at the bottom of the window for the card */
  private clearGui(): void {
    const bottom = parseFloat(getComputedStyle(this.root).bottom) || 0;
    const clear = this.root.offsetHeight + bottom + GUI_GAP;
    document.documentElement.style.setProperty("--contact-clear", `${clear}px`);
  }
}
