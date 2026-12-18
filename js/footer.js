(function () {
  "use strict";

  function renderFooter() {
    const mount = document.querySelector("[data-footer]");
    if (!mount) return;

    mount.innerHTML = `
    Smart City Ethics Simulator · Built by <strong>Group Null &amp; Void</strong> for IS 201: Computer Ethics Final Project (AY 2026–2027)
    <br />
    Background photo by <a href="https://unsplash.com/@federi?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Patrick Federi</a> on <a href="https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-tlGWPgJ3Pjk?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter);
  } else {
    renderFooter();
  }
})();
