<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Estandarización del método

    .bloque-texto-g.bloque-texto-g--inverso.bg8.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(data-aos="zoom-in-left")(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t4/img01.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La estandarización establece la forma aprobada de ejecutar una operación bajo condiciones técnicas definidas. Su finalidad es reducir variaciones injustificadas, facilitar la coordinación entre puestos y conservar la correspondencia entre el método, la ficha técnica, los recursos y los criterios de calidad.

          br
          br
          | Un método estandarizado no debe confundirse con una secuencia rígida e inmodificable. Representa la mejor alternativa conocida y validada para unas condiciones determinadas. Cuando cambian el producto, el material, la máquina, el aditamento o la organización del trabajo, corresponde revisar su vigencia y documentar cualquier modificación autorizada.

    p(data-aos="zoom-in-left") La estandarización requiere evaluar alternativas, seleccionar una propuesta viable, comprobarla en condiciones controladas y convertirla en información comprensible para quienes intervienen en su ejecución, supervisión y actualización. Kanawaty (1996) señala que el método mejorado debe evaluarse, definirse con claridad, implantarse y mantenerse bajo control para evitar el retorno a prácticas anteriores no autorizadas.

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
      .h4 Principio de estandarización
      p.mb-0 Un método adquiere condición de estándar cuando ha sido evaluado, aprobado, documentado y comunicado. Una práctica habitual no constituye por sí misma un método estandarizado.
    separador
    #t_4_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.1  Evaluación de alternativas

    p La evaluación compara las opciones formuladas durante el estudio de métodos. Cada alternativa debe analizarse frente a los mismos criterios y bajo condiciones equivalentes. Seleccionar una alternativa únicamente por su aparente rapidez puede afectar la calidad, incrementar los tiempos de preparación, disminuir la flexibilidad o trasladar actividades y demoras a otros puestos de trabajo.
    p La comparación debe partir de los requisitos obligatorios. Una alternativa que no cumple la ficha técnica, compromete la seguridad o no resulta compatible con el material debe descartarse antes de analizar sus posibles beneficios económicos.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Criterios de evaluación

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-9
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 24.
          span Criterios para evaluar alternativas de método

        .tabla-a.color-primario.mb-0
          table
            thead
              tr
                th.bg4.text-izq.w-25 Criterio
                th.bg4.text-izq Aspectos por verificar
            tbody
              tr
                td.text-izq #[b Conformidad técnica]
                td.text-izq El resultado debe cumplir construcción, medidas, costuras, puntadas, tolerancias y apariencia especificadas.
              tr
                td.text-izq #[b Calidad del proceso]
                td.text-izq El método debe facilitar una ejecución uniforme y permitir la detección oportuna de desviaciones.
              tr
                td.text-izq #[b Seguridad]
                td.text-izq La alternativa debe conservar resguardos, controles y condiciones seguras de operación.
              tr
                td.text-izq #[b Ergonomía]
                td.text-izq Debe examinar posturas, alcances, esfuerzos, repetición, visibilidad y organización del puesto.
              tr
                td.text-izq #[b Manipulación]
                td.text-izq Debe reducir búsquedas, giros, reposicionamientos y transferencias innecesarias.
              tr
                td.text-izq #[b Flujo]
                td.text-izq Debe conservar la continuidad con las operaciones anteriores y posteriores.
              tr
                td.text-izq #[b Flexibilidad]
                td.text-izq Debe responder a las referencias, tallas, materiales y volúmenes previstos.
              tr
                td.text-izq #[b Recursos]
                td.text-izq Debe considerar maquinaria, aditamentos, herramientas, espacio, soporte y personal técnico requeridos.
              tr
                td.text-izq #[b Preparación]
                td.text-izq Debe establecer los ajustes, cambios, programación y alistamiento necesarios.
              tr
                td.text-izq #[b Viabilidad]
                td.text-izq Debe poder implementarse con los recursos y condiciones disponibles o proyectados.
              tr
                td.text-izq #[b Trazabilidad]
                td.text-izq Debe permitir identificar la versión del método, los recursos utilizados y los cambios autorizados.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Filtros de decisión

    p La evaluación puede organizarse en tres niveles. El primero verifica requisitos obligatorios; el segundo compara el desempeño técnico, y el tercero examina la viabilidad de implementación.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 25.
      span Niveles para evaluar una alternativa de método

    .row.justify-content-center.align-items-stretch.mb-5(data-aos="zoom-in-left")
      .col-lg-8.d-flex.mb-4
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq Nivel
                th.bg4.text-izq Propósito
                th.bg4.text-izq Decisión
            tbody
              tr
                td.text-izq #[b Requisitos obligatorios]
                td.text-izq Verificar conformidad del producto, seguridad y compatibilidad técnica.
                td.text-izq La alternativa se descarta cuando incumple un requisito que no puede corregirse.
              tr
                td.text-izq #[b Desempeño del método]
                td.text-izq Comparar manipulación, calidad, flujo, estabilidad y utilización de recursos.
                td.text-izq La alternativa continúa cuando demuestra ventajas verificables.
              tr
                td.text-izq #[b Viabilidad de implementación]
                td.text-izq Examinar inversión, disponibilidad, preparación, mantenimiento y gestión del cambio.
                td.text-izq La alternativa se aprueba, ajusta o aplaza según las condiciones reales.

      .col-lg-4.col-10.col-md-6.d-flex(data-aos="zoom-in-left")
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t4/img02.png', alt='').w-100.h-100.objet-fit-cover

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Matriz de comparación ponderada

    p Cuando existen varias alternativas técnicamente viables, puede utilizarse una matriz ponderada. Cada criterio recibe un peso de acuerdo con su importancia y cada opción se valora mediante una escala definida.
    
    .titulo-sexto.color-acento-contenido(data-aos='fade-right').mb-3
      h5 Figura 1.
      span Fórmula para el cálculo de la suma ponderada de los valores evaluados
    
    .row.justify-content-center.mb-3
      .col-lg-6.mb-3 
        img(src='@/assets/curso/temas/t4/fig1.svg', alt='')
      .col-lg-6
        .cajon.color-acento-contenido.p-4
          p Donde:
          ul.lista-ul--color.mb-4
            li
              i.fas •
              | #[b Pa] corresponde al puntaje ponderado de la alternativa \(a\).
            li
              i.fas •
              | #[b Wi] representa el peso asignado al criterio \(i\).
            li
              i.fas •
              | #[b Vai] indica la valoración de la alternativa \(a\) frente al criterio \(i\).
            li
              i.fas •
              | #[b n] corresponde al número de criterios evaluados.

    p La suma de los pesos debe ser igual a 1 o al 100 %. La escala requiere una definición previa; por ejemplo, 1 puede representar una condición muy desfavorable y 5 una condición altamente favorable.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 26.
      span Evaluación ponderada de alternativas de método

    .row.justify-content-center.align-items-stretch.mb-4(data-aos="zoom-in-left")
      .col-lg-8.d-flex.mb-4
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq Criterio
                th.bg4.text-izq Peso
                th.bg4.text-izq Método existente
                th.bg4.text-izq Guía y plantilla
                th.bg4.text-izq Equipo programable
            tbody
              tr
                td.text-izq #[b Calidad del resultado]
                td.text-izq 0,30
                td.text-izq 3
                td.text-izq 4
                td.text-izq 5
              tr
                td.text-izq #[b Reducción de manipulación]
                td.text-izq 0,20
                td.text-izq 2
                td.text-izq 4
                td.text-izq 5
              tr
                td.text-izq #[b Seguridad y ergonomía]
                td.text-izq 0,20
                td.text-izq 2
                td.text-izq 4
                td.text-izq 4
              tr
                td.text-izq #[b Flexibilidad]
                td.text-izq 0,15
                td.text-izq 4
                td.text-izq 5
                td.text-izq 2
              tr
                td.text-izq #[b Viabilidad técnica]
                td.text-izq 0,10
                td.text-izq 5
                td.text-izq 4
                td.text-izq 3
              tr
                td.text-izq #[b Facilidad de implementación]
                td.text-izq 0,05
                td.text-izq 5
                td.text-izq 4
                td.text-izq 2
              tr
                td.text-izq #[b Puntaje ponderado]
                td.text-izq #[b 1,00]
                td.text-izq #[b 3,05]
                td.text-izq #[b 4,15]
                td.text-izq #[b 4,00]

      .col-lg-4.col-10.col-md-6.d-flex(data-aos="zoom-in-left")
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t4/img03.png', alt='').w-100.h-100.objet-fit-cover

    p El puntaje orienta la comparación, pero no reemplaza la decisión técnica. Una diferencia numérica pequeña puede resultar insuficiente para justificar una inversión o un cambio. También deben revisarse los supuestos, la sensibilidad de la ponderación y la calidad de la evidencia utilizada.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-6
          img(src='@/assets/curso/temas/t4/img04.png', alt='')
        .col-lg-9
          .row.justify-content-center.align-items-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img05.svg', alt='')
            .col-lg-7
              .row.mb-0.p-2
                .col-lg-12
                  ul.lista-ul
                    li.mb-0
                      i.fas
                      | #[b A.] Referencia y versión técnica utilizadas.
                    li.mb-0
                      i.fas
                      | #[b B.] Cantidad procesada.
                    li.mb-0
                      i.fas
                      | #[b C.] Máquina, herramienta, guía o dispositivo empleado.
                    li.mb-0
                      i.fas
                      | #[b D.] Configuración y ajustes aplicados.
                    li.mb-0
                      i.fas
                      | #[b E.] Secuencia ejecutada.
                    li.mb-0
                      i.fas
                      | #[b F.] Resultados de calidad.
                    li.mb-0
                      i.fas
                      | #[b G.] Dificultades de manipulación.
                    li.mb-0
                      i.fas
                      | #[b H.] Interrupciones o ajustes requeridos.
                    li.mb-0
                      i.fas
                      | #[b I.] Observaciones de quienes participaron.
                    li.mb-0
                      i.fas
                      | #[b J.] Decisión y acciones pendientes.
          p Una prueba favorable no debe generalizarse automáticamente a todas las referencias. La validez se limita a las condiciones comprobadas. Cuando cambian la geometría, el material o la configuración de la operación, puede ser necesario efectuar una nueva validación.

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
      h4 Decisión sustentada
      p La alternativa seleccionada debe demostrar que cumple los requisitos técnicos y que ofrece una mejora verificable respecto del método de comparación. La preferencia individual o la disponibilidad inmediata de un equipo no constituye evidencia suficiente.

    separador
    #t_4_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.2  Propuesta del método mejorado

    p La propuesta del método mejorado establece la forma de ejecutar la operación una vez analizadas y evaluadas las alternativas. Por tanto, debe presentar una secuencia completa, clara y aplicable, que precise las acciones y condiciones necesarias para evitar interpretaciones individuales.
    p La redacción debe precisar el resultado esperado y las condiciones necesarias para alcanzarlo. Expresiones generales como “trabajar con cuidado” o “realizar correctamente” no indican qué debe hacerse ni cómo se comprobará el cumplimiento.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-8
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 27.
          span Elementos de una propuesta de método mejorado

        .tabla-a.color-primario.mb-3
          table
            thead
              tr
                th.bg4.text-izq.w-25 Elemento
                th.bg4.text-izq Contenido requerido
            tbody
              tr
                td.text-izq #[b Contenido requerido]
                td.text-izq Debe indicar proceso, operación, producto, referencia y versión técnica.
              tr
                td.text-izq #[b Propósito]
                td.text-izq Debe definir el resultado que se busca obtener.
              tr
                td.text-izq #[b Alcance]
                td.text-izq Debe precisar el punto de inicio, la finalización y las exclusiones.
              tr
                td.text-izq #[b Entradas]
                td.text-izq Debe identificar piezas, materiales, información y condiciones previas.
              tr
                td.text-izq #[b Preparación]
                td.text-izq Debe establecer alistamiento, ajustes y comprobaciones anteriores a la ejecución.
              tr
                td.text-izq #[b Secuencia]
                td.text-izq Debe describir las tareas y subtareas en el orden aprobado.
              tr
                td.text-izq #[b Puntos de control]
                td.text-izq Debe ubicar verificaciones técnicas durante y después de la ejecución.
              tr
                td.text-izq #[b Salida]
                td.text-izq Debe definir la condición de la unidad entregada al proceso siguiente.
              tr
                td.text-izq #[b Novedades]
                td.text-izq Debe indicar cómo tratar desviaciones, faltantes, daños o interrupciones.
              tr
                td.text-izq #[b Responsabilidades]
                td.text-izq Debe identificar funciones de ejecución, verificación, aprobación y actualización.
              tr
                td.text-izq #[b Evidencias]
                td.text-izq Debe relacionar formatos y registros asociados con el método.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Formulación de la secuencia

    p La secuencia debe redactarse mediante acciones observables y en el orden en que deben ejecutarse. Cada paso debe indicar, cuando corresponda, el objeto manipulado, el recurso utilizado y la condición que determina su terminación.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 28.
      span Ejemplo de formulación de una secuencia mejorada

    .row.justify-content-center.align-items-stretch.mb-4(data-aos="zoom-in-left")
      .col-lg-4.col-8.col-md-6.d-flex.mb-4
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t4/img06.png', alt='').w-100.h-100.objet-fit-cover

      .col-lg-8.d-flex
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq.w-25 Paso
                th.bg4.text-izq Acción definida
                th.bg4.text-izq Condición de cumplimiento
            tbody
              tr
                td.text-izq #[b 1]
                td.text-izq Recibir el paquete e identificar referencia, talla y cantidad.
                td.text-izq La información del paquete coincide con la orden y la ficha técnica vigentes.
              tr
                td.text-izq #[b 2]
                td.text-izq Ubicar las piezas en el contenedor de entrada conforme con su orientación.
                td.text-izq Las piezas quedan disponibles sin mezclas ni giros posteriores.
              tr
                td.text-izq #[b 3]
                td.text-izq Comprobar la instalación de la guía y la configuración de la máquina.
                td.text-izq El recurso corresponde con la operación y se encuentra autorizado para su uso.
              tr
                td.text-izq #[b 4]
                td.text-izq Tomar y posicionar las piezas utilizando las marcas y la plantilla aprobada.
                td.text-izq Las piezas quedan alineadas sin pliegues ni desplazamientos.
              tr
                td.text-izq #[b 5]
                td.text-izq Ejecutar la costura según el recorrido y los parámetros definidos.
                td.text-izq La unión cumple margen, configuración y remates especificados.
              tr
                td.text-izq #[b 6]
                td.text-izq Verificar los puntos críticos antes de transferir la unidad.
                td.text-izq La pieza cumple los criterios establecidos o se separa para revisión.
              tr
                td.text-izq #[b 7]
                td.text-izq Depositar la unidad conforme en el contenedor de salida.
                td.text-izq La pieza conserva su identificación y queda disponible para la operación siguiente.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Comparación entre el método existente y la propuesta

    p La propuesta debe mostrar qué cambia y cuál evidencia justifica la modificación. Esta comparación facilita la aprobación y evita que se incorporen cambios no analizados.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 29.
      span Comparación técnica del método

    .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
      table
        thead
          tr
            th.bg4.text-izq.w-25 Elemento
            th.bg4.text-izq Método existente
            th.bg4.text-izq Método propuesto
            th.bg4.text-izq Justificación
        tbody
          tr
            td.text-izq #[b Abastecimiento]
            td.text-izq El paquete se ubica detrás del puesto.
            td.text-izq El contenedor de entrada se dispone lateralmente y dentro del área funcional.
            td.text-izq Reduce giros y diferencia las unidades pendientes.
          tr
            td.text-izq #[b Plantilla]
            td.text-izq Se almacena en una mesa auxiliar.
            td.text-izq Se instala un soporte cercano y definido.
            td.text-izq Disminuye búsquedas y conserva la plantilla disponible.
          tr
            td.text-izq #[b Posicionamiento]
            td.text-izq Requiere varios reajustes antes de coser.
            td.text-izq Se orientan las piezas desde el abastecimiento y se utiliza un referente fijo.
            td.text-izq Facilita la alineación inicial.
          tr
            td.text-izq #[b Verificación]
            td.text-izq Se realiza después de depositar la unidad.
            td.text-izq Se efectúa antes de transferirla.
            td.text-izq Evita devoluciones y mezcla de unidades retenidas.
          tr
            td.text-izq #[b Transferencia]
            td.text-izq La salida cruza la zona de entrada.
            td.text-izq Se separan físicamente entrada y salida.
            td.text-izq Favorece el flujo y la trazabilidad.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Aprobación del método

    p La aprobación debe corresponder con las responsabilidades establecidas por la organización. Según la operación, pueden intervenir producción, calidad, ingeniería, mantenimiento, seguridad y responsables técnicos del producto.
    p La aprobación debe confirmar que:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-6
          img(src='@/assets/curso/temas/t4/img07.png', alt='')
        .col-lg-9
          .row.justify-content-center.align-items-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img08.svg', alt='')
            .col-lg-7
              .row.mb-0.p-2
                .col-lg-12
                  ul.lista-ul
                    li.mb-0.d-flex
                      i.fas
                      | #[b A.]  La propuesta corresponde con la versión vigente del producto.
                    li.mb-0.d-flex
                      i.fas
                      | #[b B.]  Los recursos se encuentran disponibles y correctamente configurados.
                    li.mb-0.d-flex
                      i.fas
                      | #[b C.]  Las pruebas demuestran conformidad técnica.
                    li.mb-0.d-flex
                      i.fas
                      | #[b D.]  No se introducen condiciones de riesgo no controladas.
                    li.mb-0.d-flex
                      i.fas
                      | #[b E.]  El método puede comunicarse y reproducirse.
                    li.mb-0.d-flex
                      i.fas
                      | #[b F.]  Las responsabilidades se encuentran definidas.
                    li.mb-0.d-flex
                      i.fas
                      | #[b G.] La documentación está preparada para su publicación.
                    li.mb-0.d-flex
                      i.fas
                      | #[b H.] El método anterior recibirá el tratamiento documental correspondiente.
                
          p Una propuesta todavía sometida a prueba debe identificarse como provisional. Presentarla como estándar antes de completar la validación puede generar versiones paralelas y resultados inconsistentes.

    separador
    #t_4_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.3  Formatos y gestión documental

    p(data-aos="zoom-in-left") La gestión documental asegura que el método aprobado pueda consultarse, ejecutarse y actualizarse de manera controlada. No consiste únicamente en archivar un formato; comprende la creación, identificación, revisión, aprobación, distribución, protección, recuperación y disposición de la información.
    p ISO 10013:2021 orienta el desarrollo y mantenimiento de la información documentada necesaria para respaldar la operación eficaz de los procesos. La norma reconoce que la documentación puede adoptar soportes físicos o digitales y debe adaptarse a las necesidades, complejidad y contexto de cada organización (ISO, 2021).

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Tipos de documentos y registros

    p Un documento indica qué debe hacerse o proporciona información para la ejecución. Un registro evidencia lo que se realizó y los resultados obtenidos. La diferencia determina la forma de controlar cada elemento.
    
    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-8
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 30.
          span Documentos y registros asociados con la estandarización

        .tabla-a.color-primario.mb-0
          table
            thead
              tr
                th.bg4.text-izq Tipo
                th.bg4.text-izq Finalidad
                th.bg4.text-izq Ejemplo
            tbody
              tr
                td.text-izq #[b Ficha del método]
                td.text-izq Describe la secuencia aprobada, los recursos y las condiciones de ejecución.
                td.text-izq Ficha de método para montaje de bolsillo.
              tr
                td.text-izq #[b Instrucción de trabajo]
                td.text-izq Explica de forma detallada una actividad que requiere orientación específica.
                td.text-izq Instrucción para instalar y verificar una guía.
              tr
                td.text-izq #[b Diagrama]
                td.text-izq Representa el flujo, las actividades, el recorrido o los movimientos.
                td.text-izq Cursograma analítico del método aprobado.
              tr
                td.text-izq #[b Especificación]
                td.text-izq Define requisitos técnicos que deben cumplirse.
                td.text-izq Parámetros de costura y criterios de aceptación.
              tr
                td.text-izq #[b Formato]
                td.text-izq Proporciona una estructura para capturar información.
                td.text-izq Formato de prueba y evaluación del método.
              tr
                td.text-izq #[b Registro de validación]
                td.text-izq Evidencia los resultados obtenidos durante la comprobación.
                td.text-izq Registro de unidades procesadas y hallazgos de calidad.
              tr
                td.text-izq #[b Registro de aprobación]
                td.text-izq Demuestra la autorización del método y su fecha de vigencia.
                td.text-izq Acta o control de aprobación técnica.
              tr
                td.text-izq #[b Registro de cambio]
                td.text-izq Conserva la solicitud, justificación y decisión sobre una modificación.
                td.text-izq Historial de actualización de la secuencia.
              tr
                td.text-izq #[b Registro de comunicación]
                td.text-izq Evidencia que el método fue presentado a las funciones relacionadas.
                td.text-izq Control de socialización o formación.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Tipos de documentos y registros

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-8
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 31.
          span Campos mínimos de una ficha de método

        .tabla-a.color-primario.mb-0
          table
            thead
              tr
                th.bg4.text-izq.w-25 Campo
                th.bg4.text-izq Contenido
            tbody
              tr
                td.text-izq #[b Código]
                td.text-izq Identifica el documento dentro del sistema establecido.
              tr
                td.text-izq #[b Nombre]
                td.text-izq Indica de manera precisa la operación o el método documentado.
              tr
                td.text-izq #[b Producto o familia]
                td.text-izq Delimita las referencias a las que resulta aplicable.
              tr
                td.text-izq #[b Versión]
                td.text-izq Permite reconocer la actualización vigente.
              tr
                td.text-izq #[b Fecha de vigencia]
                td.text-izq Establece desde cuándo debe utilizarse el documento.
              tr
                td.text-izq #[b Objetivo]
                td.text-izq Define el resultado que debe alcanzar el método.
              tr
                td.text-izq #[b Alcance]
                td.text-izq Delimita inicio, finalización y exclusiones.
              tr
                td.text-izq #[b Entradas]
                td.text-izq Relaciona piezas, materiales e información requeridos.
              tr
                td.text-izq #[b Recursos]
                td.text-izq Identifica máquinas, equipos, herramientas, guías y dispositivos.
              tr
                td.text-izq #[b Preparación]
                td.text-izq Describe alistamiento, configuración y verificaciones previas.
              tr
                td.text-izq #[b Secuencia]
                td.text-izq Presenta las tareas y subtareas en el orden aprobado.
              tr
                td.text-izq #[b Criterios de calidad]
                td.text-izq Establece puntos de control y condiciones de aceptación.
              tr
                td.text-izq #[b Novedades]
                td.text-izq Indica el tratamiento de desviaciones e interrupciones.
              tr
                td.text-izq #[b Responsabilidades]
                td.text-izq Identifica funciones de ejecución, control y autorización.
              tr
                td.text-izq #[b Aprobación]
                td.text-izq Registra responsables y fechas de revisión y autorización.
              tr
                td.text-izq #[b Historial de cambios]
                td.text-izq Describe las modificaciones realizadas entre versiones.
              tr
                td.text-izq #[b Documentos relacionados]
                td.text-izq Vincula ficha técnica, secuencia, formatos y registros aplicables.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Control de versiones

    p Toda modificación debe generar trazabilidad. El número o código de versión, la fecha, la descripción del cambio y la aprobación permiten reconocer cuál documento se encuentra vigente y por qué fue actualizado.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 32.
      span Ejemplo de historial de cambios

    .tabla-a.color-primario.mb-3(data-aos="zoom-in-left")
      table
        thead
          tr
            th.bg4.text-izq Versión
            th.bg4.text-izq Fecha
            th.bg4.text-izq Modificación
            th.bg4.text-izq Justificación
            th.bg4.text-izq Aprobación
        tbody
          tr
            td.text-izq #[b 01]
            td.text-izq 15 de octubre de 2026.
            td.text-izq Emisión inicial del método.
            td.text-izq Resultado de la evaluación y validación técnica.
            td.text-izq Responsable autorizado.
          tr
            td.text-izq #[b 02]
            td.text-izq 27 de octubre de 2026.
            td.text-izq Cambio de guía y ajuste de la secuencia de posicionamiento.
            td.text-izq Incorporación de una ayuda de trabajo validada.
            td.text-izq Responsable autorizado.

    p La versión sustituida debe retirarse de los puntos de uso o identificarse claramente como obsoleta cuando exista una razón para conservarla. El archivo histórico no debe permitir que una copia anterior se utilice por error como instrucción vigente.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Ciclo de gestión documental

    p La información documentada del método debe gestionarse mediante un ciclo que garantice su elaboración, revisión, aprobación, publicación, utilización, actualización y conservación:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t4/img09.png', alt='').w-100

      .col-lg-9
        .row.justify-content-center.align-items-stretch.mb-3.bg3.g-0
          .col-lg-3.d-flex.p-0
            figure.w-100.h-100.mb-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img10.svg', alt='')

          .col-lg-9.d-flex.align-items-center
            .p-2.w-100
              ul.lista-ul
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b A. Elaborar:] documentar la propuesta mediante la estructura autorizada.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b B. Revisar:] comprobar coherencia técnica, claridad y correspondencia documental.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b C. Aprobar:] autorizar el método y su fecha de vigencia.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b D. Publicar:] disponer la versión vigente en los puntos de consulta.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b E. Comunicar:] informar el cambio a las funciones relacionadas.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b F. Utilizar:] aplicar el método bajo las condiciones documentadas.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b G. Verificar:] comprobar que la ejecución corresponde con la versión aprobada.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b H. Actualizar:] modificar el documento cuando exista una necesidad sustentada.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b I. Retirar:] eliminar del uso las versiones reemplazadas.
                li.mb-0.d-flex
                  i.fas
                  p.mb-0 #[b J. Conservar:] mantener los registros según los requisitos establecidos.

        p ISO 15489-1:2016 establece principios para crear, capturar y gestionar registros con sus metadatos, responsabilidades y controles, independientemente del soporte utilizado. Esto permite conservar evidencia íntegra y trazable de las decisiones y modificaciones efectuadas (ISO, 2016b).

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Gestión de documentos digitales

    p Los documentos digitales deben protegerse frente a modificaciones no autorizadas, pérdida, duplicidad y uso de versiones anteriores. El sistema debe definir permisos, ubicación oficial, nomenclatura, respaldo, recuperación y conservación.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 33.
      span Controles para la documentación digital del método

    .row.justify-content-center.align-items-stretch.mb-3(data-aos="zoom-in-left")
      .col-lg-7.d-flex.mb-3
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq.w-25 Control
                th.bg4.text-izq Aplicación
            tbody
              tr
                td.text-izq #[b Repositorio oficial]
                td.text-izq Establece una ubicación reconocida para las versiones vigentes.
              tr
                td.text-izq #[b Permisos de acceso]
                td.text-izq Diferencia consulta, edición, revisión y aprobación.
              tr
                td.text-izq #[b Identificación]
                td.text-izq Mantiene código, nombre, versión y fecha en el documento y sus metadatos.
              tr
                td.text-izq #[b Protección]
                td.text-izq Evita modificaciones no autorizadas de los archivos aprobados.
              tr
                td.text-izq #[b Respaldo]
                td.text-izq Permite recuperar la información ante pérdida o daño.
              tr
                td.text-izq #[b Historial]
                td.text-izq Conserva evidencia de cambios, responsables y fechas.
              tr
                td.text-izq #[b Distribución]
                td.text-izq Garantiza que los puntos de uso accedan a la versión vigente.
              tr
                td.text-izq #[b Obsolescencia]
                td.text-izq Impide utilizar copias sustituidas como instrucciones activas.
              tr
                td.text-izq #[b Conservación]
                td.text-izq Mantiene los registros durante el periodo definido.
              tr
                td.text-izq #[b Recuperación]
                td.text-izq Facilita localizar documentos y evidencias cuando sean requeridos.

      .col-lg-5.col-8.col-md-6.d-flex(data-aos="zoom-in-left")
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t4/img11.png', alt='').w-100.h-100.objet-fit-cover

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
      h4 Control documental
      p La disponibilidad de un archivo no garantiza que su contenido esté vigente. Todo método debe consultarse desde la fuente oficial y conservar identificación, versión, aprobación y fecha de aplicación.

    p La estandarización se consolida cuando la alternativa evaluada se formaliza como un método aprobado, comprensible y sujeto a controles que garantizan su aplicación, seguimiento y actualización. La documentación permite reproducir la operación bajo condiciones definidas, verificar su aplicación y actualizarla cuando aparezcan cambios técnicos o nuevas oportunidades de mejora. De esta manera, el estándar funciona como referencia para la ejecución y como punto de partida para posteriores revisiones del trabajo.






















































</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
<style lang="sass"></style>
