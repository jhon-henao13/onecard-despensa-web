// src/components/CTASection.jsx
import React from 'react';
import { motion } from 'framer-motion';

import cardBlue from '../assets/hero-right/card-blue.webp';

const CTASection = ({ onOpenModal }) => {
  const handleQuoteClick = () => {
    if (typeof onOpenModal === 'function') {
      onOpenModal('');
    }
  };

  return (
    <section
      aria-label="Cotización de vales de despensa empresariales"
      className="relative w-full py-10 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 bg-[#003153] text-white overflow-x-clip"
    >
      {/* Halos ambientales con la paleta One Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-onecard-blue/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-onecard-sky/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 rounded-3xl border border-white/10 bg-gradient-to-r from-[#005C94] via-[#003F6B] to-[#001b2f] px-6 py-8 sm:px-10 sm:py-9 lg:px-12 lg:py-7 shadow-[0_24px_75px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-visible"
        >
          {/* IZQUIERDA: Tarjeta Azul Despensa */}
          <div className="relative flex-shrink-0 w-[185px] sm:w-[205px] lg:w-[215px] lg:-my-14 select-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-3xl bg-onecard-sky/30 blur-2xl"
            />
            <motion.img
              src={cardBlue}
              alt="Tarjeta One Card Vales de Despensa"
              initial={{ opacity: 0, y: 20, scale: 0.94, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: -1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              animate={{ y: [0, -8, 0] }}
              whileHover={{ y: -14, scale: 1.04, rotate: 0 }}
              className="relative z-10 w-full h-auto cursor-pointer rounded-2xl object-contain shadow-[0_24px_55px_-42px_rgba(0,0,0,0.75)] transition-shadow duration-300 hover:shadow-[0_30px_65px_-12px_rgba(0,183,235,0.45)]"
            />
          </div>

          {/* CENTRO: Título y Subtítulo */}
          <div className="flex-1 text-center lg:text-left space-y-2 sm:space-y-2.5 max-w-xl">
            <h2 className="text-[1.5rem] sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-white leading-[1.2]">
              ¿Listo para dar{' '}
              <span className="bg-gradient-to-r from-onecard-sky via-onecard-accent to-[#7DD3FC] bg-clip-text text-transparent">
                despensa a tu equipo?
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200/85">
              Solicita tu cotización sin compromiso y recibe una propuesta en
              menos de 24 horas.
            </p>
          </div>

          {/* DERECHA: Botón Píldora "Cotizar ahora →" */}
          <div className="w-full sm:w-auto flex-shrink-0">
            <motion.button
              type="button"
              onClick={handleQuoteClick}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F2F7FC] hover:bg-white px-7 py-3.5 text-sm sm:text-[15px] font-bold text-onecard-blue shadow-[0_0_32px_rgba(242,247,252,0.25)] hover:shadow-[0_0_40px_rgba(0,183,235,0.45)] transition-all duration-300"
            >
              <span>Cotizar ahora</span>
              <span
                aria-hidden="true"
                className="text-base font-semibold text-onecard-sky transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;