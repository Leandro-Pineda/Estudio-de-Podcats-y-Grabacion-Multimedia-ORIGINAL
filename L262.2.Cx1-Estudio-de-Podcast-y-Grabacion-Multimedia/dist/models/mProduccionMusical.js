import { mServicio } from "./mServicio.js";
export class mGrabacionVideo extends mServicio {
    constructor({ nombreCliente, horaReservada, tipoServicio, }) {
        super({ nombreCliente, horaReservada, tipoServicio });
    }
    montoTotal() {
        if (this.horaReservada > 3) {
            return (this.horaReservada * 5) * 0.10 + this.horaReservada * 5;
        }
        else {
            return this.horaReservada * 5;
        }
    }
    servicio() {
        return "Musical";
    }
    respaldoTemporal() {
        return this.horaReservada * 4;
    }
}
//# sourceMappingURL=mProduccionMusical.js.map