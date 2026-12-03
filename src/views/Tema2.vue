<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Análisis del trabajo

    .bloque-texto-g.bg6.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/bg01.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El análisis del trabajo examina cómo se relacionan las operaciones, las tareas, los movimientos, los recursos y las condiciones técnicas que intervienen en la obtención de un resultado productivo. Su propósito no consiste únicamente en describir lo que ocurre, sino en reconocer la función de cada actividad, su ubicación dentro de la secuencia y su contribución a la transformación del producto.

          br
          br
          | En confección industrial, una operación aparentemente sencilla puede integrar preparación de piezas, orientación, posicionamiento, accionamiento de la máquina, control visual, retiro y transferencia. Si estas acciones se observan como un único bloque, resulta difícil identificar dónde se presentan manipulaciones repetidas, recorridos, correcciones o interrupciones. La descomposición facilita el examen del método sin separar artificialmente actividades que dependen unas de otras. 

    p El nivel de detalle debe responder al objetivo del estudio. Un análisis general permite reconocer la relación entre operaciones; uno más específico puede concentrarse en la manipulación de una pieza o en el empleo de un aditamento. Descomponer el trabajo más allá de lo necesario produce registros extensos que no siempre aportan información útil para la decisión técnica.

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
        .h5 Criterio de análisis
        p.mb-0 La descomposición del trabajo debe permitir comprender el método, localizar oportunidades de mejora y conservar la relación con el resultado productivo. No constituye una fragmentación arbitraria ni una medición anticipada del tiempo.

    separador
    #t_2_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 2.1  Operaciones, tareas y subtareas

    p La operación, la tarea y la subtarea representan niveles diferentes de descomposición. Aunque en la práctica pueden emplearse como expresiones equivalentes, distinguirlas permite establecer con mayor precisión qué se transforma, qué resultado se espera y cuáles acciones integran el método.

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t2/img02.png', alt='')
      .col-lg-9
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Una operación")
            p Corresponde a una parte delimitada del proceso en la que se produce una transformación, unión, preparación o verificación técnicamente reconocible. Puede ejecutarse en un puesto, una máquina o una estación y genera una salida que debe cumplir determinadas condiciones.
          .tarjeta.color-acento-botones--borde.p-4(titulo="La tarea")
            p Reúne las acciones necesarias para alcanzar un resultado específico dentro de la operación. Su delimitación debe permitir identificar un inicio, una finalidad y una condición de terminación. Una operación puede contener una o varias tareas, según su complejidad.
          .tarjeta.color-acento-botones--borde.p-4(titulo="La subtarea")
            p Constituye una unidad menor dentro de la tarea. Describe una acción o agrupación breve de acciones que puede examinarse para comprender la manipulación, el uso de herramientas, la secuencia o la interacción con el equipo.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 8.
      span Relación entre operación, tarea y subtarea

    .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
      table.text-izq
        thead
          tr
            th.bg4.w-25 Nivel
            th.bg4 Definición operativa
            th.bg4 Pregunta de análisis
            th.bg4 Ejemplo en confección
        tbody
          tr
            td #[b Operación]
            td Parte delimitada del proceso que produce una transformación o resultado técnico identificable.
            td ¿Qué resultado productivo se obtiene?
            td Montaje de bolsillo de parche sobre el delantero.
          tr
            td #[b Tarea]
            td Conjunto organizado de acciones necesarias para cumplir una finalidad dentro de la operación.
            td ¿Qué debe realizarse para obtener el resultado?
            td Posicionar el bolsillo conforme con las marcas técnicas.
          tr
            td #[b Subtarea]
            td Acción específica que integra una tarea y puede examinarse de manera diferenciada.
            td ¿Cómo se ejecuta cada parte de la tarea?
            td Tomar la plantilla, ubicarla sobre el delantero y comprobar la coincidencia de las marcas.
          tr
            td #[b Movimiento]
            td Acción corporal específica que permite alcanzar, tomar, trasladar, posicionar, accionar o liberar un elemento.
            td ¿Qué acción física permite ejecutar la subtarea?
            td Alcanzar la plantilla ubicada en la superficie lateral.

    img(src='@/assets/curso/temas/t2/podcast.png', alt='')(data-aos="zoom-in-left")
    .row.justify-content-center.g-0(data-aos="fade-right").mb-4
      .col-lg-12
        .tarjeta.clr--pink.p-4.rounded-0.h-100.color-primario
          .tarjeta.bg-white.p-4
            TarjetaAudio.color-acento-botones.mb-2.p-3(
            texto="Pódcast. Criterios para descomponer el trabajo"
            :audio="require_src('@/assets/curso/temas/t2/podcast.png')"
        )
            .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
            p.mb-0 Explore el pódcast y profundice en los “Criterios para descomponer el trabajo”, identificando cómo reconocer y organizar las tareas y subtareas de acuerdo con las acciones, los recursos y las condiciones técnicas que intervienen en cada proceso.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-9
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 9.
          span Ejemplo de descomposición de una operación de montaje

        .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
          table.text-izq
            thead
              tr
                th.bg4.w-25 Nivel
                th.bg4 Denominación
                th.bg4 Resultado o condición
            tbody
              tr
                td #[b Operación]
                td Montar bolsillo de parche.
                td Bolsillo fijado sobre el delantero según posición, margen y configuración aprobados.
              tr
                td #[b Tarea 1]
                td Recibir y verificar las piezas.
                td Delantero y bolsillo identificados y orientados correctamente.
              tr
                td #[b Subtarea 1.1]
                td Tomar el delantero del paquete.
                td Pieza separada sin alterar la identificación del conjunto.
              tr
                td #[b Subtarea 1.2]
                td Comprobar el derecho, la orientación y las marcas.
                td Pieza dispuesta en la dirección requerida para el montaje.
              tr
                td #[b Tarea 2]
                td Posicionar el bolsillo.
                td Bolsillo alineado con las marcas técnicas del delantero.
              tr
                td #[b Subtarea 2.1]
                td Tomar la plantilla de posicionamiento.
                td Dispositivo disponible para su utilización.
              tr
                td #[b Subtarea 2.2]
                td Ubicar la plantilla sobre el delantero.
                td Referente alineado con los puntos establecidos.
              tr
                td #[b Subtarea 2.3]
                td Posicionar el bolsillo.
                td Pieza situada sin pliegues ni desplazamientos.
              tr
                td #[b Tarea 3]
                td Ejecutar la costura.
                td Unión formada según margen, remate y recorrido requeridos.
              tr
                td #[b Subtarea 3.1]
                td Introducir el conjunto en la zona de costura.
                td Punto inicial ubicado bajo el prensatelas.
              tr
                td #[b Subtarea 3.2]
                td Accionar y guiar el material.
                td Costura desarrollada conforme con el contorno especificado.
              tr
                td #[b Subtarea 3.3]
                td Finalizar y retirar la pieza.
                td Hilos cortados y conjunto liberado de la máquina.
              tr
                td #[b Tarea 4]
                td Verificar y transferir.
                td Unidad revisada y dispuesta para la operación siguiente.
              tr
                td #[b Subtarea 4.1]
                td Comprobar posición y apariencia.
                td Cumplimiento inicial de los criterios visibles.
              tr
                td #[b Subtarea 4.2]
                td Depositar la unidad en el contenedor de salida.
                td Pieza transferida sin pérdida de identificación.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Matriz de análisis de la tarea

    p Después de descomponer la operación, cada tarea puede examinarse según su propósito, entrada, salida, recursos, condiciones y relación con las actividades anteriores y posteriores.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-8
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 10.
          span Campos para analizar una tarea productiva

        .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
          table.text-izq
            thead
              tr
                th.bg4.w-25 Campo
                th.bg4 Información requerida
            tbody
              tr
                td #[b Propósito]
                td Debe indicar qué función cumple la tarea dentro de la operación.
              tr
                td #[b Entrada]
                td Debe identificar la pieza, el material, la información o la condición recibida.
              tr
                td #[b Transformación]
                td Debe describir el cambio producido por la ejecución.
              tr
                td #[b Salida]
                td Debe precisar el resultado que se entrega a la tarea siguiente.
              tr
                td #[b Recursos]
                td Debe relacionar máquina, herramienta, guía, aditamento, plantilla e infraestructura utilizados.
              tr
                td #[b Método]
                td Debe describir la secuencia observada y los puntos de control.
              tr
                td #[b Calidad]
                td Debe identificar las especificaciones y los criterios de aceptación aplicables.
              tr
                td #[b Interacción]
                td Debe mostrar la relación entre la persona, los materiales, el equipo y el puesto.
              tr
                td #[b Novedades]
                td Debe registrar esperas, correcciones, devoluciones, búsquedas e interrupciones.
              tr
                td #[b Dependencias]
                td Debe indicar qué actividad anterior abastece la tarea y cuál recibe su resultado.

    p(data-aos="zoom-in-left") La descomposición no debe utilizarse para responsabilizar de manera aislada a quien ejecuta la operación. Una dificultad puede originarse en la preparación del material, la ubicación de los recursos, la variación entre piezas, el funcionamiento del equipo o la información técnica. El análisis debe conservar la perspectiva del sistema de trabajo y reconocer las interdependencias existentes.

    separador
    #t_2_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 2.2  Economía de movimientos

    p La economía de movimientos comprende principios orientados a reducir acciones innecesarias y organizar el trabajo de manera compatible con las capacidades humanas, las características de los materiales y los requerimientos de la operación. Su aplicación busca simplificar la ejecución, disminuir manipulaciones, facilitar la coordinación y evitar esfuerzos que no aportan al resultado.

    .row.justify-content-center.mb-3.bg7.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t2/img03.png', alt='')
        .col-lg-7
          .row.mb-0.p-lg-5.p-4
            .col-lg-12
              p Estos principios no deben interpretarse como mecanismos destinados exclusivamente a acelerar el trabajo. Un movimiento más rápido no representa una mejora cuando aumenta la tensión, dificulta el control del material o incrementa la probabilidad de error. La alternativa debe favorecer una ejecución estable y conservar las condiciones de seguridad, calidad y precisión.
              p Estos principios no deben interpretarse como mecanismos destinados exclusivamente a acelerar el trabajo. Un movimiento más rápido no representa una mejora cuando aumenta la tensión, dificulta el control del material o incrementa la probabilidad de error. La alternativa debe favorecer una ejecución estable y conservar las condiciones de seguridad, calidad y precisión.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Movimientos y utilización del cuerpo

    p El análisis debe reconocer qué partes del cuerpo intervienen, cuáles acciones se repiten y qué movimientos podrían eliminarse o reducirse. Siempre que la operación lo permita, conviene favorecer trayectorias continuas, alcances cercanos y una coordinación que evite detenciones, giros o cambios de dirección injustificados.
    p No todos los movimientos poseen la misma exigencia. Alcanzar una pieza con los dedos y la mano suele requerir menos desplazamiento corporal que extender el brazo, inclinar el tronco o girar para acceder a un contenedor. Por esta razón, los elementos utilizados con mayor frecuencia deben ubicarse dentro de una zona funcional compatible con la tarea y las características de las personas que ocupan el puesto.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 11.
      span Principios aplicables al análisis de movimientos

    .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
      table.text-izq
        thead
          tr
            th.bg4.w-25 Principio
            th.bg4 Aplicación técnica
            th.bg4 Verificación requerida
        tbody
          tr
            td #[b Eliminar movimientos innecesarios]
            td Suprimir búsquedas, devoluciones, cambios de mano y manipulaciones que no aportan a la transformación.
            td Confirmar que la eliminación no afecte la identificación, la calidad ni la seguridad.
          tr
            td #[b Reducir la amplitud de los alcances]
            td Acercar piezas, controles, herramientas y recipientes de uso frecuente.
            td Verificar que la ubicación permita trabajar sin obstrucciones.
          tr
            td #[b Evitar giros repetidos]
            td Organizar la entrada y la salida dentro del campo funcional del puesto.
            td Comprobar que los contenedores conserven una separación clara.
          tr
            td #[b Favorecer trayectorias continuas]
            td Disponer los elementos según el orden real de utilización.
            td Revisar que la secuencia no obligue a retrocesos ni cruces.
          tr
            td #[b Liberar las manos de funciones de sostén]
            td Utilizar guías, plantillas o dispositivos cuando la operación lo justifique.
            td Confirmar que el dispositivo no dañe el material ni limite el control requerido.
          tr
            td #[b Mantener ubicaciones definidas]
            td Asignar posiciones estables a herramientas, piezas e insumos.
            td Garantizar que cada elemento pueda identificarse y devolverse con facilidad.
          tr
            td #[b Coordinar ambas manos]
            td Distribuir acciones compatibles sin imponer simultaneidad artificial.
            td Verificar que la coordinación resulte segura y natural para la tarea.
          tr
            td #[b Reducir reajustes]
            td Preparar piezas y dispositivos para que el posicionamiento requiera la menor corrección posible.
            td Comprobar que se conserven los márgenes, las marcas y la orientación.

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
        .h5 Condición de aplicación
        p.mb-0 La reducción de movimientos debe evaluarse junto con la postura, el esfuerzo, la visibilidad, el control del material y la precisión requerida. No es técnicamente válido disminuir una acción si la modificación incrementa otra exigencia o afecta la calidad.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Organización del puesto de trabajo

    p El puesto debe responder a la secuencia de la operación. La entrada del material, las herramientas, la zona de transformación, el punto de verificación y la salida deben disponerse de forma que faciliten el avance del producto sin cruces, mezclas o devoluciones innecesarias.
    p Los elementos de uso frecuente requieren una ubicación estable y accesible. Aquellos que se emplean de manera ocasional pueden situarse fuera de la zona inmediata, siempre que no interfieran con el flujo. La altura, la orientación y la distancia deben permitir observar y manipular las piezas sin adoptar posturas forzadas ni comprometer el funcionamiento seguro de la máquina.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 12.
      span Relación entre la disposición del puesto y el método

    .row.tabla12-imagen.mb-4.align-items-center(data-aos="zoom-in-left")
      .col-lg-9
        .tabla-a.color-primario
          table.text-izq
            thead
              tr
                th.bg4.w-25 Elemento del puesto
                th.bg4 Condición por analizar
                th.bg4 Posible incidencia sobre el método
            tbody
              tr
                td #[b Contenedor de entrada]
                td Distancia, altura, orientación e identificación.
                td Puede generar alcances, giros, confusión entre paquetes o dificultad para tomar las piezas.
              tr
                td #[b Superficie de preparación]
                td Tamaño, estabilidad, limpieza y proximidad.
                td Puede facilitar o dificultar la alineación y conservación del material.
              tr
                td #[b Máquina]
                td Posición, altura, visibilidad, controles y sistema de alimentación.
                td Determina la relación entre posicionamiento, accionamiento y guía del material.
              tr
                td #[b Herramientas]
                td Ubicación, frecuencia de uso y forma de almacenamiento.
                td Puede originar búsquedas, cambios de mano o interrupciones.
              tr
                td #[b Guías y plantillas]
                td Disponibilidad, compatibilidad y forma de instalación.
                td Puede reducir reajustes o, si se selecciona de manera inadecuada, limitar la operación.
              tr
                td #[b Contenedor de salida]
                td Ubicación, capacidad y diferenciación frente a otras unidades.
                td Incide en el retiro, la transferencia y la conservación de la trazabilidad.
              tr
                td #[b Información técnica]
                td Legibilidad, vigencia y ubicación.
                td Puede facilitar la consulta o provocar interrupciones y decisiones inconsistentes.

      .col-lg-3.contenedor-imagen.d-none.d-lg-block
        img(src='@/assets/curso/temas/t2/img04.png' alt='')

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Evaluación de una mejora de movimientos

    p Una propuesta puede compararse mediante el número de manipulaciones, alcances, giros, cambios de mano y reposicionamientos requeridos. Este conteo no corresponde todavía a una medición de tiempos; constituye una descripción del método que permite reconocer diferencias entre alternativas.

      .titulo-sexto.color-acento-contenido(data-aos='fade-right')
        h5 Tabla 13.
        span Ejemplo de comparación cualitativa de movimientos

      .row.tabla4-imagen.mb-4(data-aos="zoom-in-left")
        .col-lg-3.contenedor-imagen.d-none.d-lg-block
          img(src='@/assets/curso/temas/t2/img05.png' alt='')

        .col-lg-9
          .tabla-a.color-primario
            table.text-izq
              thead
                tr
                  th.bg4.w-25 Aspecto observado
                  th.bg4 Método inicial
                  th.bg4 Alternativa propuesta
              tbody
                tr
                  td #[b Toma de piezas]
                  td Distancia, altura, orientación e identificación.
                  td Puede generar alcances, giros, confusión entre paquetes o dificultad para tomar las piezas.
                tr
                  td #[b Acceso a la plantilla]
                  td Tamaño, estabilidad, limpieza y proximidad.
                  td Puede facilitar o dificultar la alineación y conservación del material.
                tr
                  td #[b Posicionamiento]
                  td Posición, altura, visibilidad, controles y sistema de alimentación.
                  td Determina la relación entre posicionamiento, accionamiento y guía del material.
                tr
                  td #[b Retiro]
                  td Ubicación, frecuencia de uso y forma de almacenamiento.
                  td Puede originar búsquedas, cambios de mano o interrupciones.
                tr
                  td #[b Verificación]
                  td La pieza debe regresar a la zona central después de depositarse.
                  td La verificación se realiza antes de transferir la unidad.

    p(data-aos="zoom-in-left") La alternativa no puede aprobarse únicamente porque presenta menos movimientos. También deben revisarse la calidad obtenida, la facilidad de uso, la conservación del material, la seguridad, la compatibilidad con diferentes tallas y la continuidad con las operaciones relacionadas.

    separador
    #t_2_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 2.3  Tecnología, maquinaria y equipos

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        img(src='@/assets/curso/temas/t2/img07.png', alt='')
    p La tecnología interviene en el método al modificar la forma de preparar, posicionar, transformar, verificar y transferir el producto. Una máquina, un sistema programable, una plantilla o una guía no constituyen mejoras por sí mismos; su aporte depende de la correspondencia con el producto, el material, la operación, la capacidad requerida y las condiciones de utilización.
    p El análisis no debe limitarse a comparar velocidades nominales. En los procesos de confección, una proporción significativa del tiempo del ciclo puede destinarse a la manipulación, alineación, preparación, posicionamiento y retiro de materiales flexibles. Por esta razón, el tipo de cama, el sistema de alimentación, los dispositivos de ayuda y el nivel de automatización pueden modificar tanto el tiempo de manipulación como la estabilidad de la costura (Jana, 2015).

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Tecnología incorporada al método
    p Los recursos tecnológicos pueden intervenir en distintos niveles:

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 14.
      span Niveles de apoyo tecnológico dentro del método

    .row.tabla14-imagen.mb-4(data-aos="zoom-in-left")
      .col-lg-9
        .tabla-a.color-primario
          table.text-izq
            thead
              tr
                th.bg4 Nivel
                th.bg4 Recurso característico
                th.bg4 Incidencia sobre el método
            tbody
              tr
                td #[b Herramienta manual]
                td Tijera, pinza, medidor o instrumento de marcación.
                td Apoya una acción específica sin ejecutar la transformación principal.
              tr
                td #[b Ayuda de trabajo]
                td Guía, tope, plantilla, embudo, soporte o dispositivo de sujeción.
                td Facilita el posicionamiento, el doblado, la orientación o la alimentación.
              tr
                td #[b Máquina convencional]
                td Equipo que ejecuta la transformación mediante control directo.
                td Exige intervención continua para posicionar, accionar y guiar el material.
              tr
                td #[b Máquina programable]
                td Equipo que controla parámetros o secuencias previamente configuradas.
                td Reduce determinadas decisiones o acciones repetitivas durante la ejecución.
              tr
                td #[b Equipo de ciclo automático]
                td Sistema que ejecuta una secuencia delimitada después de cargar y posicionar el material.
                td Transfiere parte de la ejecución manual al ciclo controlado del equipo.
              tr
                td #[b Estación automatizada]
                td Conjunto que integra alimentación, posicionamiento, transformación o descarga.
                td Modifica la distribución de funciones entre la persona y el sistema técnico.

      .col-lg-3.contenedor-imagen.d-none.d-lg-block
        img(src='@/assets/curso/temas/t2/img06.png' alt='')


    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Criterios de correspondencia técnica
    p La selección del recurso debe comenzar por los requisitos de la operación. Deben considerarse la configuración de la costura, la puntada, el tipo de material, el número de capas, la geometría de la pieza, el sistema de alimentación, el grado de precisión, la frecuencia de cambio y la cantidad prevista.

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-10
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 15.
          span Criterios para analizar tecnología, maquinaria y equipos

        .tabla-a.color-primario.mb-0(data-aos="zoom-in-left")
          table.text-izq
            thead
              tr
                th.bg4.w-25 Criterio
                th.bg4 Pregunta técnica
                th.bg4 Evidencia requerida
            tbody
              tr
                td #[b Compatibilidad con el producto]
                td ¿El recurso permite ejecutar la construcción especificada?
                td Ficha técnica, muestra aprobada y secuencia operacional.
              tr
                td #[b Comportamiento del material]
                td ¿La alimentación y la manipulación conservan la estabilidad del tejido?
                td Pruebas de costura, observación y criterios de aceptación.
              tr
                td #[b Calidad del resultado]
                td ¿La tecnología mantiene puntada, margen, forma y apariencia?
                td Unidades de prueba e inspección técnica.
              tr
                td #[b Manipulación]
                td ¿El recurso reduce posicionamientos, sujeciones o reajustes?
                td Comparación del método antes y después de la incorporación.
              tr
                td #[b Flexibilidad]
                td ¿Puede adaptarse a referencias, tallas o materiales previstos?
                td Rango de ajuste, cambio de configuración y accesorios disponibles.
              tr
                td #[b Preparación]
                td ¿Qué alistamiento, programación o montaje exige?
                td Instrucción técnica y condiciones reales de cambio.
              tr
                td #[b Capacidad]
                td ¿El equipo puede atender el volumen sin crear una restricción?
                td Capacidad operativa bajo las condiciones definidas.
              tr
                td #[b Mantenimiento]
                td ¿Existen soporte, repuestos y condiciones de conservación?
                td Programa de mantenimiento y disponibilidad técnica.
              tr
                td #[b Competencia técnica]
                td ¿La operación requiere conocimientos específicos de ajuste o programación?
                td Perfil de manejo y requerimientos de formación.
              tr
                td #[b Seguridad]
                td ¿La modificación conserva resguardos, controles y condiciones seguras?
                td Instrucciones del fabricante y evaluación aplicable.
    p La ISO 12100:2010 establece principios para identificar peligros, valorar riesgos y aplicar medidas de reducción durante el ciclo de vida de la maquinaria. Por tanto, una propuesta de método no puede anular resguardos, modificar controles sin autorización ni introducir dispositivos que interfieran con el funcionamiento seguro del equipo (ISO, 2010).

    .cajon.color-acento-contenido.p-4.mb-4(data-aos="zoom-in-left")
      .h4 Restricción técnica
      p.mb-0 Ninguna reducción de movimientos justifica retirar protecciones, alterar sensores, bloquear dispositivos de parada o intervenir configuraciones reservadas para personal autorizado.

    .titulo-seccion.mb-4(data-aos="zoom-in-left")
      .col-lg-12
        span Relación entre la persona y el equipo

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-12
        img(src='@/assets/curso/temas/t2/img08.png', alt='')
    p La incorporación tecnológica redistribuye funciones. En una máquina convencional, la persona puede controlar la orientación, el accionamiento, la velocidad y la trayectoria. En un equipo de ciclo automático, la intervención puede concentrarse en cargar, posicionar, activar, verificar y retirar. Esta diferencia exige rediseñar el método completo y no únicamente sustituir un equipo por otro.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-10
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 16.
          span Comparación del método según el nivel tecnológico

        .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
          table.text-izq
            thead
              tr
                th.bg4.w-25 Etapa
                th.bg4 Máquina convencional
                th.bg4 Equipo de ciclo programado
            tbody
              tr
                td #[b Preparación]
                td Requiere disponer manualmente las piezas y comprobar su orientación.
                td Requiere preparar las piezas conforme con la forma de carga del dispositivo.
              tr
                td #[b Posicionamiento]
                td Depende de marcas, guías y control manual durante la operación.
                td Depende de una plantilla, pinza o referente compatible con el programa.
              tr
                td #[b Ejecución]
                td Exige accionamiento y guía continua del material.
                td El equipo desarrolla la trayectoria configurada después de la activación.
              tr
                td #[b Control]
                td La trayectoria se corrige durante la costura según la capacidad del equipo.
                td La calidad depende del posicionamiento, la programación y la estabilidad del ciclo.
              tr
                td #[b Retiro]
                td Se libera la pieza, se cortan hilos y se transfiere manualmente.
                td Puede incorporar corte automático, aunque la descarga puede continuar siendo manual.
              tr
                td #[b Cambio de referencia]
                td Puede requerir ajustes mecánicos y sustitución de guías.
                td Puede exigir cambio de plantilla, programa y parámetros de ciclo.

    p La automatización puede reducir acciones repetitivas y favorecer la uniformidad, pero también introduce necesidades de programación, mantenimiento, preparación y control. Cuando el volumen es bajo o las referencias cambian con frecuencia, el tiempo requerido para alistar el sistema puede limitar su conveniencia. Por ello, la decisión debe considerar el ciclo completo de utilización y no únicamente la duración de la transformación automática.

    img(src='@/assets/curso/temas/t2/podcast2.png', alt='')(data-aos="zoom-in-left")
    .row.justify-content-center.g-0(data-aos="fade-right").mb-4
      .col-lg-12
        .tarjeta.clr--pink.p-4.rounded-0.h-100.color-primario
          .tarjeta.bg-white.p-4
            TarjetaAudio.color-acento-botones.mb-2.p-3(
            texto="Pódcast. Valoración de la alternativa tecnológica"
            :audio="require_src('@/assets/curso/temas/t2/podcast2.png')"
        )
            .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
            p.mb-0 Explore el pódcast “Valoración de la alternativa tecnológica” y conozca los criterios para seleccionar equipos y dispositivos que respondan a las necesidades del proceso productivo, optimicen los métodos de trabajo y garanticen las condiciones de calidad y seguridad.

    .cajon.color-acento-contenido.p-4.mb-4
      .h4 Principio de decisión
      p.mb-0 La tecnología debe adaptarse al método requerido y a las condiciones productivas. Incorporar un equipo de mayor complejidad sin revisar el abastecimiento, la preparación, la carga, la descarga y el cambio de referencia puede trasladar las demoras en lugar de eliminarlas.

    p(data-aos="zoom-in-left") El análisis integrado de operaciones, tareas, movimientos y recursos tecnológicos permite formular métodos técnicamente sustentados. La alternativa resultante debe conservar la construcción aprobada, responder al comportamiento del material y coordinar la interacción entre la persona, el puesto y el equipo. Solo después de comprobar estas condiciones puede avanzarse hacia su documentación, evaluación e implementación.



</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
