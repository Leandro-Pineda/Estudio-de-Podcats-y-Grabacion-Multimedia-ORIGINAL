import { iEstudio } from "../interfaces/iEstudio.js";

export default class vEstudioPlain implements iEstudio {
  private btNuevoServicio = document.getElementById("body_btNuevoServicio") as HTMLButtonElement;
  private listaServicios = document.getElementById("body_listaServicios") as HTMLElement;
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
    const item = document.createElement("p");
    item.textContent = `${nombreCliente} — ${servicio}, ${horasReservadas} h: $${monto.toFixed(2)}`;
    this.listaServicios.appendChild(item);

    this.lblIngresoTotal.textContent = `$${ingresoTotal.toFixed(2)}`;
    this.lblPromedioHoras.textContent = promedioHoras.toFixed(2);
    this.lblClienteMaxDato.textContent = nombreClienteMaxDato || "—";
  }
}
