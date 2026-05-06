export const siteConfig = {
  name: 'Angel Ruiz',
  title: 'Full-Stack Developer & Data Engineer',
  description:
    'Ingeniero en Sistemas Computacionales con experiencia en desarrollo web full-stack, ingeniería de datos y modernización de sistemas legacy. Construyo soluciones que funcionan en producción.',
  taglines: [
    'Convirtiendo código legacy en soluciones modernas.',
    'Full-stack desde el frontend hasta la base de datos.',
    'Los datos bien gestionados son el mejor activo.',
    'Del cableado estructurado a los sistemas escalables.',
    'Cada problema técnico tiene una solución elegante.',
  ],
  email: 'angelmanuelruiz@outlook.com',
  location: 'Tulancingo, Hidalgo, México',
  yearsOfExperience: 2,
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  openSourceContributions: 8,

  skills: {
    technical: [
      { name: 'PHP (OOP / PDO)', level: 88, category: 'backend', icon: 'php' },
      { name: 'MySQL / MariaDB', level: 87, category: 'database', icon: 'mysql' },
      { name: 'JavaScript', level: 84, category: 'language', icon: 'js' },
      { name: 'React / Next.js', level: 82, category: 'frontend', icon: 'react' },
      { name: 'HTML / CSS', level: 85, category: 'frontend', icon: 'html' },
      { name: 'Python', level: 76, category: 'language', icon: 'python' },
      { name: 'Java', level: 68, category: 'language', icon: 'java' },
      { name: 'Flutter', level: 70, category: 'frontend', icon: 'flutter' },
      { name: 'MongoDB', level: 65, category: 'database', icon: 'mongo' },
      { name: 'Git', level: 80, category: 'devops', icon: 'git' },
    ],
    radar: [
      { subject: 'Frontend', A: 83, fullMark: 100 },
      { subject: 'Backend', A: 88, fullMark: 100 },
      { subject: 'Databases', A: 87, fullMark: 100 },
      { subject: 'Mobile', A: 68, fullMark: 100 },
      { subject: 'Security', A: 74, fullMark: 100 },
      { subject: 'Redes', A: 70, fullMark: 100 },
    ],
  },

  projects: [
    {
      id: '1',
      title: 'Sistema de Gestión Empresarial',
      description:
        'Sistema integral para empresa de telecomunicaciones: activaciones masivas, notas de crédito, compulsas y reportes Excel automatizados.',
      longDescription:
        'Refactorización completa de sistema legacy de PHP 5.6 a PHP 8.2. Incluye módulo de activaciones con carga masiva de CSV y validación de IMEI, gestión de notas de crédito/débito, algoritmo de compulsas que clasifica 9 casos de conciliación, y generación de reportes Excel con PHPExcel. Unificación de todas las conexiones a PDO, implementación de prepared statements, y corrección de 188+ ocurrencias de sintaxis obsoleta. Sistema 100% operativo con reducción de errores y mejora de tiempos de respuesta.',
      tags: ['PHP 8.2', 'MySQL', 'PDO', 'PHPExcel', 'PHPMailer', 'jQuery', 'IIS'],
      complexity: 'Expert' as const,
      github: 'https://github.com',
      demo: 'https://github.com',
      color: '#ff7700',
      gradient: 'from-orange-500/20 to-amber-500/20',
    },
    {
      id: '2',
      title: 'AztateRemodelling Website',
      description:
        'Sitio web corporativo completo para empresa de remodelación con diseño responsivo, secciones de servicios y formulario de contacto.',
      longDescription:
        'Diseño y desarrollo completo de sitio web corporativo para AztateRemodelling, empresa de remodelación y construcción. Incluye landing page optimizada, galería de proyectos, secciones de servicios, formulario de contacto funcional y diseño totalmente responsivo. Enfoque en rendimiento y experiencia de usuario para conversión de clientes.',
      tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design'],
      complexity: 'Advanced' as const,
      github: 'https://github.com',
      demo: 'https://azstateremodeling.com/',
      color: '#00ff41',
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      id: '3',
      title: 'Soluciones de Ingeniería de Datos — CELMI',
      description:
        'Diseño, análisis y mantenimiento de bases de datos para procesos empresariales críticos con optimización orientada a toma de decisiones.',
      longDescription:
        'Desarrollo de soluciones de ingeniería de datos en CELMI para múltiples procesos empresariales. Diseño y optimización de esquemas de bases de datos, creación de pipelines de transformación y limpieza de datos, generación de reportes analíticos y dashboards para soporte en la toma de decisiones. Trabajo con MySQL, MariaDB y herramientas de análisis de datos.',
      tags: ['MySQL', 'MariaDB', 'Python', 'SQL', 'Análisis de Datos'],
      complexity: 'Complex' as const,
      github: 'https://github.com',
      demo: 'https://github.com',
      color: '#00b832',
      gradient: 'from-green-400/20 to-teal-500/20',
    },
    {
      id: '4',
      title: 'Sistema de Videovigilancia CCTV',
      description:
        'Instalación y configuración de sistemas de videovigilancia IP con cableado estructurado para clientes empresariales.',
      longDescription:
        'Diseño, instalación y configuración de sistemas de videovigilancia con cámaras IP, grabadores NVR/DVR y cableado estructurado categoría 6. Configuración de acceso remoto, alertas de movimiento y almacenamiento en red. Instalación de cableado estructurado certificado para entornos empresariales con documentación técnica de cada instalación.',
      tags: ['CCTV', 'Redes IP', 'Cableado Cat6', 'NVR/DVR', 'Seguridad física'],
      complexity: 'Advanced' as const,
      github: 'https://github.com',
      demo: 'https://github.com',
      color: '#3d5c3d',
      gradient: 'from-slate-500/20 to-zinc-500/20',
    },
    {
      id: '5',
      title: 'App Móvil con Flutter',
      description:
        'Desarrollo de aplicación móvil multiplataforma con Flutter y conexión a APIs REST y bases de datos.',
      longDescription:
        'Aplicación móvil desarrollada con Flutter para Android e iOS. Incluye autenticación de usuarios, consumo de APIs REST, almacenamiento local con SQLite, notificaciones push y diseño de UI responsivo con Material Design 3. Manejo de estado con Provider y arquitectura limpia separando capas de datos, dominio y presentación.',
      tags: ['Flutter', 'Dart', 'REST API', 'SQLite', 'Android', 'iOS'],
      complexity: 'Complex' as const,
      github: 'https://github.com',
      demo: 'https://github.com',
      color: '#00b8ff',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      id: '6',
      title: 'Portfolio — Phosphor OS',
      description:
        'Este portfolio: diseño de interfaz tipo terminal CRT con Next.js 14, Three.js y Framer Motion.',
      longDescription:
        'Portfolio personal desarrollado con Next.js 14 (App Router), TypeScript, Tailwind CSS y Framer Motion. Estética de terminal CRT con efectos de fósforo verde, scanlines CSS, partículas Three.js, secuencia de boot animada en el Hero y cursor crosshair personalizado. Secciones rediseñadas como comandos de terminal: ls -la para proyectos, htop para habilidades y git log para experiencia.',
      tags: ['Next.js 14', 'TypeScript', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
      complexity: 'Expert' as const,
      github: 'https://github.com',
      demo: 'https://github.com',
      color: '#00ff41',
      gradient: 'from-green-500/20 to-emerald-400/20',
    },
  ],

  experience: [
    {
      id: '1',
      company: 'CELMI',
      role: 'Ingeniero de Datos',
      period: 'Sep 2025 — Actualidad',
      description:
        'Desarrollo y gestión de soluciones orientadas a ingeniería de datos para procesos empresariales críticos. Diseño, análisis y mantenimiento de bases de datos, y optimización del tratamiento de información para la toma de decisiones.',
      achievements: [
        'Diseño y optimización de esquemas de bases de datos para múltiples procesos de negocio',
        'Desarrollo de pipelines de transformación y limpieza de datos',
        'Creación de reportes y dashboards para soporte en toma de decisiones',
        'Mantenimiento y documentación de bases de datos empresariales',
      ],
      technologies: ['MySQL', 'MariaDB', 'Python', 'SQL', 'PHP', 'Excel'],
      color: '#00ff41',
    },
    {
      id: '2',
      company: 'T&E Solutions / JD Store',
      role: 'Desarrollador de Software',
      period: 'Mar 2025 — Jul 2025',
      description:
        'Refactorización integral de sistema de gestión empresarial legacy para empresa de telecomunicaciones. Migración completa de PHP 5.6 a PHP 8.2, modernización de código y módulos críticos de negocio.',
      achievements: [
        'Migración exitosa de PHP 5.6 a PHP 8.2 sin pérdida de funcionalidad',
        'Corrección de 188+ ocurrencias de sintaxis obsoleta en librería PHPExcel',
        'Unificación de todas las conexiones a base de datos usando exclusivamente PDO',
        'Implementación de prepared statements para prevención de inyección SQL',
        'Sistema de compulsas con algoritmo que clasifica 9 casos de conciliación',
      ],
      technologies: ['PHP 8.2', 'MySQL', 'PDO', 'PHPExcel', 'PHPMailer', 'jQuery', 'IIS'],
      color: '#ff7700',
    },
    {
      id: '3',
      company: 'Freelance / AztateRemodelling',
      role: 'Desarrollador Web',
      period: 'Mar 2025 — Jul 2025',
      description:
        'Diseño y desarrollo de sitio web corporativo para empresa de remodelación. Paralelamente, instalación de sistemas de videovigilancia CCTV y cableado estructurado para clientes empresariales.',
      achievements: [
        'Diseño y desarrollo completo de sitio web responsivo para AztateRemodelling',
        'Implementación de formulario de contacto y galería de proyectos',
        'Instalación de sistemas CCTV con cámaras IP y grabadores NVR',
        'Tendido e instalación de cableado estructurado categoría 6',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'CCTV', 'Cat6'],
      color: '#00b832',
    },
    {
      id: '4',
      company: 'Universidad Politécnica de Tulancingo',
      role: 'Ing. Sistemas Computacionales',
      period: 'Sep 2022 — Dic 2025',
      description:
        'Formación en Ingeniería en Sistemas Computacionales con proyectos prácticos en desarrollo de software, bases de datos, redes y seguridad informática.',
      achievements: [
        'Desarrollo de proyectos en Java, Python, PHP, JavaScript y Flutter',
        'Diseño y gestión de bases de datos relacionales y NoSQL',
        'Certificaciones CCNA, Fortinet y Python durante la carrera',
        'Proyectos de aplicaciones móviles con Flutter y React Native',
      ],
      technologies: ['Java', 'Python', 'PHP', 'Flutter', 'MySQL', 'MongoDB', 'React'],
      color: '#3d5c3d',
    },
  ],

  terminal: {
    help: `Available commands:
  help         — show this help message
  whoami       — about me
  skills       — my technical skills (JSON)
  experience   — career summary
  projects     — notable projects
  contact      — how to reach me
  certs        — certifications
  ls           — list portfolio files
  clear        — clear terminal`,
    whoami:
      'Angel Ruiz — Full-Stack Developer & Data Engineer\nIngeniería en Sistemas Computacionales — UPTulancingo 2025\nEspecializado en sistemas legacy, ingeniería de datos y desarrollo web.\nActualmente en CELMI como Ingeniero de Datos.',
    ls: 'hero.tsx  projects/  skills.json  experience.md  contact.ts  certs/',
    skills: JSON.stringify(
      {
        backend: ['PHP 8.2 (OOP, PDO)', 'Python', 'Java', 'REST APIs'],
        frontend: ['React', 'Next.js', 'HTML/CSS', 'JavaScript', 'jQuery'],
        mobile: ['Flutter', 'Dart', 'React Native'],
        databases: ['MySQL', 'MariaDB', 'MongoDB', 'PDO', 'SQL'],
        networking: ['CCNA (Intro + SRWE)', 'Cableado estructurado', 'CCTV IP'],
        security: ['Fortinet Cybersecurity', 'Prepared Statements', 'IIS Auth'],
        tools: ['Git', 'VSCode', 'Android Studio', 'XAMPP', 'MySQL Workbench'],
      },
      null,
      2,
    ),
    experience:
      '2 años | 3 empresas | 1 migración PHP completa | sistema 100% operativo\nActual: Ingeniero de Datos @ CELMI',
    projects:
      '6 proyectos\n→ Sistema de Gestión Empresarial JD Store (PHP 8.2, MySQL, compulsas)\n→ AztateRemodelling Website (React, CSS, responsivo)\n→ Ingeniería de Datos CELMI (MySQL, Python, reportes)\n→ Sistema CCTV (instalación, configuración, redes IP)\n→ App Móvil Flutter (Android/iOS, REST API)\n→ Portfolio Phosphor OS (Next.js, Three.js, Framer Motion)',
    contact:
      'Email:    angelmanuelruiz@outlook.com\nUbicación: Tulancingo, Hidalgo, México\nEmpresa:  CELMI (angel.ruiz@celmi.com.mx)',
    certs:
      'CCNA: Introduction to Networks\nCCNA: Switching, Routing and Wireless Essentials\nFortinet Certified Fundamentals in Cybersecurity\nTechnical Introduction to Cybersecurity 2.0\nGetting Started in Cybersecurity 3.0\nFundamentos de Python 2',
  },
}

export type SiteConfig = typeof siteConfig
export type Project = (typeof siteConfig.projects)[number]
export type Experience = (typeof siteConfig.experience)[number]
