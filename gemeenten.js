/* Schuldhulp per gemeente in Zuid-Holland. "ok": gecontroleerd op een officiële bron (december 2026). Zonder "ok" is de info nog niet nagekeken. */
window.GEMEENTEN = (function () {
  const AVRES = {
    ok: true, org: 'Avres', orgNote: 'Avres regelt de schuldhulp voor Gorinchem, Molenlanden en Vijfheerenlanden.',
    tel: '0183 650 200',
    links: [['Aanmelden bij Avres', 'https://formulieren.avres.nl/form/contactformulier-schulddienstverlening/uw-gegevens-0-3'], ['Meer informatie', 'https://www.avres.nl/schulden/hulp-schulden/'], ['Hulp voor jongeren', 'https://www.avres.nl/schulden/jongeren/']],
    steps: ['Meld je aan via het formulier of bel. Een aanvraagformulier is niet nodig.', 'Eerste gesprek binnen 4 weken. Bij dreigende uithuiszetting of afsluiting van energie of water binnen 3 werkdagen.', 'Binnen 8 weken een plan: afspraken met schuldeisers, budgetbeheer, een schuldregeling of een saneringskrediet.', 'Bij een saneringskrediet betaalt Avres je schuldeisers in één keer en betaal jij daarna één vast bedrag per maand. Vraag naar de looptijd en de rente.'],
    youth: 'Gratis geldhulp voor jongeren van 18 tot 27 jaar.'
  };
  const list = [
    ['Alblasserdam'], ['Alphen aan den Rijn'], ['Barendrecht'], ['Bodegraven-Reeuwijk'], ['Capelle aan den IJssel'], ['Delft'], ['Dordrecht'],
    ['Goeree-Overflakkee'], ['Gorinchem', AVRES], ['Gouda'], ['Hardinxveld-Giessendam'], ['Hendrik-Ido-Ambacht'], ['Hillegom'], ['Hoeksche Waard'],
    ['Kaag en Braassem'], ['Katwijk'], ['Krimpen aan den IJssel'], ['Krimpenerwaard'], ['Lansingerland'],
    ['Leiden', { ok: false, org: 'Stadsbank', orgNote: 'Volgens Binnenlands Bestuur (mei 2024) doet de Stadsbank de schuldhulp voor Leiden en Leiderdorp. Contactgegevens nog niet gecontroleerd.' }],
    ['Leiderdorp', { ok: false, org: 'Stadsbank', orgNote: 'Volgens Binnenlands Bestuur (mei 2024) doet de Stadsbank de schuldhulp voor Leiden en Leiderdorp. Contactgegevens nog niet gecontroleerd.' }],
    ['Leidschendam-Voorburg'], ['Lisse'], ['Maassluis'], ['Midden-Delfland'], ['Molenlanden', AVRES], ['Nieuwkoop'], ['Nissewaard'], ['Noordwijk'], ['Oegstgeest'],
    ['Papendrecht'], ['Pijnacker-Nootdorp'], ['Ridderkerk'], ['Rijswijk'], ['Rotterdam'], ['Schiedam'], ['Sliedrecht'],
    ['Den Haag', {
      ok: true, org: 'Gemeente Den Haag, Helpdesk Geldzaken', tel: '070 353 61 88 (werkdagen 8.30 tot 16.30)',
      links: [['Afspraak maken bij Helpdesk Geldzaken', 'https://formulieren.denhaag.nl/aanmelden-voor-helpdesk-geldzaken/startpagina'], ['Meer informatie', 'https://www.denhaag.nl/nl/geld-en-schulden/uw-schulden-oplossen']],
      steps: ['Maak online een afspraak of bel. Het gesprek is gratis en vrijblijvend.', 'Lukt het formulier niet? Vraag hulp bij een Servicepunt XL.', 'Dreigt uithuiszetting of afsluiting? Ga naar een Advies- en informatiebalie en neem de brief met de datum mee.', 'Samen bekijk je inkomen, uitgaven en schulden en zoek je een oplossing. Vraag of een saneringskrediet mogelijk is.'],
      youth: 'Voor jongeren is er ook Jongerenpunt070.'
    }],
    ['Teylingen'], ['Vlaardingen'],
    ['Voorne aan Zee', {
      ok: true, org: 'Gemeente Voorne aan Zee', tel: '14 0181',
      links: [['Hulp bij geldzaken en schulden', 'https://en.voorneaanzee.nl/hulp-bij-geldzaken-en-schulden']],
      steps: ['Meld je online aan met DigiD, bel 14 0181, of ga langs in Hellevoetsluis (Oostzanddijk 26) of Rockanje (Raadhuislaan 6).', 'Binnen 14 dagen nemen ze contact op voor een eerste afspraak. Bij een crisis binnen 3 werkdagen.', 'Mogelijke oplossingen: een betalingsplan, budgetbeheer of een schuldregeling van 18 maanden waarna de rest vervalt.'],
      youth: 'Je moet 18 jaar of ouder zijn.'
    }],
    ['Voorschoten'], ['Waddinxveen'], ['Wassenaar'], ['Westland'], ['Zoetermeer'], ['Zoeterwoude'], ['Zuidplas'], ['Zwijndrecht']
  ];
  return list.map(([n, d]) => Object.assign({ n }, d || {})).sort((a, b) => a.n.localeCompare(b.n, 'nl'));
})();
