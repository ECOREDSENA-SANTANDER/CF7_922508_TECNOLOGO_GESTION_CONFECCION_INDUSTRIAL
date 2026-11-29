export default {
  global: {
    Name: 'Diseño y optimización de métodos de trabajo',
    Description:
      'El presente componente aborda el análisis técnico de los métodos de trabajo empleados en la producción de prendas, mediante el estudio de operaciones, tareas, movimientos, recursos tecnológicos y representaciones gráficas del proceso. Comprende la evaluación de alternativas, la formulación del método mejorado y su estandarización mediante formatos e información documentada.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Fundamentos del estudio de métodos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Objetivos y alcance',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Seleccionar, registrar, examinar y establecer',
            hash: 't_1_2',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Análisis del trabajo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Operaciones, tareas y subtareas',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Economía de movimientos',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Tecnología, maquinaria y equipos',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Representación técnica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Diagrama de flujo y proceso',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Diagrama de recorrido y bimanual',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Mapeo de procesos',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Estandarización del método',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Evaluación de alternativas',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Propuesta del método mejorado',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Formatos y gestión documental',
            hash: 't_4_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Actividad',
      significado:
        'conjunto de acciones relacionadas que se ejecutan para obtener un resultado específico dentro de un proceso productivo.',
    },
    {
      termino: 'Cursograma analítico',
      significado:
        'representación gráfica que registra, mediante símbolos normalizados, las operaciones, inspecciones, transportes, demoras y almacenamientos presentes en un proceso.',
    },
    {
      termino: 'Diagrama bimanual',
      significado:
        'representación sincronizada de los movimientos realizados por la mano izquierda y la mano derecha durante la ejecución de una tarea.',
    },
    {
      termino: 'Diagrama de flujo',
      significado:
        'representación secuencial de las actividades, decisiones y conexiones que conforman un procedimiento o proceso.',
    },
    {
      termino: 'Diagrama de recorrido',
      significado:
        'representación gráfica de los desplazamientos efectuados por personas, materiales o productos sobre el plano del área de trabajo.',
    },
    {
      termino: 'Economía de movimientos',
      significado:
        'aplicación de principios orientados a reducir esfuerzos, recorridos y acciones innecesarias durante la ejecución del trabajo.',
    },
    {
      termino: 'Estandarización',
      significado:
        'proceso mediante el cual se define y documenta una forma de trabajo establecida para asegurar su aplicación uniforme.',
    },
    {
      termino: 'Estudio de métodos',
      significado:
        'registro y examen sistemático de la forma en que se realiza un trabajo, con el propósito de establecer procedimientos más eficaces, seguros y técnicamente viables.',
    },
    {
      termino: 'Gestión documental',
      significado:
        'conjunto de controles aplicados a la creación, aprobación, distribución, actualización, conservación y disposición de documentos y registros.',
    },
    {
      termino: 'Mapa de procesos',
      significado:
        'representación de la interacción entre los procesos estratégicos, operativos y de apoyo que conforman una organización.',
    },
    {
      termino: 'Método de trabajo',
      significado:
        'secuencia definida de acciones, recursos y condiciones utilizadas para ejecutar una actividad productiva.',
    },
    {
      termino: 'Operación',
      significado:
        'etapa del proceso en la que se transforma, ensambla, prepara o modifica un material, una pieza o un producto.',
    },
    {
      termino: 'Subtarea',
      significado:
        'unidad específica de trabajo que forma parte de una tarea y puede analizarse mediante acciones o movimientos elementales.',
    },
    {
      termino: 'Tarea',
      significado:
        'conjunto organizado de acciones ejecutadas para alcanzar un resultado definido dentro de una operación.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad para identificar el origen, la secuencia, las modificaciones y el estado de la información asociada con un proceso o método de trabajo.',
    },
  ],
  referencias: [
    {
      referencia:
        'Jana, P. (2015). Sewing equipment and work aids [Equipos de costura y dispositivos auxiliares]. En R. Nayak & R. Padhye (Eds.), Garment manufacturing technology [Tecnología de fabricación de prendas] (pp. 275–315). Woodhead Publishing. doi:10.1016/B978-1-78242-232-7.00011-4.',
    },
    {
      referencia:
        'Kanawaty, G. (1996). Introducción al estudio del trabajo (4.ª ed. rev.). Oficina Internacional del Trabajo.',
    },
    {
      referencia:
        'Kawakami, T., & Sano, Y. (2017). Global manual for WISE: Work improvements in small enterprises [Manual global WISE: Mejoras del trabajo en pequeñas empresas]. Oficina Internacional del Trabajo.',
    },
    {
      referencia:
        'International Organization for Standardization. (1985). Information processing—Documentation symbols and conventions for data, program and system flowcharts, program network charts and system resources charts [Procesamiento de información: símbolos y convenciones para la documentación de diagramas de flujo de datos, programas y sistemas, diagramas de redes de programas y diagramas de recursos del sistema] (ISO Standard No. 5807:1985).',
    },
    {
      referencia:
        'International Organization for Standardization. (2010). Safety of machinery—General principles for design—Risk assessment and risk reduction [Seguridad de las máquinas: principios generales para el diseño, evaluación y reducción del riesgo] (ISO Standard No. 12100:2010).',
    },
    {
      referencia:
        'International Organization for Standardization. (2016a). Ergonomics principles in the design of work systems [Principios ergonómicos para el diseño de sistemas de trabajo] (ISO Standard No. 6385:2016).',
    },
    {
      referencia:
        'International Organization for Standardization. (2016b). Information and documentation—Records management—Part 1: Concepts and principles [Información y documentación: gestión de documentos. Parte 1: Conceptos y principios] (ISO Standard No. 15489-1:2016).',
    },
    {
      referencia:
        'International Organization for Standardization. (2021). Quality management systems—Guidance for documented information [Sistemas de gestión de la calidad: orientación para la información documentada] (ISO Standard No. 10013:2021).',
    },
    {
      referencia:
        'International Organization for Standardization. (2026). Quality management systems—Requirements [Sistemas de gestión de la calidad: requisitos] (ISO Standard No. 9001:2026).',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Paola Angélica Castro Salazar',
          cargo: 'Experta temática',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Erika Fernanda Mejía Pinzón',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Marcos Yamid Rubiano Avellaneda',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Leonardo Castellanos Rodríguez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Maria Alejandra Vera Briceño',
          cargo: 'Animadora y productora multimedia',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Paola Gelvez Manosalva',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Sandra Liliana Cristancho Cruz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
