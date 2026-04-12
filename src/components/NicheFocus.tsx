import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

const helpItems = [
  "Declarar correctamente tus ganancias en trading (acciones, opciones, crypto)",
  "Pagar solo lo justo (sin errores ni multas)",
  "Regularizar ingresos de Amazon, e-commerce o servicios digitales",
  "Optimizar tu carga fiscal de forma legal",
  "Tener claridad total de tus finanzas",
];

const specialistItems = [
  "Traders (Thinkorswim, brokers internacionales)",
  "Vendedores en Amazon / e-commerce",
  "Ingresos en dólares",
  "Negocios digitales",
];

export default function NicheFocus() {
  return (
    <section id="nicho" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            ¿A quién ayudamos en{" "}
            <span style={{ color: "#1565C0" }}>Conta Magno</span>?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Enfocamos la asesoría fiscal y financiera en actividades digitales con mayor complejidad
            fiscal para que tengas control, cumplimiento y crecimiento sostenible.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="card-feature">
            <h3 className="text-xl font-bold mb-5" style={{ color: "#1F2240" }}>
              Te ayudamos a:
            </h3>
            <ul className="space-y-3">
              {helpItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="mt-1 flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="#16F2A5" />
                  </svg>
                  <span className="text-sm sm:text-base text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            className="rounded-2xl p-6 sm:p-8 flex flex-col"
            style={{
              background: "linear-gradient(135deg, #0d2045 0%, #12355f 100%)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <h3 className="text-xl font-bold mb-5" style={{ color: "#EAF0FF" }}>
              Especialista en:
            </h3>
            <ul className="space-y-3 mb-8">
              {specialistItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="mt-1 flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="#16F2A5" />
                  </svg>
                  <span className="text-sm sm:text-base" style={{ color: "rgba(234, 240, 255, 0.85)" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-sm sm:text-base mb-6" style={{ color: "rgba(234, 240, 255, 0.78)" }}>
              Convierte tu actividad online en un negocio formal, rentable y sin riesgos fiscales.
            </p>

            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-auto w-fit"
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).gtag) {
                  (window as any).gtag("event", "click_whatsapp_nicho");
                }
              }}
            >
              Quiero orientación especializada
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
