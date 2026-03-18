export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: "#070F1E", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #1565C0, #1976D2)" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#16F2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="#16F2A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Conta<span style={{ color: "#90CAF9" }}>Magno</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(234, 240, 255, 0.5)" }}>
              Despacho contable y fiscal en México. Cumplimiento fiscal, claridad contable, estrategia financiera y protección patrimonial.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-white">Servicios</h4>
            <ul className="space-y-2">
              {[
                "Declaraciones mensuales",
                "Declaración anual",
                "Regularización SAT",
                "Facturación CFDI 4.0",
                "Alta y cambio de régimen",
                "Asesoría fiscal personalizada",
              ].map((s) => (
                <li key={s}>
                  <a href="#soluciones" className="text-sm transition-colors" style={{ color: "rgba(234, 240, 255, 0.45)" }}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-white">Regímenes</h4>
            <ul className="space-y-2">
              {[
                "RESICO",
                "PFAE",
                "Sueldos y Salarios",
                "Plataformas Digitales",
                "Arrendamiento",
                "Personas Morales",
              ].map((r) => (
                <li key={r}>
                  <span className="text-sm" style={{ color: "rgba(234, 240, 255, 0.45)" }}>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(234, 240, 255, 0.35)" }}
        >
          <p>© {currentYear} Conta Magno. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Aviso de privacidad</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Términos y condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
