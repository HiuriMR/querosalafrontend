document.addEventListener("DOMContentLoaded", async () => {


try {

    const clima = await buscarClima();

    document.getElementById("temperatura")
        .textContent =
        `${Math.round(clima.temperatura)}°C`;

    document.getElementById("vento")
        .textContent =
        `${clima.velocidadeVento} km/h`;

} catch (erro) {

    console.error(erro);

}


});
