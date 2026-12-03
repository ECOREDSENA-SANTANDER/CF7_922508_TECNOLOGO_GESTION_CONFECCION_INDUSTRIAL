<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Representación técnica

    .row.justify-content-center.mb-3.bg6.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img02.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            .col-lg-2.mb-3.col-4.col-md-3
              img.wid15(src='@/assets/curso/temas/t3/img01.svg', alt='')
            .col-lg-12
              p La representación técnica convierte la observación del trabajo en información estructurada que puede ser analizada, comparada y comunicada. Una descripción escrita permite explicar el método, pero resulta insuficiente cuando se requiere identificar decisiones, recorridos, operaciones simultáneas o relaciones entre diferentes niveles del sistema productivo. Los diagramas permiten reconocer secuencias, repeticiones, cruces, esperas y puntos de control que podrían pasar inadvertidos en un registro exclusivamente narrativo.
              p La selección de la representación depende del propósito del análisis. El diagrama de flujo permite comprender la lógica de una secuencia; el cursograma registra actividades según su naturaleza; el diagrama de recorrido muestra el desplazamiento dentro del espacio; el diagrama bimanual examina la coordinación de las manos; y el mapa de procesos presenta las relaciones generales entre procesos. Estas herramientas son complementarias y no deben utilizarse como si proporcionaran el mismo tipo de información.

    p Antes de elaborar cualquier diagrama es necesario definir su objeto, establecer los límites del análisis y verificar la información mediante observación directa. También deben identificarse el producto, la operación, el método, la fecha del registro y las condiciones bajo las cuales se desarrolla el trabajo. Sin estos datos, dos representaciones de una misma actividad podrían corresponder a referencias, distribuciones o condiciones técnicas diferentes.


    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 17.
      span Comparación de las representaciones técnicas utilizadas en el estudio de métodos

    .row.justify-content-center.align-items-stretch.mb-5(data-aos="zoom-in-left")
      .col-lg-8.d-flex.mb-4
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq Representación
                th.bg4.text-izq Propósito principal
                th.bg4.text-izq Información que permite analizar
            tbody
              tr
                td.text-izq #[b Diagrama de flujo]
                td.text-izq Representar la secuencia lógica de actividades y decisiones.
                td.text-izq Confirmar que la eliminación no afecte la identificación, la calidad ni la seguridad.
              tr
                td.text-izq #[b Cursograma analítico]
                td.text-izq Clasificar las actividades que integran un proceso o método.
                td.text-izq Operaciones, inspecciones, transportes, demoras y almacenamientos.
              tr
                td.text-izq #[b Diagrama de recorrido]
                td.text-izq Visualizar los desplazamientos dentro de un espacio físico.
                td.text-izq Visualizar los desplazamientos dentro de un espacio físico.
              tr
                td.text-izq #[b Diagrama bimanual]
                td.text-izq Registrar las acciones efectuadas por cada mano.
                td.text-izq Simultaneidad, coordinación, esperas, alcances y distribución de acciones.
              tr
                td.text-izq #[b Mapa de procesos]
                td.text-izq Presentar la interacción general entre los procesos de una organización.
                td.text-izq Entradas, resultados, relaciones, responsabilidades y procesos de apoyo.

      .col-lg-4.col-8.col-md-6.d-flex(data-aos="zoom-in-left")
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t3/img03.png', alt='').w-100.h-100.objet-fit-cover

    separador
    #t_3_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.1  Diagrama de flujo y proceso

    p El diagrama de flujo representa la secuencia lógica de un procedimiento mediante símbolos conectados por líneas direccionales. Su utilidad se encuentra en la identificación de actividades, decisiones, verificaciones, retornos y posibles rutas alternativas. A diferencia de una descripción continua, permite observar qué sucede cuando una condición se cumple y cuál es el recorrido cuando el resultado no corresponde con el criterio establecido.

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-9
          img(src='@/assets/curso/temas/t3/img04.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t3/img05.svg', alt='')
            .col-lg-10
              p La elaboración comienza con la definición del punto de inicio y del resultado esperado. Después se organizan las actividades en el orden real de ejecución y se incorporan las decisiones que pueden modificar la secuencia. Cada decisión debe expresarse mediante una pregunta que admita alternativas claramente diferenciadas, como «sí» y «no», «cumple» y «no cumple» o «disponible» y «no disponible». Las conexiones deben conservar una dirección comprensible y evitar cruces que dificulten la lectura.
          p La Norma ISO 5807:1985 establece símbolos y convenciones para documentar diagramas de flujo de datos, programas y sistemas. Aunque la norma se orienta al procesamiento de información, sus convenciones pueden servir como referente para representar secuencias lógicas en procedimientos productivos, siempre que se adapten a las características del proceso analizado (ISO, 1985).


    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 18.
      span Símbolos básicos para la construcción de un diagrama de flujo

    .row.justify-content-center.align-items-stretch.mb-4(data-aos="zoom-in-left")
      .col-lg-8.d-flex.mb-4
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq Símbolo
                th.bg4.text-izq Denominación
                th.bg4.text-izq Aplicación
            tbody
              tr
                td.text-izq #[b Óvalo]
                td.text-izq Inicio o final.
                td.text-izq Identificar el punto de entrada o terminación de la secuencia.
              tr
                td.text-izq #[b Rectángulo]
                td.text-izq Actividad o proceso.
                td.text-izq Representar una acción ejecutada dentro del procedimiento.
              tr
                td.text-izq #[b Rombo]
                td.text-izq Decisión.
                td.text-izq Formular una condición que produce dos o más rutas alternativas.
              tr
                td.text-izq #[b Flecha]
                td.text-izq Línea de flujo.
                td.text-izq Indicar la dirección y continuidad de la secuencia.
              tr
                td.text-izq #[b Círculo]
                td.text-izq Conector.
                td.text-izq Enlazar partes separadas del diagrama sin extender líneas innecesarias.
              tr
                td.text-izq #[b Rectángulo con base ondulada]
                td.text-izq Documento.
                td.text-izq Representar una ficha, formato, registro o instrucción documentada.

      .col-lg-4.col-8.col-md-6.d-flex(data-aos="zoom-in-left")
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t3/img06.png', alt='').w-100.h-100.objet-fit-cover

    p Un diagrama bien construido debe permitir que la secuencia se comprenda sin explicaciones adicionales. Para lograrlo, las actividades se redactan con verbos precisos y las decisiones se formulan como preguntas verificables. Expresiones generales como «hacer revisión» o «continuar proceso» dificultan la interpretación porque no indican qué se verifica, cuál es el criterio aplicable ni qué actividad continúa.
    p La representación también permite reconocer retornos reiterados. Si una ruta regresa varias veces al mismo punto por falta de información, ausencia de material o incumplimiento de una condición, el diagrama evidencia una posible fuente de interrupción. El retorno no debe eliminarse gráficamente para simplificar la imagen; primero se determina por qué ocurre y si forma parte del procedimiento o corresponde a una condición susceptible de corrección.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Figura 1.
      span Flujo para la preparación y validación de una operación de confección
    img.mb-4(src='@/assets/curso/temas/t3/fig1.svg', alt='Diagrama de flujo sobre la preparación y validación de una operación de confección, organizado en tres etapas: preparación, análisis y optimización del método, y validación y estandarización. Incluye revisión técnica, evaluación de recursos, análisis de movimientos, propuestas de mejora, verificación del método y documentación de procedimientos.')

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-9.mb-3
          .row.justify-content-center.align-items-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img08.svg', alt='')
            .col-lg-7.p-2
              p El diagrama de proceso o cursograma analítico cumple una función diferente. Registra las actividades que experimentan una persona, un material o un equipo durante el desarrollo del trabajo. Cada actividad se clasifica como operación, inspección, transporte, demora o almacenamiento. Esta diferenciación permite establecer cuánto del recorrido corresponde a transformación o verificación y cuánto se relaciona con desplazamientos, esperas o permanencias.
          p La operación se representa mediante un círculo y comprende acciones que transforman, preparan o modifican el material. La inspección se identifica con un cuadrado y corresponde a la comprobación de características, cantidades o condiciones. El transporte se representa con una flecha e indica el desplazamiento entre lugares; la demora se registra mediante un símbolo en forma de «D» y señala una espera no asociada con almacenamiento controlado. El almacenamiento se identifica mediante un triángulo invertido y corresponde a la conservación del material bajo una condición definida. Cuando una operación y una inspección se realizan simultáneamente, puede emplearse el símbolo combinado de círculo dentro de un cuadrado (Kanawaty, 1996).
        .col-lg-3.col-7.col-md-5.p-0
          img(src='@/assets/curso/temas/t3/img07.png', alt='')

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 19.
      span Registro ilustrativo de actividades mediante un cursograma analítico

    .row.justify-content-center.align-items-stretch.mb-4(data-aos="zoom-in-left")
      .col-lg-3.col-8.col-md-6.d-flex.mb-4
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t3/img09.png', alt='').w-100.h-100.objet-fit-cover

      .col-lg-9.d-flex
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq.w-25 Secuencia
                th.bg4.text-izq Actividad observada
                th.bg4.text-izq Clasificación
                th.bg4.text-izq Finalidad del registro
            tbody
              tr
                td.text-izq #[b 1]
                td.text-izq Trasladar el paquete desde el contenedor de entrada hasta la superficie de trabajo.
                td.text-izq Transporte.
                td.text-izq Identificar el desplazamiento previo al inicio de la operación.
              tr
                td.text-izq #[b 2]
                td.text-izq Separar y orientar las piezas.
                td.text-izq Operación.
                td.text-izq Registrar la preparación requerida antes del ensamble.
              tr
                td.text-izq #[b 3]
                td.text-izq Comprobar la correspondencia de referencias.
                td.text-izq Inspección.
                td.text-izq Verificar que las piezas pertenezcan a la misma unidad.
              tr
                td.text-izq #[b 4]
                td.text-izq Esperar la disponibilidad del equipo.
                td.text-izq Demora.
                td.text-izq Identificar una interrupción que afecta la continuidad.
              tr
                td.text-izq #[b 5]
                td.text-izq Posicionar y unir las piezas.
                td.text-izq Operación.
                td.text-izq Registrar la transformación principal.
              tr
                td.text-izq #[b 6]
                td.text-izq Revisar visualmente la unión.
                td.text-izq Inspección.
                td.text-izq Comprobar la continuidad y apariencia de la costura.
              tr
                td.text-izq #[b 7]
                td.text-izq Trasladar la unidad hasta el contenedor de salida.
                td.text-izq Transporte.
                td.text-izq Registrar el desplazamiento posterior a la operación.
              tr
                td.text-izq #[b 8]
                td.text-izq Conservar el lote hasta su entrega controlada.
                td.text-izq Almacenamiento.
                td.text-izq Identificar la permanencia bajo una condición definida.

    p(data-aos="zoom-in-left") El cursograma puede complementarse con columnas destinadas a registrar distancia, tiempo, cantidad y observaciones. Estas variables no deben estimarse visualmente cuando se requiere precisión; deben obtenerse mediante medición directa y consignarse con la unidad correspondiente. La representación inicial permite reconocer la estructura del método, mientras que los datos cuantitativos ayudan a comparar alternativas bajo condiciones equivalentes.
    p La unidad analizada también debe especificarse. Un cursograma del material sigue el recorrido de las piezas desde su recepción hasta su salida; uno correspondiente a la persona registra las actividades realizadas durante la operación; y uno asociado con el equipo permite identificar utilización, espera o intervención. Mezclar estas perspectivas en una misma secuencia puede producir interpretaciones incorrectas.

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-8
        .titulo-sexto.color-acento-contenido(data-aos='fade-right')
          h5 Tabla 20.
          span Cursograma analítico del recorrido de una pieza durante una operación de confección

        .tabla-a.color-primario.mb-5
          table
            thead
              tr
                th.bg4.text-izq.w-25 Símbolo
                th.bg4.text-izq Denominación
                th.bg4.text-izq Actividad
                th.bg4.text-izq Descripción
            tbody
              tr
                td.text-izq —
                td.text-izq #[b Inicio]
                td.text-izq #[b Transporte]
                td.text-izq La pieza se encuentra en la mesa de alistamiento.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq #[b Transportar]
                td.text-izq Trasladar la pieza al puesto de costura.
              tr
                td.text-izq ○
                td.text-izq #[b Operación]
                td.text-izq #[b Unir hombros]
                td.text-izq Realizar costura de unión de hombros en máquina plana.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq #[b Transportar]
                td.text-izq Llevar la pieza a la mesa de apoyo para revisión.
              tr
                td.text-izq □
                td.text-izq #[b Inspección]
                td.text-izq #[b Inspeccionar]
                td.text-izq Verificar la alineación y la calidad de la costura.
              tr
                td.text-izq D
                td.text-izq #[b Demora]
                td.text-izq #[b Demorar]
                td.text-izq Pausa mientras se revisa la costura.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq #[b Transportar]
                td.text-izq Llevar la pieza nuevamente al puesto de costura.
              tr
                td.text-izq ○
                td.text-izq #[b Operación]
                td.text-izq #[b Hacer remate]
                td.text-izq Asegurar el inicio y final de la costura mediante remate automático o manual.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq #[b Transportar]
                td.text-izq Llevar la pieza a la mesa de planchado.
              tr
                td.text-izq ○
                td.text-izq #[b Operación]
                td.text-izq #[b Planchar]
                td.text-izq Aplicar planchado para asentar la costura.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq #[b Transportar]
                td.text-izq Llevar la pieza al área de almacenamiento.
              tr
                td.text-izq ▽
                td.text-izq #[b Almacenamiento]
                td.text-izq #[b Almacenar]
                td.text-izq Depositar la pieza en el contenedor de la operación siguiente.
              tr
                td.text-izq —
                td.text-izq #[b Fin]
                td.text-izq #[b Fin del proceso]
                td.text-izq La pieza queda lista para continuar con la siguiente operación.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 21.
      span Simbología ASME

    .row.justify-content-center.align-items-stretch.mb-5(data-aos="zoom-in-left")
      .col-lg-4.col-8.col-md-6.d-flex.mb-4
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t3/img10.png', alt='').w-100.h-100.objet-fit-cover

      .col-lg-8.d-flex
        .tabla-a.color-primario.w-100
          table.h-100
            thead
              tr
                th.bg4.text-izq Símbolo
                th.bg4.text-izq Denominación
                th.bg4.text-izq Función
            tbody
              tr
                td.text-izq ○
                td.text-izq #[b Operación]
                td.text-izq Transformación o ejecución de una actividad sobre la pieza.
              tr
                td.text-izq →
                td.text-izq #[b Transporte]
                td.text-izq Desplazamiento de la pieza entre puestos o áreas.
              tr
                td.text-izq ▫
                td.text-izq #[b Inspección]
                td.text-izq Verificación de características o condiciones de calidad.
              tr
                td.text-izq D
                td.text-izq #[b Demora]
                td.text-izq Espera o interrupción temporal del proceso.
              tr
                td.text-izq ▽
                td.text-izq #[b Almacenamiento]
                td.text-izq Resguardo o permanencia controlada de la pieza.

    .cajon.color-secundario.p-4.mb-4(data-aos="zoom-in-left")
      h4 Criterio de interpretación
      p.mb-0 La presencia de transportes, inspecciones o almacenamientos no significa que deban eliminarse automáticamente. El análisis debe determinar si cumplen una función necesaria, si se encuentran ubicados en el punto adecuado y si pueden reducirse, combinarse o reorganizarse sin afectar la calidad, la trazabilidad o la seguridad.

    separador
    #t_3_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.2  Diagrama de recorrido y bimanual

    p El diagrama de recorrido muestra sobre un plano la trayectoria seguida por una persona, un material o un producto. Su construcción requiere representar la distribución física del área e identificar puestos, máquinas, mesas, contenedores, zonas de almacenamiento y puntos de control. Sobre esta base se trazan líneas que indican el sentido del desplazamiento y se numeran los puntos de acuerdo con la secuencia observada.


    .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(data-aos="zoom-in-left")(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img11.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Esta representación complementa el cursograma analítico. El cursograma permite saber cuántos transportes se presentan y en qué momento ocurren, mientras que el diagrama de recorrido muestra dónde se realizan y qué distancia aproximada comprenden. Al superponer la trayectoria sobre la distribución física pueden reconocerse retrocesos, cruces, desplazamientos repetidos y ubicaciones que interrumpen la continuidad.
          br
          br
          | Para que el registro sea confiable, el plano debe conservar proporciones reconocibles. No es indispensable elaborar un plano arquitectónico detallado, pero deben mantenerse las relaciones espaciales entre los recursos. Las trayectorias del método actual y del método propuesto se presentan en diagramas separados o mediante convenciones visuales claramente diferenciadas. Superponer recorridos sin identificación puede impedir la comparación.

    .cajon.color-acento-contenido.p-4.mb-4(data-aos="zoom-in-left")
      p.mb-0 La numeración de los puntos debe corresponder con la secuencia del cursograma. Si la actividad número cuatro representa el traslado hacia una mesa de inspección, el mismo número debe aparecer en el punto correspondiente del plano. Esta correspondencia permite relacionar naturaleza de la actividad, ubicación, distancia y orden de ejecución.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Figura 2. 
      span Diagrama de recorrido de materiales en un módulo de confección

    img.mb-4(src='@/assets/curso/temas/t3/fig2.svg', alt='Diagrama de distribución de planta con seis puestos de confección, mesa de preparación, contenedores de entrada y salida de piezas, y zona de verificación. Presenta dos recorridos de materiales: uno con cruces, retrocesos y desplazamientos innecesarios, y otro reorganizado con flujo continuo entre los puestos de trabajo.')

    p(data-aos="zoom-in-left") El diagrama bimanual registra las acciones ejecutadas por la mano izquierda y la mano derecha dentro de una escala común de secuencia. Su finalidad consiste en examinar la coordinación, la simultaneidad y los periodos durante los cuales una mano permanece inactiva mientras la otra ejecuta una acción. Resulta especialmente útil en operaciones breves y repetitivas que comprenden toma, posicionamiento, alineación, sujeción y liberación de piezas.
    p El registro se realiza mediante dos columnas paralelas. En una se consignan las acciones de la mano izquierda y en la otra las correspondientes a la mano derecha. Las actividades que ocurren al mismo tiempo deben ubicarse en el mismo nivel. Cuando una de las manos permanece inactiva, el periodo de espera debe registrarse expresamente, en lugar de dejar el espacio correspondiente vacío. De esta manera se conserva la relación temporal entre ambos lados del cuerpo.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 22.
      span Ejemplo de registro bimanual para el posicionamiento de dos piezas

    .row.justify-content-center.align-items-stretch.mb-5(data-aos="zoom-in-left")
      .col-lg-8.d-flex.mb-4
        .tabla-a.color-primario.w-100(data-aos="zoom-in-left")
          table.h-100
            thead
              tr
                th.bg4.text-izq Secuencia
                th.bg4.text-izq Mano izquierda
                th.bg4.text-izq Mano derecha
            tbody
              tr
                td.text-izq #[b 1]
                td.text-izq Alcanzar la primera pieza.
                td.text-izq Alcanzar la segunda pieza.
              tr
                td.text-izq #[b 2]
                td.text-izq Tomar y aproximar la primera pieza.
                td.text-izq Tomar y aproximar la segunda pieza.
              tr
                td.text-izq #[b 3]
                td.text-izq Orientar el borde de referencia.
                td.text-izq Sostener la pieza y localizar el punto de coincidencia.
              tr
                td.text-izq #[b 4]
                td.text-izq Hacer coincidir los extremos.
                td.text-izq Ajustar la superposición de los bordes.
              tr
                td.text-izq #[b 5]
                td.text-izq Mantener la alineación inicial.
                td.text-izq Introducir los bordes bajo el prensatelas.
              tr
                td.text-izq #[b 6]
                td.text-izq Guiar el borde izquierdo.
                td.text-izq Guiar el borde derecho.
              tr
                td.text-izq #[b 7]
                td.text-izq Sostener la unidad procesada.
                td.text-izq Retirar los extremos de hilo cuando corresponda.
              tr
                td.text-izq #[b 8]
                td.text-izq Trasladar la unidad hacia la salida.
                td.text-izq Prepararse para tomar la siguiente pieza.

      .col-lg-4.col-8.col-md-6.d-flex
        figure.w-100.h-100
          img(src='@/assets/curso/temas/t3/img12.png', alt='').w-100.h-100.objet-fit-cover

    p(data-aos="zoom-in-left") El análisis no pretende imponer una distribución simétrica de acciones. Algunas tareas requieren que una mano estabilice el material mientras la otra ejecuta movimientos de mayor precisión. La mejora consiste en lograr una coordinación funcional y reducir esperas evitables, no en asignar la misma cantidad de movimientos a cada mano.
    p También deben considerarse la postura, la ubicación de los materiales y la dirección de los movimientos. Una mano puede aparecer ocupada durante todo el ciclo y, aun así, realizar alcances excesivos o correcciones repetidas. Por ello, el diagrama bimanual debe interpretarse junto con la disposición del puesto y las zonas funcionales de alcance.

    .cajon.color-secundario.p-4.mb-4
      h4 Punto de control
      p La propuesta de mejora debe comprobarse en condiciones reales. Una secuencia aparentemente equilibrada puede resultar inadecuada si dificulta la visibilidad, reduce el control del material, genera tensión postural o incrementa la probabilidad de defectos.


    separador
    #t_3_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.3  Mapeo de procesos

    p(data-aos="zoom-in-left") El mapa de procesos representa la estructura general mediante la cual una organización transforma entradas en resultados. Su nivel de análisis es más amplio que el de los diagramas anteriores. No describe los movimientos de una operación ni la trayectoria de una pieza; muestra la relación entre los procesos que orientan, ejecutan, apoyan y evalúan la producción.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-6
          img(src='@/assets/curso/temas/t3/img13.png', alt='')
        .col-lg-9
          .row.justify-content-center.align-items-center.mb-3.bg3.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img14.svg', alt='')
            .col-lg-7
              .row.mb-0.p-4
                .col-lg-12
                  p La construcción comienza con la identificación de las necesidades que originan el sistema productivo y de los resultados que deben entregarse. Después se determinan los procesos directamente relacionados con la transformación del producto y aquellos que proporcionan dirección, recursos, información, mantenimiento o control. Las conexiones deben representar relaciones efectivas de entrada y salida, no únicamente proximidad gráfica.
          p Los procesos de una organización pueden clasificarse en estratégicos, operativos, de apoyo y de evaluación, de acuerdo con su función dentro del sistema productivo. Los estratégicos definen orientación y criterios generales; los operativos intervienen directamente en la obtención del producto; los de apoyo suministran recursos y condiciones; y los de evaluación permiten verificar el desempeño y promover ajustes. Esta clasificación puede modificarse de acuerdo con la estructura de cada organización, siempre que las relaciones sean comprensibles y coherentes.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 23.
      span Elementos para estructurar un mapa de procesos

    .tabla-a.color-primario.mb-4(data-aos="zoom-in-left")
      table
        thead
          tr
            th.bg4.text-izq Elementos
            th.bg4.text-izq Función en la representación
            th.bg4.text-izq Criterio de elaboración
        tbody
          tr
            td.text-izq #[b Entradas]
            td.text-izq Identificar necesidades, requisitos, materiales e información que activan el sistema.
            td.text-izq Presentar únicamente las entradas relevantes para el alcance definido.
          tr
            td.text-izq #[b Procesos estratégicos]
            td.text-izq Orientar las decisiones, los objetivos y la planificación general.
            td.text-izq Ubicarlos como procesos que dirigen o condicionan el sistema.
          tr
            td.text-izq #[b Procesos operativos]
            td.text-izq Transformar las entradas en productos o resultados.
            td.text-izq Organizarlos según su interacción general, sin convertir el mapa en un diagrama de operaciones.
          tr
            td.text-izq #[b Procesos de apoyo]
            td.text-izq Proporcionar recursos técnicos, humanos, documentales y de infraestructura.
            td.text-izq Relacionarlos con los procesos que reciben su soporte.
          tr
            td.text-izq #[b Procesos de evaluación]
            td.text-izq Verificar el funcionamiento y aportar información para la mejora.
            td.text-izq Mostrar su relación transversal con el sistema.
          tr
            td.text-izq #[b Resultados]
            td.text-izq Representar los productos, servicios o información generados.
            td.text-izq Vincularlos con los requisitos que deben satisfacer.
          tr
            td.text-izq #[b Interacciones]
            td.text-izq Mostrar la transferencia de información, materiales o decisiones.
            td.text-izq Utilizar conexiones claras y evitar líneas sin significado definido.

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
      .col-lg-8.mb-3 
        p.bg1.p-3 El mapa debe conservar un nivel de síntesis. Cuando se incorporan actividades, decisiones, responsables y documentos dentro de cada recuadro, la representación pierde legibilidad y se aproxima a un diagrama de flujo. Para profundizar en un proceso específico se elaboran representaciones complementarias, como caracterizaciones, diagramas de flujo, cursogramas o recorridos.
        p La relación entre los diferentes niveles puede organizarse de manera descendente. El mapa presenta el sistema general; la caracterización delimita entradas, resultados, responsables y recursos de un proceso; el diagrama de flujo explica su secuencia; y el cursograma o el diagrama bimanual permiten estudiar operaciones concretas. Esta jerarquía evita utilizar una sola representación para responder preguntas de diferente alcance.
      .col-lg-4.p-0.col-md-7.col-8
        img(src='@/assets/curso/temas/t3/img15.png', alt='')
    p(data-aos="zoom-in-left") La representación técnica adquiere valor cuando permite sustentar decisiones sobre el método. Un diagrama no constituye por sí mismo una mejora; proporciona evidencia para identificar relaciones, contrastar alternativas y explicar por qué una secuencia debe conservarse, reorganizarse, simplificarse o complementarse. La información representada debe corresponder con la realidad observada, conservar trazabilidad y actualizarse cuando cambien las condiciones del proceso.










</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
