<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Diseño y optimización de métodos de trabajo',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar el análisis, la representación y la estandarización de métodos de trabajo en confección industrial.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es el propósito central de un estudio de métodos en confección?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Examinar el trabajo para establecer procedimientos eficaces, seguros y viables',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Incrementar la velocidad sin comprobar las condiciones del producto',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Modificar las especificaciones para facilitar todas las operaciones',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Eliminar las inspecciones para reducir el número de actividades',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El estudio de métodos registra y examina críticamente el trabajo antes de establecer mejoras seguras y técnicamente sustentadas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 2,
          texto:
            '¿Qué debe definirse antes de observar una operación seleccionada?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La solución definitiva y el equipo que será adquirido',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El inicio, la finalización, el producto y los recursos incluidos',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El ahorro económico previsto y el nuevo tiempo estándar',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La cantidad de puestos que se retirarán de la línea',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Delimitar el alcance permite distinguir las actividades incluidas y excluidas y comparar condiciones equivalentes.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 3,
          texto:
            '¿Qué caracteriza la etapa de registrar dentro del estudio de métodos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aplicar inmediatamente los cambios propuestos para el puesto',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Elegir la alternativa con menor cantidad de movimientos',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Documentar hechos observados y condiciones reales de ejecución',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Sustituir los registros por opiniones sobre la operación',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El registro describe la ejecución observada sin anticipar juicios; esos datos fundamentan el examen posterior.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 4,
          texto:
            '¿Qué aspecto se cuestiona en primer lugar durante el examen crítico?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El presupuesto del dispositivo que se desea adquirir',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La ubicación final de los formatos de producción',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La velocidad nominal disponible en la maquinaria',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La necesidad y el propósito de cada actividad registrada',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Antes de simplificar una acción se examina si resulta necesaria, para evitar conservar actividades prescindibles.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 5,
          texto: '¿Cuál es un resultado apropiado de la etapa de establecer?',
          imagen: '@/assets/actividad/imagen05.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una alternativa específica de método pendiente de evaluación y aprobación',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Un procedimiento definitivo implantado sin comprobación en producción',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una reducción obligatoria del personal asignado al proceso',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una autorización para omitir los controles de calidad existentes',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Establecer produce una propuesta fundada en el análisis; aún debe probarse y validarse antes de convertirse en estándar.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 6,
          texto:
            '¿Cuál de las siguientes descripciones corresponde a una subtarea?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La transformación completa de un delantero mediante ensamble',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La colocación de una plantilla sobre las marcas del delantero',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La organización general de las líneas de confección industrial',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La planificación integral de todos los procesos de la planta',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Una subtarea detalla una acción específica dentro de una tarea, como ubicar una plantilla para posicionar una pieza.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 7,
          texto: '¿Qué medida refleja un principio de economía de movimientos?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Situar las herramientas habituales detrás del puesto de costura',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Obligar a ambas manos a efectuar acciones idénticas siempre',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Ubicar elementos frecuentes dentro de una zona funcional accesible',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Acumular piezas terminadas sobre las unidades aún pendientes',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Los alcances funcionales y la ubicación estable de herramientas reducen manipulaciones sin comprometer postura ni precisión.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 8,
          texto:
            '¿Qué condición permite reconocer una mejora válida de movimientos?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una aceleración del ciclo aunque aumenten los errores',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Una reducción de controles críticos de manera permanente',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una disminución de movimientos sin considerar la postura',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Menos acciones innecesarias con seguridad y calidad conservadas',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La economía de movimientos considera simultáneamente eficiencia, esfuerzo, ergonomía y conformidad del producto.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 9,
          texto:
            '¿Qué debe comprobarse antes de incorporar un equipo programable?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Su compatibilidad con producto, material, ajustes y seguridad',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Únicamente la velocidad máxima indicada por su fabricante',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo el número de operaciones automáticas disponibles',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Exclusivamente el espacio requerido para instalarlo en planta',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Un equipo es pertinente si responde a la operación completa, incluidos alistamiento, flexibilidad, calidad y seguridad.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 10,
          texto: '¿Para qué se utiliza principalmente un diagrama de flujo?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Para medir distancias físicas entre todos los puestos',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Para visualizar actividades, decisiones y rutas de un procedimiento',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Para distribuir la carga económica entre centros de costo',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para registrar acciones simultáneas de ambas manos',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El diagrama de flujo representa la lógica del procedimiento y sus decisiones mediante rutas claramente diferenciadas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 11,
          texto:
            '¿Qué actividad representa el símbolo cuadrado en un cursograma analítico?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El traslado de una pieza entre estaciones productivas',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La espera temporal por disponibilidad de maquinaria',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La verificación de características o condiciones de calidad',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La conservación controlada de un lote en almacenamiento',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'En el cursograma analítico el cuadrado representa inspección, mientras que el círculo corresponde a operación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 12,
          texto:
            '¿Qué representa el símbolo de triángulo invertido en el cursograma?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una intervención que transforma el material de confección',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un desplazamiento entre dos áreas del proceso productivo',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una interrupción temporal antes de una operación posterior',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una permanencia bajo condiciones definidas de almacenamiento',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El triángulo invertido identifica almacenamiento controlado, diferente de la espera o demora temporal.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 13,
          texto: '¿Cuál es la finalidad del diagrama de recorrido?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Identificar trayectorias, cruces y retrocesos en el espacio físico',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Registrar las acciones de cada mano en columnas sincronizadas',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Presentar los procesos estratégicos y de apoyo organizacional',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Definir los parámetros de puntada de una máquina industrial',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El diagrama de recorrido sitúa los desplazamientos sobre el plano de trabajo y complementa los transportes del cursograma.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 14,
          texto: '¿Qué información permite examinar un diagrama bimanual?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Los costos derivados de las máquinas compartidas del módulo',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La coordinación, simultaneidad y esperas de ambas manos',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Las relaciones entre todos los procesos de la organización',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Los resultados comerciales de las prendas ya terminadas',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El diagrama bimanual registra acciones paralelas y esperas de las manos en una secuencia temporal compartida.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 15,
          texto: '¿Cuál es el alcance principal de un mapa de procesos?',
          imagen: '@/assets/actividad/imagen05.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Describir el recorrido exacto de una pieza entre máquinas',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Detallar cada movimiento corporal durante una costura',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Mostrar relaciones entre procesos estratégicos, operativos y de apoyo',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Señalar exclusivamente las inspecciones de una referencia textil',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El mapa de procesos ofrece una vista global de entradas, resultados e interacciones, no movimientos de una operación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 16,
          texto:
            '¿Qué criterio debe evaluarse antes de comparar beneficios económicos?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La preferencia del supervisor por determinada marca tecnológica',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La apariencia gráfica de los registros de una propuesta',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La cantidad de símbolos utilizados en los diagramas',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La conformidad técnica, la seguridad y la compatibilidad del material',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Una alternativa que incumple requisitos obligatorios debe descartarse antes de valorar ganancias o costos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 17,
          texto: '¿Qué debe cumplirse en una matriz de evaluación ponderada?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La suma de los pesos asignados debe equivaler al cien por ciento',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Cada alternativa debe recibir exactamente el mismo puntaje final',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La puntuación debe sustituir toda verificación técnica posterior',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El criterio económico debe tener siempre la mayor ponderación',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La ponderación integra pesos definidos previamente cuya suma equivale a uno o al cien por ciento.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 18,
          texto:
            '¿Qué información debe conservar una prueba del método mejorado?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solamente la opinión final del responsable de producción',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La referencia, los recursos, los ajustes y los resultados de calidad',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Únicamente el nombre comercial de la máquina utilizada',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La cifra de ahorro proyectado sin identificación de condiciones',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La prueba documenta las condiciones evaluadas y sus resultados para sustentar la aprobación o el ajuste del método.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 19,
          texto:
            '¿Cuándo una alternativa puede considerarse un método estandarizado?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cuando su uso se vuelve frecuente entre varios operarios',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cuando se comunica verbalmente sin registrar su versión',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Cuando ha sido evaluada, aprobada, documentada y comunicada',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Cuando reduce la duración de un ciclo sin validación',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El estándar requiere validación y control documental; la práctica habitual por sí sola no demuestra aprobación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
        {
          id: 20,
          texto: '¿Qué acción corresponde al control de versiones del método?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mantener simultáneamente todas las copias como vigentes',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Reemplazar las fechas del historial por nombres informales',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Permitir cambios de secuencia sin autorización documentada',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Identificar la versión vigente y retirar documentos obsoletos del uso',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El control de versiones previene el uso de instrucciones reemplazadas y conserva la trazabilidad de los cambios.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos técnicos abordados.',
        },
      ],
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra comprensión de optimización y tiempos de trabajo en la confección industrial.',
      mensaje_final_reprobado:
        'No se ha superado la actividad. Se recomienda revisar nuevamente el componente formativo e intentar otra vez la actividad.',
    },
  }),
}
</script>
