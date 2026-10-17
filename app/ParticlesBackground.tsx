"use client";

import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// init ve options component dışında: referansları sabit kalsın, parçacıklar her render'da yeniden yüklenmesin
const particlesInit = async (engine: Engine) => {
  await loadSlim(engine);
};

const options: ISourceOptions = {
  background: {
    color: {
      value: "transparent", // Arka plan rengini ana sayfadan alacak
    },
  },
  fpsLimit: 60,
  interactivity: {
    events: {
      onClick: {
        enable: true,
        mode: "push", // Tıklayınca yeni parçacıklar ekler
      },
      onHover: {
        enable: true,
        mode: "grab", // Mouse üzerine gelince çizgiler tutar
      },
    },
    modes: {
      push: {
        quantity: 4,
      },
      grab: {
        distance: 140,
        links: {
          opacity: 0.5,
        },
      },
    },
  },
  particles: {
    color: {
      value: "#06b6d4", // Cyan (Camgöbeği) rengi
    },
    links: {
      color: "#06b6d4",
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1,
    },
    move: {
      direction: "none",
      enable: true,
      outModes: {
        default: "bounce",
      },
      random: false,
      speed: 1, // Hızını buradan artırabilirsin
      straight: false,
    },
    number: {
      density: {
        enable: true,
        width: 800,
        height: 800,
      },
      value: 80, // Parçacık sayısı
    },
    opacity: {
      value: 0.3,
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 1, max: 3 },
    },
  },
  detectRetina: true,
};

const ParticlesBackground = () => {
  return (
    <ParticlesProvider init={particlesInit}>
      <Particles id="tsparticles" options={options} className="absolute inset-0 -z-10" />
    </ParticlesProvider>
  );
};

export default ParticlesBackground;
