'use client';

import Image from 'next/image';

interface LogoProps {
  /** Fondo sobre el que se pinta: 'dark' (navy) -> texto blanco; 'light' (blanco) -> texto navy. */
  variant?: 'dark' | 'light';
  /** Alto de la marca geométrica en px; el wordmark escala en proporción. */
  markSize?: number;
  className?: string;
  /** Precarga con prioridad alta. Por defecto no: el header y el footer comparten este
   *  componente y el homepage ya precarga el logo del hero (evita precargas duplicadas). */
  priority?: boolean;
}

// Marca geométrica de Promocionales J&J (misma que la web de JJ), PNG transparente 497x358.
// El wordmark se renderiza como texto real: nítido a cualquier tamaño y en el color del fondo.
const MARK_ASPECT = 497 / 358;

export function Logo({ variant = 'dark', markSize = 44, className = '', priority = false }: LogoProps) {
  const height = markSize;
  const width = Math.round(height * MARK_ASPECT);
  const textColor = variant === 'light' ? 'text-navy' : 'text-white';

  return (
    <span className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span className="flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.04] will-change-transform">
        <Image
          src="/img/brand/promocionalesjj-icon.png"
          alt=""
          width={width}
          height={height}
          priority={priority}
          style={{ height, width: 'auto' }}
        />
      </span>
      <span
        className={`font-extrabold leading-none tracking-tight transition-colors duration-300 ${textColor}`}
        style={{ fontSize: Math.round(height * 0.5) }}
      >
        <span className="block text-[0.68em] font-bold uppercase tracking-[0.08em] opacity-90">Promocionales</span>
        <span className="block text-[1.05em]">J&amp;J</span>
      </span>
    </span>
  );
}
