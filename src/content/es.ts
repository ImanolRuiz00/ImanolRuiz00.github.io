import type { SiteContent } from '@/types'

export const es: SiteContent = {
  nav: {
    approach: 'Enfoque',
    evidence: 'Evidencia',
    projects: 'Proyectos',
    education: 'Formación',
    contact: 'Contacto',
    cta: 'Iniciar conversación',
  },
  hero: {
    eyebrow: 'Análisis de problemas complejos',
    headline: 'Conecto tecnología y negocio para resolver los problemas complejos.',
    subhead:
      'Un analista que conecta tecnología y negocio para convertir situaciones de alta incertidumbre en dirección clara y resultados medibles.',
    cta: 'Tráeme un problema',
    secondaryCta: 'Ver cómo trabajo',
  },
  valueProp: {
    eyebrow: 'Enfoque',
    title: 'Pensamiento riguroso aplicado a problemas que cruzan disciplinas.',
    lead: 'El valor no es una tecnología ni un título. Es la capacidad de mirar una situación enredada, encontrar la estructura que la sostiene y decidir qué hacer con ella.',
    items: [
      {
        title: 'Análisis bajo incertidumbre',
        body: 'Descompongo situaciones ambiguas y de alto impacto en sus variables de fondo, separando lo que importa del ruido antes de comprometer una dirección.',
      },
      {
        title: 'Tecnología y negocio',
        body: 'Traduzco entre la realidad técnica y la intención del negocio, para que el esfuerzo de ingeniería se mapee a decisiones que mueven la operación y la estrategia.',
      },
      {
        title: 'Del análisis a la dirección',
        body: 'El hallazgo solo cuenta cuando cambia lo que hace la organización. Convierto análisis en decisiones, y decisiones en ejecución con resultados concretos.',
      },
      {
        title: 'Aprendizaje rápido de dominios',
        body: 'De mecatrónica a logística a datos financieros, aprendo rápido un dominio nuevo cuando el problema lo exige, y lo conecto con el resto.',
      },
    ],
  },
  evidence: {
    eyebrow: 'Evidencia de capacidad',
    title: 'Problemas analizados, decisiones tomadas, resultados entregados.',
    lead: 'Cada caso empieza por el resultado. Detrás está el análisis, las decisiones y la ejecución que lo produjeron.',
    cases: [
      {
        id: 'noaide',
        result: 'Reduje el error humano y el tiempo de ejecución ~50% en los flujos operativos centrales.',
        context:
          'Una startup de logística operando procesos críticos de forma manual y propensa a errores, dispersos en fuentes desconectadas, sin una vista confiable para decisiones estratégicas.',
        analysis:
          'Mapeé por dónde entraban los datos al negocio, dónde se rompían y qué decisiones dependían de ellos, aislando los flujos donde la automatización compone valor en lugar de solo parchar síntomas.',
        decisions:
          'Prioricé primero los pipelines de ingesta y transformación de datos, y luego los dashboards de decisión para rutas, control presupuestal y análisis financiero.',
        execution:
          'Construí automatización en Python y herramientas de integración, desplegué modelos de regresión para optimizar selección de rutas y costos, y coordiné equipos técnicos y de negocio en torno a decisiones basadas en datos.',
        domains: ['Logística', 'Automatización', 'Modelos de regresión', 'Dashboards BI'],
      },
      {
        id: 'restaurant',
        result: 'Rediseñé un menú y una estrategia de ventas en torno a cómo compran realmente los clientes.',
        context:
          'Un restaurante con un historial transaccional rico pero sin uso en SQL — registros de ventas, menús y tickets — y decisiones tomadas por intuición.',
        analysis:
          'Apliqué market basket analysis y árboles de decisión sobre los datos transaccionales para revelar patrones reales de consumo y afinidades entre productos ocultas en el ruido.',
        decisions:
          'Identifiqué qué productos emparejar, promover y reposicionar, convirtiendo patrones estadísticos en movimientos concretos de menú y marketing.',
        execution:
          'Entregué recomendaciones accionables en Python y Excel que mejoraron las ventas de producto y afinaron las decisiones de marketing.',
        domains: ['Consultoría de datos', 'Market basket analysis', 'Árboles de decisión', 'SQL'],
      },
      {
        id: 'lseg',
        result: 'Fortalecí las librerías detrás de sistemas de datos financieros en un proveedor global.',
        context:
          'Refinitiv / LSEG — infraestructura de datos financieros donde la fiabilidad y la integración correcta no son negociables.',
        analysis:
          'Trabajé dentro de librerías Java existentes y migraciones de componentes, donde lo difícil es entender un sistema grande lo suficiente como para cambiarlo con seguridad.',
        decisions:
          'Enfoqué el esfuerzo en pruebas de integración y en la corrección de las migraciones para proteger los sistemas que dependían de esos datos.',
        execution:
          'Desarrollé y di soporte a librerías Java, contribuí a migraciones de componentes y ejecuté pruebas de integración dentro de un entorno corporativo de gestión de proyectos.',
        domains: ['Datos financieros', 'Java', 'Migración de sistemas', 'Pruebas de integración'],
      },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo seleccionado, ordenado por impacto.',
    lead: 'Trabajo independiente y académico donde el problema cruzó ingeniería, datos y el mundo físico.',
    items: [
      {
        id: 'vision-qa',
        outcome: 'Un sistema automatizado de inspección de calidad para componentes industriales.',
        title: 'Inspección por visión por computadora con RA y nube',
        description:
          'Tesis de ingeniería: un sistema de visión por computadora en Python que inspecciona la calidad de componentes industriales, con visualización en realidad aumentada y almacenamiento en la nube con AWS + SQL — conectando mecatrónica, visión y datos en la nube en un solo pipeline.',
        domains: ['Visión por computadora', 'Realidad aumentada', 'AWS', 'Python'],
      },
      {
        id: 'iot-lab',
        outcome: 'Datos de sensores en tiempo real, visualizados en la web.',
        title: 'Laboratorio virtual de IoT',
        description:
          'Una plataforma web que captura y visualiza datos de sensores en tiempo real sobre AWS — uniendo la instrumentación física con una interfaz servida desde la nube.',
        domains: ['IoT', 'Datos en tiempo real', 'AWS', 'Plataforma web'],
      },
    ],
  },
  education: {
    eyebrow: 'Formación',
    title: 'Dónde se construyó la forma de pensar.',
    lead: 'Un camino de la ingeniería física hacia los datos y el negocio — el origen del enfoque interdisciplinario.',
    items: [
      {
        id: 'masters',
        degree: 'Maestría en Tecnologías de la Información y Analítica de Datos',
        institution: 'Universidad Anáhuac',
        period: '2025 — Presente',
      },
      {
        id: 'bsc',
        degree: 'Ingeniería en Mecatrónica',
        institution: 'Instituto Politécnico Nacional (UPIIH)',
        period: '2018 — 2023',
        detail:
          'Tesis: inspección de calidad por visión por computadora para componentes industriales con RA y AWS. Semestre de intercambio en Lingnan University, Hong Kong.',
      },
    ],
    languagesLabel: 'Idiomas',
    languages: ['Español — Nativo', 'Inglés — B2/C1 (TOEFL ITP 553)', 'Italiano — A1', 'Japonés — N5/N4'],
    certificationsLabel: 'Certificaciones',
    certifications: ['Microsoft Azure Fundamentals (AZ-900)', 'Análisis y visualización de datos (Platzi)'],
  },
  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un problema que valga la pena analizar?',
    lead: 'Describe la situación con tus propias palabras. Mientras más enredada se vea, más interesante es.',
    nameLabel: 'Nombre',
    namePlaceholder: 'Tu nombre',
    emailLabel: 'Correo',
    emailPlaceholder: 'tu@empresa.com',
    messageLabel: 'El problema',
    messagePlaceholder: '¿Qué estás tratando de entender, decidir o resolver?',
    submit: 'Enviar',
    directLine: 'O contáctame directamente:',
  },
  footer: {
    tagline: 'Analizar correctamente los problemas complejos es el centro del trabajo.',
    rights: 'Todos los derechos reservados.',
  },
  disciplines: ['Ingeniería', 'Datos', 'Negocio', 'Nube', 'Estrategia', 'Automatización'],
}
