const testimonials = [
  {
    stars: 5,
    text: "Conta Magno me salvó de una situación fiscal muy complicada. Ahora entiendo mis impuestos y siempre estoy al corriente con el SAT. La atención es excelente.",
    name: "Laura Hernández",
    type: "Persona Física · RESICO",
    initials: "LH",
    color: "#1565C0",
  },
  {
    stars: 5,
    text: "Por fin tengo claridad sobre las finanzas de mi negocio. Me explicaron mi EBITDA, mis márgenes y cómo optimizar mis costos. 100% recomendado.",
    name: "Carlos Reyes",
    type: "Dueño de restaurante",
    initials: "CR",
    color: "#059669",
  },
  {
    stars: 5,
    text: "Pasé de tener meses sin declarar a estar completamente regularizado. El proceso fue muy sencillo gracias al acompañamiento de su equipo.",
    name: "Ana Martínez",
    type: "Freelancer · Plataformas Digitales",
    initials: "AM",
    color: "#7C3AED",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28" style={{ background: "#F3F4F8" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Cientos de personas físicas y negocios confían en Conta Magno para su contabilidad y estrategia fiscal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border transition-all hover:shadow-lg"
              style={{ border: "1px solid rgba(0,0,0,0.07)" }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#16F2A5">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-gray-600 mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: "#1F2240" }}>{t.name}</div>
                  <div className="text-xs text-gray-400">{t.type}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
