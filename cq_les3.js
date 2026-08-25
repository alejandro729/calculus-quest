window.LECCIONES[2] = {
  titulo: "Integrales múltiples desde cero",
  paginas: [
    { t: "Que significa la doble integral?", x: "Suma el valor de f sobre una region 2D. Si f=altura, obtienes VOLUMEN bajo la superficie. Se integra de adentro hacia afuera, una variable a la vez.", e: "Caja [0,1]x[0,1] con altura z=6 -> volumen = 6*1*1 = 6" },
    { t: "El secreto: DIBUJAR la region", x: "El 90% de los errores son limites mal puestos. Dibuja la region en el papel, mira como entra y sale cada linea vertical/horizontal, y escribe los limites de adentro primero.", e: "Region bajo y=x hasta x=1: integral de 0 a 1 (exterior dx), de 0 a x (interior dy)" },
    { t: "Polares (para circulos)", x: "Si la region es circular usa x=r*cos(T), y=r*sen(T). Y OJO: el area dA trae un factor r EXTRA: dA = r dr dT. Olvidar la r es EL error clasico.", e: "Area de circulo radio R: integral 0..2pi, 0..R de r dr dT = pi*R^2" },
    { t: "Triples: cilindricas y esfericas", x: "Cilindricas = polares + z (dV = r dz dr dT) para cilindros. Esfericas usan rho(distancia), fi(angulo del polo), T: dV = rho^2*sen(fi) d(rho)d(fi)dT para esferas/conos.", e: "Volumen de bola radio R = (4/3)*pi*R^3" }
  ]
};
