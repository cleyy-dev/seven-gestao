const API = "/api";
let clientesCache = [];
let servicosCache = [];

async function requisicao(url, opcoes = {}) {
    const resposta = await fetch(url, {
        headers: {"Content-Type": "application/json"},
        ...opcoes
    });
    const dados = await resposta.json();
    if (!resposta.ok) throw new Error(dados.detail || "Ocorreu um erro.");
    return dados;
}

function avisar(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
}

function abrirPagina(pagina) {
    document.querySelectorAll(".page").forEach(item => item.classList.add("hidden"));
    document.getElementById(`${pagina}-page`).classList.remove("hidden");
    document.querySelectorAll(".menu-item").forEach(item =>
        item.classList.toggle("active", item.dataset.page === pagina)
    );
    const titulos = {dashboard:"Visão geral", clientes:"Clientes", servicos:"Ordens de serviço"};
    document.getElementById("page-title").textContent = titulos[pagina];
    if (pagina === "clientes") carregarClientes();
    if (pagina === "servicos") { carregarClientes(); carregarServicos(); }
    if (pagina === "dashboard") carregarPainel();
}

document.querySelectorAll(".menu-item").forEach(botao =>
    botao.addEventListener("click", () => abrirPagina(botao.dataset.page))
);

async function carregarPainel() {
    try {
        const resumo = await requisicao(`${API}/resumo`);
        document.getElementById("total-clientes").textContent = resumo.clientes;
        document.getElementById("total-servicos").textContent = resumo.servicos;
        document.getElementById("em-producao").textContent = resumo.em_producao;
        document.getElementById("concluidos").textContent = resumo.concluidos;
        servicosCache = await requisicao(`${API}/servicos`);
        const recentes = servicosCache.slice(0, 5);
        document.getElementById("recentes-body").innerHTML = recentes.length
            ? recentes.map(s => `<tr><td><strong>${escapar(s.cliente_nome)}</strong></td><td>${escapar(s.descricao)}</td><td>${s.data_entrega || "—"}</td><td>${badge(s.status)}</td></tr>`).join("")
            : '<tr><td colspan="4" class="empty">Nenhum serviço cadastrado.</td></tr>';
    } catch (erro) { avisar(erro.message); }
}

async function carregarClientes() {
    try {
        clientesCache = await requisicao(`${API}/clientes`);
        const termo = (document.getElementById("busca-cliente")?.value || "").toLowerCase();
        const filtrados = clientesCache.filter(c => c.nome.toLowerCase().includes(termo));
        document.getElementById("clientes-body").innerHTML = filtrados.length
            ? filtrados.map(c => `<tr><td><strong>${escapar(c.nome)}</strong><br><small>${escapar(c.email || "")}</small></td><td>${escapar(c.telefone || "—")}</td><td><button class="action-btn" onclick="editarCliente(${c.id})">Editar</button><button class="action-btn delete" onclick="apagarCliente(${c.id})">Excluir</button></td></tr>`).join("")
            : '<tr><td colspan="3" class="empty">Nenhum cliente encontrado.</td></tr>';
        atualizarSelectClientes();
    } catch (erro) { avisar(erro.message); }
}

function atualizarSelectClientes() {
    const select = document.getElementById("servico-cliente");
    const atual = select.value;
    select.innerHTML = '<option value="">Selecione um cliente</option>' +
        clientesCache.map(c => `<option value="${c.id}">${escapar(c.nome)}</option>`).join("");
    if (atual) select.value = atual;
}

function limparCliente() {
    document.getElementById("cliente-form").reset();
    document.getElementById("cliente-id").value = "";
    document.getElementById("cliente-form-title").textContent = "Novo cliente";
}

function editarCliente(id) {
    const c = clientesCache.find(item => item.id === id);
    if (!c) return;
    document.getElementById("cliente-id").value = c.id;
    document.getElementById("cliente-nome").value = c.nome;
    document.getElementById("cliente-telefone").value = c.telefone;
    document.getElementById("cliente-email").value = c.email;
    document.getElementById("cliente-form-title").textContent = "Editar cliente";
    window.scrollTo({top:0, behavior:"smooth"});
}

async function apagarCliente(id) {
    if (!confirm("Deseja realmente excluir este cliente?")) return;
    try { await requisicao(`${API}/clientes/${id}`, {method:"DELETE"}); avisar("Cliente excluído."); carregarClientes(); carregarPainel(); }
    catch (erro) { avisar(erro.message); }
}

document.getElementById("cliente-form").addEventListener("submit", async evento => {
    evento.preventDefault();
    const id = document.getElementById("cliente-id").value;
    const cliente = {
        nome: document.getElementById("cliente-nome").value,
        telefone: document.getElementById("cliente-telefone").value,
        email: document.getElementById("cliente-email").value
    };
    try {
        await requisicao(id ? `${API}/clientes/${id}` : `${API}/clientes`, {
            method: id ? "PUT" : "POST", body: JSON.stringify(cliente)
        });
        avisar(id ? "Cliente atualizado!" : "Cliente cadastrado!");
        limparCliente(); carregarClientes(); carregarPainel();
    } catch (erro) { avisar(erro.message); }
});

async function carregarServicos() {
    try {
        servicosCache = await requisicao(`${API}/servicos`);
        const termo = (document.getElementById("busca-servico")?.value || "").toLowerCase();
        const filtrados = servicosCache.filter(s =>
            s.cliente_nome.toLowerCase().includes(termo) || s.descricao.toLowerCase().includes(termo)
        );
        document.getElementById("servicos-body").innerHTML = filtrados.length
            ? filtrados.map(s => `<tr><td><strong>${escapar(s.cliente_nome)}</strong><br>${escapar(s.descricao)}<br><small>Entrega: ${s.data_entrega || "—"}</small></td><td>${moeda(s.valor)}</td><td>${badge(s.status)}</td><td><button class="action-btn" onclick="editarServico(${s.id})">Editar</button><button class="action-btn delete" onclick="apagarServico(${s.id})">Excluir</button></td></tr>`).join("")
            : '<tr><td colspan="4" class="empty">Nenhum serviço encontrado.</td></tr>';
    } catch (erro) { avisar(erro.message); }
}

function limparServico() {
    document.getElementById("servico-form").reset();
    document.getElementById("servico-id").value = "";
    document.getElementById("servico-valor").value = "0";
    document.getElementById("servico-form-title").textContent = "Nova ordem de serviço";
}

function editarServico(id) {
    const s = servicosCache.find(item => item.id === id);
    if (!s) return;
    document.getElementById("servico-id").value = s.id;
    document.getElementById("servico-cliente").value = s.cliente_id;
    document.getElementById("servico-descricao").value = s.descricao;
    document.getElementById("servico-valor").value = s.valor;
    document.getElementById("servico-data").value = s.data_entrega;
    document.getElementById("servico-status").value = s.status;
    document.getElementById("servico-form-title").textContent = "Editar ordem de serviço";
    window.scrollTo({top:0, behavior:"smooth"});
}

async function apagarServico(id) {
    if (!confirm("Deseja realmente excluir este serviço?")) return;
    try { await requisicao(`${API}/servicos/${id}`, {method:"DELETE"}); avisar("Serviço excluído."); carregarServicos(); carregarPainel(); }
    catch (erro) { avisar(erro.message); }
}

document.getElementById("servico-form").addEventListener("submit", async evento => {
    evento.preventDefault();
    const id = document.getElementById("servico-id").value;
    const servico = {
        cliente_id: Number(document.getElementById("servico-cliente").value),
        descricao: document.getElementById("servico-descricao").value,
        valor: Number(document.getElementById("servico-valor").value || 0),
        data_entrega: document.getElementById("servico-data").value,
        status: document.getElementById("servico-status").value
    };
    try {
        await requisicao(id ? `${API}/servicos/${id}` : `${API}/servicos`, {
            method: id ? "PUT" : "POST", body: JSON.stringify(servico)
        });
        avisar(id ? "Serviço atualizado!" : "Serviço cadastrado!");
        limparServico(); carregarServicos(); carregarPainel();
    } catch (erro) { avisar(erro.message); }
});

function badge(status) {
    let classe = status === "Em produção" ? "producao" :
        (status === "Concluído" ? "concluido" : status === "Entregue" ? "entregue" :
        status === "Orçamento" ? "orcamento" : "");
    return `<span class="pill ${classe}">${escapar(status)}</span>`;
}
function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
}
function escapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[caractere]);
}

document.getElementById("busca-cliente").addEventListener("input", carregarClientes);
document.getElementById("busca-servico").addEventListener("input", carregarServicos);
carregarPainel();
