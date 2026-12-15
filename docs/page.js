const localized = {
  pl: {
    title: "Widget tarota Ezostylii",
    "mode-label": "Rodzaj widgetu",
    "three-label": "Tarot TAK/NIE • 3 karty",
    "daily-label": "Karta dnia",
    heading: "Tarot na Twojej stronie",
    lead: "Dodaj interaktywny Tarot TAK/NIE z trzech kart lub Kartę dnia do bloga albo witryny.",
    "preview-label": "Podgląd",
    "setup-label": "Dodaj do swojej witryny",
    "lang-label": "Język widgetu",
    instruction: "Wklej kod w bloku „Własny HTML” w WordPressie lub w kodzie dowolnej strony obsługującej iframe.",
    "code-label": "Kod HTML",
    copy: "Skopiuj kod",
    copied: "Kod skopiowany.",
    manual: "Kod jest zaznaczony. Skopiuj go z pola.",
    terms: "Widget jest bezpłatny i nie wymaga konta. W trybie Karty dnia wszyscy czytelnicy widzą tę samą kartę danego dnia.",
  },
  en: {
    title: "Ezostylia tarot widget",
    "mode-label": "Widget type",
    "three-label": "Yes or No Tarot • 3 cards",
    "daily-label": "Card of the day",
    heading: "Add tarot to your website",
    lead: "Add an interactive three-card Yes or No Tarot reading or a daily tarot card to your blog or website.",
    "preview-label": "Preview",
    "setup-label": "Embed on your website",
    "lang-label": "Widget language",
    instruction: "Paste the code in a WordPress Custom HTML block or on any website that allows iframes.",
    "code-label": "HTML code",
    copy: "Copy embed code",
    copied: "Code copied.",
    manual: "The code is selected. Copy it from the field.",
    terms: "The widget is free and requires no account. In Card of the Day mode, everyone sees the same card on a given day.",
  },
  de: {
    title: "Ezostylia Tarot-Widget",
    "mode-label": "Widget-Typ",
    "three-label": "Ja-Nein-Tarot • 3 Karten",
    "daily-label": "Tarot-Tageskarte",
    heading: "Tarot für deine Website",
    lead: "Ergänze deinen Blog oder deine Website um ein interaktives Ja-Nein-Tarot mit drei Karten oder eine Tarot-Tageskarte.",
    "preview-label": "Vorschau",
    "setup-label": "Auf deiner Website einbetten",
    "lang-label": "Sprache des Widgets",
    instruction: "Füge den Code in einen WordPress-Block für individuelles HTML oder auf einer Website mit iframe-Unterstützung ein.",
    "code-label": "HTML-Code",
    copy: "Code kopieren",
    copied: "Code kopiert.",
    manual: "Der Code ist markiert. Kopiere ihn aus dem Feld.",
    terms: "Das Widget ist kostenlos und benötigt kein Konto. Im Tageskarten-Modus sehen alle am selben Tag dieselbe Karte.",
  },
};

const select = document.getElementById("language");
const mode = document.getElementById("mode");
const preview = document.getElementById("preview");
const code = document.getElementById("embed-code");
const copy = document.getElementById("copy");
const status = document.getElementById("status");
const labels = ["heading", "lead", "preview-label", "setup-label", "mode-label", "three-label", "daily-label", "lang-label", "instruction", "code-label", "copy", "terms"];

function updateLanguage() {
  const language = select.value;
  const ui = localized[language];
  const path = `./embed/karta-dnia/?lang=${language}&mode=${mode.value}`;
  document.documentElement.lang = language;
  document.title = `${ui.heading} | Ezostylia`;
  labels.forEach(id => { document.getElementById(id).textContent = ui[id]; });
  preview.title = ui.title;
  if (preview.getAttribute("src") !== path) preview.src = path;
  code.value = `<iframe title="${ui.title}" src="${new URL(path, location.href).href.replace("&", "&amp;")}"
  width="100%" height="330" loading="lazy"
  sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
  referrerpolicy="no-referrer" style="border:0;max-width:440px"></iframe>`;
  status.textContent = "";
}

const params = new URLSearchParams(location.search);
const requested = params.get("lang");
if (Object.hasOwn(localized, requested)) select.value = requested;
if (params.get("mode") === "daily") mode.value = "daily";
updateLanguage();
mode.addEventListener("change", updateLanguage);
select.addEventListener("change", updateLanguage);
copy.hidden = false;
copy.addEventListener("click", async () => {
  const ui = localized[select.value];
  try {
    await navigator.clipboard.writeText(code.value);
    status.textContent = ui.copied;
  } catch {
    code.focus();
    code.select();
    status.textContent = ui.manual;
  }
});
