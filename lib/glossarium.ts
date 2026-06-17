export interface Begriff {
  term: string;
  definitie: string;
}

export const begrippen: Begriff[] = [
  {
    term: "Driften",
    definitie:
      "Ongewilde zijwaartse verplaatsing van het schip door winddruk op de bovenbouw of lading.",
  },
  {
    term: "Winddrukvlak",
    definitie:
      "Het oppervlak van het schip boven water waarop wind druk uitoefent. Hoe groter dit vlak, hoe meer windkracht het schip ondervindt.",
  },
  {
    term: "Onderwaterschip",
    definitie:
      "Het deel van de romp onder water. Dit vlak biedt weerstand tegen zijwaartse drift: hoe groter het onderwaterschip, hoe stabieler het schip.",
  },
  {
    term: "Loefzijde",
    definitie:
      "De zijde van het schip waar de wind vandaan komt. Bij driften geef je roer naar de loefzijde om de neus in de wind te houden.",
  },
  {
    term: "Lijzijde",
    definitie:
      "De zijde van het schip weg van de wind; de richting waar het schip naar driftt. Vaak richting oever, brug of ondiepte.",
  },
  {
    term: "Gieren",
    definitie:
      "Ongewild draaien van het schip om de verticale as, veroorzaakt door een verschil in positie tussen het winddrukcentrum en het drukpunt.",
  },
  {
    term: "Loeven",
    definitie:
      "Sturen in de richting van de wind (naar de loefzijde) om het drifteffect te compenseren, zodat het schip effectief recht vaart.",
  },
  {
    term: "Windvlaag",
    definitie:
      "Plotselinge kortdurende versterking van de windkracht. Gevaarlijker dan constante wind omdat er geen tijd is om te anticiperen.",
  },
  {
    term: "Beaufortschaal",
    definitie:
      "Internationale schaal voor windkracht (0–12). Vanaf Bft 5 is alertheid geboden bij lege vaart; boven Bft 7 is varen gevaarlijk voor grote schepen.",
  },
  {
    term: "Boegschroef",
    definitie:
      "Dwarsschroefsysteem in de boeg voor zijwaartse stuwkracht bij manoeuvres. Kan ingezet worden om de boeg te corrigeren bij driften.",
  },
];
