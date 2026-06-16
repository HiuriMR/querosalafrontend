document.addEventListener("DOMContentLoaded", async () => {

    await carregarDashboard();

});

async function carregarDashboard() {

    try {

        const salas = await buscarSalas();

        document.getElementById(
            "totalSalas"
        ).textContent = salas.length;

        const capacidadeTotal =
            salas.reduce(
                (total, sala) =>
                    total + sala.capacidade,
                0
            );

        document.getElementById(
            "capacidadeTotal"
        ).textContent = capacidadeTotal;

        renderizarSalas(salas);

        try {

            const reservas =
                await buscarReservas();

            document.getElementById(
                "totalReservas"
            ).textContent =
                reservas.length;

        } catch {

            document.getElementById(
                "totalReservas"
            ).textContent = "0";
        }

        try {

            const clima =
                await buscarClima();

            document.getElementById(
                "temperaturaDashboard"
            ).textContent =
                `${Math.round(
                    clima.temperatura
                )}°C`;

            document.getElementById(
                "ventoDashboard"
            ).textContent =
                `💨 ${clima.velocidadeVento} km/h`;

        } catch (erro) {

            console.error(
                "Erro ao carregar clima",
                erro
            );
        }

    } catch (erro) {

        console.error(erro);

    }
}

function renderizarSalas(salas) {

    const container =
        document.getElementById(
            "listaSalas"
        );

    container.innerHTML = "";

    salas.forEach(sala => {

        container.innerHTML += `
            <div class="room-card">

                <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
                    alt="Sala">

                <div class="room-content">

                    <h3>${sala.nome}</h3>

                    <p>
                        👥 Capacidade:
                        ${sala.capacidade}
                    </p>

                    <p>
                        🏢 Andar:
                        ${sala.andar}
                    </p>

                    <button
                        class="btn"
                        onclick="abrirReserva(${sala.id})">

                        Reservar Sala

                    </button>

                </div>

            </div>
        `;
    });
}

function abrirReserva(id) {

    localStorage.setItem(
        "salaSelecionada",
        id
    );

    window.location.href =
        "pages/reservas.html";
}