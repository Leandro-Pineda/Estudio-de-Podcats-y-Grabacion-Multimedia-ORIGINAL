import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudioBootstrap implements iEstudio {
  private btNuevoServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
  private tbServicios = document.getElementById("body_tbServicios") as HTMLElement;
  private lblIngresoTotal = document.getElementById("body_lblIngresoTotal") as HTMLElement;
  private lblPromedioHoras = document.getElementById("body_lblPromedioHoras") as HTMLElement;
  private lblClienteMaxDato = document.getElementById("body_lblClienteMaxDato") as HTMLElement;

  onNuevoServicio(callback: () => void): void {
    this.btNuevoServicio.onclick = callback;
  }

  reportar({
    nombreCliente,
    servicio,
    horasReservadas,
    monto,
    ingresoTotal,
    promedioHoras,
    nombreClienteMaxDato,
  }: Parameters<iEstudio["reportar"]>[0]): void {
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
