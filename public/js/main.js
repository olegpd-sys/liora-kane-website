// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Track outbound clicks in Google Analytics 4
document.addEventListener("click", function (event) {
  const link = event.target.closest("a");

  if (!link) return;

  const url = link.href;

  if (url.includes("stacked.com/@liorakane")) {
    gtag("event", "click_stacked", {
      link_url: url,
      link_text: "Stacked"
    });
  }

  if (url.includes("t.me/LioraKane")) {
    gtag("event", "click_telegram", {
      link_url: url,
      link_text: "Telegram"
    });
  }
});
