document.addEventListener(
    "DOMContentLoaded",
    async () => {

        await carregarClima();

        await carregarSalas();

        document
            .getElementById(
                "formSala"
            )
            .addEventListener(
                "submit",
                salvarSala
            );
    }
);

async function carregarSalas(){

    const salas =
        await buscarSalas();

    const container =
        document.getElementById(
            "listaSalas"
        );

    container.innerHTML = "";

    salas.forEach(sala => {

        container.innerHTML += `
            <div class="card">

                <h3>
                    ${sala.nome}
                </h3>

                <p>
                    👥 ${sala.capacidade} pessoas
                </p>

                <p>
                    🏢 Andar ${sala.andar}
                </p>

                <div class="acoes">

                    <button
                        class="btn"
                        onclick="editarSala(${sala.id})">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger"
                        onclick="removerSala(${sala.id})">

                        Excluir

                    </button>

                </div>

            </div>
        `;
    });
}

async function salvarSala(evento){

    evento.preventDefault();

    const id =
        document.getElementById(
            "salaId"
        ).value;

    const dados = {

        nome:
            document.getElementById(
                "nome"
            ).value,

        capacidade:
            Number(
                document.getElementById(
                    "capacidade"
                ).value
            ),

        andar:
            Number(
                document.getElementById(
                    "andar"
                ).value
            )
    };

try{

    if(id){

        await atualizarSala(
            id,
            dados
        );

        console.log("Sala atualizada");

        mostrarToast(
            "Sala atualizada!",
            true
        );

    }else{

        await cadastrarSala(
            dados
        );

        console.log("Sala cadastrada");

        mostrarToast(
            "Sala criada!",
            true
        );
    }

    limparFormulario();

    console.log("Chamando carregarSalas()");

    await carregarSalas();

    console.log("carregarSalas() executado");

}catch(error){

    console.error(error);

    mostrarToast(
        "Erro ao salvar sala",
        false
    );
}
}

async function editarSala(id){

    const salas =
        await buscarSalas();

    const sala =
        salas.find(
            s => s.id == id
        );

    document.getElementById(
        "salaId"
    ).value = sala.id;

    document.getElementById(
        "nome"
    ).value = sala.nome;

    document.getElementById(
        "capacidade"
    ).value = sala.capacidade;

    document.getElementById(
        "andar"
    ).value = sala.andar;

    document.getElementById(
        "tituloFormulario"
    ).textContent =
        "Editar Sala";
}

async function removerSala(id){

    const confirmar =
        confirm(
            "Deseja excluir esta sala?"
        );

    if(!confirmar){
        return;
    }

    try{

        await excluirSala(id);

        mostrarToast(
            "Sala removida!",
            true
        );

        await carregarSalas();

    }catch(error){

        mostrarToast(
            "Erro ao excluir sala",
            false
        );
    }
}

function limparFormulario(){

    document.getElementById(
        "formSala"
    ).reset();

    document.getElementById(
        "salaId"
    ).value = "";

    document.getElementById(
        "tituloFormulario"
    ).textContent =
        "Nova Sala";
}

function mostrarToast(
    mensagem,
    sucesso
){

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

    },3000);
}

async function carregarClima(){

    try{

        const clima =
            await buscarClima();

        document.getElementById(
            "temperaturaSala"
        ).textContent =
            `${Math.round(
                clima.temperatura
            )}°C`;

        document.getElementById(
            "ventoSala"
        ).textContent =
            `💨 ${clima.velocidadeVento} km/h`;

        const container =
            document.getElementById(
                "previsao7Dias"
            );

        container.innerHTML = "";

        clima.previsao.forEach(
            dia => {

                const [
                    ano,
                    mes,
                    diaMes
                ] = dia.data.split("-");

                const data =
                    new Date(
                        ano,
                        mes - 1,
                        diaMes
                    );

                const diaSemana =
                    data.toLocaleDateString(
                        "pt-BR",
                        {
                            weekday:
                                "short"
                        }
                    );

                container.innerHTML += `
                    <div class="previsao-card">

                        <h3>
                            ${diaSemana}
                        </h3>

                        <div class="temp-max">

                            ☀️ ${Math.round(
                                dia.temperaturaMaxima
                            )}°

                        </div>

                        <div class="temp-min">

                            🌙 ${Math.round(
                                dia.temperaturaMinima
                            )}°

                        </div>

                    </div>
                `;
            }
        );

    }catch(erro){

        console.error(
            "Erro ao carregar clima",
            erro
        );
    }
}

async function carregarSalas(){

    const salas =
        await buscarSalas();

    console.log("Salas retornadas:", salas);

    const container =
        document.getElementById(
            "listaSalas"
        );

    container.innerHTML = "";
    salas.forEach(sala => {

        container.innerHTML += `
            <div class="sala-card">

                <h3>
                    ${sala.nome}
                </h3>

                <p>
                    👥 ${sala.capacidade} pessoas
                </p>

                <p>
                    🏢 Andar ${sala.andar}
                </p>

                <div class="sala-acoes">

                    <button
                        class="btn"
                        onclick="editarSala(${sala.id})">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger"
                        onclick="removerSala(${sala.id})">

                        Excluir

                    </button>

                </div>

            </div>
        `;
    });
}