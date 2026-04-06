const COMPONENTS = [
  "topbar",
  "nav",
  "hero",
  "video",
  "method",
  "deliverables",
  "transformations",
  "video-testimonials",
  "screenshot-testimonials",
  "typed-testimonials",
  "pricing",
  "guarantee",
  "amanda",
  "cta",
  "footer"
];

async function loadComponent(name) {
  const response = await fetch(`components/sections/${name}.html`);
  if (!response.ok) {
    throw new Error(`Failed to load component: ${name}`);
  }
  return response.text();
}

async function renderPage() {
  const root = document.getElementById("sf-component-root");
  root.setAttribute("data-loading", "true");

  try {
    const chunks = await Promise.all(COMPONENTS.map(loadComponent));
    root.innerHTML = chunks.join("\n");
    wireInteractions();
  } catch (error) {
    root.innerHTML =
      '<p class="sf-loader-msg">Unable to load one or more components. Run this page through a local server (for example VS Code Live Server) and reload.</p>';
    // Helpful debug output for developers while keeping UI fallback clean.
    console.error(error);
  } finally {
    root.removeAttribute("data-loading");
  }
}

function wireInteractions() {
  const copyButton = document.getElementById("copy-btn");
  const source = document.getElementById("ig-msg-text");

  if (!copyButton || !source) {
    return;
  }

  copyButton.addEventListener("click", async () => {
    const text = source.textContent.trim();
    const defaultLabel = "Copy message";

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      document.body.removeChild(helper);
    }

    copyButton.textContent = "Copied!";
    window.setTimeout(() => {
      copyButton.textContent = defaultLabel;
    }, 2500);
  });
}

window.addEventListener("DOMContentLoaded", renderPage);
