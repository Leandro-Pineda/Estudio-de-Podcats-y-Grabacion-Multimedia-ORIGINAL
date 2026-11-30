import { mServicio } from "./mServicio.js";

export class mGrabacionVideo extends mServicio {

    constructor({
        nombreCliente,
        horaReservada,
        tipoServicio,
    }: {
        nombreCliente: string;
        horaReservada: number;
        tipoServicio: string;
    }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }

    override montoTotal(): number {
        if (this.horaReservada > 3) {
            return (this.horaReservada * 5) * 0.10 + this.horaReservada * 5;
        }
        else { return this.horaReservada * 5; }
    }
    override servicio(): string {
        return "Musical";
    }
    override respaldoTemporal(): number {
        return this.horaReservada * 4;
    }

}  
