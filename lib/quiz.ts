export interface QuizVraag {
  vraag: string;
  opties: string[];
  correct: number;
  uitleg: string;
}

export const quizVragen: QuizVraag[] = [
  {
    vraag: "Wat betekent 'driften' bij een binnenvaartschip?",
    opties: [
      "Het schip vaart sneller dan normaal door de stroming",
      "Het schip beweegt ongewild zijwaarts door winddruk",
      "Het schip draait om zijn eigen as door motorproblemen",
      "Het schip zinkt langzaam door een lek",
    ],
    correct: 1,
    uitleg:
      "Driften is een ongewilde zijwaartse verplaatsing van het schip door winddruk op de bovenbouw of lading. Het schip vaart niet meer waar de schipper het naartoe stuurt.",
  },
  {
    vraag:
      "Welk schip is het meest gevoelig voor wind en driften?",
    opties: [
      "Een volledig beladen vrachtschip met laag winddrukvlak",
      "Een leeg vrachtschip met groot winddrukvlak en weinig onderwaterschip",
      "Een containerschip met lage stapels",
      "Een klein passagiersschip met veel mensen aan boord",
    ],
    correct: 1,
    uitleg:
      "Een leeg schip heeft een groot winddrukvlak boven water en een klein onderwaterschip. Daardoor is er weinig tegendruk van het water, wat het schip zeer gevoelig maakt voor wind.",
  },
  {
    vraag:
      "Wat is 'loeven' bij het reageren op driften?",
    opties: [
      "Vaart minderen tot het schip stilstaat",
      "De motor uitzetten om het schip te laten drijven",
      "Iets naar de windzijde sturen om het drifteffect te compenseren",
      "Het anker uitwerpen om de zijwaartse beweging te stoppen",
    ],
    correct: 2,
    uitleg:
      "Loeven betekent sturen in de richting van de wind (naar de loefzijde) om het drifteffect te compenseren. Zo vaart het schip effectief recht ondanks de zijdelingse winddruk.",
  },
  {
    vraag:
      "Vanaf welke Beaufort-waarde is verhoogde alertheid geboden bij lege vaart?",
    opties: ["Bft 3", "Bft 5", "Bft 7", "Bft 9"],
    correct: 1,
    uitleg:
      "Vanaf Bft 5 (frisse bries, 29-38 km/u) is verhoogde alertheid geboden bij lege vaart. Boven Bft 7 wordt het gevaarlijk voor lege schepen en grote schepen.",
  },
  {
    vraag:
      "Hoe herkent een schipper een naderende windvlaag op het water?",
    opties: [
      "Het water wordt helderder en de golven worden kleiner",
      "Een donkere rimpeling op het wateroppervlak die snel nadert",
      "Het kompas wijkt plotseling af van de magnetische noord",
      "De watertemperatuur daalt merkbaar",
    ],
    correct: 1,
    uitleg:
      "Een naderende windvlaag is zichtbaar als een donkere rimpeling (meer turbulentie) op het wateroppervlak die snel op je afkomt. Dit geeft je een paar seconden om je voor te bereiden.",
  },
];
