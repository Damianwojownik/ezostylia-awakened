// The same Major Arcana IDs are used in each language.
const cards = [
  [
    ["glupiec", "Głupiec", "Zrób mały krok w stronę czegoś nowego."],
    ["the-fool", "The Fool", "Take one small step toward something new."],
    ["der-narr", "Der Narr", "Wage einen kleinen Schritt ins Neue."],
  ],
  [
    ["mag", "Mag", "Wykorzystaj to, co już masz pod ręką."],
    ["the-magician", "The Magician", "Work with the tools you already have."],
    ["der-magier", "Der Magier", "Nutze die Mittel, die dir schon zur Verfügung stehen."],
  ],
  [
    ["kaplanka", "Kapłanka", "Zrób chwilę ciszy, zanim podejmiesz decyzję."],
    ["the-high-priestess", "The High Priestess", "Make room for quiet before you decide."],
    ["die-hohepriesterin", "Die Hohepriesterin", "Nimm dir vor der Entscheidung einen Moment der Ruhe."],
  ],
  [
    ["cesarzowa", "Cesarzowa", "Poświęć uwagę czemuś, co chcesz rozwijać."],
    ["the-empress", "The Empress", "Give attention to something you want to grow."],
    ["die-herrscherin", "Die Herrscherin", "Kümmere dich um etwas, das wachsen soll."],
  ],
  [
    ["cesarz", "Cesarz", "Wybierz jedną zasadę, która pomoże Ci dziś działać."],
    ["the-emperor", "The Emperor", "Choose one rule that will help you act today."],
    ["der-herrscher", "Der Herrscher", "Wähle eine Regel, die dir heute beim Handeln hilft."],
  ],
  [
    ["arcykaplan", "Arcykapłan", "Zastanów się, której tradycji zawdzięczasz coś dobrego."],
    ["the-hierophant", "The Hierophant", "Consider a tradition that has given you something good."],
    ["der-hierophant", "Der Hierophant", "Denk an eine Tradition, der du etwas Gutes verdankst."],
  ],
  [
    ["kochankowie", "Kochankowie", "Wybierz to, co zgadza się z Twoimi wartościami."],
    ["the-lovers", "The Lovers", "Choose what aligns with your values."],
    ["die-liebenden", "Die Liebenden", "Entscheide dich für das, was deinen Werten entspricht."],
  ],
  [
    ["rydwan", "Rydwan", "Wybierz kierunek i zrób jeden konkretny krok."],
    ["the-chariot", "The Chariot", "Pick a direction and take one concrete step."],
    ["der-wagen", "Der Wagen", "Wähle eine Richtung und geh einen konkreten Schritt."],
  ],
  [
    ["moc", "Moc", "Spróbuj zareagować cierpliwie tam, gdzie zwykle się spieszysz."],
    ["strength", "Strength", "Try patience where you would usually rush."],
    ["die-kraft", "Die Kraft", "Übe Geduld, wo du dich sonst beeilen würdest."],
  ],
  [
    ["pustelnik", "Pustelnik", "Znajdź chwilę dla siebie i zapisz jedną ważną myśl."],
    ["the-hermit", "The Hermit", "Take a quiet moment and write down one important thought."],
    ["der-eremit", "Der Eremit", "Nimm dir einen Moment für dich und notiere einen wichtigen Gedanken."],
  ],
  [
    ["kolo-fortuny", "Koło Fortuny", "Zauważ zmianę i zastanów się, co możesz z nią zrobić."],
    ["wheel-of-fortune", "Wheel of Fortune", "Notice what has changed and consider what you can do with it."],
    ["das-rad-des-schicksals", "Das Rad des Schicksals", "Beobachte, was sich verändert hat, und überlege, was du daraus machen kannst."],
  ],
  [
    ["sprawiedliwosc", "Sprawiedliwość", "Spójrz na sprawę z obu stron przed wyciągnięciem wniosku."],
    ["justice", "Justice", "Look at both sides before drawing a conclusion."],
    ["die-gerechtigkeit", "Die Gerechtigkeit", "Betrachte beide Seiten, bevor du ein Urteil fällst."],
  ],
  [
    ["wisielec", "Wisielec", "Zatrzymaj się i spróbuj spojrzeć z innej perspektywy."],
    ["the-hanged-man", "The Hanged Man", "Pause and try a different perspective."],
    ["der-gehaengte", "Der Gehängte", "Halte inne und wechsle die Perspektive."],
  ],
  [
    ["smierc", "Śmierć", "Zrób miejsce na nowe, odpuszczając jeden stary nawyk."],
    ["death", "Death", "Make room for something new by letting go of an old habit."],
    ["der-tod", "Der Tod", "Mach Platz für Neues und lass eine alte Gewohnheit los."],
  ],
  [
    ["umiarkowanie", "Umiarkowanie", "Wybierz tempo, które możesz spokojnie utrzymać."],
    ["temperance", "Temperance", "Choose a pace you can comfortably maintain."],
    ["die-maessigkeit", "Die Mäßigkeit", "Wähle ein Tempo, das du gut durchhalten kannst."],
  ],
  [
    ["diabel", "Diabeł", "Przyjrzyj się nawykowi, który ogranicza Twój wybór."],
    ["the-devil", "The Devil", "Look at a habit that limits your choices."],
    ["der-teufel", "Der Teufel", "Erkenne eine Gewohnheit, die deine Wahlmöglichkeiten einschränkt."],
  ],
  [
    ["wieza", "Wieża", "Jeśli plan się zmienia, wybierz pierwszy krok od nowa."],
    ["the-tower", "The Tower", "If the plan changes, choose a new first step."],
    ["der-turm", "Der Turm", "Wenn sich der Plan ändert, wähle einen neuen ersten Schritt."],
  ],
  [
    ["gwiazda", "Gwiazda", "Wróć do czegoś, co daje Ci nadzieję."],
    ["the-star", "The Star", "Return to something that gives you hope."],
    ["der-stern", "Der Stern", "Wende dich wieder etwas zu, das dir Hoffnung gibt."],
  ],
  [
    ["ksiezyc", "Księżyc", "Zanim zareagujesz, sprawdź, co wiesz na pewno."],
    ["the-moon", "The Moon", "Check what you know for sure before reacting."],
    ["der-mond", "Der Mond", "Prüfe vor der Reaktion, was du sicher weißt."],
  ],
  [
    ["slonce", "Słońce", "Zauważ jedną rzecz, która dziś sprawia Ci radość."],
    ["the-sun", "The Sun", "Notice one thing that brings you joy today."],
    ["die-sonne", "Die Sonne", "Achte heute auf eine Sache, die dir Freude macht."],
  ],
  [
    ["sad-ostateczny", "Sąd Ostateczny", "Zastanów się, czego nauczyła Cię ostatnia ważna decyzja."],
    ["judgement", "Judgement", "Reflect on what your last important decision taught you."],
    ["das-gericht", "Das Gericht", "Überlege, was du aus deiner letzten wichtigen Entscheidung gelernt hast."],
  ],
  [
    ["swiat", "Świat", "Zauważ, co udało Ci się domknąć, i nazwij ten sukces."],
    ["the-world", "The World", "Notice what you have completed and acknowledge it."],
    ["die-welt", "Die Welt", "Erkenne an, was du abgeschlossen hast."],
  ],
];
