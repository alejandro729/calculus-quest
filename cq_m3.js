window.MUNDOS_B = [
{
  nombre: "Valle de las Integrales",
  icono: "🌊",
  jefe: "Titán de las Dobles",
  teoria: [
    "La doble integral de \\(f\\,dA\\) da el volumen bajo la superficie",
    "DIBUJA la región antes de poner los límites",
    "Polares: \\(dA=r\\,dr\\,d\\theta\\) (no olvides la \\(r\\) extra)",
    "Cilíndricas: \\(dV=r\\,dz\\,dr\\,d\\theta\\)",
    "Esféricas: \\(dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\)",
    "Centro de masa: \\(\\bar{x}=\\frac{1}{M}\\iint x\\,\\delta\\,dA\\)"
  ],
  preguntas: [
    { q: "Doble integral de \\(1\\,dA\\) sobre \\([0,1]\\times[0,1]\\):", ops: ["1", "2", "0", "\\(1/2\\)"], ok: 0, x: "Integrar \\(1\\,dA\\) sobre una región da su ÁREA: \\(1\\times 1=1\\)." },
    { q: "En polares, \\(dA=\\)", ops: ["\\(r\\,dr\\,d\\theta\\)", "\\(dr\\,d\\theta\\)", "\\(r^2\\,dr\\,d\\theta\\)", "\\(\\sin\\theta\\,dr\\,d\\theta\\)"], ok: 0, x: "El cambio de coordenadas introduce la \\(r\\) extra: \\(dA=r\\,dr\\,d\\theta\\). Olvidarla es el error clásico." },
    { q: "Volumen bajo \\(z=6\\) sobre rectángulo de \\(2\\times 3\\):", ops: ["36", "12", "6", "11"], ok: 0, x: "Volumen = altura × área de la base = \\(6\\cdot(2\\cdot3)=36\\)." },
    { q: "En esféricas, \\(dV=\\)", ops: ["\\(\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\)", "\\(\\rho\\,d\\rho\\,d\\phi\\,d\\theta\\)", "\\(\\sin\\phi\\,d\\rho\\,d\\phi\\)", "Sin factor extra"], ok: 0, x: "En esféricas el elemento de volumen lleva \\(\\rho^2\\sin\\phi\\). En cilíndricas solo \\(r\\)." },
    { q: "Centro de masa \\(\\bar{x}\\) con densidad constante \\(\\delta=1\\) sobre \\([0,1]\\times[0,1]\\):", ops: ["\\(1/2\\)", "1", "0", "2"], ok: 0, x: "\\(M=\\text{área}=1\\). La integral \\(\\iint x\\,dA=\\frac{1}{2}\\), así \\(\\bar{x}=\\frac{1}{M}\\iint x\\,dA=\\frac{1}{2}\\)." },
    { q: "Área del círculo de radio 2 (en polares):", ops: ["\\(4\\pi\\)", "\\(2\\pi\\)", "\\(\\pi\\)", "8"], ok: 0, x: "\\(\\int_0^{2\\pi}\\int_0^2 r\\,dr\\,d\\theta=(2\\pi)\\left(\\frac{2^2}{2}\\right)=4\\pi\\). La \\(r\\) extra es indispensable." },
    { q: "Volumen de la caja \\(1\\times2\\times3\\):", ops: ["6", "3", "9", "5"], ok: 0, x: "\\(\\int_0^1\\int_0^2\\int_0^3 dz\\,dy\\,dx=1\\cdot2\\cdot3=6\\)." },
    { q: "En \\([0,1]\\) se cumple \\(x^2\\le x\\), así que el techo de la región entre \\(y=x\\) y \\(y=x^2\\) es...", ops: ["\\(y=x\\)", "\\(y=x^2\\)", "\\(y=1\\)", "\\(y=0\\)"], ok: 0, x: "En \\([0,1]\\) la curva \\(y=x\\) queda encima de \\(y=x^2\\). Por eso los límites suelen quedar \\(\\int_{x^2}^{x}\\,dy\\)." },
    { q: "Al cambiar de variable \\((x,y)\\to(u,v)\\) en una doble, el \\(dA\\) se multiplica por...", ops: ["El Jacobiano \\(\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\)", "El gradiente", "La \\(r\\)", "Nada"], ok: 0, x: "En un cambio de variable el área se multiplica por el valor absoluto del Jacobiano. En polares ese Jacobiano es \\(r\\)." }
  ]
}
];