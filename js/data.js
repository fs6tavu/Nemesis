export const MUSCLES = {
  pecs: 'Pectoraux',
  pecsHaut: 'Haut des pecs',
  deltAnt: 'Épaules avant',
  deltLat: 'Épaules côté',
  deltPost: 'Épaules arrière',
  dorsaux: 'Grand dorsal',
  dosMilieu: 'Milieu du dos',
  trapezes: 'Trapèzes',
  biceps: 'Biceps',
  triceps: 'Triceps',
  avantBras: 'Avant-bras',
  abdos: 'Abdos',
  quadriceps: 'Quadriceps',
  ischios: 'Ischios',
  fessiers: 'Fessiers'
};

export const VOLUME_GROUPS = {
  Pecs: ['pecs', 'pecsHaut'],
  Dos: ['dorsaux', 'dosMilieu'],
  'Épaules côté': ['deltLat'],
  'Épaules arrière': ['deltPost'],
  Biceps: ['biceps'],
  Triceps: ['triceps'],
  Abdos: ['abdos'],
  Jambes: ['quadriceps', 'ischios', 'fessiers']
};

export const EQUIP = {
  haltere: 'Haltères',
  barre: 'Barre',
  smith: 'Smith machine',
  machine: 'Machine',
  poulie: 'Poulie',
  pdc: 'Poids du corps'
};

export const EXERCISES = {
  devInclineHalteres: {
    name: 'Développé incliné haltères',
    equip: 'haltere', type: 'compound', perHand: true,
    muscles: ['pecsHaut'], secondary: ['deltAnt', 'triceps'],
    cues: [
      'Banc incliné à 30° environ (2e ou 3e cran), pas plus sinon ce sont les épaules qui travaillent.',
      'Omoplates serrées et basses, poitrine sortie, pieds bien au sol.',
      'Descends les haltères sur les côtés du haut des pecs, coudes à ~45° du corps.',
      'Pousse vers le haut en rapprochant légèrement les haltères, sans les cogner.'
    ],
    yt: 'développé incliné haltères technique',
    alts: ['devInclineSmith', 'devCoucheMachine']
  },
  devInclineSmith: {
    name: 'Développé incliné à la Smith',
    equip: 'smith', type: 'compound',
    muscles: ['pecsHaut'], secondary: ['deltAnt', 'triceps'],
    cues: [
      'Banc incliné à 30° placé sous la barre de la Smith.',
      'La barre doit descendre sur le haut de la poitrine, sous les clavicules.',
      'Prise un peu plus large que les épaules, omoplates serrées.',
      'Descente contrôlée en 2 secondes, touche légèrement, pousse.'
    ],
    yt: 'développé incliné smith machine',
    alts: ['devInclineHalteres', 'devCoucheMachine']
  },
  devCoucheMachine: {
    name: 'Développé couché à la machine',
    alias: 'La machine réglable, réglée en position « couché / horizontal »',
    equip: 'machine', type: 'compound',
    muscles: ['pecs'], secondary: ['deltAnt', 'triceps'],
    cues: [
      'Règle le siège pour que les poignées arrivent au milieu des pecs.',
      'Dos collé au dossier, omoplates serrées vers l’arrière.',
      'Pousse sans verrouiller complètement les coudes en haut.',
      'Reviens lentement jusqu’à sentir l’étirement des pecs.'
    ],
    yt: 'chest press machine technique',
    alts: ['devCoucheHalteres', 'devInclineSmith']
  },
  devCoucheHalteres: {
    name: 'Développé couché haltères',
    equip: 'haltere', type: 'compound', perHand: true,
    muscles: ['pecs'], secondary: ['deltAnt', 'triceps'],
    cues: [
      'Banc plat, omoplates serrées et basses, léger cambré naturel.',
      'Descends les haltères au niveau du bas des pecs, coudes à ~45°.',
      'Va chercher l’étirement en bas, sans rebond.',
      'Pousse en arc de cercle vers le haut.'
    ],
    yt: 'développé couché haltères technique',
    alts: ['devCoucheMachine', 'dips']
  },
  ecartePoulie: {
    name: 'Écarté aux poulies vis-à-vis',
    alias: 'Au cross cable, poignées simples',
    equip: 'poulie', type: 'iso',
    muscles: ['pecs'], secondary: ['deltAnt'],
    cues: [
      'Poulies réglées à hauteur d’épaules, un pied devant, buste légèrement penché.',
      'Bras légèrement fléchis et bloqués dans cet angle tout le mouvement.',
      'Ramène les mains devant toi comme pour faire un câlin à un arbre.',
      'Reviens lentement en sentant les pecs s’étirer.'
    ],
    yt: 'écarté poulie vis à vis cable fly',
    alts: ['ecarteBasHaut', 'devCoucheMachine']
  },
  ecarteBasHaut: {
    name: 'Écarté poulies du bas vers le haut',
    alias: 'Au cross cable, poulies réglées en bas',
    equip: 'poulie', type: 'iso',
    muscles: ['pecsHaut'], secondary: ['deltAnt'],
    cues: [
      'Poulies tout en bas, poignées simples, un pas en avant.',
      'Bras légèrement fléchis, paumes vers le haut.',
      'Monte les mains vers le haut et le centre, jusqu’au niveau du menton.',
      'Serre le haut des pecs 1 seconde, redescends lentement.'
    ],
    yt: 'low to high cable fly',
    alts: ['ecartePoulie', 'devInclineHalteres']
  },
  dips: {
    name: 'Dips',
    alias: 'Aux barres parallèles',
    equip: 'pdc', type: 'compound', bw: true,
    muscles: ['pecs', 'triceps'], secondary: ['deltAnt'],
    cues: [
      'Bras tendus en appui sur les barres, buste légèrement penché en avant (plus de pecs).',
      'Descends jusqu’à ce que les épaules soient un peu sous les coudes.',
      'Garde les coudes près du corps, pas écartés vers l’extérieur.',
      'Pousse jusqu’en haut. Quand tu dépasses les reps prévues, ajoute du lest (ceinture ou haltère entre les pieds).'
    ],
    yt: 'dips pectoraux technique',
    alts: ['devCoucheHalteres', 'extensionTricepsMachine']
  },
  elevLatHalteres: {
    name: 'Élévations latérales haltères',
    equip: 'haltere', type: 'iso', perHand: true,
    muscles: ['deltLat'], secondary: ['trapezes'],
    cues: [
      'Debout, léger penché en avant, haltères le long des cuisses.',
      'Monte les bras sur les côtés, coudes légèrement fléchis, jusqu’à hauteur d’épaules.',
      'Pense à pousser les haltères vers les murs, pas vers le plafond. Les coudes mènent.',
      'Redescends lentement. Pas d’élan : prends léger, c’est un petit muscle.'
    ],
    yt: 'élévations latérales haltères technique',
    alts: ['elevLatPoulie']
  },
  elevLatPoulie: {
    name: 'Élévation latérale à la poulie, 1 bras',
    uni: true,
    alias: 'Poulie basse, poignée simple, le câble passe devant toi',
    equip: 'poulie', type: 'iso',
    muscles: ['deltLat'], secondary: ['trapezes'],
    cues: [
      'Poulie tout en bas, mets-toi de profil, la poignée dans la main la plus éloignée.',
      'Tiens-toi au montant avec l’autre main, penche-toi légèrement vers l’extérieur.',
      'Monte le bras sur le côté jusqu’à hauteur d’épaule, coude légèrement fléchi.',
      'Redescends lentement. Fais toutes les reps d’un côté puis change.'
    ],
    yt: 'cable lateral raise one arm',
    alts: ['elevLatHalteres']
  },
  devEpaulesMachine: {
    name: 'Développé épaules à la machine',
    alias: 'La machine réglable, réglée en position « assis vers le haut »',
    equip: 'machine', type: 'compound',
    muscles: ['deltAnt'], secondary: ['deltLat', 'triceps'],
    cues: [
      'Règle le siège pour que les poignées partent au niveau des oreilles.',
      'Dos collé au dossier, abdos serrés.',
      'Pousse vers le haut sans verrouiller les coudes.',
      'Redescends lentement jusqu’au niveau du menton.'
    ],
    yt: 'shoulder press machine technique',
    alts: ['devEpaulesHalteres', 'devEpaulesSmith']
  },
  devEpaulesHalteres: {
    name: 'Développé épaules haltères assis',
    equip: 'haltere', type: 'compound', perHand: true,
    muscles: ['deltAnt'], secondary: ['deltLat', 'triceps'],
    cues: [
      'Banc réglé presque droit (un cran avant la verticale).',
      'Haltères à hauteur d’oreilles, coudes légèrement vers l’avant.',
      'Pousse vers le haut, sans cogner les haltères.',
      'Redescends jusqu’au niveau des oreilles.'
    ],
    yt: 'développé militaire haltères assis',
    alts: ['devEpaulesMachine', 'devEpaulesSmith']
  },
  devEpaulesSmith: {
    name: 'Développé épaules à la Smith',
    equip: 'smith', type: 'compound',
    muscles: ['deltAnt'], secondary: ['deltLat', 'triceps'],
    cues: [
      'Banc presque droit sous la barre, la barre doit descendre devant le visage.',
      'Prise un peu plus large que les épaules.',
      'Descends jusqu’au menton, pousse vers le haut.',
      'Garde le dos collé au dossier.'
    ],
    yt: 'smith machine shoulder press',
    alts: ['devEpaulesMachine', 'devEpaulesHalteres']
  },
  oiseauPoulie: {
    name: 'Oiseau aux poulies croisées',
    alias: 'Au cross cable, poulies à hauteur d’épaules, sans poignée (tu tiens la boule du câble)',
    equip: 'poulie', type: 'iso',
    muscles: ['deltPost'], secondary: ['dosMilieu'],
    cues: [
      'Poulies à hauteur d’épaules. Main droite sur le câble gauche, main gauche sur le câble droit.',
      'Recule d’un pas, bras tendus devant toi, croisés.',
      'Ouvre les bras vers l’arrière, à hauteur d’épaules, comme pour faire un grand T.',
      'Ne serre pas les omoplates : ce sont les arrières d’épaules qui tirent.'
    ],
    yt: 'reverse cable fly rear delt',
    alts: ['facePull', 'oiseauHalteres']
  },
  oiseauHalteres: {
    name: 'Oiseau haltères buste penché',
    equip: 'haltere', type: 'iso', perHand: true,
    muscles: ['deltPost'], secondary: ['dosMilieu'],
    cues: [
      'Assis au bout d’un banc, buste penché sur les cuisses, ou allongé ventre sur un banc incliné.',
      'Haltères légers, bras presque tendus.',
      'Ouvre les bras sur les côtés jusqu’à hauteur d’épaules.',
      'Redescends lentement.'
    ],
    yt: 'oiseau haltères deltoïdes postérieurs',
    alts: ['oiseauPoulie', 'facePull']
  },
  facePull: {
    name: 'Face pull',
    alias: 'Poulie haute, avec la corde',
    equip: 'poulie', type: 'iso',
    muscles: ['deltPost'], secondary: ['trapezes', 'dosMilieu'],
    cues: [
      'Poulie à hauteur de visage, corde, prise pouces vers toi.',
      'Tire la corde vers ton front en écartant les deux bouts.',
      'Les coudes restent hauts, à hauteur d’épaules.',
      'Finis comme un culturiste qui montre ses biceps, puis reviens lentement.'
    ],
    yt: 'face pull technique corde',
    alts: ['oiseauPoulie', 'oiseauHalteres']
  },
  tractions: {
    name: 'Tractions',
    alias: 'À la barre de traction, prise un peu plus large que les épaules, paumes vers l’avant',
    equip: 'pdc', type: 'compound', bw: true,
    muscles: ['dorsaux'], secondary: ['biceps', 'dosMilieu'],
    cues: [
      'Suspendu bras tendus, épaules engagées (pas complètement relâchées).',
      'Tire les coudes vers le bas et vers tes hanches, poitrine vers la barre.',
      'Monte jusqu’à ce que le menton passe la barre.',
      'Redescends en contrôle jusqu’aux bras tendus. Au-delà des reps prévues, ajoute du lest.'
    ],
    yt: 'tractions technique dorsaux',
    alts: ['tirageVertical']
  },
  tirageVertical: {
    name: 'Tirage vertical à la poulie haute',
    alias: 'Assis, cuisses bloquées, tu tires une barre vers le bas',
    equip: 'poulie', type: 'compound',
    muscles: ['dorsaux'], secondary: ['biceps', 'dosMilieu'],
    cues: [
      'Prise un peu plus large que les épaules, cuisses bloquées sous les boudins.',
      'Buste légèrement penché en arrière, poitrine sortie.',
      'Tire la barre vers le haut de la poitrine en amenant les coudes vers les hanches.',
      'Remonte lentement jusqu’aux bras tendus, en laissant les dorsaux s’étirer.'
    ],
    yt: 'tirage vertical poulie haute technique',
    alts: ['tractions', 'tirageVerticalNeutre']
  },
  tirageVerticalNeutre: {
    name: 'Tirage vertical prise serrée neutre',
    alias: 'Poulie haute avec la poignée en V (paumes face à face)',
    equip: 'poulie', type: 'compound',
    muscles: ['dorsaux'], secondary: ['biceps', 'dosMilieu'],
    cues: [
      'Poignée en V accrochée à la poulie haute, assis, cuisses bloquées.',
      'Tire la poignée vers le haut de la poitrine.',
      'Coudes le long du corps, va chercher loin vers le bas.',
      'Remonte lentement en étirant bien.'
    ],
    yt: 'close grip lat pulldown',
    alts: ['tirageVertical', 'tractions']
  },
  rowingMachine: {
    name: 'Rowing à la machine',
    alias: 'Assis, poitrine contre l’appui, tu tires les poignées vers toi',
    equip: 'machine', type: 'compound',
    muscles: ['dosMilieu', 'dorsaux'], secondary: ['deltPost', 'biceps'],
    cues: [
      'Règle le siège pour que les poignées soient à hauteur du bas de la poitrine.',
      'Poitrine collée à l’appui pendant tout le mouvement.',
      'Tire les coudes loin derrière toi en serrant les omoplates.',
      'Reviens lentement jusqu’aux bras tendus, épaules vers l’avant pour étirer.'
    ],
    yt: 'seated row machine technique',
    alts: ['rowingPoulieBasse', 'rowingHaltere']
  },
  rowingPoulieBasse: {
    name: 'Rowing à la poulie basse',
    alias: 'Assis face à la poulie, pieds calés, poignée en V',
    equip: 'poulie', type: 'compound',
    muscles: ['dosMilieu', 'dorsaux'], secondary: ['deltPost', 'biceps'],
    cues: [
      'Assis, pieds sur les cales, genoux légèrement fléchis, dos droit.',
      'Tire la poignée vers le nombril, coudes près du corps.',
      'Serre les omoplates 1 seconde.',
      'Reviens en laissant les bras et les épaules partir vers l’avant, sans arrondir le bas du dos.'
    ],
    yt: 'rowing poulie basse technique',
    alts: ['rowingMachine', 'rowingHaltere']
  },
  rowingHaltere: {
    name: 'Rowing haltère 1 bras',
    uni: true,
    equip: 'haltere', type: 'compound', perHand: true,
    muscles: ['dorsaux', 'dosMilieu'], secondary: ['deltPost', 'biceps'],
    cues: [
      'Un genou et une main sur un banc plat, dos plat parallèle au sol.',
      'L’haltère pend bras tendu sous l’épaule.',
      'Tire l’haltère vers la hanche (pas vers l’épaule), coude près du corps.',
      'Redescends lentement en étirant. Fais un côté puis l’autre.'
    ],
    yt: 'rowing haltère un bras technique',
    alts: ['rowingMachine', 'rowingPoulieBasse']
  },
  pulloverPoulie: {
    name: 'Pull-over à la poulie haute',
    alias: 'Debout face à la poulie haute, avec la corde ou une barre droite',
    equip: 'poulie', type: 'iso',
    muscles: ['dorsaux'], secondary: ['triceps'],
    cues: [
      'Poulie haute, corde ou barre, recule d’un pas, buste penché en avant à ~45°.',
      'Bras presque tendus devant toi, à hauteur de tête.',
      'Ramène les mains vers tes cuisses en arc de cercle, bras tendus.',
      'Remonte lentement en sentant les dorsaux s’étirer.'
    ],
    yt: 'pull over poulie haute dorsaux',
    alts: ['tirageVerticalNeutre']
  },
  shrugHalteres: {
    name: 'Shrugs haltères',
    alias: 'Haussements d’épaules',
    equip: 'haltere', type: 'iso', perHand: true,
    muscles: ['trapezes'], secondary: ['avantBras'],
    cues: [
      'Debout, haltères lourds le long du corps.',
      'Monte les épaules vers les oreilles, tout droit.',
      'Tiens 1 seconde en haut.',
      'Redescends lentement, sans rouler les épaules.'
    ],
    yt: 'shrugs haltères technique',
    alts: []
  },
  curlIncline: {
    name: 'Curl incliné haltères',
    equip: 'haltere', type: 'iso', perHand: true,
    muscles: ['biceps'], secondary: ['avantBras'],
    cues: [
      'Banc incliné à ~45°, dos collé, bras pendants derrière le buste.',
      'Plie les bras en gardant les coudes immobiles, paumes vers le haut.',
      'Serre en haut, sans ramener les coudes vers l’avant.',
      'Redescends complètement : l’étirement en bas est ce qui fait grossir le biceps.'
    ],
    yt: 'curl incliné haltères technique',
    alts: ['curlPoulie', 'curlMachine']
  },
  curlMachine: {
    name: 'Curl biceps à la machine',
    alias: 'La machine biceps / triceps, en position biceps',
    equip: 'machine', type: 'iso',
    muscles: ['biceps'], secondary: ['avantBras'],
    cues: [
      'Règle le siège pour que tes coudes soient alignés avec l’axe de la machine.',
      'Arrière des bras bien à plat sur le pupitre.',
      'Plie les bras jusqu’en haut, serre 1 seconde.',
      'Redescends lentement jusqu’aux bras presque tendus.'
    ],
    yt: 'machine preacher curl',
    alts: ['curlPoulie', 'curlBarreEz']
  },
  curlBarreEz: {
    name: 'Curl barre EZ',
    alias: 'La barre tordue',
    equip: 'barre', type: 'iso',
    muscles: ['biceps'], secondary: ['avantBras'],
    cues: [
      'Debout, prise sur les parties inclinées de la barre, largeur d’épaules.',
      'Coudes collés au corps, immobiles.',
      'Monte la barre sans balancer le buste.',
      'Redescends lentement jusqu’aux bras tendus.'
    ],
    yt: 'curl barre ez technique',
    alts: ['curlMachine', 'curlPoulie']
  },
  curlPoulie: {
    name: 'Curl à la poulie basse',
    alias: 'Poulie basse, barre droite ou barre EZ courte',
    equip: 'poulie', type: 'iso',
    muscles: ['biceps'], secondary: ['avantBras'],
    cues: [
      'Face à la poulie basse, barre en mains, paumes vers le haut.',
      'Coudes collés au corps.',
      'Monte jusqu’en haut, serre.',
      'Redescends lentement, la tension reste tout le long.'
    ],
    yt: 'cable curl technique',
    alts: ['curlMachine', 'curlBarreEz']
  },
  curlMarteau: {
    name: 'Curl marteau',
    alias: 'Haltères, paumes face à face (comme si tu tenais un marteau)',
    equip: 'haltere', type: 'iso', perHand: true,
    muscles: ['biceps', 'avantBras'], secondary: [],
    cues: [
      'Debout, haltères le long du corps, pouces vers l’avant.',
      'Plie les bras sans tourner les poignets.',
      'Coudes immobiles le long du corps.',
      'Redescends lentement.'
    ],
    yt: 'curl marteau haltères',
    alts: ['curlCorde']
  },
  curlCorde: {
    name: 'Curl marteau à la corde',
    alias: 'Poulie basse avec la corde',
    equip: 'poulie', type: 'iso',
    muscles: ['biceps', 'avantBras'], secondary: [],
    cues: [
      'Corde à la poulie basse, pouces vers le haut.',
      'Coudes collés au corps, monte la corde vers les épaules.',
      'Serre en haut.',
      'Redescends lentement.'
    ],
    yt: 'rope hammer curl cable',
    alts: ['curlMarteau']
  },
  extensionNuquePoulie: {
    name: 'Extension triceps au-dessus de la tête',
    alias: 'Poulie, corde, dos à la poulie, bras au-dessus de la tête',
    equip: 'poulie', type: 'iso',
    muscles: ['triceps'], secondary: [],
    cues: [
      'Corde accrochée à la poulie réglée à hauteur de hanches. Dos à la poulie, un pied devant.',
      'Corde derrière la tête, coudes pointés vers l’avant et vers le haut.',
      'Tends les bras vers l’avant et le haut.',
      'Reviens lentement en laissant les mains descendre derrière la tête : l’étirement est très efficace.'
    ],
    yt: 'overhead cable triceps extension rope',
    alts: ['extensionTricepsMachine', 'barreAuFront']
  },
  pushdownBarre: {
    name: 'Extension triceps à la poulie haute',
    alias: 'Pushdown : poulie haute, barre droite ou corde, tu pousses vers le bas',
    equip: 'poulie', type: 'iso',
    muscles: ['triceps'], secondary: [],
    cues: [
      'Face à la poulie haute, barre en mains, coudes collés au corps.',
      'Pousse la barre vers le bas jusqu’aux bras tendus.',
      'Seuls les avant-bras bougent, les coudes restent fixes.',
      'Remonte lentement jusqu’à ce que les avant-bras dépassent l’horizontale.'
    ],
    yt: 'triceps pushdown technique',
    alts: ['extensionTricepsMachine', 'dips']
  },
  extensionTricepsMachine: {
    name: 'Extension triceps à la machine',
    alias: 'La machine biceps / triceps, en position triceps',
    equip: 'machine', type: 'iso',
    muscles: ['triceps'], secondary: [],
    cues: [
      'Règle le siège pour aligner tes coudes avec l’axe de la machine.',
      'Arrière des bras à plat sur le pupitre.',
      'Tends complètement les bras, serre 1 seconde.',
      'Reviens lentement en pliant au maximum.'
    ],
    yt: 'machine triceps extension',
    alts: ['pushdownBarre', 'barreAuFront']
  },
  barreAuFront: {
    name: 'Barre au front',
    alias: 'Allongé sur un banc plat, barre EZ',
    equip: 'barre', type: 'iso',
    muscles: ['triceps'], secondary: [],
    cues: [
      'Allongé sur un banc plat, barre EZ bras tendus au-dessus des yeux.',
      'Bras légèrement inclinés vers l’arrière.',
      'Plie les coudes pour descendre la barre derrière le haut de la tête.',
      'Tends les bras en gardant les coudes serrés.'
    ],
    yt: 'barre au front barre ez technique',
    alts: ['extensionNuquePoulie', 'extensionTricepsMachine']
  },
  crunchPoulie: {
    name: 'Crunch à la poulie haute',
    alias: 'À genoux face à la poulie, avec la corde',
    equip: 'poulie', type: 'iso',
    muscles: ['abdos'], secondary: [],
    cues: [
      'À genoux face à la poulie haute, corde tenue de chaque côté de la tête.',
      'Enroule le buste vers le bas en rapprochant les côtes du bassin.',
      'Les hanches ne bougent pas : c’est le dos qui s’arrondit.',
      'Remonte lentement.'
    ],
    yt: 'crunch poulie haute corde',
    alts: ['releveJambes']
  },
  releveJambes: {
    name: 'Relevé de jambes suspendu',
    alias: 'Suspendu à la barre de traction, ou en appui sur la chaise romaine',
    equip: 'pdc', type: 'iso', bw: true,
    muscles: ['abdos'], secondary: [],
    cues: [
      'Suspendu à la barre (ou avant-bras en appui sur la chaise romaine).',
      'Monte les genoux vers la poitrine en enroulant le bassin.',
      'Pas d’élan : redescends lentement.',
      'Quand c’est facile, fais-le jambes tendues.'
    ],
    yt: 'relevé de jambes suspendu abdos',
    alts: ['crunchPoulie']
  },
  presseCuisses: {
    name: 'Presse à cuisses',
    alias: 'Assis ou allongé, tu pousses une plateforme avec les pieds',
    equip: 'machine', type: 'compound',
    muscles: ['quadriceps', 'fessiers'], secondary: ['ischios'],
    cues: [
      'Pieds au milieu de la plateforme, écartés largeur de hanches.',
      'Descends jusqu’à ce que les genoux soient vers la poitrine, sans décoller le bas du dos.',
      'Pousse avec les talons, sans verrouiller les genoux en haut.',
      'Descente contrôlée.'
    ],
    yt: 'presse à cuisses technique',
    alts: ['legExtension']
  },
  legExtension: {
    name: 'Leg extension',
    alias: 'Assis, tu tends les jambes contre un boudin',
    equip: 'machine', type: 'iso',
    muscles: ['quadriceps'], secondary: [],
    cues: [
      'Genoux alignés avec l’axe de la machine, boudin sur le bas des tibias.',
      'Tends complètement les jambes, serre 1 seconde.',
      'Redescends lentement.',
      'Tiens les poignées pour rester collé au siège.'
    ],
    yt: 'leg extension technique',
    alts: ['presseCuisses']
  },
  legCurl: {
    name: 'Leg curl assis',
    alias: 'Assis, tu plies les jambes vers le bas contre un boudin',
    equip: 'machine', type: 'iso',
    muscles: ['ischios'], secondary: [],
    cues: [
      'Genoux alignés avec l’axe de la machine, boudin derrière les chevilles.',
      'Plie les jambes au maximum, serre 1 seconde.',
      'Remonte lentement.',
      'Penche légèrement le buste en avant pour mieux étirer les ischios.'
    ],
    yt: 'seated leg curl technique',
    alts: []
  }
};

export const WARMUP_MOBILITY = [
  { name: 'Rotations de bras', detail: '10 grands cercles vers l’avant, 10 vers l’arrière' },
  { name: 'Écartés d’élastique ou de poulie très légère', detail: '15 reps : bras tendus devant toi, ouvre-les sur les côtés' },
  { name: 'Rotations externes à la poulie légère', detail: '12 reps par bras : coude collé au corps, tourne l’avant-bras vers l’extérieur' }
];

export const SESSIONS = [
  {
    id: 'A',
    name: 'Pecs · Épaules · Triceps',
    items: [
      { ex: 'devInclineHalteres', sets: 3, reps: [6, 10], prio: 1 },
      { ex: 'devCoucheMachine', sets: 3, reps: [8, 12], prio: 1 },
      { ex: 'ecartePoulie', sets: 3, reps: [12, 15], prio: 2, tech: 'degressive' },
      { ex: 'elevLatHalteres', sets: 4, reps: [12, 20], prio: 1, tech: 'degressive' },
      { ex: 'extensionNuquePoulie', sets: 3, reps: [10, 15], prio: 2 },
      { ex: 'pushdownBarre', sets: 2, reps: [12, 15], prio: 3, tech: 'degressive' },
      { ex: 'crunchPoulie', sets: 3, reps: [10, 15], prio: 4 }
    ]
  },
  {
    id: 'B',
    name: 'Dos · Biceps · Arrière d’épaules',
    items: [
      { ex: 'tractions', sets: 3, reps: [6, 10], prio: 1 },
      { ex: 'rowingMachine', sets: 3, reps: [8, 12], prio: 1 },
      { ex: 'pulloverPoulie', sets: 3, reps: [12, 15], prio: 2 },
      { ex: 'oiseauPoulie', sets: 3, reps: [15, 20], prio: 2, tech: 'degressive' },
      { ex: 'curlIncline', sets: 3, reps: [8, 12], prio: 1 },
      { ex: 'curlMarteau', sets: 2, reps: [10, 15], prio: 3 },
      { ex: 'shrugHalteres', sets: 2, reps: [10, 15], prio: 4 }
    ]
  },
  {
    id: 'C',
    name: 'Épaules · Bras · Jambes (entretien)',
    items: [
      { ex: 'devEpaulesMachine', sets: 3, reps: [6, 10], prio: 1 },
      { ex: 'elevLatPoulie', sets: 4, reps: [12, 20], prio: 1, tech: 'degressive' },
      { ex: 'dips', sets: 3, reps: [6, 12], prio: 2 },
      { ex: 'curlMachine', sets: 3, reps: [10, 15], prio: 2, tech: 'degressive' },
      { ex: 'extensionTricepsMachine', sets: 3, reps: [10, 15], prio: 2, tech: 'degressive' },
      { ex: 'facePull', sets: 2, reps: [15, 20], prio: 3 },
      { ex: 'presseCuisses', sets: 2, reps: [10, 15], prio: 4 },
      { ex: 'legCurl', sets: 2, reps: [10, 15], prio: 4 }
    ]
  },
  {
    id: 'D',
    name: 'Haut du corps · Pecs & Dos',
    items: [
      { ex: 'devInclineSmith', sets: 3, reps: [6, 10], prio: 1 },
      { ex: 'tirageVertical', sets: 3, reps: [8, 12], prio: 1 },
      { ex: 'devCoucheHalteres', sets: 3, reps: [8, 12], prio: 2 },
      { ex: 'rowingPoulieBasse', sets: 3, reps: [10, 12], prio: 2 },
      { ex: 'elevLatHalteres', sets: 3, reps: [12, 20], prio: 1, tech: 'degressive' },
      { ex: 'ecarteBasHaut', sets: 2, reps: [12, 15], prio: 3 },
      { ex: 'curlBarreEz', sets: 2, reps: [8, 12], prio: 3 },
      { ex: 'barreAuFront', sets: 2, reps: [8, 12], prio: 3 },
      { ex: 'releveJambes', sets: 3, reps: [10, 15], prio: 4 }
    ]
  }
];

export const DEFAULT_SETTINGS = {
  phase: 'masse',
  sound: true,
  approach: false,
  warmupCardio: 5,
  lastTime: 75,
  increments: { haltere: 2, barre: 2.5, smith: 2.5, machine: 5, poulie: 2.5, pdc: 2.5 },
  maxDumbbell: 50,
  known: {}
};

export const PHASES = {
  masse: { label: 'Prise de masse', short: 'Masse', rir: 1, setDelta: 0, desc: 'Volume complet, on pousse les charges.' },
  maintien: { label: 'Maintien', short: 'Maintien', rir: 1, setDelta: -0.5, desc: 'Volume un peu réduit sur l’isolation.' },
  seche: { label: 'Sèche', short: 'Sèche', rir: 2, setDelta: -1, desc: 'Moins de volume, charges maintenues. Objectif : garder le muscle sans s’épuiser.' }
};
