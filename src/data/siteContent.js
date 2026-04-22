const sharedContact = {
  phone: '+250 788 438 926',
  whatsapp: '0783392393',
  email: 'gloriaminternationalschool@gmail.com',
  social: 'WhatsApp: 0783392393',
}

const localizedContent = {
  en: {
  schoolName: 'Gloriam International School',
  headline: 'Quality Education in Musanze - Nursery to Secondary',
  subheadline:
    'Empowering students with knowledge, skills, and values for a bright future.',
  welcomeText:
    'Welcome to Gloriam International School, located in Bukinanyana Cell, Cyuve Sector, Musanze District, Northern Province of Rwanda. We provide high-quality education for nursery, primary, and secondary students, focusing on academic excellence, creativity, and holistic development.',
  vision:
    'To be a leading center of excellence in education in Rwanda, nurturing responsible, innovative, and globally competitive learners.',
  mission:
    'To provide a safe, engaging, and supportive environment where students develop critical thinking, creativity, and strong values, preparing them for future success in Rwanda and beyond.',
  values: [
    'Excellence',
    'Discipline',
    'Integrity',
    'Creativity',
    'Holistic Development',
  ],
  programs: [
    {
      title: 'Nursery',
      points: [
        'Early learning through play and exploration',
        'Focus on social, emotional, and cognitive growth',
      ],
    },
    {
      title: 'Primary',
      points: [
        'Strong foundation in reading, writing, math, and sciences',
        'Encourages curiosity and critical thinking',
      ],
    },
    {
      title: 'Secondary',
      points: [
        'Advanced curriculum preparing students for higher education',
        'Focus on leadership, innovation, and global competitiveness',
      ],
    },
  ],
  admissionsSteps: [
    'Visit the school or contact us via phone/email',
    "Submit child's documents (birth certificate, previous school records)",
    'Complete registration form',
  ],
  whyChooseUs: [
    'Experienced and caring teachers',
    'Modern teaching methods',
    'Safe and nurturing environment',
  ],
  location:
    'Bukinanyana Cell, Cyuve Sector, Musanze District, Northern Province, Rwanda',
  ...sharedContact,
  },
  fr: {
    schoolName: 'Ecole Internationale Gloriam',
    headline: 'Education de qualite a Musanze - Maternelle a Secondaire',
    subheadline:
      'Nous developpons connaissances, competences et valeurs pour un avenir brillant.',
    welcomeText:
      "Bienvenue a l'Ecole Internationale Gloriam, situee a Bukinanyana Cell, secteur Cyuve, district de Musanze, province du Nord du Rwanda.",
    vision:
      "Etre un centre d'excellence educative au Rwanda, formant des apprenants responsables et innovants.",
    mission:
      'Offrir un environnement sur, engageant et favorable au developpement complet des apprenants.',
    values: ['Excellence', 'Discipline', 'Integrite', 'Creativite', 'Developpement complet'],
    programs: [
      {
        title: 'Maternelle',
        points: [
          "Apprentissage precoce par le jeu et l'exploration",
          'Accent sur la croissance sociale, emotionnelle et cognitive',
        ],
      },
      {
        title: 'Primaire',
        points: [
          'Base solide en lecture, ecriture, mathematiques et sciences',
          "Encourage la curiosite et l'esprit critique",
        ],
      },
      {
        title: 'Secondaire',
        points: [
          "Programme avance preparant aux etudes superieures",
          "Accent sur le leadership, l'innovation et la competitivite globale",
        ],
      },
    ],
    admissionsSteps: [
      "Visitez l'ecole ou contactez-nous par telephone/email",
      "Soumettez les documents de l'enfant",
      "Completez le formulaire d'inscription",
    ],
    whyChooseUs: [
      'Enseignants experimentes et bienveillants',
      "Methodes d'enseignement modernes",
      'Environnement sur et favorable',
    ],
    location:
      'Bukinanyana Cell, secteur Cyuve, district de Musanze, province du Nord, Rwanda',
    ...sharedContact,
  },
}

export function getSiteContent(language) {
  return localizedContent[language] || localizedContent.en
}
