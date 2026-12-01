export interface MistakePageData {
  pageNumber: number;
  badge: string;
  headline: string;
  risk: string;
  solution: string;
  takeaway: string;
}

export const DOCUMENT_META = {
  filename: 'Kreta-7-Fehler-Checkliste-2027.pdf',
  headerLeft: 'Kreta Praxis-Checkliste 2026/2027',
  headerRight: 'Immobilienkauf & Auswandern',
  totalPages: 10,
  defaultCtaUrl: 'https://ihre-verkaufsseite.de/kreta-praxis-kompass',
} as const;

export const COVER_DATA = {
  badge: 'Aktueller Leitfaden (Stand 2026/2027)',
  title: 'DIE 7 TEUERSTEN FEHLER BEIM IMMOBILIENKAUF & AUSWANDERN AUF KRETA',
  subtitle:
    'Die Praxis-Checkliste für Deutsche, Österreicher & Schweizer – So schützen Sie Ihr Kapital, vermeiden Behördenfallen und starten sicher in Ihr neues Leben auf Kreta.',
  footerNotice: 'Exklusiver Insider-Leitfaden für Käufer, Ruhesitz-Planer & Auswanderer',
} as const;

export const INTRO_DATA = {
  pageNumber: 2,
  headline: 'Warum diese Checkliste Ihnen tausende Euro sparen kann',
  paragraphs: [
    'Kreta ist mehr als ein Urlaubsziel – doch zwischen Sonne, Olivenhainen und dem Traum vom eigenen Haus lauern rechtliche, bauliche und steuerliche Fallstricke, die jedes Jahr zehntausende Euro kosten.',
    'Viele Käufer und Auswanderer übertragen automatisch deutsche, österreichische oder schweizerische Standards auf den griechischen Immobilienmarkt und auf griechische Behörden. Genau dort entstehen die teuersten Missverständnisse.',
    'Dieser kompakte Leitfaden fasst die sieben häufigsten und kostspieligsten Fehler zusammen, die deutschsprachige Auswanderer und Käufer vor Ort machen – und zeigt Ihnen klar auf den Punkt, wie Sie jeden einzelnen souverän umgehen.',
  ],
  legalNotice:
    'Rechtlicher Hinweis: Dieser Leitfaden dient ausschließlich der allgemeinen Information und praktischen Vorbereitung. Er stellt keine Rechts-, Steuer- oder Bauplanungsberatung dar. Ziehen Sie vor Vertragsunterzeichnungen, Anzahlungen oder steuerlichen Entscheidungen stets einen unabhängigen, zugelassenen griechischen Rechtsanwalt, Steuerberater und Bauingenieur hinzu.',
} as const;

export const MISTAKES_DATA: MistakePageData[] = [
  {
    pageNumber: 3,
    badge: 'FEHLER #1',
    headline: 'Dem Makler-Anwalt blind vertrauen (statt einen unabhängigen Anwalt zu beauftragen)',
    risk: 'Viele Käufer nutzen aus Bequemlichkeit den Rechtsanwalt oder Bauingenieur, den der Verkäufer oder der Makler empfiehlt. Im Ernstfall entstehen dadurch massive Interessenskonflikte: Versteckte Schulden, Belastungen, fehlende Baugenehmigungen oder fehlerhafte Grundbucheinträge werden übersehen oder verharmlost, weil alle Beteiligten auf einen schnellen Abschluss drängen.',
    solution:
      'Beauftragen Sie immer Ihren eigenen, völlig unabhängigen griechischen Rechtsanwalt sowie einen eigenen Bauingenieur (Michanikos), die Sie selbst auswählen und bezahlen. Nur diese beiden Experten prüfen Verträge, Eigentumstitel und Bausubstanz ausschließlich in Ihrem Interesse.',
    takeaway: 'Kaufen Sie auf Kreta niemals ohne eigene, unabhängige Prüfung – auch nicht bei vermeintlichen „Schnäppchen“.',
  },
  {
    pageNumber: 4,
    badge: 'FEHLER #2',
    headline: 'Schwarzbauten (Afthereta) & fehlende Baugenehmigungen unterschätzen',
    risk: 'Auf Kreta wurden in der Vergangenheit viele Terrassen, Anbauten, Pools, Pergolen oder sogar ganze Häuser ohne korrekte Baugenehmigung errichtet oder nachträglich erweitert. Ohne offizielle Legalisierung (N. 4495/2017) und ein aktuelles Topografie-Gutachten ist die Immobilie oft gar nicht rechtssicher übertragbar – oder es drohen empfindliche Nachzahlungen und Abrissverfügungen.',
    solution:
      'Verlangen Sie vor jeder Anzahlung oder Reservierungsgebühr eine vollständige technische Prüfung durch Ihren Bauingenieur: Baugenehmigung, elektronische Gebäudeidentität (Tautotita Ktiriou), Kataster-Eintrag (Ktimatologio) sowie Forst- und Küstenlinienprüfung. Achten Sie bei Grundstücken außerhalb von Ortschaften (Ektos Schediou) auf besonders strenge Bauvorschriften.',
    takeaway: 'Ein schönes Haus ohne saubere Papiere ist rechtlich ein unkalkulierbares Risiko.',
  },
  {
    pageNumber: 5,
    badge: 'FEHLER #3',
    headline: 'Nur auf den Kaufpreis schauen und die 9–11 % Nebenkosten vergessen',
    risk: 'Viele Käufer kalkulieren viel zu knapp und orientieren sich nur am inserierten Kaufpreis. In Griechenland kommen jedoch erhebliche Kaufnebenkosten hinzu: Grunderwerbsteuer (regulär 3,09 % für EU-Steueransässige; Hinweis: Für Steueransässige außerhalb der EU/des EWR gelten gemäß Gesetz 5355/2026 ab Juli 2027 deutlich höhere Sätze!), Notargebühren, Grundbuch-/Katastereintrag, eigener Anwalt, eigener Bauingenieur sowie die Maklerprovision zuzüglich 24 % Mehrwertsteuer auf Dienstleistungen.',
    solution:
      'Rechnen Sie sicherheitshalber pauschal 9 % bis 11 % an Nebenkosten auf den Kaufpreis auf (bei Immobilien außerhalb der EU-Steueransässigkeit ab 2027 entsprechend höher). Lassen Sie sich vorab jede einzelne Kostenposition schriftlich durch Ihren Anwalt und Notar aufschlüsseln.',
    takeaway: 'Kalkulieren Sie immer mit dem Endpreis inklusive Steuern, Honoraren und 24 % MwSt. auf Dienstleistungen.',
  },
  {
    pageNumber: 6,
    badge: 'FEHLER #4',
    headline: 'Die „Winter- & Feuchtigkeitsfalle“ auf Kreta ignorieren',
    risk: 'Wer Kreta nur aus dem Hochsommer im Juli oder August kennt, kauft oft begeistert ein traditionelles Steinhaus ohne moderne Wärmedämmung, Zentralheizung oder Doppelverglasung – oder ein Objekt auf der ungeschützten Nordseite. Zwischen Dezember und März kann es auf Kreta jedoch überraschend kühl, stürmisch und sehr feucht werden. Die Folgen sind Schimmelbildung, kalte Räume und enorme Stromkosten durch ineffiziente Heizlüfter.',
    solution:
      'Besichtigen Sie Ihre Wunschregion idealerweise einmal zwischen Januar und März. Prüfen Sie gezielt Dämmung, Fensterqualität, Feuchtigkeitsspuren an Nordwänden und das Heizsystem (z. B. moderne Wärmepumpen/Klimasplit-Systeme oder Fußbodenheizung). Vergleichen Sie bewusst das Mikroklima zwischen der windigeren Nordküste und der geschützteren Südküste.',
    takeaway: 'Entscheiden Sie Ihren Immobilienkauf nicht nach dem August-Urlaubsgefühl, sondern nach der Januar-Realität.',
  },
  {
    pageNumber: 7,
    badge: 'FEHLER #5',
    headline: 'Ohne AFM & saubere Bank-Vorbereitung auf Immobiliensuche gehen',
    risk: 'Ohne griechische Steuernummer (AFM), digitalen Taxisnet-Zugang (Klidarithmos) und einen lückenlosen, offiziellen Kapitalherkunftsnachweis können Sie in Griechenland weder eine Immobilie notariell kaufen noch ein griechisches Bankkonto eröffnen. Wenn Ihr Traumhaus plötzlich auf dem Markt erscheint, verlieren Sie wertvolle Wochen in der Bürokratie – und ein vorbereiteter Käufer schnappt Ihnen das Objekt weg.',
    solution:
      'Beantragen Sie Ihre griechische Steuernummer (AFM) bereits vor der konkreten Kaufphase – entweder persönlich vor Ort oder bequem per notarieller Vollmacht über Ihren griechischen Anwalt. Halten Sie Einkommensnachweise, Steuerbescheide und Verkaufsverträge (als Nachweis über die Mittelherkunft für Banken und Geldwäscheprüfung) geordnet bereit.',
    takeaway: 'Wer mit fertiger AFM-Nummer und geprüften Bankunterlagen auftritt, verhandelt auf Kreta deutlich stärker.',
  },
  {
    pageNumber: 8,
    badge: 'FEHLER #6',
    headline: 'Die 183-Tage-Regel & das 7-%-Rentnermodell falsch einschätzen',
    risk: 'Wer sich mehr als 183 Tage pro Jahr in Griechenland aufhält (oder seinen Lebensmittelpunkt dorthin verlagert), kann automatisch unbeschränkt steuerpflichtig werden. Ohne saubere Abmeldung und Planung im Herkunftsland drohen komplizierte Doppelbesteuerungs-Konflikte. Gleichzeitig verpassen viele Ruheständler das äußerst attraktive griechische 7-%-Pauschalsteuer-Modell für ausländische Rentner (gültig für bis zu 15 Jahre), weil strenge Voraussetzungen oder die jährliche Antragsfrist bis zum 31. März versäumt werden.',
    solution:
      'Klären Sie unbedingt vor der Verlagerung Ihres Hauptwohnsitzes mit einem auf internationales Steuerrecht spezialisierten Berater, ob Sie unter der 183-Tage-Grenze bleiben möchten oder ob Sie gezielt von der 7-%-Pauschalbesteuerung für ausländische Rentner profitieren können.',
    takeaway: 'Steuerliche Fehler lassen sich im Nachhinein kaum korrigieren – die Planung muss vor dem Umzug stehen.',
  },
  {
    pageNumber: 9,
    badge: 'FEHLER #7',
    headline: 'Renovierungszeiten und Handwerker-Realität mit DACH-Maßstäben planen',
    risk: 'Auf Kreta gilt in vielen Bereichen „Siga-Siga“ (langsam, Schritt für Schritt). Mündliche Absprachen ohne detaillierten schriftlichen Vertrag, fehlende Leistungsbeschreibungen, unklare Materialangaben und zu knappe Terminpläne vor Saisonbeginn führen regelmäßig zu monatelangen Verzögerungen, Baustopps im Hochsommer und explodierenden Baukosten.',
    solution:
      'Planen Sie bei jeder Renovierung oder Sanierung grundsätzlich 30 % bis 40 % mehr Zeit und mindestens 20 % finanziellen Puffer ein. Arbeiten Sie niemals ohne schriftliches Angebot inklusive genauer Materialspezifikation, verbindlicher Meilensteine und einem Zahlungsplan strikt nach nachgewiesenem Baufortschritt.',
    takeaway: 'Vertrauen ist auf Kreta gut – schriftliche Bauabschnitte mit Zahlung nach Fortschritt sind unverzichtbar.',
  },
];

export const CTA_DATA = {
  pageNumber: 10,
  headline: 'Der nächste Schritt: Ihr sicherer Fahrplan nach Kreta',
  congrats:
    'Herzlichen Glückwunsch – diese 7 Punkte bewahren Sie bereits vor den kostspieligsten Fehlern beim Immobilienkauf und Auswandern auf Kreta.',
  bridge:
    'Doch zwischen dem Wissen über mögliche Risiken und der sicheren Umsetzung vor Ort liegen dutzende praktische Fragen:',
  questions: [
    'Wie genau läuft der Termin beim Notar und bei der griechischen Bank ab?',
    'Wie kalkulieren Sie ein konkretes Haus auf den Euro genau durch?',
    'Welche Fragen stellen Sie dem Makler und Bauingenieur beim ersten Gespräch?',
    'Welche Region auf Kreta passt im Winter und Sommer wirklich zu Ihrem Lebensstil?',
  ],
  boxKicker: 'Demnächst / Jetzt verfügbar:',
  boxTitle: '„Kreta Auswandern & Immobilien: Der Praxis-Kompass“',
  boxDescription:
    'Ihr kompletter Schritt-für-Schritt-Begleiter (Audio-Kurs + visuelle Übersichten + Excel-Kostenrechner + 25-Punkte-Objektprüfung für die Besichtigung vor Ort).',
  buttonText: 'Jetzt zum Praxis-Kompass & weiteren Infos →',
  closingLine: 'Viel Erfolg auf Ihrem Weg nach Kreta! | Bitte beachten Sie den rechtlichen Hinweis auf Seite 2.',
} as const;
