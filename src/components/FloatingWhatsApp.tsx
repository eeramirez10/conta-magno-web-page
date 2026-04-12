import { useCallback, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

export default function FloatingWhatsApp() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(useTransform(pointerX, [-120, 120], [-10, 10]), {
    stiffness: 140,
    damping: 20,
    mass: 0.2,
  });
  const y = useSpring(useTransform(pointerY, [-120, 120], [-10, 10]), {
    stiffness: 140,
    damping: 20,
    mass: 0.2,
  });

  const handlePointerMove = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      pointerX.set(event.clientX - (rect.left + rect.width / 2));
      pointerY.set(event.clientY - (rect.top + rect.height / 2));
    },
    [pointerX, pointerY]
  );

  const resetPointer = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp de Conta Magno"
      className="wa-float"
      style={{ x, y }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
      onBlur={resetPointer}
      whileTap={{ scale: 0.98, y: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      onClick={() => {
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "click_whatsapp_floating");
        }
      }}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__pulse wa-float__pulse--delay" aria-hidden="true" />

      <span className="text-white flex justify-center items-center" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.141 1.548 5.878L0 24l6.304-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.915 0-3.715-.505-5.27-1.385l-.378-.223-3.742.904.945-3.635-.246-.388A9.952 9.952 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </span>
      <span className="wa-float__hover-label">Hablamos</span>
    </motion.a>
  );
}
