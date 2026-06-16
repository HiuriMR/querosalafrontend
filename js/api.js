const API_URL = "http://localhost:8080";

async function buscarSalas() {

    const response =
        await fetch(
            `${API_URL}/salas`
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao buscar salas"
        );
    }

    return await response.json();
}

async function cadastrarSala(dados) {

    const response =
        await fetch(
            `${API_URL}/salas`,
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body:
                    JSON.stringify(dados)
            }
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao cadastrar sala"
        );
    }

    return await response.json();
}

async function buscarReservas() {

    const response =
        await fetch(
            `${API_URL}/reservas`
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao buscar reservas"
        );
    }

    return await response.json();
}

async function cadastrarReserva(dados) {

    const response =
        await fetch(
            `${API_URL}/reservas`,
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body:
                    JSON.stringify(
                        dados
                    )
            }
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao criar reserva"
        );
    }

    return await response.json();
}

async function excluirReserva(id) {

    const response =
        await fetch(
            `${API_URL}/reservas/${id}`,
            {
                method: "DELETE"
            }
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao excluir reserva"
        );
    }
}

async function buscarClima() {

    const response =
        await fetch(
            `${API_URL}/clima`
        );

    if (!response.ok) {

        throw new Error(
            "Erro ao buscar clima"
        );
    }

    return await response.json();
}

async function atualizarSala(
    id,
    dados
){

    const response =
        await fetch(
            `${API_URL}/salas/${id}`,
            {
                method:"PUT",
                headers:{
                    "Content-Type":
                        "application/json"
                },
                body:
                    JSON.stringify(
                        dados
                    )
            }
        );

    if(!response.ok){

        throw new Error(
            "Erro ao atualizar sala"
        );
    }

    return await response.json();
}

async function excluirSala(id){

    const response =
        await fetch(
            `${API_URL}/salas/${id}`,
            {
                method:"DELETE"
            }
        );

    if(!response.ok){

        throw new Error(
            "Erro ao excluir sala"
        );
    }
}

async function atualizarReserva(
    id,
    dados
){

    const response =
        await fetch(
            `${API_URL}/reservas/${id}`,
            {
                method:"PUT",
                headers:{
                    "Content-Type":
                        "application/json"
                },
                body:
                    JSON.stringify(
                        dados
                    )
            }
        );

    if(!response.ok){

        throw new Error(
            "Erro ao atualizar reserva"
        );
    }

    return await response.json();
}