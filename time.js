
export function obtenerHora() {
    const ahora = new Date();

    const horas = ahora.getHours().toString().padStart(2, "0");
    const minutos = ahora.getMinutes().toString().padStart(2, "0");
    const segundos = ahora.getSeconds().toString().padStart(2, "0");

    return `${horas}:${minutos}:${segundos}`;
}

export function obtenerFechaCompleta() {
    const ahora = new Date();

    const opciones = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    return ahora.toLocaleDateString("es-AR", opciones);
}