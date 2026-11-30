export interface iEstudio {
  onNuevoServicio(callback: () => void): void;
  reportar(datos: {
    nombreCliente: string;
    servicio: string;
    horasReservadas: number;
    monto: number;
    ingresoTotal: number;
    promedioHoras: number;
    nombreClienteMaxDato: string;
  }): void;
}
