export default class vServicioTecnicoBootstrap {
    btNuevoServicio = document.getElementById("body_btNuevoServicio");
    tbServicios = document.getElementById("body_tbServicios");
    lblIngresoTotal = document.getElementById("body_lblIngresoTotal");
    lblPromedioHoras = document.getElementById("body_lblPromedioHoras");
    lblClienteMaxDato = document.getElementById("body_lblClienteMaxDato");
    onNuevoServicio(callback) {
        this.btNuevoServicio.onclick = callback;
    }
    reportar({ nombreCliente, servicio, horasReservadas, monto, ingresoTotal, promedioHoras, nombreClienteMaxDato, }) {
        const fila = document.createElement("tr");
        for (const valor of [nombreCliente, servicio, String(horasReservadas)]) {
            const celda = document.createElement("td");
            celda.textContent = valor;
            fila.appendChild(celda);
        }
        const celdaMonto = document.createElement("td");
        celdaMonto.className = "text-end";
        celdaMonto.textContent = `$${monto.toFixed(2)}`;
        fila.appendChild(celdaMonto);
        this.tbServicios.appendChild(fila);
        this.lblIngresoTotal.textContent = `$${ingresoTotal.toFixed(2)}`;
        this.lblPromedioHoras.textContent = promedioHoras.toFixed(2);
        this.lblClienteMaxDato.textContent = nombreClienteMaxDato || "—";
    }
}
//# sourceMappingURL=vServicioTecnicoBootstrap.js.map