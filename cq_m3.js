window.MUNDOS_B = [
{
  nombre: "Valle de las Integrales",
  icono: "🌊",
  jefe: "Titán de las Dobles",
  teoria: [
    "La doble integral de f dA da el volumen bajo la superficie",
    "DIBUJA la región antes de poner los límites",
    "Polares: dA=r dr dθ (no olvides la r extra)",
    "Cilíndricas: dV=r dz dr dθ",
    "Esféricas: dV=ρ²sin φ dρ dφ dθ",
    "Centro de masa: x=1/M∬ x Δ dA"
  ],
  preguntas: [
    { q: "Doble integral de 1 dA sobre [0,1]×[0,1]:", ops: ["1", "2", "0", "1/2"], ok: 0, x: "Integrar 1 dA sobre una región da su ÁREA: 1× 1=1." },
    { q: "En polares, dA=", ops: ["r dr dθ", "dr dθ", "r² dr dθ", "sin θ dr dθ"], ok: 0, x: "El cambio de coordenadas introduce la r extra: dA=r dr dθ. Olvidarla es el error clásico." },
    { q: "Volumen bajo z=6 sobre rectángulo de 2× 3:", ops: ["36", "12", "6", "11"], ok: 0, x: "Volumen = altura × área de la base = 6·(2·3)=36." },
    { q: "En esféricas, dV=", ops: ["ρ²sin φ dρ dφ dθ", "ρ dρ dφ dθ", "sin φ dρ dφ", "Sin factor extra"], ok: 0, x: "En esféricas el elemento de volumen lleva ρ²sin φ. En cilíndricas solo r." },
    { q: "Centro de masa x con densidad constante Δ=1 sobre [0,1]×[0,1]:", ops: ["1/2", "1", "0", "2"], ok: 0, x: "M=área=1. La integral ∬ x dA=1/2, así x=1/M∬ x dA=1/2." },
    { q: "Área del círculo de radio 2 (en polares):", ops: ["4π", "2π", "π", "8"], ok: 0, x: "∫<sub>0</sub><sup>2π</sup>∫<sub>0</sub>² r dr dθ=(2π)2²/2=4π. La r extra es indispensable." },
    { q: "Volumen de la caja 1×2×3:", ops: ["6", "3", "9", "5"], ok: 0, x: "∫<sub>0</sub>¹∫<sub>0</sub>²∫<sub>0</sub>³ dz dy dx=1·2·3=6." },
    { q: "En [0,1] se cumple x²≤ x, así que el techo de la región entre y=x y y=x² es...", ops: ["y=x", "y=x²", "y=1", "y=0"], ok: 0, x: "En [0,1] la curva y=x queda encima de y=x². Por eso los límites suelen quedar ∫<sub>x²</sub><sup>x</sup> dy." },
    { q: "Al cambiar de variable (x,y)→(u,v) en una doble, el dA se multiplica por...", ops: ["El Jacobiano ∂(x,y)/∂(u,v)", "El gradiente", "La r", "Nada"], ok: 0, x: "En un cambio de variable el área se multiplica por el valor absoluto del Jacobiano. En polares ese Jacobiano es r." }
  ]
}
];