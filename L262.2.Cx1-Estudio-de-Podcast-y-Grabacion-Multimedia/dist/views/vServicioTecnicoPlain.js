export default class vServicioTecnicoPlain {
    btNuevoServicio = document.getElementById("body_btNuevoServicio");
    listaServicios = document.getElementById("body_listaServicios");
    lblIngresoTotal = document.getElementById("body_lblIngresoTotal");
    lblPromedioHoras = document.getElementById("body_lblPromedioHoras");
    lblClienteMaxDato = document.getElementById("body_lblClienteMaxDato");
    onNuevoServicio(callback) {
        this.btNuevoServicio.onclick = callback;
    }
    reportar({ nombreCliente, servicio, horasReservadas, monto, ingresoTotal, promedioHoras, nombreClienteMaxDato, }) {
        const item = document.createElement("p");
        item.textContent = `${nombreCliente} — ${servicio}, ${horasReservadas} h: $${monto.toFixed(2)}`;
        this.listaServicios.appendChild(item);
        this.lblIngresoTotal.textContent = `$${ingresoTotal.toFixed(2)}`;
        this.lblPromedioHoras.textContent = promedioHoras.toFixed(2);
        this.lblClienteMaxDato.textContent = nombreClienteMaxDato || "—";
    }
}
//# sourceMappingURL=vServicioTecnicoPlain.js.map