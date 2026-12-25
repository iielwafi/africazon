(() => {
  const clock = document.getElementById("local-clock");
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = time.format(now);
  }
  updateClock();
  setInterval(updateClock, 15000);
  if (!matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
  document.querySelectorAll(".connect .info-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--light-x", (event.clientX-box.left)+"px");
      card.style.setProperty("--light-y", (event.clientY-box.top)+"px");
    });
  });
})();
