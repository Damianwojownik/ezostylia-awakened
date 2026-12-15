
const messages = {
  pl: { index: 0, path: "/tarot/karty/", daily: "/karta-dnia/", heading: "Karta dnia", intro: "Odkryj jedną z 22 kart Wielkich Arkanów.", draw: "Odkryj kartę", visit: "Karta dnia na Ezostylii ↗", full: "Pełne znaczenie karty ↗" },
  en: { index: 1, path: "/en/tarot/cards/", daily: "/en/free-tarot-reading/", heading: "Card of the day", intro: "Reveal one of the 22 Major Arcana cards.", draw: "Reveal my card", visit: "Free tarot on Ezostylia ↗", full: "Read the full card meaning ↗" },
  de: { index: 2, path: "/de/tarot/karten/", daily: "/de/tarot-tageskarte/", heading: "Tarot-Tageskarte", intro: "Entdecke eine der 22 Karten der Großen Arkana.", draw: "Karte aufdecken", visit: "Tageskarte bei Ezostylia ↗", full: "Vollständige Kartenbedeutung ↗" },
};

const spreadMessages = {
  pl: { heading: "Tarot TAK/NIE • 3 karty", intro: "Pomyśl o pytaniu, na które da się odpowiedzieć tak lub nie.", draw: "Wyciągnij 3 karty", again: "Zadaj nowe pytanie", visit: "Pełny rozkład na Ezostylii", path: "/tarot-tak-nie-3-karty/", positions: ["Przeszłość", "Teraz", "Przyszłość"], outcomes: ["NIE", "RACZEJ NIE", "MOŻE", "RACZEJ TAK", "TAK"] },
  en: { heading: "Yes or No Tarot • 3 cards", intro: "Think of a question you can answer with yes or no.", draw: "Draw 3 cards", again: "Ask a new question", visit: "More tarot on Ezostylia", path: "/en/free-tarot-reading/", positions: ["Past", "Present", "Future"], outcomes: ["NO", "LIKELY NO", "MAYBE", "LIKELY YES", "YES"] },
  de: { heading: "Ja-Nein-Tarot • 3 Karten", intro: "Denk an eine Frage, die du mit Ja oder Nein beantworten kannst.", draw: "3 Karten ziehen", again: "Eine neue Frage stellen", visit: "Mehr Tarot auf Ezostylia", path: "/de/ja-nein-tarot", positions: ["Vergangenheit", "Gegenwart", "Zukunft"], outcomes: ["NEIN", "EHER NEIN", "VIELLEICHT", "EHER JA", "JA"] },
};

const params = new URLSearchParams(location.search);
const requested = params.get("lang");
const isSpread = params.get("mode") === "three";
const lang = Object.hasOwn(messages, requested) ? requested : "pl";
const copy = isSpread ? spreadMessages[lang] : messages[lang];
const heading = document.getElementById("heading");
const intro = document.getElementById("intro");
const draw = document.getElementById("draw");
const name = document.getElementById("card-name");
const meaning = document.getElementById("meaning");
const visit = document.getElementById("visit");
const spread = document.getElementById("spread");

function trackedUrl(path) {
  const url = new URL(path, "https://ezostylia.com");
  url.search = new URLSearchParams({
    utm_source: isSpread ? "tarot_widget" : "card_widget",
    utm_medium: "referral",
    utm_campaign: isSpread ? "three_card_yes_no" : "daily_card",
    utm_content: lang,
  });
  return url.href;
}

document.documentElement.lang = lang;
document.title = `${copy.heading} | Ezostylia`;
heading.textContent = copy.heading;
intro.textContent = copy.intro;
draw.textContent = copy.draw;
visit.textContent = copy.visit;
visit.href = trackedUrl(isSpread ? copy.path : copy.daily);
draw.hidden = false;

draw.addEventListener("click", () => {
  if (isSpread) {
    if (!spread.hidden) {
      spread.hidden = true;
      name.hidden = true;
      intro.hidden = false;
      draw.textContent = copy.draw;
      document.querySelector(".panel").classList.remove("revealed");
      return;
    }
    const pool = [...spreadCards];
    const hand = Array.from({ length: 3 }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    const total = hand.reduce((sum, card) => sum + card.score, 0);
    const outcome = total >= 1.5 ? 4 : total > 0 ? 3 : total <= -1.5 ? 0 : total < 0 ? 1 : 2;
    name.textContent = copy.outcomes[outcome];
    spread.replaceChildren(...hand.map((card, index) => {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.textContent = card[lang].n;
      link.href = trackedUrl(card[lang].u);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      row.append(`${copy.positions[index]} · `, link);
      return row;
    }));
    spread.hidden = false;
    name.hidden = false;
    intro.hidden = true;
    draw.textContent = copy.again;
    document.querySelector(".panel").classList.add("revealed");
    return;
  }

  // A date-based selection stays stable across sites, languages and reloads.
  const day = Math.floor(Date.now() / 86_400_000);
  const cardIndex = ((day * 13 + Math.floor(day / cards.length)) % cards.length + cards.length) % cards.length;
  const [slug, title, reading] = cards[cardIndex][copy.index];

  name.textContent = title;
  meaning.textContent = reading;
  visit.textContent = copy.full;
  visit.href = trackedUrl(`${copy.path}${cardIndex}-${slug}/`);
  intro.hidden = true;
  draw.hidden = true;
  name.hidden = false;
  meaning.hidden = false;
  visit.focus();
});
