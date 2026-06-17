export interface Sectie {
  titel: string;
  inhoud: string;
}

export interface Hoofdstuk {
  id: number;
  slug: string;
  titel: string;
  ondertitel: string;
  emoji: string;
  kleur: "teal" | "cyan";
  leertijd: string;
  secties: Sectie[];
  praktijktip: string;
}

export const hoofdstukken: Hoofdstuk[] = [
  {
    id: 1,
    slug: "wat-is-driften",
    titel: "Wat is driften?",
    ondertitel: "De definitie en het basisprincipe",
    emoji: "⛵",
    kleur: "teal",
    leertijd: "3 min",
    secties: [
      {
        titel: "De definitie",
        inhoud:
          "**Driften** betekent dat een schip zijwaarts wegbeweegt van de gewenste koers, veroorzaakt door een externe kracht — in dit geval: wind.\n\nHet schip vaart dus niet meer waar de schipper het naartoe stuurt, maar schuift opzij. Dit kan geleidelijk gebeuren, maar ook plotseling bij een windvlaag.",
      },
      {
        titel: "Kernbegrip",
        inhoud:
          "Driften is een **ongewilde zijwaartse verplaatsing** van het schip door winddruk op de bovenbouw of lading.\n\nDe schipper geeft een bepaalde stuurinput, maar het schip reageert anders dan verwacht — het beweegt opzij in plaats van recht vooruit.",
      },
    ],
    praktijktip:
      "Let op je GPS/AIS: als je koersafwijking niet overeenkomt met je stuurinput, is er mogelijk sprake van driften.",
  },
  {
    id: 2,
    slug: "gevoeligheid-voor-wind",
    titel: "Gevoeligheid voor wind",
    ondertitel: "Winddrukvlak en onderwaterschip",
    emoji: "💨",
    kleur: "cyan",
    leertijd: "4 min",
    secties: [
      {
        titel: "Het winddrukvlak",
        inhoud:
          "Het **winddrukvlak** is het oppervlak van het schip dat boven water uitsteekt en waarop de wind kan duwen. Hoe groter dit vlak, hoe meer kracht de wind uitoefent.\n\nBij binnenvaartschepen kan het winddrukvlak enorm zijn:\n\n• **Leeg vrachtschip** — Zeer groot winddrukvlak: hoge, vlakke romp boven water\n• **Beladen vrachtschip** — Kleiner: romp dieper in water, minder oppervlak\n• **Containerschip (gestapeld)** — Extreem groot: hoge stapels containers\n• **Duwstel** — Zeer groot oppervlak over grote lengte",
      },
      {
        titel: "Het onderwaterschip",
        inhoud:
          "Het **onderwaterschip** is het deel van de romp onder water. Dit vlak werkt als tegenkracht: het water biedt weerstand tegen zijwaartse beweging.\n\n**De verhouding bepaalt de gevoeligheid:**\n\nBij een **leeg schip** is de verhouding ongunstig:\n• Groot winddrukvlak boven water\n• Klein onderwaterschip (schip ligt hoog)\n• Weinig grip van het water op de romp\n\nBij een **beladen schip** is de verhouding gunstiger:\n• Kleiner winddrukvlak boven water\n• Groot onderwaterschip (schip ligt diep)\n• Meer grip van het water op de romp",
      },
    ],
    praktijktip:
      "Vuistregel: een leeg schip is veel gevoeliger voor wind dan een beladen schip. Pas je snelheid en route hierop aan.",
  },
  {
    id: 3,
    slug: "fysica",
    titel: "De fysica achter driften",
    ondertitel: "Drukkracht, winddrukcentrum en windvlagen",
    emoji: "🔬",
    kleur: "teal",
    leertijd: "4 min",
    secties: [
      {
        titel: "Drukkracht en aangrijpingspunt",
        inhoud:
          "Wind is bewegende lucht. Bewegende lucht oefent **druk** uit op alles wat in de weg staat. Deze druk werkt op het winddrukvlak van het schip.\n\nDe windkracht grijpt aan op het **centrum van het winddrukvlak** — het middelpunt van het bovenwaterse oppervlak. Dit heet het **winddrukcentrum (WDC)**.\n\nDe weerstand van het water grijpt aan op het **centrum van het onderwaterschip**. Dit heet het **drukpunt (DP)** of **lateraal centrum**.\n\nLiggen WDC en DP **niet boven elkaar**, dan ontstaat er ook een **draaimoment**: het schip gaat niet alleen driften maar ook **gieren** (draaien om de verticale as).",
      },
      {
        titel: "Windvlagen: het extra gevaar",
        inhoud:
          "Een **windvlaag** is een plotselinge, kortdurende windversterking. Het gevaar:\n\n• De windkracht neemt in **seconden** sterk toe\n• De schipper heeft geen tijd om te anticiperen\n• Het schip reageert **direct** — het begint te driften of te gieren\n• Bij een duwstel of groot containerschip kan de reactie **heftig** zijn\n\nWindvlagen zijn gevaarlijker dan constante wind, juist omdat ze onverwacht komen.",
      },
    ],
    praktijktip:
      "Kijk naar het wateroppervlak: een donkere rimpeling die snel nadert is een teken van een naderende windvlaag. Bereid je voor!",
  },
  {
    id: 4,
    slug: "verhoogd-risico",
    titel: "Situaties met verhoogd risico",
    ondertitel: "Kritieke locaties en omstandigheden",
    emoji: "⚠️",
    kleur: "cyan",
    leertijd: "4 min",
    secties: [
      {
        titel: "Kritieke locaties",
        inhoud:
          "Bepaalde locaties maken driften extra gevaarlijk door beperkte ruimte of plotselinge windveranderingen:\n\n• **Brugopeningen** — beperkte ruimte, windkanaaleffect tussen pijlers\n• **Sluizen** — kleine speelruimte, harde wind vanuit de zijkant\n• **Open vaarwater en meren** — geen beschutting, volle windkracht\n• **Windkanalen tussen gebouwen of bomen** — plotselinge vlaag bij uitgang",
      },
      {
        titel: "Kritieke omstandigheden",
        inhoud:
          "Naast locaties zijn er ook omstandigheden die driften gevaarlijker maken:\n\n• **Lege vaart** — hoog winddrukvlak, weinig tegendruk\n• **Containers hoog gestapeld** — enorm winddrukvlak\n• **Duwstellen** met groot oppervlak\n• **Zijdelingse wind (dwarswind)** ten opzichte van de vaarrichting\n• **Verminderd motorvermogen of defect roer**\n\nDe **lijzijde** is de kant waar het schip naartoe driftt — vaak richting oever, brug of ondiepte.",
      },
    ],
    praktijktip:
      "Wees extra alert bij het naderen van bruggen bij zijdelingse wind. Verklein je snelheid op tijd en houd rekening met het windkanaaleffect.",
  },
  {
    id: 5,
    slug: "herkennen",
    titel: "Driften herkennen",
    ondertitel: "Signalen voor de schipper",
    emoji: "👁️",
    kleur: "teal",
    leertijd: "3 min",
    secties: [
      {
        titel: "Signalen van driften",
        inhoud:
          "Een schipper herkent driften aan de volgende signalen:\n\n• Het schip beweegt **zijwaarts** ondanks correcte roerstand\n• De boeg of het hele schip schuift naar de **lijzijde**\n• De feitelijke positie wijkt af van de **beoogde vaarroute**\n• **GPS/AIS** toont koersafwijking die niet overeenkomt met stuurinput\n• Visueel: de oever of obstakel **komt snel dichterbij** zonder dat het schip draait",
      },
      {
        titel: "Signalen van opkomende windvlaag",
        inhoud:
          "Ook een naderende windvlaag kun je herkennen:\n\n• **Rimpeling op het wateroppervlak** die snel nadert (donkere vlek op het water)\n• Plotselinge **geluidstoename** van wind\n• **Vlaggen of takken** die heftig bewegen aan de oever\n\nDeze signalen geven je een paar seconden voorsprong om je voor te bereiden op de komende windstoot.",
      },
    ],
    praktijktip:
      "Train jezelf om constant het wateroppervlak te scannen op donkere rimpelvlekken — dat zijn je vroegste waarschuwingssignalen voor windvlagen.",
  },
  {
    id: 6,
    slug: "reactie",
    titel: "Reageren als schipper",
    ondertitel: "Stap-voor-stap correctie bij driften",
    emoji: "🚢",
    kleur: "cyan",
    leertijd: "5 min",
    secties: [
      {
        titel: "Stap 1 t/m 3: Herkennen en corrigeren",
        inhoud:
          "**Stap 1: Herken de situatie direct**\nStel vast: driftt het schip? Naar welke kant? Hoe snel?\n\n**Stap 2: Vergroot de grip op het water**\n• Vaart minderen vermindert de bestuurbaarheid — let op: **te langzaam = minder roerwerking**\n• Juiste snelheid aanhouden geeft het roer grip\n• Op rustig water kun je soms meer vaart maken om sneller door de zone te komen\n\n**Stap 3: Corrigeer met roer én motor**\n• Geef roer aan de **loefzijde** (de kant waar wind vandaan komt) om de neus in de wind te houden\n• Gebruik de motor(en) **asymmetrisch** bij twinschroevers: meer vermogen aan de lijzijde\n• Bij boegschroef: inzetten om de boeg te corrigeren",
      },
      {
        titel: "Stap 4 t/m 6: Koers aanpassen en beschutting zoeken",
        inhoud:
          "**Stap 4: Pas de koers aan**\n• Neem een koers die **iets in de wind** ligt (naar loef), zodat het schip effectief recht vaart\n• Dit heet **loeven**: je stuurt iets naar de windzijde om het drifteffect te compenseren\n\n**Stap 5: Reduceer het winddrukvlak (indien mogelijk)**\n• Containers lager stapelen (preventief, niet tijdens de vaart)\n• Positie van duwbakken aanpassen (preventief)\n\n**Stap 6: Zoek beschutting of stop**\n• Als het schip niet meer beheersbaar is: **vaart uitnemen en afmeren**\n• Zoek beschutting aan de loefzijde van een oever, brug of bebouwing\n• Communiceer via **marifoon** (kanaal 10 of havenkanaal) als andere schepen gevaar lopen",
      },
    ],
    praktijktip:
      "Loeven is de sleutelvaardigheid: stuur altijd een beetje in de richting van de wind om het drifteffect te compenseren. Oefen dit bewust bij matige wind.",
  },
  {
    id: 7,
    slug: "preventie",
    titel: "Preventie vóór de reis",
    ondertitel: "Wat doe je voordat het misgaat?",
    emoji: "🛡️",
    kleur: "teal",
    leertijd: "3 min",
    secties: [
      {
        titel: "Preventieve maatregelen",
        inhoud:
          "**Weerberichten raadplegen**\nKNMI, Meteomarine, schippersbericht — check windkracht en vlagen\n\n**Windkracht inschatten**\nBeaufortschaal: vanaf **Bft 5–6** verhoogde alertheid; boven **Bft 7** gevaarlijk bij lege vaart\n\n**Route plannen**\nVermijd open water bij harde wind, kies beschutte routes\n\n**Snelheid aanpassen**\nLagere snelheid = meer controle bij manoeuvres, maar behoud roerwerking\n\n**Tijdstip aanpassen**\nWacht op gunstigere weersomstandigheden\n\n**Communiceren**\nVerkeerscentrale informeren bij verwachte problemen",
      },
    ],
    praktijktip:
      "Controleer altijd het weerbericht vóór vertrek. Plan je route zo dat je open water bij dwarswind vermijdt, zeker bij lege vaart.",
  },
  {
    id: 8,
    slug: "beaufort",
    titel: "De Beaufortschaal",
    ondertitel: "Windkracht in de praktijk",
    emoji: "🌬️",
    kleur: "cyan",
    leertijd: "3 min",
    secties: [
      {
        titel: "Windkracht en effect op het schip",
        inhoud:
          "De Beaufortschaal geeft windkracht aan op een schaal van 0 tot 12:\n\n• **Bft 3–4** (12–28 km/u) — Zwakke tot matige wind: nauwelijks merkbaar bij beladen schip\n• **Bft 5** (29–38 km/u) — Frisse bries: merkbaar bij lege vaart, alertheid geboden\n• **Bft 6** (39–49 km/u) — Krachtige wind: duidelijke drift bij lege schepen, extra aandacht\n• **Bft 7** (50–61 km/u) — Harde wind: gevaarlijk bij lege vaart en grote schepen\n• **Bft 8+** (>62 km/u) — Stormachtig: niet varen tenzij strikt noodzakelijk",
      },
      {
        titel: "Praktische toepassing",
        inhoud:
          "De Beaufortschaal helpt schippers bij het nemen van beslissingen:\n\n• **Bft 0–4**: Normaal varen, verhoogde aandacht bij lege vaart\n• **Bft 5**: Controleer je lading en winddrukvlak; pas route aan indien nodig\n• **Bft 6**: Overweeg beschuttere route; wees extra alert bij bruggen en sluizen\n• **Bft 7**: Vaar alleen als strikt noodzakelijk; zoek beschutting of wacht\n• **Bft 8+**: **Vaar niet** — meermogelijkheden zoeken en wachten op betere condities\n\nBij windvlagen kan de windkracht tijdelijk **1–2 Bft hoger** liggen dan de gemiddelde windkracht.",
      },
    ],
    praktijktip:
      "Houd de Meteomarine app of KNMI website bij de hand. Windvlagen kunnen 1-2 Bft hoger zijn dan de verwachte gemiddelde wind.",
  },
];

export function getHoofdstuk(slug: string): Hoofdstuk | undefined {
  return hoofdstukken.find((h) => h.slug === slug);
}
