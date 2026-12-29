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
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  /** El enlace al repositorio solo se muestra cuando `publico` es true. */
  repositorio: { url: string; publico: boolean };
}

export const sitio = {
  /** Origen y subruta de GitHub Pages. Con dominio propio: cambiar `origen` y dejar `base` en '/'. */
  origen: 'https://ctapj-dev.github.io',
  base: '/portafolio-web',
  titulo: 'Carlos Tapia | Ciberseguridad, SOC y automatización',
  descripcion:
    'Proyectos, laboratorios y automatizaciones de ciberseguridad de Carlos Tapia, analista SOC N1: acceso privilegiado (PAM), Darktrace, Python y Azure.',
};

export const perfil = {
  nombre: 'Carlos Tapia',
  usuario: 'ctapj-dev',
  rol: 'Analista de Ciberseguridad SOC N1',
  presentacion:
    'Trabajo en monitoreo y respuesta a incidentes. Aquí documento los proyectos, laboratorios y automatizaciones que construyo.',
  experiencia: {
    titulo: 'Operación SOC',
    periodo: '2 años de experiencia',
    funciones: [
      'Monitoreo continuo SIEM/XDR con Darktrace e IBM QRadar',
      'Triage de alertas',
      'Respuesta a incidentes',
      'Gestión de tickets y alertas',
    ],
  },
  formacion: [
    {
      titulo: 'Ingeniería en Informática y Ciberseguridad',
      detalle: 'Instituto Profesional Los Leones. Estudiante de término.',
    },
    { titulo: 'Técnico en Ciberseguridad', detalle: 'Titulado.' },
  ],
  certificaciones: [
    { emisor: 'INE Security', nombres: ['eJPTv2'] },
    {
      emisor: 'Darktrace',
      nombres: ['Threat Visualizer Essentials', 'Cyber Analyst', 'Email'],
    },
    { emisor: 'Cisco', nombres: ['Cyber Threat Management', 'Introduction to IoT'] },
  ],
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
      'Bastión de acceso privilegiado para pymes, sin VPN, que cambia la contraseña del servidor cuando se cierra la última sesión.',
    nota: 'Proyecto de título en desarrollo. Es una prueba de concepto de laboratorio, no un producto en producción.',
    rol: 'Arquitectura PAM, infraestructura en Azure y desarrollo Python/API, en un equipo de tres personas.',
    stack: ['JumpServer Community', 'Python', 'Microsoft Azure', 'Cloudflare Tunnel', 'Docker', 'SQLite', 'FastAPI', 'systemd'],
    diagrama: 'rotacion',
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
        titulo: 'Lo que agrega ClaveCero',
        parrafos: ['JumpServer Community guarda y usa credenciales, pero su rotación es manual. Un servicio en Python, conectado a su API, cubre esa parte:'],
        lista: [
          'Rotación coordinada: espera a que cierre la última sesión sobre la cuenta y recién entonces cambia la contraseña en el servidor y en la bóveda.',
          'Acceso temporal (JIT): cada permiso tiene una hora de término. Al llegar, el servicio verifica el cierre de la sesión, revoca el permiso y coordina la rotación.',
          'Panel local de solo lectura con sesiones, rotaciones y estado del servicio.',
          'Copia de las grabaciones de sesión en almacenamiento privado de Azure, con verificación de integridad SHA-256.',
        ],
      },
      {
        titulo: 'Decisiones de diseño',
        lista: [
          'De OCI a Azure: el diseño comenzó en Oracle Cloud, pero la ampliación de la cuenta quedó bloqueada y ponía en riesgo el calendario. El laboratorio se construyó en Microsoft Azure con la misma separación en dos subredes.',
          'Rotar al último cierre y no al primero: cambiar la clave apenas sale un operador puede interrumpir a otro que sigue trabajando.',
          'Hora de término fija: un permiso vence a la hora acordada aunque el operador haya entrado tarde, para que nadie extienda su acceso sin autorización.',
        ],
      },
      {
        titulo: 'Validado en laboratorio',
        lista: [
          'Dos operadores simultáneos sobre la misma cuenta produjeron una única rotación tras el último cierre, completada en 0,66 segundos.',
          'Una sesión con permiso vencido se cortó y la reconexión fue denegada.',
          'Los servicios volvieron a operar solos después de reiniciar la máquina.',
          'Una grabación archivada se recuperó con el mismo hash y se pudo reproducir.',
        ],
      },
      {
        titulo: 'Pendiente',
        lista: [
          'Probar fallas provocadas en medio de una rotación.',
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
      'Convierte un recorte de alerta de Darktrace en un ticket listo para revisar, sin quitarle al analista la última palabra.',
    nota: 'Herramienta personal de turno. Los ejemplos de esta página usan datos ficticios.',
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
    primerCierre: 'Cierra A: se espera',
    ultimoCierre: 'Cierra B: se rota',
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
