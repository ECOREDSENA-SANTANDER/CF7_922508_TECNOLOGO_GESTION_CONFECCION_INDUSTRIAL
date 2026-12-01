<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Fundamentos del estudio de métodos
        
      .row.justify-content-center.mb-3.bg2.g-0
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img01.png', alt='')
        .col-lg-7
          .row.mb-0.p-5
            .col-lg-2.mb-3.col-4.col-md-3
              img.wid15(src='@/assets/curso/temas/t1/img0.svg', alt='')
            .col-lg-12
              p El estudio de métodos es una técnica sistemática orientada a registrar y examinar críticamente la forma en que se ejecuta una actividad, con el propósito de establecer procedimientos más eficaces, seguros y coherentes con las condiciones reales de producción. Su aplicación permite comprender la relación existente entre las operaciones, los recursos, los desplazamientos, la manipulación de materiales y las decisiones técnicas que determinan la ejecución del trabajo.
              p En la producción de prendas, un método comprende la secuencia de acciones mediante la cual se transforma una pieza, un subconjunto o una prenda completa. No se limita al movimiento realizado frente a una máquina; también incluye el abastecimiento, la disposición de materiales, la preparación del equipo, la ubicación de herramientas, la inspección, la transferencia y el tratamiento de las unidades en proceso. Por consiguiente, una modificación aislada puede alterar la continuidad de las operaciones anteriores o posteriores.

      p Kanawaty (1996), en su obra publicada por la Oficina Internacional del Trabajo, presenta el estudio de métodos como un procedimiento sistemático de registro y examen crítico de las actividades, orientado a introducir mejoras. Este procedimiento comprende la selección del trabajo, el registro de los hechos, su examen crítico y el establecimiento de un método mejorado.

      .row.justify-content-center.align-items-center.mb-3
        .col-lg-3.mb-3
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
