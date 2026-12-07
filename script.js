// Cada tema: [título, qué es, explicación, importancia futura, ejemplo]
const unidades = [
["Unidad 1: Introducción al Emprendimiento Digital",[
["Concepto e importancia","Crear y gestionar un proyecto cuyo valor depende de la tecnología digital.","Incluye aplicaciones, comercio electrónico, contenidos y servicios en la nube. Permite llegar a nuevos clientes, crear empleo y modernizar sectores tradicionales.","Los servicios digitales seguirán abriendo mercados a equipos pequeños.","Una academia en línea que enseña oficios a distancia."],
["Características y habilidades del emprendedor","Son las actitudes y capacidades para avanzar con incertidumbre.","Curiosidad, escucha, comunicación, resiliencia, pensamiento crítico, manejo básico de finanzas y datos, y ética. Se entrenan con práctica.","Saber aprender y revisar lo que produce la IA será esencial.","Entrevistar cinco clientes antes de programar."],
["Tendencias tecnológicas","Cambios que abren nuevas formas de resolver problemas.","IA generativa y agentes, automatización, nube, internet de las cosas, pagos inmediatos, ciberseguridad y realidad extendida. Adopta una solo si resuelve una necesidad.","Los agentes podrán ejecutar procesos completos con supervisión humana.","Un asistente organiza pedidos y una persona aprueba los cambios."]]],
["Unidad 2: Idea y Modelo de Negocio Digital",[
["Identificación de oportunidades","Hallar problemas frecuentes por los que alguien busca solución.","Observa rutinas, lee reseñas, entrevista y analiza búsquedas. Prioriza por frecuencia, urgencia y disposición a pagar.","Los nichos poco atendidos permitirán diferenciarse.","Talleres que olvidan avisar cuándo está lista una reparación."],
["Propuesta de valor única","La promesa clara de beneficio frente a otras alternativas.","Usa: ayudamos a un grupo a lograr un resultado mediante una solución, a diferencia de otra opción.","La confianza y la especialización pesarán cuando las funciones se copien rápido.","Avisos automáticos de reparación sin instalar una app."],
["Diseño y validación del modelo","Definir cómo se crea, entrega y captura valor, y probarlo.","Usa Business Model Canvas: clientes, propuesta, canales, relación, ingresos, recursos, actividades, socios y costos. Formula hipótesis y haz un producto mínimo viable.","Validar por ciclos reduce el gasto en ideas que nadie quiere.","Preventa a diez talleres antes de construir todo."]]],
["Unidad 3: Marketing Digital y Presencia en Línea",[
["Estrategias de promoción y posicionamiento","Plan para atraer, convertir y conservar clientes.","Define público, mensaje y meta. Combina SEO, contenidos, correo, comunidad y publicidad con presupuesto controlado.","Las respuestas con IA en buscadores premiarán la información original y verificable.","Guías útiles que llevan a una prueba gratuita."],
["Páginas web y redes sociales","Los espacios donde el proyecto se muestra y conversa.","La web debe ser rápida, accesible, responsive, segura y con una acción clara. En redes usa un calendario, responde y elige solo canales donde esté tu público.","Un sitio y una lista propios reducen la dependencia de algoritmos.","Un video corto dirige a una página de reserva."],
["Analítica web","Medición del comportamiento y los resultados.","Herramientas como Google Analytics, Search Console o Matomo muestran tráfico, conversión y retención. Conversión es acciones logradas dividido por visitas, por cien. Respeta la privacidad.","La medición con consentimiento y datos propios será clave.","30 compras en 1000 visitas equivalen a 3 por ciento."]]],
["Unidad 4: Finanzas y Gestión Económica",[
["Aspectos financieros y presupuesto","Plan de ingresos, costos y efectivo.","Separa costos fijos y variables, incluye impuestos y comisiones, y revisa el flujo de caja cada mes.","El costo variable de la nube y la IA exigirá control frecuente.","Alojamiento es un costo recurrente; la comisión depende de cada venta."],
["Fuentes de financiamiento","Origen del dinero del proyecto.","Recursos propios, preventas, convocatorias como Fondo Emprender o iNNpulsa, crédito, crowdfunding, ángeles y capital de riesgo. Revisa condiciones, deuda y participación cedida.","Combinar fuentes dará más resistencia.","Una preventa financia el primer lanzamiento."],
["Rendimiento y decisiones con datos","Comprobar si el negocio gana y es sostenible.","Mide margen, punto de equilibrio, CAC, LTV, ROI y meses de caja. Compara contra metas y decide mantener, ajustar o detener.","Los tableros ayudarán, pero las decisiones requieren contexto.","Pausar un anuncio que cuesta más de lo que aporta."]]],
["Unidad 5: Tecnología y Desarrollo de Producto Digital",[
["Productos y servicios innovadores","Soluciones digitales que aportan una mejora útil.","Pasa por investigación, prototipo, producto mínimo, pruebas de usabilidad y mejora. Incluye accesibilidad y seguridad desde el inicio.","La personalización responsable será un diferencial.","Prototipo en Figma probado con usuarios."],
["Metodologías ágiles","Formas de entregar valor en ciclos cortos y aprender.","Scrum organiza sprints, responsables y revisiones. Kanban visualiza el flujo y limita tareas en curso.","Permiten responder rápido a cambios del mercado.","Tablero: pendiente, haciendo, en prueba y terminado."],
["Tecnologías emergentes","Herramientas en evolución que pueden mejorar la competitividad.","IA, automatización, analítica predictiva, sensores y servicios en la nube. Evalúa beneficio, costo, privacidad, sesgos y plan ante fallos.","Quien las use con responsabilidad ganará confianza.","Predecir inventario y comparar el resultado con las ventas reales."]]],
["Unidad 6: Estrategias de Crecimiento y Escalabilidad",[
["Estrategias de expansión","Caminos para vender más.","Penetrar el mercado, desarrollar productos, entrar a nuevos mercados o diversificar. Suma referidos y alianzas después de lograr retención.","Crecer con retención es más sostenible que solo comprar tráfico.","Un mes gratis por cada cliente referido."],
["Internacionalización","Ofrecer el producto en otros países.","Investiga demanda, adapta idioma, moneda, pagos y soporte, y revisa impuestos y protección de datos. Empieza con un mercado piloto.","La venta remota facilitará exportar servicios.","Probar en un país antes de abrir en varios."],
["Escalar sin perder la esencia","Crecer manteniendo calidad y propósito.","Documenta procesos, automatiza lo repetitivo, delega, protege la cultura y vigila la satisfacción.","La coherencia sostendrá la reputación.","Cada nueva función se evalúa frente a la misión."]]],
["Unidad 7: Presentación de Proyectos y Elevator Pitch",[
["Preparación y presentación","Comunicar el proyecto según lo que la audiencia necesita decidir.","Ordena problema, solución, mercado, modelo, avances, equipo y solicitud. Ensaya y muestra evidencia.","Presentar bien en vivo y a distancia abrirá puertas.","Una demostración de un minuto con plan de respaldo."],
["Elevator pitch persuasivo","Presentación breve, de unos 30 a 60 segundos.","Gancho, problema, solución, diferencia y petición concreta. Habla sencillo y no exageres cifras.","La atención es limitada y la claridad destaca.","Usa el laboratorio de esta unidad para armar el tuyo."],
["Retroalimentación y mejora","Usar observaciones para perfeccionar.","Grábate, pide comentarios concretos, identifica patrones, cambia y vuelve a ensayar.","La mejora continua fortalece cualquier proyecto.","Preguntar: qué entendiste y qué te generó dudas."]]],
["Unidad 10: Emprendimiento Digital en la Práctica",[
["Casos de éxito","Trayectorias reales que dejan aprendizajes.","Mercado Libre, fundada en 1999 por Marcos Galperin y su equipo, creció uniendo comercio y pagos. Platzi enfocó la educación tecnológica en línea. Rappi, nacida en Colombia, expandió los domicilios mediante una app.","Estudiar decisiones y dificultades sirve más que copiar.","Elige un caso e identifica cliente, ingreso y reto."],
["Visitas a empresas e incubadoras","Experiencias para conocer cómo se trabaja.","Prepara preguntas, agenda visita presencial o virtual, observa procesos y registra aprendizajes. Consulta universidades y la Cámara de Comercio.","Construye contactos y mentorías.","Preguntar: qué hipótesis falló y qué cambiaron."],
["Proyecto final","Integración de todas las unidades.","Entrega problema validado, Canvas, prototipo, plan de marketing, presupuesto, plan de crecimiento y pitch.","Será un portafolio demostrable.","Sustentación de cinco minutos y preguntas."]]]
];

// Laboratorios por índice de unidad
const labs = {
  2: ["Calcula tu conversión", [["Visitas","number"],["Compras","number"]],
    ([v, c]) => +v > 0 && c !== "" && +c >= 0 && +c <= +v ? `Conversión: ${(c / v * 100).toFixed(1)} %` : "Revisa los datos: las compras no pueden superar las visitas."],
  3: ["Punto de equilibrio", [["Costos fijos mensuales","number"],["Precio por unidad","number"],["Costo variable por unidad","number"]],
    ([f, p, c]) => f > 0 && c !== "" && +p > +c ? `Debes vender ${Math.ceil(f / (p - c))} unidades al mes.` : "El precio debe superar el costo variable y los costos fijos ser mayores que cero."],
  6: ["Arma tu elevator pitch", [["Cliente","text"],["Problema","text"],["Solución","text"],["Qué pides","text"]],
    ([c, p, s, q]) => c && p && s && q ? `Trabajamos para ${c}. Hoy enfrentan este problema: ${p}. Nuestra solución es ${s}. Buscamos ${q}.` : "Completa los cuatro campos."],
  7: ["Revisa tu proyecto final", ["Problema validado","Prototipo","Presupuesto","Pitch"].map(t => [t,"checkbox"]),
    v => `Avance: ${v.filter(Boolean).length * 25} %`]
};

const crear = (tag, texto = "", clase = "") => {
  const el = document.createElement(tag);
  el.textContent = texto; el.className = clase; return el;
};
unidades.forEach(([nombre, temas], i) => {
  const caja = crear("section", "", "unidad"), boton = crear("button", nombre), panel = crear("div", "", "panel");
  panel.hidden = true;
  boton.setAttribute("aria-expanded", "false");
  boton.onclick = () => {
    panel.hidden = !panel.hidden;
    boton.setAttribute("aria-expanded", String(!panel.hidden));
  };
  temas.forEach(([titulo, ...partes]) => {
    const d = crear("details");
    d.append(crear("summary", titulo));
    ["Qué es", "Explicación", "Por qué importa a futuro", "Ejemplo"].forEach((h, j) =>
      d.append(crear("h3", h), crear("p", partes[j])));
    panel.append(d);
  });
  if (labs[i]) {
    const [titulo, campos, calcular] = labs[i];
    const lab = crear("div", "", "lab"), salida = crear("output");
    lab.append(crear("strong", titulo));
    const entradas = campos.map(([texto, tipo]) => {
      const label = crear("label", texto + " "), input = crear("input");
      input.type = tipo;
      if (tipo === "checkbox") input.style.width = "auto";
      label.append(input); lab.append(label); return input;
    });
    const ir = crear("button", "Ver resultado");
    ir.onclick = () => salida.textContent = calcular(entradas.map(e => e.type === "checkbox" ? e.checked : e.value.trim()));
    lab.append(ir, salida); panel.append(lab);
  }
  caja.append(boton, panel);
  document.querySelector("#unidades").append(caja);
});

// Imagen dinámica: áreas que orbitan alrededor del proyecto
const lienzo = document.querySelector("#orbita");
const ctx = lienzo.getContext("2d");
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const areas = ["Idea", "Marketing", "Finanzas", "Producto", "Escala"];
function dibujar(t = 0) {
  const w = lienzo.width = lienzo.clientWidth, h = lienzo.height = lienzo.clientHeight;
  const x0 = w / 2, y0 = h / 2, rx = w * .38, ry = h * .36;
  ctx.strokeStyle = "#6fa8d8"; ctx.textAlign = "center"; ctx.font = "bold 13px sans-serif";
  ctx.beginPath(); ctx.ellipse(x0, y0, rx, ry, 0, 0, 7); ctx.stroke();
  const circulo = (x, y, r, color, texto, tinta) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = tinta; ctx.fillText(texto, x, y + 4);
  };
  circulo(x0, y0, 52, "#1f5f99", "Tu proyecto", "#fff");
  areas.forEach((a, i) => {
    const g = i * Math.PI * 2 / areas.length + t / 5000;
    circulo(x0 + Math.cos(g) * rx, y0 + Math.sin(g) * ry, 38, "#e8ecf1", a, "#173450");
  });
  if (!quieto) requestAnimationFrame(dibujar);
}
dibujar();
if (quieto) addEventListener("resize", () => dibujar());
