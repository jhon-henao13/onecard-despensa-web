// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';

import cardBlue from '../assets/hero-right/card-blue.webp';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const HIGHLIGHTS = [
  'Control de saldos y movimientos en tiempo real',
  'Dispersión ágil y sin procesos manuales',
  'Atención 24/7 sin menús ni esperas',
];

const METRICS = [
  { value: '900K+', label: 'Establecimientos' },
  { value: 'SAT', label: 'Certificada' },
  { value: '24/7', label: 'Dispersión' },
  { value: '53%', label: 'Deducible' },
];

const Hero = ({ onOpenModal, onScrollToBenefits }) => {
  const handleDemoClick = () => {
    if (typeof onOpenModal === 'function') {
      onOpenModal('');
    }
  };

  const handleBenefitsClick = () => {
    if (typeof onScrollToBenefits === 'function') {
      onScrollToBenefits();
      return;
    }

    const target = document.getElementById('beneficios');
    if (target) {
      const navbarOffset = 92;
      const startY = window.scrollY;
      const targetY =
        target.getBoundingClientRect().top + window.scrollY - navbarOffset;
      const distance = targetY - startY;
      const duration = Math.min(900, Math.max(450, Math.abs(distance) * 0.25));
      let startTime = null;

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) window.requestAnimationFrame(step);
      };

      window.requestAnimationFrame(step);
    } else if (typeof onOpenModal === 'function') {
      onOpenModal('');
    }
  };

  return (
    <section
      aria-label="Vales de despensa empresariales"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#F4F8FB] via-[#EAF3FA] to-[#DCECF7] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Halos decorativos con la paleta One Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-onecard-sky/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-onecard-blue/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-8">
        {/* Columna Izquierda: Copy, Beneficios, CTAs y Métricas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 lg:col-span-7"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-onecard-dark sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
          >
            Vales de despensa con{' '}
            <span className="mt-1 block bg-gradient-to-r from-onecard-blue via-onecard-sky to-onecard-accent bg-clip-text text-transparent">
              control total y soporte real 24/7
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Administra, dispersa y da seguimiento a tu prestación de despensa en
            minutos, con una plataforma simple y un equipo que sí te responde
            cuando lo necesitas.
          </motion.p>

          {/* Lista de beneficios */}
          <motion.ul variants={itemVariants} className="space-y-2.5 pt-1">
            {HIGHLIGHTS.map((text) => (
              <li
                key={text}
                className="flex items-center gap-3 text-sm font-medium text-slate-700 sm:text-base"
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-onecard-sky/15 text-onecard-blue">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <span>{text}</span>
              </li>
            ))}
          </motion.ul>

          {/* Botones CTA */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={handleDemoClick}
              className="group inline-flex cursor-pointer items-center justify-center rounded-3xl bg-gradient-to-r from-onecard-blue to-onecard-sky px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-onecard-sky/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-onecard-sky/35 active:translate-y-0 sm:text-base"
            >
              Agendar una demo
            </button>

            <button
              type="button"
              onClick={handleBenefitsClick}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-3xl border border-onecard-sky/40 bg-white/85 px-6 py-3.5 text-sm font-semibold text-onecard-blue backdrop-blur-sm transition-all duration-300 hover:border-onecard-sky hover:bg-white sm:text-base"
            >
              <span>Ver beneficios</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.div>

          {/* Barra Inferior de 4 Métricas */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid max-w-xl grid-cols-2 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/90 bg-white/90 py-4 shadow-sm backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          >
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center justify-center px-3 py-2 text-center sm:py-0"
              >
                <span className="text-lg font-extrabold text-onecard-blue sm:text-xl">
                  {metric.value}
                </span>
                <span className="mt-0.5 text-xs font-medium text-slate-500">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Tarjeta Azul Despensa con Levitación y Resplandor */}
        <div className="relative flex h-[380px] w-full items-center justify-center select-none sm:h-[440px] lg:col-span-5 lg:h-[490px]">
          {/* Aura radial detrás de la tarjeta */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-onecard-sky/60 blur-3xl sm:h-80 sm:w-80"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94, rotate: -2 }}
            animate={{
              opacity: 1,
              y: [0, -12, 0],
              scale: 1,
              rotate: [-1.5, 1.5, -1.5],
            }}
            transition={{
              opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              y: {
                duration: 5.2,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              },
              rotate: {
                duration: 7.5,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              },
            }}
            whileHover={{ scale: 1.04, y: -16 }}
            className="relative z-10 w-[245px] cursor-pointer sm:w-[285px] lg:w-[310px]"
          >
            <img
              src={cardBlue}
              alt="Tarjeta One Card Vales de Despensa"
              className="h-auto w-full rounded-3xl object-contain  transition-shadow duration-300 hover:shadow-[0_34px_85px_-35px_rgba(0,151,218,0.45)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;