let temperaturas = [];
let registroActivo3 = true;

function agregarTemp() {
    if (!registroActivo3) return;

    let valor = parseFloat(document.getElementById("temp").value);
    let lista = document.getElementById("lista-temp");

    if (isNaN(valor)) return;

    // Si ingresa 0, finalizar automáticamente
    if (valor === 0) {
        finalizarFocos();
        return;
    }

    if (valor > 0) {
        temperaturas.push(valor);

        let item = document.createElement("li");
        item.textContent = valor + "°C";
        lista.appendChild(item);

        document.getElementById("temp").value = "";
    }
}

function finalizarFocos() {
    registroActivo3 = false;
    let resultado = document.getElementById("resultado-focos");

    if (temperaturas.length === 0) {
        resultado.innerHTML = "No se registraron temperaturas.";
        return;
    }

    let total = temperaturas.length;
    let focos = 0;

    let i = 0;
    while (i < temperaturas.length) {
        if (temperaturas[i] > 45) focos++;
        i++;
    }

    let porcentaje = (focos / total) * 100;

    resultado.innerHTML = `
        Total de temperaturas: ${total}<br>
        Focos de calor (+45°C): ${focos}<br>
        Porcentaje: ${porcentaje.toFixed(2)}%
    `;
}