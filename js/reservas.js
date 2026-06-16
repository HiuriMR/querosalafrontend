let reservaEmEdicao = null;

document.addEventListener(
    "DOMContentLoaded",
    async () => {

        await carregarSalas();
        await carregarReservas();

        document
            .getElementById("formReserva")
            .addEventListener(
                "submit",
                cadastrarNovaReserva
            );
    }
);

async function carregarSalas() {

    try {

        const salas = await buscarSalas();

        const select =
            document.getElementById(
                "salaId"
            );

        select.innerHTML = "";

        salas.forEach(sala => {

            select.innerHTML += `
                <option value="${sala.id}">
                    ${sala.nome}
                </option>
            `;
        });

        const salaSelecionada =
            localStorage.getItem(
                "salaSelecionada"
            );

        if (salaSelecionada) {

            select.value =
                salaSelecionada;

            localStorage.removeItem(
                "salaSelecionada"
            );
        }

    } catch (erro) {

        console.error(
            "Erro ao carregar salas",
            erro
        );

        mostrarToast(
            "Erro ao carregar salas",
            false
        );
    }
}

async function carregarReservas() {

    try {

        const reservas =
            await buscarReservas();

        const container =
            document.getElementById(
                "listaReservas"
            );

        container.innerHTML = "";

        if (reservas.length === 0) {

            container.innerHTML = `
                <div class="card">
                    <h3>
                        Nenhuma reserva encontrada
                    </h3>
                </div>
            `;

            return;
        }

        reservas.forEach(
            reserva => {

                container.innerHTML += `
                    <div class="card">

                        <h3>
                            ${reserva.nomeSala}
                        </h3>

                        <p>
                            📅 Início
                        </p>

                        <strong>
                            ${formatarData(
                                reserva.dataHoraInicio
                            )}
                        </strong>

                        <br><br>

                        <p>
                            ⏰ Fim
                        </p>

                        <strong>
                            ${formatarData(
                                reserva.dataHoraFim
                            )}
                        </strong>

                        <div class="acoes-reserva">

                            <button
                                class="btn"
                                onclick="editarReserva(${reserva.id})">

                                Editar

                            </button>

                            <button
                                class="btn btn-danger"
                                onclick="removerReserva(${reserva.id})">

                                Excluir

                            </button>

                        </div>

                    </div>
                `;
            }
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar reservas",
            erro
        );

        mostrarToast(
            "Erro ao carregar reservas",
            false
        );
    }
}

async function cadastrarNovaReserva(
    evento
) {

    evento.preventDefault();

    try {

        const dados = {

            salaId: Number(
                document.getElementById(
                    "salaId"
                ).value
            ),

            dataHoraInicio:
                document.getElementById(
                    "inicio"
                ).value,

            dataHoraFim:
                document.getElementById(
                    "fim"
                ).value
        };

        if (reservaEmEdicao) {

            await atualizarReserva(
                reservaEmEdicao,
                dados
            );

            mostrarToast(
                "Reserva atualizada com sucesso!",
                true
            );

        } else {

            await cadastrarReserva(
                dados
            );

            mostrarToast(
                "Reserva criada com sucesso!",
                true
            );
        }

        document
            .getElementById(
                "formReserva"
            )
            .reset();

        reservaEmEdicao = null;

        document.querySelector(
            "#formReserva button"
        ).textContent =
            "Reservar";

        await carregarReservas();

    } catch (erro) {

        console.error(
            "Erro ao salvar reserva",
            erro
        );

        mostrarToast(
            "Erro ao salvar reserva",
            false
        );
    }
}

async function editarReserva(id) {

    try {

        const reservas =
            await buscarReservas();

        const reserva =
            reservas.find(
                r => r.id == id
            );

        if (!reserva) {
            return;
        }

        reservaEmEdicao = id;

        document.getElementById(
            "inicio"
        ).value =
            reserva.dataHoraInicio.substring(
                0,
                16
            );

        document.getElementById(
            "fim"
        ).value =
            reserva.dataHoraFim.substring(
                0,
                16
            );

        document.querySelector(
            "#formReserva button"
        ).textContent =
            "Atualizar Reserva";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (erro) {

        console.error(
            "Erro ao editar reserva",
            erro
        );

        mostrarToast(
            "Erro ao carregar reserva",
            false
        );
    }
}

async function removerReserva(id) {

    const confirmar =
        confirm(
            "Deseja realmente excluir esta reserva?"
        );

    if (!confirmar) {
        return;
    }

    try {

        await excluirReserva(id);

        mostrarToast(
            "Reserva excluída com sucesso!",
            true
        );

        await carregarReservas();

    } catch (erro) {

        console.error(erro);

        mostrarToast(
            "Erro ao excluir reserva",
            false
        );
    }
}

function formatarData(data) {

    return new Date(data)
        .toLocaleString(
            "pt-BR"
        );
}

function mostrarToast(
    mensagem,
    sucesso
) {

    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        sucesso
            ? "toast toast-success"
            : "toast toast-error";

    toast.textContent =
        mensagem;

    document.body.appendChild(
        toast
    );

    setTimeout(() => {

        toast.remove();

    }, 3000);
}