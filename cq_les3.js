window.LECCIONES[2] = {
  titulo: "Integrales múltiples desde cero",
  paginas: [
    { t: "Que significa la doble integral?", x: "Suma el valor de \\(f\\) sobre una region 2D. Si \\(f\\) = altura, obtienes VOLUMEN bajo la superficie: \\(V=\\iint f\\,dA\\). Se integra de adentro hacia afuera, una variable a la vez.", e: "Caja \\([0,1]\\times[0,1]\\) con altura \\(z=6\\) → \\(V=6\\cdot1\\cdot1=6\\)" },
    { t: "El secreto: DIBUJAR la region", x: "El 90% de los errores son limites mal puestos. Dibuja la region, mira como entra y sale cada linea vertical/horizontal, y escribe los limites de adentro primero.", e: "Region bajo \\(y=x\\) hasta \\(x=1\\): exterior \\(dx\\) de 0 a 1, interior \\(dy\\) de 0 a \\(x\\)" },
    { t: "Polares (para circulos)", x: "Para regiones circulares usa \\(x=r\\cos\\theta\\), \\(y=r\\sin\\theta\\). Y OJO: el area \\(dA\\) trae un factor \\(r\\) EXTRA: \\(dA=r\\,dr\\,d\\theta\\). Olvidar la \\(r\\) es EL error clasico.", e: "Area del circulo radio \\(R\\): \\(\\int_0^{2\\pi}\\int_0^R r\\,dr\\,d\\theta=\\pi R^2\\)" },
    { t: "Triples: cilindricas y esfericas", x: "Cilindricas = polares + \\(z\\): \\(dV=r\\,dz\\,dr\\,d\\theta\\). Esfericas: \\(dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\) con \\(\\rho\\) distancia al origen y \\(\\phi\\) el angulo del polo.", e: "Volumen de la bola de radio \\(R\\): \\(V=\\frac{4}{3}\\pi R^3\\)" }
  ],
  prac: [
    { q: "En polares, \\(dA=\\)", ops: ["\\(r\\,dr\\,d\\theta\\)", "\\(dr\\,d\\theta\\)", "\\(r^2\\,dr\\,d\\theta\\)", "\\(\\sin\\theta\\,dr\\,d\\theta\\)"], ok: 0 },
    { q: "Volumen bajo \\(z=6\\) sobre un rectangulo \\(2\\times3\\):", ops: ["36", "12", "6", "18"], ok: 0 },
    { q: "\\(dV\\) en esfericas lleva...", ops: ["\\(\\rho^2\\sin\\phi\\)", "\\(r\\)", "\\(\\rho\\)", "ningun factor"], ok: 0 },
    { q: "El area de un circulo de radio 2 es...", ops: ["\\(4\\pi\\)", "\\(2\\pi\\)", "\\(\\pi\\)", "\\(8\\pi\\)"], ok: 0 }
  ]
};