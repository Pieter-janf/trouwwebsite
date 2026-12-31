// ===== Blaadjes: na "Ja, ik ben erbij!" en na een cadeau =====
// Staat "minder beweging" aan op het toestel, dan vallen ze niet maar verschijnen ze zacht.
function strooiBlaadjes(plek = document.body) {
  if (!document.body.animate) return;
  const stil = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const kleuren = ["#f9832c", "#f22c87", "#edc4a4"];
  for (let i = 0; i < 40; i++) {
    const b = document.createElement("span");
    b.className = "blaadje";
    b.style.left = Math.random() * 97 + "vw";
    b.style.background = kleuren[i % 3];
    const draai = Math.random() * 720 - 360, drift = Math.random() * 120 - 60;
    let stappen, duur;
    if (stil) {
      b.style.top = Math.random() * 95 + "vh";
      b.style.rotate = draai + "deg";
      stappen = [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }];
      duur = 4000;
    } else {
      stappen = [
        { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
        { opacity: 1, offset: 0.8 },
        { transform: `translate(${drift}px, 105vh) rotate(${draai}deg)`, opacity: 0 },
      ];
      duur = 2600 + Math.random() * 1800;
    }
    plek.append(b);
    b.animate(stappen, { duration: duur, delay: stil ? 0 : Math.random() * 900, easing: stil ? "linear" : "ease-in", fill: "both" })
      .onfinish = () => b.remove();
  }
}
