<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Fundamentos del estudio de métodos
        
      .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img01.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            .col-lg-2.mb-3.col-4.col-md-3
              img.wid15(src='@/assets/curso/temas/t1/img0.svg', alt='')
            .col-lg-12
              p El estudio de métodos es una técnica sistemática orientada a registrar y examinar críticamente la forma en que se ejecuta una actividad, con el propósito de establecer procedimientos más eficaces, seguros y coherentes con las condiciones reales de producción. Su aplicación permite comprender la relación existente entre las operaciones, los recursos, los desplazamientos, la manipulación de materiales y las decisiones técnicas que determinan la ejecución del trabajo.
              p En la producción de prendas, un método comprende la secuencia de acciones mediante la cual se transforma una pieza, un subconjunto o una prenda completa. No se limita al movimiento realizado frente a una máquina; también incluye el abastecimiento, la disposición de materiales, la preparación del equipo, la ubicación de herramientas, la inspección, la transferencia y el tratamiento de las unidades en proceso. Por consiguiente, una modificación aislada puede alterar la continuidad de las operaciones anteriores o posteriores.

      p Kanawaty (1996), en su obra publicada por la Oficina Internacional del Trabajo, presenta el estudio de métodos como un procedimiento sistemático de registro y examen crítico de las actividades, orientado a introducir mejoras. Este procedimiento comprende la selección del trabajo, el registro de los hechos, su examen crítico y el establecimiento de un método mejorado.

      .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-6
          img(src='@/assets/curso/temas/t1/img02.png', alt='')
        .col-lg-9
          .row.justify-content-center.align-items-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img03.svg', alt='')
            .col-lg-7
              .row.mb-0.p-4
                .col-lg-12
                  h4 Principio técnico
                  p El estudio de métodos no comienza con una solución predeterminada. Primero delimita el trabajo, registra lo que ocurre y examina las razones que sustentan cada actividad. La propuesta de mejora se formula después de comprender el método existente.
          p El método debe analizarse como parte de un sistema de trabajo conformado por personas, equipos, materiales, información, espacio y condiciones ambientales. La ISO 6385:2016 plantea que el diseño o rediseño de estos sistemas debe equilibrar los requerimientos humanos, técnicos, sociales y organizacionales, considerando simultáneamente el bienestar, la seguridad, la eficacia y la eficiencia (Organización Internacional de Normalización [ISO], 2016a).

      separador
      #t_1_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.1  Objetivos y alcance

      p El objetivo central del estudio de métodos consiste en establecer una forma técnicamente adecuada de ejecutar el trabajo. La mejora puede derivarse de eliminar actividades innecesarias, reorganizar la secuencia, reducir manipulaciones, simplificar movimientos, acercar materiales, adecuar herramientas o facilitar la coordinación entre puestos. No obstante, una reducción aparente del recorrido o del número de acciones no constituye por sí misma una mejora; la alternativa debe conservar las especificaciones del producto, las condiciones de seguridad y la estabilidad del proceso.

      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 1.
        span Objetivos técnicos del estudio de métodos

      .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
        table.text-izq
          thead
            tr
              th.bg4.w-25 Objetivo
              th.bg4 Aplicación en la producción de prendas
              th.bg4 Resultado esperado
          tbody
            tr
              td #[b Eliminar actividades innecesarias]
              td Identificar búsquedas, verificaciones duplicadas, esperas evitables y manipulaciones que no transforman ni protegen el producto.
              td Disminución de acciones que no aportan al resultado requerido.
            tr
              td #[b Simplificar el trabajo]
              td Reducir la complejidad de la manipulación, la preparación o la transferencia sin alterar las especificaciones técnicas.
              td Método más claro, reproducible y fácil de ejecutar.
            tr
              td #[b Organizar la secuencia]
              td Revisar el orden de las operaciones y la relación entre preparación, ensamble, verificación y transferencia.
              td Continuidad lógica entre las actividades.
            tr
              td #[b Mejorar el aprovechamiento de recursos]
              td Relacionar cada operación con la máquina, el aditamento, la herramienta y el material requeridos.
              td Uso coherente de los recursos disponibles.
            tr
              td #[b Reducir desplazamientos]
              td Examinar recorridos de piezas, paquetes, herramientas e insumos dentro del puesto o entre operaciones.
              td Menor manipulación y traslado innecesario.
            tr
              td #[b Favorecer la calidad]
              td Incorporar condiciones que faciliten la ejecución uniforme y la detección oportuna de desviaciones.
              td Disminución de errores asociados con el método.
            tr
              td #[b Proteger la integridad de las personas]
              td Considerar posturas, alcances, repetición, esfuerzo, visibilidad y condiciones del entorno.
              td Método compatible con principios de seguridad y ergonomía.
            tr
              td #[b Facilitar la normalización]
              td Definir una secuencia comprensible y verificable para una operación determinada.
              td Base técnica para documentar y controlar el procedimiento.

      .titulo-seccion.mb-4(data-aos="zoom-in-left")
        .col-lg-12
          span Delimitación del alcance

      p Antes de realizar observaciones debe definirse qué parte del trabajo será estudiada. Un alcance excesivamente amplio puede producir registros dispersos y conclusiones difíciles de comprobar; uno demasiado reducido puede trasladar el problema a otra operación sin mejorar el resultado general.
      p La delimitación puede comprender diferentes niveles:

      .fondo01.mb-4.p-4(data-aos="zoom-in-left")
        .row.justify-content-center.align-items-center
          .col-lg-11
            SlyderF(columnas="col-lg-6 col-xl-4")
              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/1.svg' alt='')
                h4.text-center Proceso
                p.text-center Conjunto de etapas relacionadas, como preparación, corte, ensamble o terminación.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/2.svg' alt='')
                h4.text-center Secuencia
                p.text-center Grupo ordenado de operaciones que produce un subconjunto o una prenda.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/3.svg' alt='')
                h4.text-center Operación
                p.text-center Transformación específica realizada con un propósito definido.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/4.svg' alt='')
                h4.text-center Puesto de trabajo
                p.text-center Espacio en el que interactúan la persona, los materiales, la máquina, las herramientas y los dispositivos.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/5.svg' alt='')
                h4.text-center Actividad
                p.text-center Acción de preparación, transformación, inspección, transporte, espera o almacenamiento temporal incluida en el método.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/6.svg' alt='')
                h4.text-center Movimiento
                p.text-center Acción corporal específica requerida para alcanzar, tomar, posicionar, accionar o liberar un elemento.


      .row.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-left")
        .col-lg-9
          .titulo-sexto.color-acento-contenido(data-aos='fade-right')
            h5 Tabla 2.
            span Elementos para delimitar el estudio de métodos

          .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
            table.text-izq
              thead
                tr
                  th.bg4.w-25 Elemento
                  th.bg4 Pregunta de delimitación
                  th.bg4 Ejemplo de definición
              tbody
                tr
                  td #[b Inicio]
                  td ¿En qué momento comienza el trabajo observado?
                  td Comienza con la recepción del paquete identificado en el puesto.
                tr
                  td #[b Finalización]
                  td ¿Qué condición determina que la operación terminó?
                  td Comienza con la recepción del paquete identificado en el puesto.
                tr
                  td #[b Producto]
                  td ¿Qué referencia, talla, material o versión será analizada?
                  td Comienza con la recepción del paquete identificado en el puesto.
                tr
                  td #[b Operación]
                  td ¿Qué transformación será objeto de estudio?
                  td Comienza con la recepción del paquete identificado en el puesto.
                tr
                  td #[b Recursos]
                  td ¿Qué máquina, aditamento, herramienta y puesto se incluyen?
                  td Máquina plana de una aguja, guía de margen, plantilla y mesa auxiliar.
                tr
                  td #[b Condiciones]
                  td ¿Bajo qué organización, cantidad y forma de abastecimiento se realizará la observación?
                  td Paquetes de veinte unidades abastecidos desde el puesto anterior.
                tr
                  td #[b Exclusiones]
                  td ¿Qué actividades no forman parte del análisis?
                  td No se incluyen el corte de piezas ni la inspección final de la prenda.
                tr
                  td #[b Periodo]
                  td ¿Cuándo se realizará la observación?
                  td Durante la producción regular de la referencia seleccionada.

      .titulo-seccion.mb-4(data-aos="zoom-in-left")
        .col-lg-12
          span Criterios para seleccionar el trabajo

      .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-9
          img(src='@/assets/curso/temas/t1/img04.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t1/img05.svg', alt='')
            .col-lg-10
              p No todas las operaciones requieren ser estudiadas al mismo tiempo. La selección debe apoyarse en evidencias que permitan reconocer dónde existe una oportunidad técnica relevante. Entre los criterios pueden considerarse la frecuencia de ejecución, la cantidad procesada, las acumulaciones, los recorridos, las dificultades de manipulación, los reprocesos, la variabilidad del método, los cambios de producto y las condiciones ergonómicas.
          p Una operación frecuente puede justificar el estudio porque una modificación pequeña se repite numerosas veces durante la producción. También puede priorizarse una actividad de baja frecuencia cuando presenta riesgo, deteriora materiales, genera defectos costosos o interrumpe una secuencia crítica.

      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 3.
        span Criterios para seleccionar una actividad objeto de estudio

      .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
        table.text-izq
          thead
            tr
              th.bg4.w-25 Objetivo
              th.bg4 Evidencia que debe revisarse
              th.bg4 Razón para priorizar el estudio
          tbody
            tr
              td #[b Repetición elevada]
              td Cantidad de ciclos realizados durante el turno o la orden.
              td Una mejora limitada por ciclo puede acumular un efecto significativo.
            tr
              td #[b Acumulación de unidades]
              td Cantidad de producto en proceso situado antes o después de la operación.
              td Puede indicar diferencias de ritmo, interrupciones o dificultades de transferencia.
            tr
              td #[b Recorridos innecesarios]
              td Distancias, cambios de ubicación y desplazamientos para obtener materiales o herramientas.
              td Incrementan la manipulación sin transformar el producto.
            tr
              td #[b Variación en la ejecución]
              td Diferencias observadas entre ciclos o entre puestos que realizan la misma operación.
              td Dificultan la normalización y pueden generar resultados inconsistentes.
            tr
              td #[b Defectos o reprocesos]
              td Registros de no conformidades, devoluciones e intervenciones adicionales.
              td Pueden relacionarse con la secuencia, la preparación o la forma de manipulación.
            tr
              td #[b Cambio técnico]
              td Incorporación de una referencia, material, máquina, guía o aditamento.
              td Exige verificar la compatibilidad del método con las nuevas condiciones.
            tr
              td #[b Exigencia física]
              td Posturas sostenidas, alcances frecuentes, esfuerzo o repetición concentrada.
              td Requiere revisar la relación entre el puesto, la tarea y las capacidades humanas.
            tr
              td #[b Interrupciones frecuentes]
              td Novedades por abastecimiento, ajustes, faltantes o búsqueda de información.
              td Afectan la continuidad y evidencian debilidades en la organización del trabajo.


      .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
        .h5 Criterio de selección
        p.mb-0 La operación seleccionada debe presentar una necesidad demostrable de revisión y un alcance que permita observarla, documentarla y analizarla. La elección no debe fundamentarse únicamente en percepciones individuales o en la facilidad de acceso al puesto.

      p El estudio de métodos no sustituye la definición técnica del producto. La ficha técnica, la muestra aprobada, la secuencia operacional y los parámetros de calidad continúan siendo referentes obligatorios. Una alternativa que reduzca manipulaciones, pero modifique la construcción, la medida o la apariencia especificada, no puede reconocerse como mejora sin la correspondiente aprobación técnica.

      separador
      #t_1_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.2  Seleccionar, registrar, examinar y establecer

      p Las etapas de selección, registro, examen y establecimiento conforman la base analítica del estudio de métodos. Aunque se desarrollan de manera secuencial, pueden requerir ajustes y retroalimentación durante el proceso. Durante el examen puede identificarse que el límite inicial fue insuficiente; en ese caso, corresponde ampliar el registro antes de formular una alternativa.


      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 4.
        span Etapas iniciales del estudio de métodos

      .row.tabla4-imagen.mb-4(data-aos="zoom-in-left")
        .col-lg-4.contenedor-imagen.d-none.d-lg-block
          img(src='@/assets/curso/temas/t1/img06.png' alt='')

        .col-lg-8
          .tabla-a.color-primario
            table.text-izq
              thead
                tr
                  th.bg4.w-25 Etapa
                  th.bg4 Propósito
                  th.bg4 Resultado técnico
              tbody
                tr
                  td #[b Seleccionar]
                  td Determinar el trabajo que será estudiado y definir sus límites.
                  td Objeto de estudio identificado y alcance delimitado.
                tr
                  td #[b Registrar]
                  td Obtener los hechos relevantes del método existente mediante observación y fuentes documentales.
                  td Descripción verificable de la forma actual de ejecución.
                tr
                  td #[b Examinar]
                  td Cuestionar sistemáticamente el propósito, el lugar, la secuencia, la persona y los medios utilizados.
                  td Actividades justificadas, cuestionadas o susceptibles de modificación.
                tr
                  td #[b Establecer]
                  td Cuestionar sistemáticamente el propósito, el lugar, la secuencia, la persona y los medios utilizados.
                  td Propuesta de método mejorado pendiente de evaluación, definición e implantación.


      .bgslyder.p-4.mb-4(data-aos="zoom-in-left")
        SlyderA(tipo="b")
          .row.justify-content-center
            .col-lg-7.mb-4.mb-md-0
              h4 Seleccionar
              p Seleccionar implica decidir qué trabajo será analizado, por qué requiere revisión y hasta dónde llegará la observación. La formulación debe especificar la operación, el producto, los recursos, las condiciones y los límites de inicio y finalización. Expresiones generales como “mejorar la confección” o “optimizar la línea” no proporcionan un objeto de estudio verificable.

              p Una selección técnicamente formulada podría expresarse así:

              h4 Operación seleccionada

              p Analizar el método utilizado para preparar y montar bolsillos de parche en delanteros de camisa, desde la recepción de las piezas dobladas hasta su ubicación en el contenedor de salida, empleando la referencia, la máquina y los aditamentos autorizados.

              p Esta formulación permite reconocer qué se observará y cuáles actividades quedan fuera del análisis. También facilita relacionar los hallazgos con una versión concreta del producto, en lugar de formular conclusiones generales a partir de referencias con construcciones diferentes.

              p La selección debe considerar la posibilidad real de intervenir el método. Si la dificultad proviene de una especificación obligatoria, de una restricción técnica no modificable o de una operación ejecutada por un proveedor externo, el alcance y las decisiones posibles serán diferentes.    
            .col-lg-4.col-10.col-md-6
              img(src='@/assets/curso/temas/t1/img07.png', alt='')
          .row.justify-content-center
            .col-lg-7.mb-4.mb-md-0
              h4 Registrar
              p Registrar consiste en documentar cómo se realiza actualmente el trabajo. La observación debe concentrarse en hechos: qué se hace, en qué orden, con qué medios, dónde se ubican los elementos, cómo se transfieren las piezas y qué interrupciones se presentan. El registro constituye la base del examen posterior y no debe confundirse con una interpretación anticipada.

              p Los datos pueden proceder de:
              p.mb-0 • Observación directa del trabajo.
              p.mb-0 • Ficha técnica y secuencia operacional.
              p.mb-0 • Distribución del puesto y ubicación de los recursos.
              p.mb-0 • Registros de producción, calidad y novedades.
              p.mb-0 • Instrucciones de operación de máquinas o dispositivos.
              p.mb-3 • Consulta con quienes ejecutan, coordinan o supervisan la actividad.
              p Las anotaciones deben diferenciar la condición observada de la explicación proporcionada. Por ejemplo, “el contenedor se encuentra a 1,5 metros del punto de costura” corresponde a un hecho verificable; “el contenedor está mal ubicado” constituye una valoración que debe sustentarse mediante el examen del recorrido y de las alternativas disponibles.
             
            .col-lg-4.col-10.col-md-6
              img(src='@/assets/curso/temas/t1/img08.png', alt='')


      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 5.
        span Ejemplo de registro descriptivo de una operación de confección

      .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
        table.text-izq
          thead
            tr
              th.bg4 Secuencia
              th.bg4 Hecho observado
              th.bg4 Recurso relacionado
              th.bg4 Dato complementario
          tbody
            tr
              td.text-center #[b 1]
              td Se recibe un paquete de veinte piezas identificadas.
              td Contenedor de entrada y formato de trazabilidad.
              td El paquete procede de la operación de preparación.
            tr
              td.text-center #[b 2]
              td Se retira la primera pieza y se verifica su orientación.
              td Pieza preparada y muestra física.
              td La posición se comprueba antes de llevarla a la máquina.
            tr
              td.text-center #[b 3]
              td Se toma la plantilla desde una mesa lateral.
              td Plantilla de ubicación.
              td La plantilla se devuelve después de cada unidad.
            tr
              td.text-center #[b 4]
              td Se posiciona la pieza mediante las marcas técnicas.
              td Plantilla, marcas y superficie de apoyo.
              td Se realizan ajustes manuales antes de iniciar la costura.
            tr
              td.text-center #[b 5]
              td Se ejecuta la costura de montaje.
              td Máquina plana y guía de margen.
              td La pieza se gira para completar el contorno.
            tr
              td.text-center #[b 6]
              td Se verifica visualmente la costura.
              td Muestra aprobada y criterio de calidad.
              td Las unidades con desviación se separan para revisión.
            tr
              td.text-center #[b 7]
              td Se deposita la unidad en el contenedor de salida.
              td Contenedor de transferencia.
              td El contenedor se encuentra detrás del puesto.

      p El registro no debe alterarse para que coincida con la secuencia prevista en un documento. Si la ejecución observada difiere del método documentado, ambas condiciones deben conservarse para el análisis: una representa la especificación y la otra evidencia la práctica real.

      .titulo-seccion.mb-4(data-aos="zoom-in-left")
        .col-lg-12
          span Examinar

      .row.justify-content-center.align-items-center.mb-3
        .col-lg-12
          img(src='@/assets/curso/temas/t1/img09.png', alt='')
      p Examinar significa cuestionar de manera ordenada cada hecho registrado. El análisis busca establecer por qué existe una actividad, dónde debe realizarse, cuándo conviene ejecutarla, quién debe asumirla y cómo puede desarrollarse. Esta revisión evita que las propuestas se limiten a acelerar movimientos sin examinar su necesidad.


      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 6.
        span Preguntas para el examen crítico del método

      .row.tabla6-imagen.mb-4(data-aos="zoom-in-left")
        .col-lg-8
          .tabla-a.color-primario
            table.text-izq
              thead
                tr
                  th.bg4.w-25 Factor
                  th.bg4 Pregunta inicial
                  th.bg4 Preguntas de profundización
              tbody
                tr
                  td #[b Propósito]
                  td ¿Qué se hace?
                  td ¿Por qué se hace? ¿Es necesario? ¿Puede eliminarse o integrarse con otra actividad?
                tr
                  td #[b Lugar]
                  td ¿Dónde se realiza?
                  td ¿Por qué se ejecuta allí? ¿Otro punto reduciría recorridos o facilitaría el flujo?
                tr
                  td #[b Secuencia]
                  td ¿Cuándo se realiza?
                  td ¿Por qué se ejecuta en ese momento? ¿Puede anticiparse, combinarse o reorganizarse?
                tr
                  td #[b Responsabilidad]
                  td ¿Quién lo realiza?
                  td ¿La asignación corresponde con los conocimientos, recursos y límites del puesto?
                tr
                  td #[b Medios]
                  td ¿Cómo se realiza?
                  td ¿Por qué se ejecuta en ese momento? ¿Puede anticiparse, combinarse o reorganizarse?
                tr
                  td #[b Condiciones]
                  td ¿Bajo qué circunstancias se ejecuta?
                  td ¿Existen restricciones de material, seguridad, calidad, espacio o información?

        .col-lg-4.contenedor-imagen.d-none.d-lg-block
          img(src='@/assets/curso/temas/t1/img10.png' alt='')

      p El interrogatorio se aplica a cada actividad y no únicamente a las operaciones de costura. Una inspección puede ser necesaria, pero su ubicación quizá genere devoluciones tardías; un traslado puede ser inevitable, aunque su distancia pueda reducirse; una plantilla puede mejorar la precisión, pero su ubicación puede obligar a realizar alcances frecuentes.

      .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-5.p-0
          img(src='@/assets/curso/temas/t1/img11.png', alt='')
        .col-lg-9
          .row.justify-content-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img11.svg', alt='')
            .col-lg-7.p-lg-5.p-4
              h4 Orden del examen
              p Primero se cuestiona la necesidad de la actividad. Después se revisan el lugar, la secuencia, la responsabilidad y los medios. Simplificar una actividad innecesaria conserva una acción que podría eliminarse.
          p El examen debe preservar la relación con la calidad. Si se propone combinar la preparación con el ensamble, debe verificarse que la modificación no dificulte la orientación de las piezas, la conservación de los márgenes ni el control de las marcas. De igual forma, reducir una inspección solo resulta admisible cuando existen condiciones que aseguren la conformidad en el punto de ejecución.

      .titulo-seccion.mb-4(data-aos="zoom-in-left")
        .col-lg-12
          span Establecer

      .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-9
          img(src='@/assets/curso/temas/t1/img12.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t1/img13.svg', alt='')
            .col-lg-10
              p Establecer consiste en formular un método alternativo con base en los hechos registrados y examinados. La propuesta debe responder a las causas identificadas y no limitarse a una descripción general como “organizar mejor el puesto”. Debe precisar qué actividad se elimina, combina, reorganiza o simplifica; cuál será la nueva secuencia; dónde se ubicarán los recursos, y qué condiciones deben mantenerse.
          p Para el ejemplo anterior, el examen podría determinar que la plantilla y el contenedor obligan a realizar alcances y giros repetidos. Una alternativa inicial consistiría en ubicar la plantilla dentro del área de alcance inmediato, disponer el contenedor de salida en el sentido natural de transferencia y mantener separadas las zonas de entrada y salida. La propuesta debe comprobarse mediante pruebas que permitan verificar la estabilidad del puesto, la conservación de la identificación de los paquetes, las condiciones de seguridad, la calidad del producto y la continuidad con la operación siguiente.

      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 7.
        span Estructura básica para formular un método alternativo

      .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
        table.text-izq
          thead
            tr
              th.bg4.w-25 Elemento
              th.bg4 Método registrado
              th.bg4 Alternativa establecida
              th.bg4 Condición que debe conservarse
          tbody
            tr
              td #[b Abastecimiento]
              td El paquete se ubica en una superficie lateral distante.
              td El paquete se dispone en una zona diferenciada dentro del alcance funcional.
              td Debe mantenerse la identificación de referencia, talla y cantidad.
            tr
              td #[b Plantilla]
              td Se toma y devuelve desde una mesa auxiliar en cada ciclo.
              td Se instala un soporte cercano para conservarla disponible sin interferir con la costura.
              td La plantilla debe permanecer protegida y corresponder con la versión vigente.
            tr
              td #[b Transferencia]
              td La unidad terminada se deposita detrás del puesto.
              td El contenedor se ubica en el sentido de salida del material.
              td Debe evitarse la mezcla con unidades pendientes o retenidas.
            tr
              td #[b Verificación]
              td La revisión se realiza después de retirar completamente la pieza.
              td Se instala un soporte cercano para conservarla disponible sin interferir con la costura.
              td Deben conservarse todos los criterios de aceptación.
            tr
              td #[b Secuencia]
              td Se alternan búsquedas, posicionamiento, costura y transferencia.
              td Se organiza una secuencia continua con entrada, preparación, ensamble, verificación y salida.
              td No debe modificarse la construcción aprobada del producto.

      p La participación de quienes intervienen en la operación aporta información sobre dificultades, variaciones y restricciones que pueden no resultar evidentes durante una observación breve. Sin embargo, las propuestas deben contrastarse con los requisitos técnicos y no adoptarse únicamente porque reflejen una práctica habitual.

      p El método establecido en esta etapa constituye una alternativa técnicamente formulada, no un procedimiento implantado. Antes de reemplazar el método vigente deben evaluarse sus resultados, documentarse la secuencia aprobada, preparar los recursos y definir los mecanismos de implementación y control. Esta distinción evita introducir cambios sin comprobar su efecto sobre la calidad, la seguridad, el flujo y la estabilidad del proceso.


























  </template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
