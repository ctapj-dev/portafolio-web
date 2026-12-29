/**
 * Único archivo de contenido del sitio.
 * Textos, certificaciones, proyectos y enlaces se editan aquí; las páginas solo los muestran.
 *
 * Antes de publicar un proyecto nuevo: sin credenciales, direcciones IP, dominios internos
 * ni nombres de clientes.
 */

export interface Proyecto {
  /** Se usa en la URL: /proyectos/<slug>/ */
  slug: string;
  nombre: string;
  tipo: 'Proyecto' | 'Laboratorio' | 'Automatización';
  estado: 'En desarrollo' | 'En uso' | 'Finalizado';
  /** Frase corta para la portada, el título de la página y los buscadores. */
  resumen: string;
  /** Aclaración visible sobre el estado o el alcance. */
  nota: string;
  rol: string;
  stack: string[];
  /** Diagrama propio del caso. Omitir si el proyecto no tiene uno. */
  diagrama?: 'rotacion' | 'ticket';
  /** Captura del proyecto, guardada en public/. Solo con datos de ejemplo. */
  imagen?: { archivo: string; ancho: number; alto: number; alt: string; pie: string };
  /** Qué aporta la herramienta base y qué es desarrollo propio. La portada muestra solo los nombres. */
  capas?: {
    titulo: string;
    base: { titulo: string; items: string[] };
    propia: { titulo: string; items: { nombre: string; detalle: string }[] };
  };
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  /** El enlace al repositorio solo se muestra cuando `publico` es true. */
  repositorio: { url: string; publico: boolean };
}

export interface GrupoCredenciales {
  /** Dominio que agrupa las credenciales en la portada. */
  area: string;
  emisor: string;
  /** Con `plegada: true` la credencial queda dentro de «Ver N más». */
  credenciales: { nombre: string; emitida?: string; vence?: string; url: string; plegada?: boolean }[];
}

export const sitio = {
  /** Origen y subruta de GitHub Pages. Con dominio propio: cambiar `origen` y dejar `base` en '/'. */
  origen: 'https://ctapj-dev.github.io',
  base: '/portafolio-web',
  titulo: 'Carlos Tapia | Ciberseguridad, SOC y automatización',
  descripcion:
    'Proyectos, laboratorios y automatizaciones de ciberseguridad de Carlos Tapia, analista SOC N1 especialista en Darktrace: acceso privilegiado (PAM), respuesta a incidentes, Python y Azure.',
};

export const perfil = {
  nombre: 'Carlos Tapia',
  usuario: 'ctapj-dev',
  rol: 'Analista de Ciberseguridad SOC N1',
  especialidad: 'Especialista en Darktrace',
  presentacion:
    'Monitoreo, investigo y respondo a incidentes con Darktrace. Aquí documento los proyectos, laboratorios y automatizaciones que construyo.',
  experiencia: {
    titulo: 'Operación SOC',
    periodo: '2 años de experiencia',
    principal: {
      titulo: 'Darktrace, mi especialidad',
      detalle:
        'Monitoreo continuo, investigación y respuesta con Threat Visualizer, Cyber AI Analyst y Darktrace Email.',
    },
    funciones: ['Triage de alertas y respuesta a incidentes', 'Gestión de tickets y alertas'],
    apoyo: 'IBM QRadar: reportes y apoyo operativo.',
  },
  formacion: [
    {
      titulo: 'Ingeniería en Informática y Ciberseguridad',
      detalle: 'Instituto Profesional Los Leones. Estudiante de término.',
    },
    { titulo: 'Técnico en Ciberseguridad', detalle: 'Titulado.' },
  ],
  /** Fechas en DD/MM/AAAA. `emitida` y `vence` son opcionales. */
  certificaciones: [
    {
      area: 'Seguridad ofensiva / Ethical hacking',
      emisor: 'INE Security',
      credenciales: [
        {
          nombre: 'eJPTv2',
          url: 'https://certs.ine.com/cdd2dea3-46b1-4a18-80aa-0f8f6d04481b#acc.1upFerYf',
        },
      ],
    },
    {
      area: 'Blue team / SOC',
      emisor: 'Darktrace',
      credenciales: [
        {
          nombre: 'Darktrace Threat Visualizer Security Practitioner',
          emitida: '19/08/2025',
          vence: '19/08/2028',
          url: 'https://www.credly.com/badges/588af973-b619-40eb-8049-c05681e3fd70/',
        },
        {
          nombre: 'Darktrace Cyber Analyst Professional',
          emitida: '13/10/2025',
          vence: '13/10/2028',
          url: 'https://www.credly.com/badges/df75757b-d48d-4675-88a7-c3b6bfcfb948/',
        },
        {
          nombre: 'Darktrace Email Practitioner',
          emitida: '23/04/2026',
          vence: '23/04/2029',
          url: 'https://www.credly.com/badges/55573fb8-b88f-4739-87b7-9d065b888fff/',
        },
      ],
    },
    {
      area: 'Redes y fundamentos de seguridad',
      emisor: 'Cisco Networking Academy',
      credenciales: [
        {
          nombre: 'Introduction to IoT',
          emitida: '10/08/2026',
          url: 'https://www.credly.com/badges/dd6e489d-99c2-47f9-a0c3-feb962d811c1/',
          plegada: true,
        },
        {
          nombre: 'Cyber Threat Management',
          emitida: '29/07/2026',
          url: 'https://www.credly.com/badges/7751ec96-5cf3-43d7-ba4d-8608ddb900e0/',
        },
        {
          nombre: 'Cybersecurity Essentials',
          emitida: '19/06/2024',
          url: 'https://www.credly.com/badges/4098691b-4d63-4121-a58f-f663f1342932/',
          plegada: true,
        },
        {
          nombre: 'CCNA: Enterprise Networking, Security, and Automation',
          emitida: '13/12/2023',
          url: 'https://www.credly.com/badges/8c79e1ad-a539-4540-8e9d-a18dd6510d8f/',
        },
        {
          nombre: 'Network Security',
          emitida: '21/10/2023',
          url: 'https://www.credly.com/badges/075454dd-e31b-470d-b014-1562771968c6/',
          plegada: true,
        },
        {
          nombre: 'CCNA: Switching, Routing, and Wireless Essentials',
          emitida: '21/10/2023',
          url: 'https://www.credly.com/badges/a082bca5-5085-4f8d-850b-7e10658ba54b/',
        },
        {
          nombre: 'CCNA: Introduction to Networks',
          emitida: '22/06/2023',
          url: 'https://www.credly.com/badges/be46ee66-3d65-423d-81e8-cf40a25e051e/',
        },
      ],
    },
  ] as GrupoCredenciales[],
};

export const enlaces = {
  github: 'https://github.com/ctapj-dev',
  /** URL completa del perfil. Si se deja vacío, el enlace no aparece en el sitio. */
  linkedin: 'https://www.linkedin.com/in/ctapia-cybersec',
};

/** Enlaces externos con URL definida, en orden de aparición. */
export const enlacesVisibles = [
  { nombre: 'GitHub', url: enlaces.github },
  { nombre: 'LinkedIn', url: enlaces.linkedin },
].filter(({ url }) => url);

export const proyectos: Proyecto[] = [
  {
    slug: 'clavecero',
    nombre: 'ClaveCero',
    tipo: 'Proyecto',
    estado: 'En desarrollo',
    resumen:
      'Capa de automatización en Python sobre JumpServer Community: cambia las contraseñas tras cada uso, revoca los accesos vencidos y conserva la evidencia.',
    nota: 'Proyecto de título en desarrollo. Es una prueba de concepto de laboratorio, no un producto en producción.',
    rol: 'Arquitectura PAM, infraestructura en Azure y desarrollo Python/API, en un equipo de tres personas.',
    stack: ['JumpServer Community', 'Python', 'Microsoft Azure', 'Cloudflare Tunnel', 'Docker', 'SQLite', 'FastAPI', 'systemd'],
    diagrama: 'rotacion',
    imagen: {
      archivo: 'clavecero-panel.webp',
      ancho: 2240,
      alto: 2516,
      alt: 'Panel de ClaveCero con el servicio saludable, una sesión activa, un acceso temporal revocado, la actividad reciente, la última rotación y el estado de la retención.',
      pie: 'Panel operacional de ClaveCero, con datos de ejemplo.',
    },
    capas: {
      titulo: 'Instalar JumpServer Community entrega un bastión. La automatización que lo rodea es desarrollo propio.',
      base: {
        titulo: 'Incluido en JumpServer Community',
        items: [
          'Acceso web a servidores, sin VPN',
          'Doble factor (MFA)',
          'Bóveda e inyección de credenciales',
          'Grabación y auditoría de sesiones',
          'Filtro de comandos',
        ],
      },
      propia: {
        titulo: 'Ingeniería propia: Python y systemd',
        items: [
          {
            nombre: 'Rotación automática tras la sesión',
            detalle:
              'Cambia la contraseña en el servidor y en la bóveda mediante la API. Si la bóveda no acepta el cambio, intenta restaurar la anterior en el servidor. JumpServer reserva la rotación automática para su edición Enterprise.',
          },
          {
            nombre: 'Coordinación de sesiones simultáneas',
            detalle:
              'Lleva el estado de cada sesión en SQLite y autoriza una sola rotación cuando no queda nadie conectado. Tras un reinicio, retoma lo que quedó a medias.',
          },
          {
            nombre: 'Cumplimiento de accesos temporales (JIT)',
            detalle:
              'Detecta permisos vencidos, pide cerrar sus sesiones, comprueba el cierre y recién entonces revoca. Cada paso queda registrado.',
          },
          {
            nombre: 'Retención anual de grabaciones',
            detalle:
              'JumpServer Community ya graba las sesiones. Esta capa busca automatizar su conservación por 12 meses: las copia a Azure Blob Storage con huella SHA-256 y un manifiesto por ejecución. El temporizador diario está preparado y pendiente de activación.',
          },
          {
            nombre: 'Panel operacional con heartbeat',
            detalle:
              'Muestra sesiones, rotaciones, accesos vencidos y retención en modo de solo lectura. Avisa si el servicio deja de dar señal por más de 60 segundos.',
          },
          {
            nombre: 'Pruebas automatizadas',
            detalle:
              '17 pruebas cubren la coordinación, el acceso temporal y el ciclo del servicio, incluidos fallos y reinicios simulados.',
          },
        ],
      },
    },
    secciones: [
      {
        titulo: 'El problema',
        parrafos: [
          'En una pyme es común que varias personas compartan la misma contraseña de administrador. Cuando alguien deja el equipo o su computador se infecta, nadie sabe con certeza quién conoce esa clave ni qué se hizo con ella.',
          'Las soluciones comerciales de gestión de accesos privilegiados (PAM) resuelven esto, pero su costo deja fuera a las empresas pequeñas. ClaveCero explora hasta dónde se puede llegar con software libre y automatización propia.',
        ],
      },
      {
        titulo: 'Arquitectura',
        parrafos: [
          'El operador entra desde el navegador, sin cliente VPN, y se autentica con doble factor. JumpServer Community abre la sesión contra el servidor e inyecta la credencial, de modo que el operador nunca la ve. Cloudflare Tunnel publica el portal mediante una conexión saliente.',
          'Los servidores de destino están en una subred privada, sin IP pública, y solo aceptan conexiones desde el bastión.',
        ],
      },
      {
        titulo: 'Decisiones de diseño',
        lista: [
          'De OCI a Azure: el diseño comenzó en Oracle Cloud, pero la ampliación de la cuenta quedó bloqueada y ponía en riesgo el calendario. El laboratorio se construyó en Microsoft Azure con la misma separación en dos subredes.',
          'Rotar al último cierre y no al primero: cambiar la clave apenas sale un operador puede interrumpir a otro que sigue trabajando.',
          'Hora de término fija: un permiso vence a la hora acordada aunque el operador haya entrado tarde, para que nadie extienda su acceso sin autorización.',
          'Ante la duda, no dar por hecho: si JumpServer no confirma el cierre de una sesión, el permiso no se marca como revocado; queda registrado el fallo y se reintenta.',
          'Tareas separadas: un error al rotar una contraseña no impide revisar los accesos vencidos en el mismo ciclo.',
        ],
      },
      {
        titulo: 'Validado en laboratorio',
        lista: [
          'Dos operadores simultáneos sobre la misma cuenta produjeron una única rotación tras el último cierre, completada en 0,66 segundos.',
          'Una sesión con permiso vencido se cortó y la reconexión fue denegada.',
          'Los servicios volvieron a operar solos después de reiniciar la máquina.',
          'El panel detectó la detención del servicio y volvió a marcarlo como saludable al restaurarlo.',
          'Una grabación archivada se recuperó con el mismo hash y se pudo reproducir.',
        ],
      },
      {
        titulo: 'Pendiente',
        lista: [
          'Probar en el laboratorio las fallas en medio de una rotación, hoy cubiertas solo con pruebas simuladas.',
          'Validar el acceso a escritorios Windows (RDP) y a bases de datos.',
          'Restaurar el bastión desde un respaldo y medir cuánto tarda.',
        ],
      },
    ],
    repositorio: { url: 'https://github.com/ctapj-dev/proyecto-titulo-clavecero', publico: false },
  },
  {
    slug: 'generador-tickets-soc',
    nombre: 'Generador de tickets SOC para Darktrace',
    tipo: 'Automatización',
    estado: 'En uso',
    resumen:
      'Herramienta personal que convierte un recorte de alerta de Darktrace en un ticket listo para revisar, sin quitarle al analista la última palabra.',
    nota: 'Hecha a medida para mi flujo de trabajo diario en el SOC. No es un producto genérico ni comercial. Los ejemplos de esta página usan datos ficticios.',
    rol: 'Diseño y desarrollo.',
    stack: ['Gemini', 'Google Apps Script', 'Google Docs', 'Gmail', 'JSON', 'Darktrace'],
    diagrama: 'ticket',
    secciones: [
      {
        titulo: 'El problema',
        parrafos: [
          'Documentar una alerta toma tiempo: hay que copiar datos desde Darktrace, traducir la descripción técnica, dar formato, elegir destinatarios y adjuntar evidencia. En un turno con muchas alertas, ese trabajo repetitivo compite con el análisis y abre espacio a errores.',
        ],
      },
      {
        titulo: 'Cómo funciona',
        parrafos: [
          'El analista pega el recorte de la alerta en Gemini, que extrae los datos, traduce la descripción y neutraliza direcciones y dominios para que no se puedan abrir por accidente. La salida es un JSON con estructura fija.',
          'Google Apps Script toma ese JSON y arma el ticket en Google Docs. Desde un panel lateral, el analista elige el cliente, marca las evidencias que corresponden, pega sus capturas y escribe su recomendación.',
        ],
      },
      {
        titulo: 'Decisiones de diseño',
        lista: [
          'La IA extrae y traduce; no investiga ni concluye. El análisis lo escribe una persona.',
          'Un dato ausente queda marcado como pendiente. La herramienta no lo deduce ni lo inventa.',
          'Un catálogo local de 23 modelos de alerta frecuentes mantiene los textos consistentes. Los modelos fuera del catálogo se traducen en el momento.',
          'Los destinatarios viven en la configuración del script y no pasan por la IA.',
        ],
      },
      {
        titulo: 'Controles antes de enviar',
        lista: [
          'La herramienta solo crea borradores en Gmail. Nunca envía correos.',
          'El borrador se bloquea si falta el cliente, una captura o cualquier campo marcado como pendiente.',
          'Los registros de tráfico en bruto se rechazan: la entrada debe ser una alerta ya revisada.',
        ],
      },
    ],
    repositorio: { url: 'https://github.com/ctapj-dev/generador-ticket-soc-darktrace', publico: false },
  },
];

/** Textos de los diagramas. */
export const diagramas = {
  rotacion: {
    titulo: 'La contraseña cambia una sola vez, al cerrar la última sesión',
    filas: { a: 'Operador A', b: 'Operador B', clave: 'Contraseña' },
    sesion: 'Sesión activa',
    actual: 'Clave actual',
    nueva: 'Nueva',
    primerCierre: 'Cierra A: espera',
    ultimoCierre: 'Cierra B: rota',
  },
  ticket: {
    titulo: 'Del recorte al ticket, con datos ficticios',
    pasos: [
      {
        nombre: 'Recorte de Darktrace',
        texto: 'Device / Network Scan\n100042  Sat Dec 19  20:04:21\nFrom Source IP 192.0.2.24',
      },
      {
        nombre: 'JSON estructurado',
        texto: '"modelo": "Device / Network Scan",\n"alerta_id": "100042",\n"origen": { "ip": "192.0.2[.]24" }',
      },
    ],
    ticket: {
      nombre: 'Ticket para revisar',
      alerta: 'Escaneo de red/dispositivo',
      campos: [
        ['Alerta', '100042'],
        ['Fecha', '19 de diciembre, 20:04'],
        ['Origen', '192.0.2[.]24'],
      ],
      pendiente: 'Recomendación del analista: pendiente',
    },
  },
};

/** Textos de la interfaz. */
export const interfaz = {
  saltar: 'Saltar al contenido',
  navegacion: 'Navegación principal',
  inicio: 'Inicio',
  proyectos: 'Proyectos',
  perfil: 'Perfil',
  formacion: 'Formación',
  certificaciones: 'Certificaciones',
  credenciales: 'Cada nombre abre su credencial verificable en otra pestaña.',
  emitida: 'Emitida',
  vence: 'Vence',
  verMas: (n: number) => `Ver ${n} más`,
  verCaso: 'Leer el caso',
  rol: 'Mi rol',
  stack: 'Tecnologías',
  estado: 'Estado',
  repositorio: 'Repositorio',
  repositorioPrivado: 'Privado',
  verRepositorio: 'Ver en GitHub',
  siguiente: 'Siguiente caso',
  noEncontrada: 'Esta página no existe',
  noEncontradaDetalle: 'El enlace puede haber cambiado. Los proyectos están en la portada.',
  volver: 'Ir a la portada',
};
