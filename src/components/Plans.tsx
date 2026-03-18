const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/5200000000000?text=${WA_MESSAGE}`;

const plans = [
  {
    name: "Paquete Básico",
    price: "Desde $800",
    period: "/mes",
    desc: "Para personas físicas con necesidades contables básicas.",
    features: [
      "Contabilidad mensual",
      "Cálculo y presentación de impuestos",
      "Asesoría contable y fiscal",
      "Atención por WhatsApp",
      "Facturación electrónica",
    ],
    cta: "Solicitar por WhatsApp",
    featured: false,
  },
  {
    name: "Paquete Integral",
    price: "Desde $1,800",
    period: "/mes",
    desc: "La solución completa para PFAE y pequeños negocios.",
    features: [
      "Contabilidad mensual completa",
      "Cálculo y presentación de impuestos",
      "Presentación de estados financieros",
      "Asesoría contable, fiscal y financiera",
      "Análisis de márgenes y EBITDA",
      "Control de flujo de efectivo",
      "Video llamadas ilimitadas",
    ],
    cta: "Solicitar por WhatsApp",
    featured: true,
    badge: "Más popular",
  },
  {
    name: "Plan Personalizado",
    price: "A medida",
    period: "",
    desc: "Para necesidades especiales o negocios en crecimiento que requieren soluciones únicas.",
    features: [
      "Todo lo del Paquete Integral",
      "Planeación fiscal estratégica",
      "Seguro de Gastos Médicos Mayores",
      "Plan Personal de Retiro (PPR)",
      "Seguro de Hombre Clave",
      "Vale de Gasolina Empresarial",
      "Arrendamiento Puro",
    ],
    cta: "Contactar por WhatsApp",
    featured: false,
  },
];

export default function Plans() {
  return (
    <section id="planes" className="bg-dark-section py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#EAF0FF" }}>
            Planes que se adaptan a ti
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(234, 240, 255, 0.65)" }}>
            Sin contratos forzosos. Sin letras pequeñas. Solo asesoría contable y fiscal de calidad.
          </p>
          <div
            className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full text-sm"
            style={{ background: "rgba(22, 242, 165, 0.1)", color: "#16F2A5", border: "1px solid rgba(22, 242, 165, 0.2)" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Precios con IVA incluido
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl p-8 flex flex-col transition-all ${
                p.featured
                  ? "ring-2"
                  : ""
              }`}
              style={{
                background: p.featured
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(255,255,255,0.04)",
                border: p.featured
                  ? "2px solid rgba(22, 242, 165, 0.5)"
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: p.featured ? "0 0 40px rgba(22, 242, 165, 0.15)" : undefined,
              }}
            >
              {p.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{ background: "#16F2A5", color: "#0a1628" }}
                >
                  {p.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: "#EAF0FF" }}>{p.name}</h3>
                <p className="text-sm mb-4" style={{ color: "rgba(234, 240, 255, 0.55)" }}>{p.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-3xl font-extrabold"
                    style={{ color: p.featured ? "#16F2A5" : "#EAF0FF" }}
                  >
                    {p.price}
                  </span>
                  {p.period && (
                    <span className="text-sm" style={{ color: "rgba(234, 240, 255, 0.5)" }}>
                      {p.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg
                      className="flex-shrink-0 mt-0.5"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 12l4 4 6-7"
                        stroke={p.featured ? "#16F2A5" : "rgba(234, 240, 255, 0.5)"}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm" style={{ color: "rgba(234, 240, 255, 0.75)" }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag) {
                    (window as any).gtag("event", "click_whatsapp_planes");
                  }
                }}
                className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-sm transition-all w-full"
                style={
                  p.featured
                    ? { background: "#16F2A5", color: "#0a1628" }
                    : { background: "rgba(255,255,255,0.08)", color: "#EAF0FF", border: "1px solid rgba(255,255,255,0.15)" }
                }
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.141 1.548 5.878L0 24l6.304-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.915 0-3.715-.505-5.27-1.385l-.378-.223-3.742.904.945-3.635-.246-.388A9.952 9.952 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
