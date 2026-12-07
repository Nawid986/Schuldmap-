/* Plekken waar je online kunt zien of je schulden hebt, en vaste contactroutes van bekende instanties.
   Alleen officiële hoofdsites; deep links zijn bewust vermeden omdat die vaak veranderen. */
window.ZOEKEN = [
  { id: 'mijnoverheid', name: 'MijnOverheid (Berichtenbox)', kind: 'overig', url: 'https://mijn.overheid.nl', how: 'Log in met DigiD. In de Berichtenbox staan brieven van de Belastingdienst, DUO, CJIB, UWV en je gemeente die je misschien nooit hebt gelezen.' },
  { id: 'belasting', name: 'Mijn Belastingdienst', kind: 'belasting', url: 'https://mijn.belastingdienst.nl', how: 'Log in met DigiD en kijk bij "Betalen en ontvangen" of je nog iets moet betalen.' },
  { id: 'toeslagen', name: 'Mijn toeslagen', kind: 'belasting', url: 'https://www.belastingdienst.nl/toeslagen', how: 'Moet je zorgtoeslag of huurtoeslag terugbetalen? Dat zie je in Mijn toeslagen (DigiD).' },
  { id: 'duo', name: 'Mijn DUO', kind: 'duo', url: 'https://duo.nl/particulier/studieschuld-terugbetalen/overzicht-studieschuld.jsp', how: 'Log in met DigiD. Je ziet je studieschuld, achterstanden en ov-schuld.' },
  { id: 'cjib', name: 'CJIB (boetes)', kind: 'cjib', url: 'https://www.cjib.nl', how: 'Verkeersboetes, OV-boetes en andere boetes. Log in met DigiD om open zaken te zien en een betalingsregeling te vragen.' },
  { id: 'bkr', name: 'BKR (leningen en achteraf betalen)', kind: 'bnpl', url: 'https://mijnkredietregistratie.nl', how: 'De website van BKR voor consumenten. Je ziet welke leningen en kredieten op jouw naam staan en of er een achterstand is gemeld.' },
  { id: 'zorg', name: 'Je zorgverzekeraar', kind: 'zorg', url: '', how: 'Open de app of website van je zorgverzekeraar. Kijk bij "Betalingen" of "Facturen" naar achterstallige premie of eigen risico.' },
  { id: 'gembel', name: 'Gemeentelijke belastingen', kind: 'belasting', url: '', how: 'Afvalstoffenheffing en andere gemeentebelasting. Kijk op de site van je gemeente of het belastingkantoor van je regio. Studenten kunnen vaak kwijtschelding aanvragen.' },
  { id: 'telefoon', name: 'Telefoon, internet en abonnementen', kind: 'telefoon', url: '', how: 'Log in bij je provider en bij abonnementen (sportschool, streaming). Kijk naar onbetaalde facturen.' },
  { id: 'bnpl', name: 'Achteraf betalen (Klarna, Riverty, in3, Billink)', kind: 'bnpl', url: '', how: 'Open de app of website van elke achteraf-betaaldienst die je ooit gebruikte. Daar zie je open betalingen.' }
];
window.INSTANTIES = [
  { m: ['cjib', 'centraal justitieel'], name: 'CJIB', web: 'https://www.cjib.nl', note: 'Het CJIB werkt niet met e-mail. Vraag een betalingsregeling aan via cjib.nl (DigiD).' },
  { m: ['belastingdienst'], name: 'Belastingdienst', web: 'https://www.belastingdienst.nl', tel: 'BelastingTelefoon 0800-0543', note: 'De Belastingdienst werkt niet met e-mail. Bel of regel het in Mijn Belastingdienst.' },
  { m: ['toeslagen'], name: 'Dienst Toeslagen', web: 'https://www.belastingdienst.nl/toeslagen', tel: 'BelastingTelefoon 0800-0543', note: 'Een betalingsregeling voor toeslagen regel je in Mijn toeslagen.' },
  { m: ['duo', 'dienst uitvoering onderwijs'], name: 'DUO', web: 'https://duo.nl', note: 'Regel uitstel of een lager maandbedrag in Mijn DUO (DigiD).' }
];
