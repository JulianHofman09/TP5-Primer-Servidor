
export function obtenerHora() {
    const ahora = new Date();

    const horas = ahora.getHours();
    const minutos = ahora.getMinutes();
    const segundos = ahora.getSeconds();

    return horas + ":" + minutos + ":" + segundos;
}

export function obtenerFechaCompleta() {
    const ahora1 = new Date();

    return ahora1.toLocaleString("es-AR");
}