export type Lang = 'es' | 'en';

export const links = {
  linkedin: 'https://linkedin.com/in/bautistaroccella/',
  github: 'https://github.com/bauRoccella',
  email: 'roccella.elizalde@gmail.com',
  hevy: 'https://hevy.com/user/bauro',
  cv: { es: '/cv/bautista-roccella-cv-es.pdf', en: '/cv/bautista-roccella-cv-en.pdf' },
};

// state of a carrier on the spectrum: 'live' = on air today, 'done' = closed, 'next' = always running
export type SignalState = 'live' | 'done' | 'next';

const es = {
  htmlLang: 'es-AR',
  title: 'Bautista Roccella Elizalde · Ingeniero informático',
  description:
    'Ingeniero informático. Pre-venta en Huawei, investigación en AMPR y automatización de todo lo que se repite. Buenos Aires.',
  nav: { set: 'Señales', rider: 'Stack', encore: 'Fuera de banda', contact: 'Contacto', other: 'EN', otherHref: '/en/', otherLabel: 'Read in English' },
  name: 'Bautista Roccella',
  surname: 'Elizalde',
  intro:
    'Ingeniero informático. Trabajo en pre-venta en Huawei, investigo en AMPR y automatizo todo lo que se repite. 24 años, Buenos Aires.',
  note: 'cotiza, programa y automatiza',
  readout: ['SPAN  oct 2024 → hoy', 'PORT  6 · en aire 2', 'REF   Buenos Aires'],
  keys: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'CV', mail: 'Mail' },
  stateLabel: { live: 'en aire', done: 'cerrado', next: 'siempre' },
  signalsLabel: 'Señales en el espectro',
  carriers: [
    { id: 'teaching', label: 'UADE · Freelance', start: 'oct 2024', state: 'done', f: 0.11, p: 0.55, w: 0.035 },
    { id: 'wireless', label: 'Huawei · 4G/5G', start: 'sep 2025', state: 'done', f: 0.28, p: 0.82, w: 0.03 },
    { id: 'ampr', label: 'AMPR · CoNaIISI · JAIIO', start: 'mar 2026', state: 'live', f: 0.45, p: 0.95, w: 0.024 },
    { id: 'dataset', label: '42M filas @ 10 Hz', start: '2026', state: 'done', f: 0.61, p: 0.78, w: 0.016 },
    { id: 'presales', label: 'Huawei · Pre‑venta', start: 'ago 2026', state: 'live', f: 0.77, p: 1, w: 0.03 },
    { id: 'hardware', label: 'Automatizaciones', start: 'siempre', state: 'next', f: 0.92, p: 0.6, w: 0.02 },
  ],
  markerWord: 'MKR',
  artLabels: {
    other: 'Dibujo: una tira de película con la placa DAY 12 y una onda de audio estéreo',
    stack: 'Dibujo: un rack con una unidad por tecnología',
    offband: 'Dibujo: una barra con discos, un joystick y un micrófono',
  },
  songs: {
    presales: {
      title: 'Huawei · Pre‑venta',
      role: 'Ingeniero de Pre-Venta, SSD (Sales Solution Design)',
      when: 'ago 2026 → hoy',
      where: 'Buenos Aires, presencial',
      body: [
        'Soy el enlace técnico entre Huawei y clientes corporativos: relevo requerimientos y diseño soluciones para la renovación de servicios en proyectos de infraestructura de telecomunicaciones a largo plazo.',
        'Automaticé con Python flujos de procesamiento de datos e informes internos; el equipo los adoptó formalmente y hoy los mantiene.',
        'Escribí documentación técnica y wikis internas que estandarizan cómo trabaja pre-venta y aceleran la incorporación de gente nueva.',
      ],
      margin: 'traducir lo técnico a una propuesta que el cliente firme',
    },
    wireless: {
      title: 'Huawei · 4G/5G',
      role: 'Pasante de Ingeniería en Informática - Wireless',
      when: 'sep 2025 → jul 2026',
      where: 'Buenos Aires, presencial',
      body: [
        'Configuré y optimicé sitios 4G/5G y analicé parámetros técnicos sobre red de acceso por radio (RAN) en producción.',
        'Automaticé 3 horas diarias de trabajo manual, le sume GUIs livianas para que personal no técnico corra las herramientas por su cuenta. Las dos cosas se formalizaron y el equipo las sigue manteniendo.',
      ],
      margin: 'EL MEJOR EQUIPO DEL MUNDO',
    },
    ampr: {
      title: 'AMPR',
      role: 'Investigación · Proyecto final de Ingeniería en Informática, con Manuel Pereiro',
      when: '2026',
      where: 'UADE · CoNaIISI 2026 · JAIIO',
      body: [
        'AMPR estima cuánto consume cada electrodoméstico de una casa a partir de una sola medición en el tablero (desagregación no intrusiva, NILM) y lo muestra en kWh y en pesos en una app, con alertas por Telegram.',
        'El paper «AMPR: Aplicación basada en machine learning para la desagregación no intrusiva del consumo eléctrico en hogares argentinos» fue aceptado en el 14.º CoNaIISI (12 y 13 de noviembre de 2026, UTN Facultad Regional Resistencia). Además, fuimos aceptados en las JAIIO.',
      ],
      resultsTitle: 'Vivienda piloto, datos no vistos en entrenamiento',
      results: [
        ['Caldera', '0,991'],
        ['Heladera', '0,977'],
        ['Microondas', '0,882'],
        ['Lavarropas', '0,868'],
      ],
      resultsCol: ['Carga', 'F1'],
      resultsFoot: 'Error de energía menor al 7 %. Las 4 cargas superan el umbral de 0,6.',
      photoPanel: 'El tablero y su medidor general',
      photoPi: 'La Raspberry Pi',
      margin: 'un medidor, no un sensor por enchufe',
      repo: 'App móvil (Expo)',
    },
    dataset: {
      title: '42M filas @ 10 Hz',
      role: 'Dataset propio para mi tesis',
      when: '2026',
      where: 'Un hogar argentino real',
      body: [
        'Me gusta la recolección de datos primarios: medir el mundo real yo mismo en vez de depender de datos de otros.',
        'Para mi tesis armé mi propio dataset midiendo el consumo eléctrico de una casa real.',
      ],
      traceTitle: 'De regalo: tres horas reales del dataset',
      traceCaption: '9 de septiembre de 2026, 05:00 a 08:00. Promedios cada 10 s. Cada carril tiene su propia escala.',
      lanes: { agg: 'Medidor general', fridge: 'Heladera', wash: 'Lavarropas', micro: 'Microondas' },
      stats: [
        ['42.252.450', 'filas'],
        ['10 Hz', 'muestreo'],
        ['5', 'medidores'],
      ],
      margin: 'la heladera cicla cada ~20 min',
    },
    hardware: {
      title: 'Automatizaciones',
      role: 'Raspberry Pi, ESP32 y scripts propios',
      when: 'Siempre',
      where: 'Mi escritorio',
      body: [
        'En casa tengo una Raspberry Pi siempre prendida donde corren mis automatizaciones.',
        'Jobwatch, en la misma Pi, sigo calibrandolo en el repositorio.',
        'Sigo haciendome amigo de los ESP32, no me llevo tan bien con el cautín.',
      ],
      margin: 'si se repite dos veces, va un script',
    },
    teaching: {
      title: 'UADE · Docente',
      role: 'Docente auxiliar · y antes, backend freelance',
      when: 'oct 2024 → sep 2025',
      where: 'Buenos Aires y remoto',
      body: [
        'Di clases de Tipos Abstractos de Datos y diseño de APIs REST. A los que se quedaban después de clases les mando un abrazo <3.',
        'Al mismo tiempo estuve de freelance. Diseñé y entregué APIs REST con Java 21 y Spring Boot, desde el relevamiento hasta el despliegue.',
      ],
      margin: 'entender es la mitad de explicar',
    },
  },
  bsides: {
    title: 'Otras señales',
    items: [
      { name: 'Octavia', text: 'Sala de ensayo remota con audio espacial de baja latencia. C++20, JUCE, Opus, HRTF y un jitter buffer adaptativo con 18 tests.' },
      { name: 'Truman', text: 'App de iOS en SwiftUI que une los clips del día en un vlog con placa de título automática.' },
    ],
  },
  rider: {
    title: 'Stack',
    groups: [
      ['Lenguajes', 'Python, Java 21, JavaScript, HTML/CSS, C++, Swift'],
      ['Frameworks', 'Spring Boot, React, Astro, Expo'],
      ['Datos', 'PostgreSQL, SQL, InfluxDB, pandas'],
      ['Infra', 'Docker, Git, Linux/Bash, systemd, Grafana, Tailscale'],
      ['Hardware', 'Raspberry Pi, ESP32-S3, medidores Shelly'],
      ['Idiomas', 'Español nativo, inglés C1 (Cambridge CAE)'],
    ],
    eduTitle: 'Formación',
    edu: [
      ['Ingeniería en Informática, UADE', 'Último año · egreso dic 2026'],
      ['Técnico en Informática, UADE', 'Dic 2024'],
    ],
  },
  encore: {
    title: 'Fuera de banda',
    items: [
      ['Gimnasio', 'Entreno seguido. En esa hasta entrenemos juntos.', 'juntos'],
      ['Jueguitos', 'Sekiro > Elden Ring.'],
      ['Mole Town', 'Soy el cantante de mi banda.'],
    ],
    margin: 'GENIO',
  },
  contact: {
    title: 'Contactame',
    text: 'Busco la próxima señal. Escribime o seguime donde te quede cómodo.',
    cv: 'Descargar CV (PDF)',
  },
  footer: 'Transmitiendo desde Buenos Aires.',
};

type Content = typeof es;

const en: Content = {
  htmlLang: 'en',
  title: 'Bautista Roccella Elizalde · Computer engineer',
  description:
    'Computer engineer. Pre-sales at Huawei, research on AMPR, and automating whatever repeats. Buenos Aires.',
  nav: { set: 'Signals', rider: 'Stack', encore: 'Out of band', contact: 'Contact', other: 'ES', otherHref: '/', otherLabel: 'Leer en español' },
  name: 'Bautista Roccella',
  surname: 'Elizalde',
  intro:
    'Computer engineer. I work in pre-sales at Huawei, do research on AMPR and automate everything that repeats. 24, Buenos Aires.',
  note: 'quotes, codes and automates',
  readout: ['SPAN  Oct 2024 → now', 'CARR  6 · on air 2', 'REF   Buenos Aires'],
  keys: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'CV', mail: 'Mail' },
  stateLabel: { live: 'on air', done: 'closed', next: 'always' },
  signalsLabel: 'Signals on the spectrum',
  carriers: [
    { id: 'teaching', label: 'UADE · Freelance', start: 'Oct 2024', state: 'done', f: 0.11, p: 0.55, w: 0.035 },
    { id: 'wireless', label: 'Huawei · 4G/5G', start: 'Sep 2025', state: 'done', f: 0.28, p: 0.82, w: 0.03 },
    { id: 'ampr', label: 'AMPR · CoNaIISI · JAIIO', start: 'Mar 2026', state: 'live', f: 0.45, p: 0.95, w: 0.024 },
    { id: 'dataset', label: '42M rows @ 10 Hz', start: '2026', state: 'done', f: 0.61, p: 0.78, w: 0.016 },
    { id: 'presales', label: 'Huawei · Pre‑sales', start: 'Aug 2026', state: 'live', f: 0.77, p: 1, w: 0.03 },
    { id: 'hardware', label: 'Automations', start: 'always', state: 'next', f: 0.92, p: 0.6, w: 0.02 },
  ],
  markerWord: 'MKR',
  artLabels: {
    other: 'Drawing: a film strip with a DAY 12 title card and a stereo audio wave',
    stack: 'Drawing: a server rack with one unit per technology',
    offband: 'Drawing: a loaded barbell, a gamepad and a microphone',
  },
  songs: {
    presales: {
      title: 'Huawei · Pre‑sales',
      role: 'Pre-Sales Engineer, SSD (Sales Solution Design)',
      when: 'Aug 2026 → now',
      where: 'Buenos Aires, on-site',
      body: [
        'I am the technical link between Huawei and corporate clients: I gather requirements and design solutions for service renewals in long-term telecom infrastructure projects.',
        'I automated data processing and internal reporting workflows in Python; the team formally adopted them and maintains them today.',
        'I wrote technical documentation and internal wikis that standardise how pre-sales works and speed up onboarding.',
      ],
      margin: 'turning tech into a proposal the client signs',
    },
    wireless: {
      title: 'Huawei · 4G/5G',
      role: 'Computer Engineering Intern · Wireless',
      when: 'Sep 2025 → Jul 2026',
      where: 'Buenos Aires, on-site',
      body: [
        'Configured and optimised 4G/5G sites and analysed technical parameters on production radio access network (RAN) infrastructure.',
        'I automated 3 hours of manual work a day and added lightweight GUIs so non-technical staff could run the tools on their own. Both were formalised and the team still maintains them.',
      ],
      margin: 'THE BEST TEAM IN THE WORLD',
    },
    ampr: {
      title: 'AMPR',
      role: 'Research · Computer Engineering final project, with Manuel Pereiro',
      when: '2026',
      where: 'UADE · CoNaIISI 2026 · JAIIO',
      body: [
        'AMPR estimates how much each appliance in a home consumes from a single measurement at the breaker panel (non-intrusive load monitoring, NILM) and shows it in kWh and pesos in an app, with Telegram alerts.',
        'The paper “AMPR: a machine-learning application for non-intrusive disaggregation of electricity consumption in Argentine households” was accepted at the 14th CoNaIISI (12–13 November 2026, UTN Resistencia). We were also accepted at JAIIO.',
      ],
      resultsTitle: 'Pilot home, data unseen in training',
      results: [
        ['Boiler', '0.991'],
        ['Fridge', '0.977'],
        ['Microwave', '0.882'],
        ['Washing machine', '0.868'],
      ],
      resultsCol: ['Load', 'F1'],
      resultsFoot: 'Energy error under 7 %. All 4 loads clear the 0.6 threshold.',
      photoPanel: 'The breaker panel and its main meter',
      photoPi: 'The Raspberry Pi',
      margin: 'one meter, not a sensor per plug',
      repo: 'Mobile app (Expo)',
    },
    dataset: {
      title: '42M rows @ 10 Hz',
      role: 'My own dataset for my thesis',
      when: '2026',
      where: 'A real Argentine home',
      body: [
        'I enjoy collecting primary data: measuring the real world myself instead of relying on someone else’s data.',
        'For my thesis I built my own dataset by measuring a real home’s electricity use.',
      ],
      traceTitle: 'Bonus: three real hours from the dataset',
      traceCaption: '9 September 2026, 05:00 to 08:00. 10 s averages. Each lane has its own scale.',
      lanes: { agg: 'Main meter', fridge: 'Fridge', wash: 'Washing machine', micro: 'Microwave' },
      stats: [
        ['42,252,450', 'rows'],
        ['10 Hz', 'sampling'],
        ['5', 'meters'],
      ],
      margin: 'the fridge cycles every ~20 min',
    },
    hardware: {
      title: 'Automations',
      role: 'Raspberry Pi, ESP32 and my own scripts',
      when: 'Always',
      where: 'My desk',
      body: [
        'At home I keep an always-on Raspberry Pi that runs my automations.',
        'Jobwatch, on the same Pi, is something I keep tuning in the repo.',
        'I’m still making friends with the ESP32; the soldering iron and I don’t get along that well yet.',
      ],
      margin: 'if it repeats twice, it gets a script',
    },
    teaching: {
      title: 'UADE · Teaching',
      role: 'Teaching assistant · and before that, freelance backend',
      when: 'Oct 2024 → Sep 2025',
      where: 'Buenos Aires and remote',
      body: [
        'I taught abstract data types and REST API design. A hug to everyone who stayed after class <3.',
        'At the same time I freelanced. I designed and delivered REST APIs with Java 21 and Spring Boot, from requirements to deployment.',
      ],
      margin: 'understanding is half of explaining',
    },
  },
  bsides: {
    title: 'Other signals',
    items: [
      { name: 'Octavia', text: 'Remote jam room with low-latency spatial audio. C++20, JUCE, Opus, HRTF and an adaptive jitter buffer with 18 tests.' },
      { name: 'Truman', text: 'SwiftUI iOS app that stitches the day’s clips into a vlog with an automatic title card.' },
    ],
  },
  rider: {
    title: 'Stack',
    groups: [
      ['Languages', 'Python, Java 21, JavaScript, HTML/CSS, C++, Swift'],
      ['Frameworks', 'Spring Boot, React, Astro, Expo'],
      ['Data', 'PostgreSQL, SQL, InfluxDB, pandas'],
      ['Infra', 'Docker, Git, Linux/Bash, systemd, Grafana, Tailscale'],
      ['Hardware', 'Raspberry Pi, ESP32-S3, Shelly meters'],
      ['Spoken', 'Native Spanish, English C1 (Cambridge CAE)'],
    ],
    eduTitle: 'Education',
    edu: [
      ['Computer Engineering, UADE', 'Final year · graduating Dec 2026'],
      ['IT Technician, UADE', 'Dec 2024'],
    ],
  },
  encore: {
    title: 'Out of band',
    items: [
      ['The gym', 'I train consistently. Who knows, maybe we’ll train together.', 'together'],
      ['Games', 'Sekiro > Elden Ring.'],
      ['Mole Town', 'I’m the lead singer of my band.'],
    ],
    margin: 'GENIUS',
  },
  contact: {
    title: 'Contact me',
    text: 'Looking for the next signal. Write to me or find me wherever suits you.',
    cv: 'Download CV (PDF)',
  },
  footer: 'Broadcasting from Buenos Aires.',
};

export const content: Record<Lang, Content> = { es, en };
