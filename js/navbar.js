(function () {
  "use strict";

  const NAV_ITEMS = Object.freeze([
    { href: "index.html", label: "Home" },
    { href: "simulator.html", label: "Simulator" },
    { href: "model.html", label: "How the Model Works" },
    { href: "references.html", label: "References & Contributions" },
  ]);

  function getCurrentPage() {
    const fileName = window.location.pathname.split("/").pop();
    return (fileName || "index.html").toLowerCase();
  }

  function renderNavbar() {
    const mount = document.querySelector("[data-navbar]");
    if (!mount) return;

    const currentPage = getCurrentPage();
    const links = NAV_ITEMS.map((item) => {
      const isActive = item.href === currentPage;
      const className = isActive ? "active" : "";
      const ariaCurrent = isActive ? ' aria-current="page"' : "";
      return `<a href="${item.href}" class="${className}"${ariaCurrent}>${item.label}</a>`;
    }).join("\n        ");

    mount.innerHTML = `
    <div class="header-inner">
      <div class="brand">
        <div>
          <div class="brand-title">Smart City Ethics Simulator</div>
          <div class="brand-sub">Group Null &amp; Void · Scenario 05: Smart City Surveillance</div>
        </div>
      </div>
      <nav class="nav-links" aria-label="Primary Navigation">
        ${links}
      </nav>
    </div>`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderNavbar);
  } else {
    renderNavbar();
  }
})();
