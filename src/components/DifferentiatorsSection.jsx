// src/components/DifferentiatorsSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const DIFFERENTIATORS = [
  {
    title: 'Atención 24/7 real',
    description: 'Personas reales listas para resolver sin menús interminables.',
    icon: 'headset',
  },
  {
    title: 'Implementación ágil',
    description: 'Alta rápida y dispersión operativa en tiempos mínimos.',
    icon: 'rocket',
  },
  {
    title: 'Acompañamiento continuo',
    description: 'Soporte cercano en cada etapa de tu operación y cierres.',
    icon: 'handshake',
  },
  {
    title: 'Respuesta inmediata ante incidencias',
    description: 'Protocolos ágiles para proteger saldos y continuidad.',
    icon: 'bolt',
  },
];

const DifferentiatorIcon = ({ type }) => {
  const icons = {
    headset: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 00-2 2v2a2 2 0 002 2h1v-6H4zm16 0h1a2 2 0 012 2v2a2 2 0 01-2 2h-1v-6z"
      />
    ),
    rocket: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M15.5 14.5L9.5 8.5m6 6l3.5-3.5a2 2 0 00-2.83-2.83L12.67 11.67m2.83 2.83l-4.24 4.24a2 2 0 01-1.41.59H6v-3.83a2 2 0 01.59-1.41l4.24-4.24"
      />
    ),
    handshake: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M7 12l3-3 2 2 2-2 3 3m-10 0l-2.5 2.5a2 2 0 000 2.83l1.17 1.17a2 2 0 002.83 0L12 16l3.5 3.5a2 2 0 002.83 0l1.17-1.17a2 2 0 000-2.83L17 12"
      />
    ),
    bolt: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
      />
    ),
  };

  return (
    <svg
      className="h-5 w-5 text-onecard-accent transition-transform duration-300 group-hover:scale-110"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {icons[type]}
    </svg>
  );
};

const DifferentiatorsSection = () => {
  return (
    <section
      id="diferenciadores"
      aria-labelledby="diferenciadores-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#00111D] py-20 px-4 text-white sm:px-6 md:px-12 lg:py-28"
    >
      {/* Halos ambientales con la paleta One Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-96 rounded-full bg-onecard-blue/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-80 rounded-full bg-onecard-sky/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Columna Izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-5"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold tracking-[0.3em] text-slate-300 uppercase backdrop-blur-sm">
            LO QUE NOS HACE DIFERENTES
          </span>

          <h2
            id="diferenciadores-heading"
            className="text-3xl font-extrabold !tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]"
          >
            La diferencia no está en la tarjeta,{' '}
            <span className="bg-gradient-to-r from-onecard-sky via-onecard-accent to-[#7DD3FC] bg-clip-text text-transparent">
              está en el servicio
            </span>
          </h2>

          <p className="max-w-md text-sm !leading-[1.6] text-slate-300/80 sm:text-base">
            No basta con tener tecnología: lo que marca la diferencia es un
            equipo que responde, acompaña y resuelve cuando más lo necesitas.
          </p>
        </motion.div>

        {/* Columna Derecha: Grid 2x2 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
          {DIFFERENTIATORS.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative flex min-h-[162px] flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#081F31]/90 to-[#041421]/95 p-6 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 hover:border-onecard-accent/45 hover:shadow-[0_22px_60px_-18px_rgba(0,151,218,0.3)]"
            >
              {/* Resplandor superior sutil en hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-onecard-accent/0 to-transparent transition-all duration-300 group-hover:via-onecard-accent/70"
              />

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-300 group-hover:border-onecard-accent/40 group-hover:bg-onecard-sky/15">
                <DifferentiatorIcon type={item.icon} />
              </div>

              <div className="mt-5 space-y-1.5">
                <h3 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-onecard-accent sm:text-[17px]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300/75 sm:text-sm">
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

export default DifferentiatorsSection;