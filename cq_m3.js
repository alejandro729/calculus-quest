window.MUNDOS_B = [
{
  nombre: "Valle de las Integrales",
  icono: "🌊",
  jefe: "Titán de las Dobles",
  teoria: [
    "La doble integral de f dA da el volumen bajo la superficie",
    "DIBUJA la región antes de poner los límites",
    "Polares: dA = r dr dt (no olvides la r extra)",
    "Cilíndricas: dV = r dz dr dt",
    "Esféricas: dV = rho^2 sen(fi) d(rho) d(fi) d(t)",
    "Centro de masa: x_barra = (1/M) por la integral de x*densidad dA"
  ],
  preguntas: [
    { q: "Doble integral de 1 dA sobre [0,1]x[0,1]:", c: "1", o: ["2", "0", "1/2"] },
    { q: "En polares, dA =", c: "r dr dt", o: ["dr dt", "r^2 dr dt", "sen(t) dr dt"] },
    { q: "Volumen bajo z=6 sobre rectángulo de 2x3:", c: "36", o: ["12", "6", "11"] },
    { q: "En esféricas, dV =", c: "rho^2 sen(fi) d(rho)d(fi)d(t)", o: ["rho d(rho)d(fi)d(t)", "sen(fi) d(rho) d(fi)", "sin factor extra"] }
  ]
}
];
