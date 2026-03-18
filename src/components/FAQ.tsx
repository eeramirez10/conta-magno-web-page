import { useState } from "react";

const faqs = [
  {
    q: "¿En qué regímenes fiscales trabajan?",
    a: "Trabajamos con todos los regímenes: RESICO, PFAE (Actividad Empresarial y Profesional), Sueldos y Salarios, Plataformas Digitales, Arrendamiento y Personas Morales.",
  },
  {
    q: "¿Qué documentos necesito para empezar?",
    a: "Básicamente tu RFC, acceso al SAT (e.firma o contraseña), CFDI de ingresos si los tienes y una cuenta bancaria activa. Nosotros te orientamos en el proceso desde el inicio.",
  },
  {
    q: "¿Cuánto tiempo toma regularizarme ante el SAT?",
    a: "Depende de los meses pendientes y el tipo de obligaciones. Casos sencillos pueden resolverse en pocos días; situaciones más complejas pueden tomar 2-4 semanas. Te damos un estimado en la primera reunión.",
  },
  {
    q: "¿Puedo agendar una video llamada antes de contratar?",
    a: "¡Sí! Ofrecemos una primera reunión gratuita por video llamada para conocer tu situación fiscal y contable y explicarte cómo podemos ayudarte sin ningún compromiso.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Absolutamente. Manejamos toda tu información con la más estricta confidencialidad profesional. Nunca compartimos tus datos con terceros y utilizamos canales seguros para el intercambio de documentos.",
  },
  {
    q: "¿Cuánto cuesta el servicio mensual?",
    a: "Nuestro Paquete Básico parte desde $800 MXN/mes y el Paquete Integral desde $1,800 MXN/mes. Para necesidades especiales, elaboramos una propuesta personalizada. Todos los precios incluyen IVA.",
  },
  {
    q: "¿Cómo es el seguimiento una vez contratado?",
    a: "Tendrás un contador dedicado asignado a tu cuenta. Nos comunicamos principalmente por WhatsApp y realizamos video llamadas periódicas para revisar tu situación. Siempre estamos disponibles para tus dudas.",
  },
  {
    q: "¿Trabajan solo en línea o también presencial?",
    a: "Nuestro servicio es 100% remoto y funciona perfecto así. La mayoría de nuestros clientes aprecian la comodidad de resolver todo desde casa o su oficina sin necesidad de trasladarse.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28"
      style={{ background: "#F3F4F8" }}
      onScroll={() => {
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "scroll_faq");
        }
      }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "#1F2240" }}>
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-gray-500">
            Resolvemos tus dudas más comunes sobre nuestros servicios.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden border transition-all"
              style={{
                border: open === i ? "1px solid rgba(21, 101, 192, 0.3)" : "1px solid rgba(0,0,0,0.07)",
              }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-sm pr-4" style={{ color: "#1F2240" }}>{faq.q}</span>
                <div
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform"
                  style={{
                    background: open === i ? "#1565C0" : "rgba(21, 101, 192, 0.1)",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={open === i ? "white" : "#1565C0"}
                    strokeWidth="2.5"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
