import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

const impactQuestions = [
  "¿Estás seguro de que lo estás haciendo correctamente?",
  "¿Sabes si estás aprovechando todas las deducciones fiscales disponibles?",
  "¿Estás seguro de que no estás cometiendo errores que puedan generar multas o recargos?",
  "¿Podrías enfrentar una revisión o requerimiento sin saberlo?"
];

const impactSupport = [
  "Cumplir correctamente con tus obligaciones fiscales",
  "Evitar multas y sanciones",
  "Optimizar tu carga fiscal de forma legal",
  "Tener tranquilidad con tu contabilidad"
];

const regimens = [
  "RESICO",
  "Personas Físicas con Actividad Empresarial",
  "Sueldos y Salarios",
  "Plataformas Digitales",
  "Arrendamiento",
  "Personas Morales"
];

const services = [
  "Declaraciones mensuales y anuales",
  "Regularización ante el SAT",
  "Facturación electrónica",
  "Asesoría fiscal personalizada",
  "Alta y cambios de régimen"
];

export default function Impuestos() {
  return (
    <section id="impuestos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(21, 101, 192, 0.08)",
              color: "#1565C0",
              border: "1px solid rgba(21, 101, 192, 0.15)"
            }}
          >
            Cumplimiento fiscal
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Impuestos sin estrés
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            ¿Estás calculando tus impuestos por tu cuenta?
          </p>
        </div>

        <article className="mb-8">
          <ul className="space-y-3 mb-8">
            {impactQuestions.map((question) => (
              <li key={question} className="flex items-start gap-3">
                <span className="text-blue-700 font-bold leading-none mt-0.5" aria-hidden="true">
                  •
                </span>
                <span className="text-sm sm:text-base font-semibold" style={{ color: "#1F2240" }}>
                  {question}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="mb-8">
          <h3 className="text-xl sm:text-2xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Muchas personas presentan sus impuestos por su cuenta, pero un pequeño error puede convertirse en un problema costoso.
          </h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
            En nuestro despacho te ayudamos a:
          </p>
          <ul className="space-y-2">
            {impactSupport.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-green-600 font-bold leading-none mt-0.5" aria-hidden="true">
                  ✓
                </span>
                <span className="text-sm sm:text-base text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="card-feature mb-10">
          <h3 className="text-xl sm:text-2xl font-extrabold mb-3" style={{ color: "#1F2240" }}>
            Cumple con tus obligaciones fiscales sin estrés
          </h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
            Atendemos todos los regímenes fiscales:
          </p>

          <div className="grid gap-6 lg:grid-cols-2 mb-6">
            <ul className="space-y-2">
              {regimens.map((regime) => (
                <li key={regime} className="flex items-start gap-3">
                  <span className="text-blue-700 font-bold leading-none mt-0.5" aria-hidden="true">
                    ◆
                  </span>
                  <span className="text-sm sm:text-base text-gray-700">{regime}</span>
                </li>
              ))}
            </ul>

            <div>
              <p className="text-sm sm:text-base font-semibold mb-3" style={{ color: "#1F2240" }}>
                Servicios:
              </p>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service} className="flex items-start gap-3">
                    <span className="text-blue-700 font-bold leading-none mt-0.5" aria-hidden="true">
                      ◆
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-base sm:text-lg font-bold mb-2" style={{ color: "#1F2240" }}>
            Evita multas y problemas con el SAT
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Nos encargamos de todo para que tú te enfoques en tu negocio.
          </p>
        </article>

        <div
          className="rounded-2xl p-8 lg:p-12 text-center"
          style={{ background: "linear-gradient(135deg, #0d2045 0%, #1565C0 100%)" }}
        >
          <h3 className="text-2xl lg:text-3xl font-extrabold mb-4" style={{ color: "#EAF0FF" }}>
            Agenda tu asesoría fiscal hoy mismo
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: "rgba(234, 240, 255, 0.75)" }}>
            Atención rápida y profesional para personas físicas y pequeños negocios.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-8 py-3.5"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "click_whatsapp_impuestos");
              }
            }}
          >
            Quiero resolver mis impuestos
          </a>
        </div>
      </div>
    </section>
  );
}
