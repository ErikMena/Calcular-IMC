const imagenes = {
  bajo: "img/bajo.png",
  normal: "img/normal.png",
  sobrepeso: "img/sobrepeso.png",
  obesidad: "img/obesidad.png"
};

class CalculadoraIMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcularIMC() {
    const alturaM = this.altura / 100;
    const imc = this.peso / (alturaM * alturaM);
    return imc.toFixed(2);
  }

  obtenerCategoria() {
    const imc = this.calcularIMC();
    if (imc < 18.5) return "Bajo peso";
    else if (imc < 24.9) return "Normal";
    else if (imc < 29.9) return "Sobrepeso";
    else return "Obesidad";
  }

  obtenerImagen() {
    const categoria = this.obtenerCategoria();
    switch (categoria) {
      case "Bajo peso": return imagenes.bajo;
      case "Normal": return imagenes.normal;
      case "Sobrepeso": return imagenes.sobrepeso;
      case "Obesidad": return imagenes.obesidad;
      default: return "";
    }
  }
}

document.getElementById("formIMC").addEventListener("submit", function(e) {
  e.preventDefault();

  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  const persona = new CalculadoraIMC(peso, altura);
  const imc = persona.calcularIMC();
  const categoria = persona.obtenerCategoria();
  const imagen = persona.obtenerImagen();
  const alturaM = altura / 100;

  document.getElementById("resumen").innerHTML = `
    <div style="display:flex; align-items:center; gap:10px;">
      <img src="${imagen}" alt="${categoria}" width="250">
    </div>
    <strong>Peso:</strong> ${peso} kg <br>
    <strong>Altura:</strong> ${alturaM} m <br>
    <strong>Tu IMC es:</strong> ${imc}
  `;
});
