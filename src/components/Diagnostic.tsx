const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/5200000000000?text=${WA_MESSAGE}`;

const questions = [
  {
    icon: "📊",
    question: "¿Conoces tus márgenes de utilidad?",
    desc: "Saber cuánto ganas realmente en cada venta es clave para tomar decisiones.",
  },
  {
    icon: "📈",
    question: "¿Sabes cuál es tu EBITDA?",
    desc: "El EBITDA revela la salud operativa real de tu negocio.",
  },
  {
    icon: "⚖️",
    question: "¿Tienes claro tu punto de equilibrio?",
    desc: "Conocer cuánto debes vender para no perder es fundamental.",
  },
  {
    icon: "🚀",
    question: "¿Tu negocio crece o solo factura más?",
    desc: "Crecer en ventas sin rentabilidad puede destruir tu negocio.",
  },
];

export default function Diagnostic() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(21, 101, 192, 0.08)", color: "#1565C0", border: "1px solid rgba(21, 101, 192, 0.15)" }}
          >
            Diagnóstico financiero gratuito
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            ¿Realmente conoces{" "}
            <span style={{ color: "#1565C0" }}>tus números</span>?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Responde estas preguntas con honestidad. Si alguna te genera duda, necesitas hablar con nosotros.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {questions.map((q) => (
            <div
              key={q.question}
              className="flex gap-4 p-5 rounded-xl border transition-all hover:shadow-md"
              style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#F8F9FF" }}
            >
              <div className="text-2xl flex-shrink-0">{q.icon}</div>
              <div>
                <h4 className="font-bold text-sm mb-1" style={{ color: "#1F2240" }}>{q.question}</h4>
                <p className="text-xs text-gray-500">{q.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl p-8 lg:p-12 text-center"
          style={{
            background: "linear-gradient(135deg, #0d2045 0%, #1565C0 100%)",
          }}
        >
          <h3 className="text-2xl lg:text-3xl font-extrabold mb-4" style={{ color: "#EAF0FF" }}>
            Convierte tus números en{" "}
            <span className="text-accent-green">decisiones inteligentes.</span>
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: "rgba(234, 240, 255, 0.75)" }}>
            Agenda una video llamada gratuita con nuestro equipo y descubre cómo Conta Magno puede transformar la salud financiera de tu negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-8 py-3.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.141 1.548 5.878L0 24l6.304-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.915 0-3.715-.505-5.27-1.385l-.378-.223-3.742.904.945-3.635-.246-.388A9.952 9.952 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Quiero mi diagnóstico gratuito
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
