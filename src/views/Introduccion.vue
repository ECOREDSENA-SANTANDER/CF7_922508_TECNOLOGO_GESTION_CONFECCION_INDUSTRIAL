<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    p El estudio de métodos constituye una herramienta técnica para analizar la forma en que se ejecutan las actividades productivas y determinar oportunidades de mejora relacionadas con la secuencia operacional, el desplazamiento de materiales, la utilización de maquinaria y la organización del puesto de trabajo. En la producción de prendas, su aplicación permite examinar las condiciones reales del proceso sin limitar el análisis al rendimiento individual, pues también considera la interacción entre personas, materiales, equipos, información y espacio físico.
    

    .row.justify-content-center.mb-3
      .col-lg-8.mb-3 
        p.bg1.p-3 La revisión sistemática del trabajo comprende la selección del proceso, el registro de sus características, el examen crítico de cada actividad y el establecimiento de un método técnicamente viable. Para ello, las operaciones se desagregan en tareas y subtareas, se estudian los principios de economía de movimientos y se analiza la incidencia de la tecnología, la maquinaria y los equipos. Los diagramas de flujo, proceso, recorrido y actividad bimanual facilitan la representación ordenada de la información y permiten reconocer transportes, esperas, inspecciones, almacenamientos y movimientos que afectan la continuidad productiva.
        p La formulación del método mejorado requiere comparar alternativas mediante criterios de calidad, seguridad, ergonomía, factibilidad técnica, flexibilidad y aprovechamiento de recursos. Una vez seleccionada la opción más conveniente, su aplicación debe respaldarse con instrucciones, formatos, controles de versión y registros que aseguren uniformidad y trazabilidad. De esta manera, la estandarización convierte la mejora propuesta en una referencia documental susceptible de aplicación, seguimiento y actualización.
      .col-lg-4.p-0.col-md-7.col-8
        img(src='@/assets/curso/temas/intro/img0.png', alt='')

    .row.justify-content-center.align-items-center           
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
