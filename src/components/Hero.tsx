import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

const metrics = [
  { value: "500+", label: "Clientes atendidos" },
  { value: "100%", label: "Cumplimiento fiscal" },
  { value: "8 años", label: "Experiencia" },
  { value: "Remoto", label: "Atención flexible" },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100dvh] pt-28 lg:pt-36 pb-0 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-center bg-cover bg-fixed"
        style={{ backgroundImage: "url('/hero-fiscal-bg-real.jpg')", backgroundAttachment: "fixed" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(10, 22, 40, 0.92) 0%, rgba(13, 32, 69, 0.88) 45%, rgba(16, 48, 96, 0.75) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-48"
        style={{
          background: "linear-gradient(to bottom, rgba(10, 22, 40, 0) 0%, rgba(10, 22, 40, 0.92) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-24">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ background: "rgba(22, 242, 165, 0.12)", color: "#16F2A5", border: "1px solid rgba(22, 242, 165, 0.25)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Asesoría contable y fiscal con enfoque estratégico
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6" style={{ color: "#EAF0FF" }}>
              Cuidamos tus impuestos y{" "}
              <span className="text-accent-green">fortalecemos tus finanzas.</span>
            </h1>

            <p className="text-lg lg:text-xl leading-relaxed mb-8" style={{ color: "rgba(234, 240, 255, 0.75)" }}>
              Cumplimiento fiscal, estrategia financiera y protección patrimonial para personas físicas y pequeños negocios en México. Asesoría 100% remota por video llamada.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag) {
                    (window as any).gtag("event", "click_whatsapp_hero");
                  }
                }}
                className="btn-whatsapp text-base px-6 py-3.5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.141 1.548 5.878L0 24l6.304-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.915 0-3.715-.505-5.27-1.385l-.378-.223-3.742.904.945-3.635-.246-.388A9.952 9.952 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                Hablar por WhatsApp
              </a>
              <a
                href="#contacto"
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag) {
                    (window as any).gtag("event", "click_agendar_video_llamada");
                  }
                }}
                className="btn-outline-light text-base px-6 py-3.5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 10l4.553-2.069A1 1 0 0121 8.869v6.262a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
                Agendar video llamada
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="relative w-full max-w-md mx-auto rounded-2xl p-8 text-center"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(20px)"
              }}
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ background: "linear-gradient(135deg, #1565C0, #16F2A5)" }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                  <path d="M7 8h2M7 11h2M11 8h6M11 11h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: "#EAF0FF" }}>Asesoría Financiera Integral</h3>
              <p className="text-sm mb-6" style={{ color: "rgba(234, 240, 255, 0.6)" }}>
                SAT · Contabilidad · Planeación fiscal · Seguros · Retiro
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["RESICO", "PFAE", "Plataformas", "Arrendamiento"].map((r) => (
                  <div
                    key={r}
                    className="px-3 py-2 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(21, 101, 192, 0.3)", color: "#90CAF9", border: "1px solid rgba(21, 101, 192, 0.4)" }}
                  >
                    {r}
                  </div>
                ))}
              </div>
              <div
                className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{ background: "#16F2A5", color: "#0a1628" }}
              >
                100% Remoto
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "rgba(0,0,0,0.2)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`py-6 px-6 text-center ${i < metrics.length - 1 ? "metric-divider" : ""}`}
              >
                <div className="text-2xl lg:text-3xl font-extrabold text-accent-green">{m.value}</div>
                <div className="text-sm mt-1" style={{ color: "rgba(234, 240, 255, 0.6)" }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
