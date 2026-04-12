import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

const solutions = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Personas Físicas",
    description:
      "Declaraciones mensuales y anuales, trámites SAT, facturación electrónica y asesoría personalizada para contribuyentes independientes.",
    benefits: [
      "Declaraciones mensuales y anuales ante el SAT",
      "Regularización de adeudos fiscales",
      "Alta, cambio o actualización de régimen",
      "Facturación electrónica CFDI 4.0",
      "RESICO, Sueldos y Salarios, Arrendamiento",
      "Plan Personal de Retiro (PPR)",
      "Seguro de Gastos Médicos Mayores",
    ],
    color: "#1565C0",
    bgColor: "rgba(21, 101, 192, 0.08)",
    borderColor: "rgba(21, 101, 192, 0.2)",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: "PFAE y Pequeños Negocios",
    description:
      "Soluciones integrales de contabilidad, estrategia fiscal y financiera para personas físicas con actividad empresarial y pequeños negocios en crecimiento.",
    benefits: [
      "Contabilidad mensual y estados financieros",
      "Cálculo de impuestos: ISR, IVA, IMSS, Infonavit",
      "Plataformas digitales y Personas Morales",
      "Optimización de márgenes y EBITDA",
      "Control de flujo de efectivo y costos",
      "Seguro de Hombre Clave y Auto",
      "Vale de Gasolina Empresarial y Arrendamiento Puro",
    ],
    color: "#16F2A5",
    bgColor: "rgba(22, 242, 165, 0.08)",
    borderColor: "rgba(22, 242, 165, 0.25)",
    featured: true,
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="py-20 lg:py-28" style={{ background: "#F3F4F8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Soluciones para ti
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Ya seas persona física o tengas un negocio, tenemos el plan contable y fiscal perfecto para ti.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-8 border transition-all hover:shadow-xl"
              style={{
                border: s.featured ? `2px solid ${s.color}` : "1px solid rgba(0,0,0,0.08)",
                boxShadow: s.featured ? "0 8px 40px rgba(22, 242, 165, 0.12)" : undefined,
              }}
            >
              {s.featured && (
                <div
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold mb-4"
                  style={{ background: "rgba(22, 242, 165, 0.15)", color: "#059669" }}
                >
                  Más solicitado
                </div>
              )}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: s.bgColor, color: s.color }}
              >
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: "#1F2240" }}>{s.title}</h3>
              <p className="text-gray-500 mb-6">{s.description}</p>
              <ul className="space-y-2.5 mb-8">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 flex-shrink-0"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle cx="12" cy="12" r="10" fill={s.featured ? "#16F2A5" : "#1565C0"} opacity="0.15" />
                      <path d="M7 12l4 4 6-7" stroke={s.featured ? "#059669" : "#1565C0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm text-gray-600">{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag) {
                    (window as any).gtag("event", "click_whatsapp_servicios");
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all"
                style={
                  s.featured
                    ? { background: "#16F2A5", color: "#0a1628" }
                    : { background: "#1565C0", color: "white" }
                }
              >
                Conocer más
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
