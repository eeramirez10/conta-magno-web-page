import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

export default function FinalCTA() {
  return (
    <section id="contacto" className="bg-dark-hero py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{ background: "rgba(22, 242, 165, 0.12)", color: "#16F2A5", border: "1px solid rgba(22, 242, 165, 0.25)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Atención remota disponible ahora
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-5" style={{ color: "#EAF0FF" }}>
          Da el primer paso hacia{" "}
          <span className="text-accent-green">tu tranquilidad fiscal</span>
        </h2>

        <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: "rgba(234, 240, 255, 0.7)" }}>
          Contáctanos hoy y agenda tu primera video llamada gratuita. Sin compromisos, sin tecnicismos. Solo claridad y estrategia para tu situación.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "click_contacto");
              }
            }}
            className="btn-whatsapp text-base px-8 py-4"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.141 1.548 5.878L0 24l6.304-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.915 0-3.715-.505-5.27-1.385l-.378-.223-3.742.904.945-3.635-.246-.388A9.952 9.952 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Hablar por WhatsApp ahora
          </a>
          <a
            href="#contacto"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "click_agendar_video_llamada");
              }
            }}
            className="btn-outline-light text-base px-8 py-4"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 10l4.553-2.069A1 1 0 0121 8.869v6.262a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
            Agendar video llamada
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm" style={{ color: "rgba(234, 240, 255, 0.5)" }}>
          <a
            href="mailto:asesorfiscal@contamagno.com.mx"
            className="flex items-center gap-2 hover:text-accent-green transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            asesorfiscal@contamagno.com.mx
          </a>
          <span className="hidden sm:block">·</span>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 10l4.553-2.069A1 1 0 0121 8.869v6.262a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
            Atención remota por video llamada
          </div>
        </div>
      </div>
    </section>
  );
}
