// src/components/ProblemSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PROBLEMS = [
  {
    number: '01',
    title: 'Procesos manuales que consumen tiempo',
    description: 'Horas perdidas en tareas repetitivas que podrían automatizarse.',
    icon: 'clock',
  },
  {
    number: '02',
    title: 'Falta de control sobre el uso del beneficio',
    description: 'Sin visibilidad real de cómo se utiliza la prestación.',
    icon: 'eyeOff',
  },
  {
    number: '03',
    title: 'Soporte lento o inexistente',
    description: 'Esperas largas y respuestas que nunca llegan a tiempo.',
    icon: 'headset',
  },
  {
    number: '04',
    title: 'Ventanas de tiempo específicas para dispersar',
    description: 'Restricciones rígidas que limitan la operación de tu empresa.',
    icon: 'calendar',
  },
  {
    number: '05',
    title: 'Costos ocultos',
    description: 'Cargos sorpresa que afectan tu presupuesto y rentabilidad.',
    icon: 'eye',
  },
];

const ProblemIcon = ({ type }) => {
  const paths = {
    clock: (
      <>
        <circle cx="12" cy="12" r="9" strokeWidth={1.85} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M12 7v5l3 2" />
      </>
    ),
    eyeOff: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.85}
        d="M3 3l18 18M10.58 10.58A2 2 0 0012 14a2 2 0 001.42-.59M9.88 4.24A9.94 9.94 0 0112 4c5 0 9.27 3.11 11 8a11.83 11.83 0 01-2.16 3.56M6.61 6.61A11.89 11.89 0 001 12c1.73 4.89 6 8 11 8a9.77 9.77 0 005.39-1.61"
      />
    ),
    headset: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.85}
        d="M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 00-2 2v2a2 2 0 002 2h1v-6H4zm16 0h1a2 2 0 012 2v2a2 2 0 01-2 2h-1v-6z"
      />
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.5" strokeWidth={1.85} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M3 10h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01" />
      </>
    ),
    eye: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.85}
          d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"
        />
        <circle cx="12" cy="12" r="3" strokeWidth={1.85} />
      </>
    ),
  };

  return (
    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {paths[type]}
    </svg>
  );
};

const ProblemSection = () => {
  return (
    <section
      id="el-problema"
      aria-labelledby="problema-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#F4F8FB] via-[#EEF5FB] to-[#E3EFF9] py-20 px-4 text-onecard-dark sm:px-6 md:px-12 lg:py-28"
    >
      {/* Halos decorativos suaves de marca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-onecard-sky/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-onecard-blue/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Columna Izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:sticky lg:top-28 lg:col-span-5"
        >
          <span className="inline-flex items-center rounded-full border border-onecard-blue/15 bg-white/85 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-onecard-blue uppercase shadow-sm backdrop-blur-sm">
            EL PROBLEMA
          </span>

          <h2
            id="problema-heading"
            className="text-3xl font-extrabold tracking-tight text-onecard-blue sm:text-4xl lg:text-[2.7rem] lg:leading-[1.15]"
          >
            Gestionar el monedero electrónico de despensa no debería ser complicado
          </h2>

          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Si hoy tu operación implica procesos manuales, falta de visibilidad o
            tiempos de respuesta lentos, no es un problema de tu equipo... es del
            sistema que estás usando.
          </p>

          <div className="pt-2">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-5 py-3 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-onecard-sky opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-onecard-blue" />
              </span>
              <span className="text-sm font-semibold text-onecard-dark">
                5 fricciones que frenan tu operación
              </span>
            </div>
          </div>
        </motion.div>

        {/* Columna Derecha: Lista numerada de fricciones */}
        <div className="space-y-4 lg:col-span-7">
          {PROBLEMS.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ x: 6 }}
              className="group relative flex items-center gap-5 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_10px_30px_-15px_rgba(0,37,62,0.16)] backdrop-blur-sm transition-all duration-300 hover:border-onecard-sky/40 hover:shadow-[0_18px_40px_-16px_rgba(0,151,218,0.28)] sm:gap-6 sm:px-6 sm:py-5"
            >
              {/* Número discreto en esquina superior */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-3.5 text-[10px] font-bold tracking-wider text-slate-400 transition-colors duration-300 group-hover:text-onecard-sky"
              >
                {item.number}
              </span>

              {/* Ícono en bloque degradado */}
              <div className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-onecard-blue via-onecard-sky to-onecard-accent shadow-md shadow-onecard-blue/25 transition-transform duration-300 group-hover:scale-105">
                <ProblemIcon type={item.icon} />
              </div>

              {/* Contenido */}
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="text-base font-bold text-onecard-blue transition-colors duration-200 group-hover:text-onecard-sky sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;