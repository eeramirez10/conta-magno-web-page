import { envs } from "@/config/envs";

const WA_MESSAGE = encodeURIComponent(
  "Hola, soy persona física/pequeño negocio y me interesa recibir asesoría contable, fiscal y financiera. ¿Me pueden orientar y ayudar a agendar una video llamada?"
);
const WA_URL = `https://wa.me/${envs.WA_NUMBER}?text=${WA_MESSAGE}`;

const strategySolutions = [
  "Arrendamiento Puro",
  "Plan Personal de Retiro (PPR)",
  "Seguro de Gastos Médicos Mayores",
  "Seguro de Hombre Clave",
  "Seguro de Auto",
  "Vale de Gasolina Empresarial"
];

export default function Taxes() {
  return (
    <section id="estrategia-fiscal" className="py-20 lg:py-28" style={{ background: "#F3F4F8" }}>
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
            Planeación y protección
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Estrategia fiscal para proteger tu crecimiento
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Optimiza tus impuestos y fortalece tu protección financiera con soluciones prácticas y deducibles.
          </p>
        </div>

        <article className="mb-12">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
            En nuestro despacho no solo llevamos tu contabilidad. También te ayudamos a aprovechar
            estrategias financieras que pueden ser deducibles de impuestos y que al mismo tiempo
            protegen tu patrimonio o tu empresa.
          </p>
          <p className="text-sm sm:text-base font-semibold mb-4" style={{ color: "#1F2240" }}>
            Te asesoramos en soluciones como:
          </p>

          <ul className="space-y-3 mb-8">
            {strategySolutions.map((solution) => (
              <li key={solution} className="flex items-start gap-3">
                <span className="text-blue-700 font-bold leading-none mt-0.5" aria-hidden="true">
                  •
                </span>
                <span className="text-sm sm:text-base font-semibold" style={{ color: "#1F2240" }}>
                  {solution}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
            Te acompañamos en todo el proceso: análisis, asesoría, cotización y gestión hasta la
            emisión de la póliza o contrato. Todo de forma clara, sencilla y adaptada a tu
            situación fiscal.
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
            La idea es simple: pagar lo correcto en impuestos mientras construyes protección y
            estabilidad financiera.
          </p>

          <p className="text-sm sm:text-base font-semibold leading-relaxed mb-2" style={{ color: "#1F2240" }}>
            ¿Quieres saber qué opciones puedes aprovechar?
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Solicita información o una cotización y con gusto te orientamos.
          </p>
        </article>

        <div
          className="rounded-2xl p-8 lg:p-12 text-center"
          style={{ background: "linear-gradient(135deg, #0d2045 0%, #1565C0 100%)" }}
        >
          <h3 className="text-2xl lg:text-3xl font-extrabold mb-4" style={{ color: "#EAF0FF" }}>
            Construye protección financiera con estrategia fiscal
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: "rgba(234, 240, 255, 0.75)" }}>
            Escríbenos por WhatsApp para revisar tu caso y ayudarte a elegir la solución que más te conviene.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-8 py-3.5"
            >
              Quiero orientación fiscal
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
