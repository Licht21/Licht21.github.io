class GithubLink extends HTMLElement {
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });
    const link = document.createElement("a");
    link.href = this.getAttribute("href") || "https://github.com/";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.37 3.13 1.69.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>`;
    const label = document.createElement("span");
    label.textContent = this.getAttribute("label") || "GitHub repository";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(label, arrow);

    root.innerHTML = `
      <style>
        a {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          border: 1px solid #a7f3d0;
          border-radius: 0.5rem;
          background: #fff;
          padding: 0.65rem 1rem;
          color: #065f46;
          font: 600 0.875rem/1.25rem Inter, sans-serif;
          text-decoration: none;
          transition: background-color 150ms ease, border-color 150ms ease;
        }
        a:hover {
          border-color: #34d399;
          background: #ecfdf5;
        }
        a:focus-visible {
          outline: 2px solid #059669;
          outline-offset: 2px;
        }
        svg {
          width: 1.1rem;
          height: 1.1rem;
        }
      </style>
    `;
    root.append(link);
  }
}

customElements.define("github-link", GithubLink);
