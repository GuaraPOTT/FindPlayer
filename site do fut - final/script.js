// ===========================================
// --- INICIALIZAÇÃO E CARREGAMENTO DE DADOS ---
// ===========================================

// Dados Padrão
const defaultGames = [
    { 
        id: 101, 
        title: "Futebol Society - Quarta Feira", 
        local: "Arena Independência", 
        hora: "20:00", 
        pay: "R$ 40,00", 
        type: "Goleiro", 
        inscrito: false,
        organizer: { name: "Você (Contratante)", age: 25, rating: "⭐⭐⭐⭐⭐", verified: true, avatar: "VC", matches: 8 },
        candidates: [
            { id: 501, name: "Ricardo Oliveira", age: 24, pos: "Goleiro", rating: "4.8 ⭐", avatar: "RO", status: "pendente" },
            { id: 502, name: "Matheus Teixeira", age: 19, pos: "Goleiro", rating: "3.5 ⭐", avatar: "MT", status: "pendente" }
        ]
    },
    { 
        id: 1, 
        title: "Preciso de Goleiro Urgente!", 
        local: "Quadra do Zé", 
        hora: "Hoje, 19h", 
        pay: "R$ 40,00", 
        type: "Goleiro", 
        inscrito: false,
        organizer: { name: "Carlos Ferreira", age: 32, rating: "⭐⭐⭐⭐⭐", verified: true, avatar: "CF", matches: 45 },
        candidates: [] 
    },
    { 
        id: 2, 
        title: "Futebol dos Amigos", 
        local: "Centro Esportivo", 
        hora: "Amanhã, 21h", 
        pay: "Gratuito", 
        type: "Zagueiro", 
        inscrito: false,
        organizer: { name: "Marcos Souza", age: 24, rating: "⭐⭐⭐⭐", verified: false, avatar: "MS", matches: 12 },
        candidates: []
    }
];

// --- JOGADORES (Paulo Victor com Correção de Tamanho) ---
const defaultPlayers = [
    { 
        id: 4, 
        name: "Paulo Victor Dias", 
        pos: "Meio-Campo", 
        rating: "⭐⭐⭐⭐⭐", 
        price: "R$ 60", 
        // CORREÇÃO VISUAL: Estilos forçados (width/height 100%) para a imagem não vazar
        img: "<div style='width:100%; height:100%; border-radius:50%; overflow:hidden;'><img src='img/imagem_jogador.jpg' style='width:100%; height:100%; object-fit:cover;' alt='Paulo'></div>", 
        age: 21, 
        matches: 34, 
        verified: true, 
        propostaEnviada: false 
    },
    { id: 1, name: "João Silva", pos: "Goleiro", rating: "⭐⭐⭐⭐", price: "R$ 50", img: "JS", age: 28, matches: 102, verified: true, propostaEnviada: false },
    { id: 2, name: "Lucas Moura", pos: "Atacante", rating: "⭐⭐⭐⭐⭐", price: "R$ 80", img: "LM", age: 22, matches: 45, verified: true, propostaEnviada: false },
    { id: 3, name: "Pedro Santos", pos: "Zagueiro", rating: "⭐⭐⭐", price: "Gratuito", img: "PS", age: 19, matches: 15, verified: false, propostaEnviada: false }
];

const defaultProfile = {
    nome: "Seu Nome",
    posicao: "Meio-Campo",
    avatar: "VC" 
};

// --- VARIÁVEIS DO SISTEMA (Mudei para v7 para aplicar a correção imediatamente) ---
let gamesDB = JSON.parse(localStorage.getItem('fp_games_v7')) || defaultGames;
let playersDB = JSON.parse(localStorage.getItem('fp_players_v7')) || defaultPlayers;
let userProfile = JSON.parse(localStorage.getItem('fp_profile_v7')) || defaultProfile;
let historicoSuporte = JSON.parse(localStorage.getItem('fp_suporte_v7')) || [];
let notificacoesDB = [
    { id: 101, msg: "O organizador <strong>Carlos</strong> fez uma oferta de R$ 60,00 para você jogar no Domingo.", data: "Hoje" },
];

// --- FUNÇÃO PARA SALVAR TUDO ---
function salvarDados() {
    localStorage.setItem('fp_games_v7', JSON.stringify(gamesDB));
    localStorage.setItem('fp_players_v7', JSON.stringify(playersDB));
    localStorage.setItem('fp_profile_v7', JSON.stringify(userProfile));
    localStorage.setItem('fp_suporte_v7', JSON.stringify(historicoSuporte));
}

// ===========================================
// --- FUNÇÕES DE NAVEGAÇÃO E TEMA ---
// ===========================================

function aplicarTema(tema) {
    const body = document.body;
    const temaLabel = document.getElementById('tema-label');
    body.classList.remove('tema-claro', 'tema-escuro');
    
    if (tema === 'claro') {
        body.classList.add('tema-claro');
        localStorage.setItem('tema', 'claro');
    } else if (tema === 'escuro') {
        body.classList.add('tema-escuro');
        localStorage.setItem('tema', 'escuro');
    } else {
        localStorage.removeItem('tema');
    }
    
    if (temaLabel) {
        if (body.classList.contains('tema-claro')) temaLabel.textContent = 'Claro';
        else if (body.classList.contains('tema-escuro')) temaLabel.textContent = 'Escuro';
        else {
            const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
            temaLabel.textContent = sistemaEscuro ? 'Escuro (Auto)' : 'Claro (Auto)';
        }
    }
}

function alternarTema() {
    const temaAtual = localStorage.getItem('tema');
    let novoTema = (temaAtual === 'claro' || !temaAtual) ? 'escuro' : 'claro';
    aplicarTema(novoTema);
}

function carregarTema() {
    const temaSalvo = localStorage.getItem('tema');
    aplicarTema(temaSalvo ? temaSalvo : 'sistema');
}

function toggleAuth() {
    const login = document.getElementById('form-login');
    const cadastro = document.getElementById('form-cadastro');
    if(login.style.display === 'none') { login.style.display = 'block'; cadastro.style.display = 'none'; }
    else { login.style.display = 'none'; cadastro.style.display = 'block'; }
}

function realizarLogin() {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('intro-screen').style.display = 'flex';
}

function entrarNoSite(perfil) {
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('app-interface').style.display = 'block';
    
    atualizarInterfaceComDadosSalvos();

    if(perfil === 'suporte') showTab('suporte');
    else if(perfil === 'contratante') showTab('contratante'); 
    else showTab('jogos');
}

function atualizarInterfaceComDadosSalvos() {
    renderMeusJogosCriados();
    renderJogos();
    renderJogadores(playersDB); 
    renderizarHistorico();
    renderizarPerfil(); 
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.menu button').forEach(btn => btn.classList.remove('active'));
    
    const aba = document.getElementById(tabId);
    if(aba) aba.classList.add('active');
    
    const btnMenu = document.getElementById('btn-' + tabId);
    if(btnMenu) btnMenu.classList.add('active');

    const menu = document.getElementById('main-menu');
    if (menu.classList.contains('aberto')) {
         menu.classList.remove('aberto');
         document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
    }
}

// ===========================================
// --- ÁREA DE PERFIL ---
// ===========================================

function renderizarPerfil() {
    document.getElementById('input-nome-perfil').value = userProfile.nome;
    document.getElementById('select-posicao-perfil').value = userProfile.posicao;
    document.getElementById('meu-avatar').innerHTML = userProfile.avatar; 
    document.getElementById('nome-exibicao-perfil').innerText = userProfile.nome;
    document.getElementById('posicao-exibicao-perfil').innerText = userProfile.posicao;
}

function salvarPerfil() {
    const nome = document.getElementById('input-nome-perfil').value;
    const posicao = document.getElementById('select-posicao-perfil').value;
    
    userProfile.nome = nome;
    userProfile.posicao = posicao;
    
    if(!userProfile.avatar.includes('<img')) {
        const iniciais = nome.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        userProfile.avatar = iniciais;
    }

    salvarDados(); 
    renderizarPerfil(); 
    alert("Perfil atualizado e salvo com sucesso!");
}

function carregarFotoPerfil(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const imgTag = `<div style='width:100%; height:100%; border-radius:50%; overflow:hidden;'><img src='${e.target.result}' style='width:100%; height:100%; object-fit:cover;' alt='Avatar'></div>`;
            userProfile.avatar = imgTag;
            salvarDados();
            renderizarPerfil();
            alert("Foto atualizada!");
        }
        reader.readAsDataURL(file);
    }
}

// ===========================================
// --- JOGOS E CONTRATANTE ---
// ===========================================

function renderMeusJogosCriados() {
    const container = document.getElementById('my-games-list');
    container.innerHTML = '';
    const meusJogos = gamesDB.filter(g => g.organizer.name.includes("Você") || g.organizer.name === userProfile.nome);

    meusJogos.forEach(game => {
        const pendentes = game.candidates ? game.candidates.filter(c => c.status === 'pendente').length : 0;
        const textoCandidatos = pendentes > 0 
            ? `<span style="color: var(--neon-accent);">${pendentes} novos interessados!</span>` 
            : `<span style="color: var(--text-muted);">Nenhum pendente.</span>`;

        container.innerHTML += `
            <div class="card" style="border-left: 4px solid #d35400;">
                <h3>${game.title}</h3>
                <p>📍 ${game.local} | ⏰ ${game.hora}</p>
                <p><strong>Candidatos:</strong> ${textoCandidatos}</p>
                <button class="btn btn-secondary" onclick="verCandidatos(${game.id})">Gerenciar Candidatos</button>
            </div>`;
    });
}

function verCandidatos(gameId) {
    const jogo = gamesDB.find(g => g.id === gameId);
    if (!jogo) return;

    let listaHTML = '';

    if (!jogo.candidates || jogo.candidates.length === 0) {
        listaHTML = '<p style="text-align:center; color:#888;">Nenhum candidato ainda.</p>';
    } else {
        jogo.candidates.forEach(cand => {
            let acoesHTML = '';
            let statusStyle = '';

            if (cand.status === 'pendente') {
                acoesHTML = `
                    <div style="display:flex; gap:10px; margin-top:10px;">
                        <button class="btn btn-primary" style="font-size:0.8em; padding:8px;" onclick="processarCandidatura(${gameId}, ${cand.id}, 'aprovado')">✅ Aprovar</button>
                        <button class="btn btn-secondary" style="font-size:0.8em; padding:8px;" onclick="processarCandidatura(${gameId}, ${cand.id}, 'recusado')">❌ Recusar</button>
                    </div>`;
            } else if (cand.status === 'aprovado') {
                statusStyle = 'border: 1px solid #2ecc71; background: rgba(46, 204, 113, 0.1);';
                acoesHTML = `<div style="margin-top:10px; color:#2ecc71; font-weight:bold;">✅ JOGADOR APROVADO</div>`;
            } else {
                statusStyle = 'opacity: 0.5;';
                acoesHTML = `<div style="margin-top:10px; color:#e74c3c; font-weight:bold;">❌ Recusado</div>`;
            }

            listaHTML += `
                <div class="card" style="border:1px solid #333; padding:15px; margin-bottom:10px; ${statusStyle}">
                    <div class="player-header">
                        <div class="avatar" style="width:50px; height:50px; font-size:0.9em; padding:0; overflow:hidden;">${cand.avatar}</div>
                        <div>
                            <strong style="font-size:1.1em;">${cand.name}</strong>
                            <br>
                            <small style="color:var(--text-muted);">${cand.pos} | ${cand.age} anos | ${cand.rating}</small>
                        </div>
                    </div>
                    ${acoesHTML}
                </div>`;
        });
    }

    abrirModalGenerico(`
        <h3 style="margin-bottom:5px;">${jogo.title}</h3>
        <p style="color:var(--text-muted); margin-bottom:20px; font-size:0.9em;">Gerencie quem vai jogar na sua partida.</p>
        <div style="max-height: 400px; overflow-y: auto;">${listaHTML}</div>
        <button class="btn btn-outline" style="margin-top:15px;" onclick="fecharModal()">Fechar</button>
    `);
}

function processarCandidatura(gameId, candidateId, novoStatus) {
    const jogo = gamesDB.find(g => g.id === gameId);
    if (!jogo) return;

    const candidato = jogo.candidates.find(c => c.id === candidateId);
    if (candidato) {
        candidato.status = novoStatus;
        salvarDados(); 
        verCandidatos(gameId); 
        renderMeusJogosCriados();
    }
}

function salvarNovoJogo() {
    const titulo = document.getElementById('novo-titulo').value;
    const posicao = document.getElementById('novo-posicao').value;
    const valor = document.getElementById('novo-valor').value;
    const local = document.getElementById('novo-local').value;
    const hora = document.getElementById('novo-hora').value;

    const novoJogo = {
        id: Date.now(),
        title: titulo,
        local: local,
        hora: hora,
        pay: valor,
        type: posicao,
        inscrito: false,
        organizer: { name: userProfile.nome, age: 25, rating: "⭐⭐⭐⭐⭐", verified: true, avatar: userProfile.avatar, matches: 8 },
        candidates: []
    };

    gamesDB.push(novoJogo);
    salvarDados(); 
    
    renderMeusJogosCriados();
    renderJogos();
    fecharModal();
    alert("Jogo criado e salvo com sucesso!");
}

function abrirModalCriarJogo() {
    abrirModalGenerico(`
        <h2 style="text-align:center; margin-bottom:20px;">Criar Nova Partida</h2>
        <form onsubmit="event.preventDefault(); salvarNovoJogo();">
            <label>Título da Partida</label>
            <input type="text" id="novo-titulo" class="input-field" placeholder="Ex: Futebol Society Quinta" required>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                <div>
                    <label>Posição Buscada</label>
                    <select id="novo-posicao" class="input-field">
                        <option>Goleiro</option>
                        <option>Zagueiro</option>
                        <option>Lateral</option>
                        <option>Meio-Campo</option>
                        <option>Atacante</option>
                    </select>
                </div>
                <div>
                    <label>Valor (Cachê)</label>
                    <input type="text" id="novo-valor" class="input-field" placeholder="Ex: R$ 50,00" required>
                </div>
            </div>
            <label>Local do Jogo</label>
            <input type="text" id="novo-local" class="input-field" placeholder="Nome da Quadra ou Endereço" required>
            <label>Horário</label>
            <input type="text" id="novo-hora" class="input-field" placeholder="Ex: Amanhã às 20h" required>
            <button type="submit" class="btn btn-primary" style="margin-top:15px;">🚀 Publicar Jogo</button>
        </form>
    `);
}

function renderJogos() {
    const container = document.getElementById('games-feed');
    container.innerHTML = ''; 
    [...gamesDB].reverse().forEach(game => {
        const btnClass = game.inscrito ? 'btn-secondary' : 'btn-primary';
        const btnText = game.inscrito ? '✅ Candidatado' : 'Candidatar-se';
        const action = game.inscrito ? `alert('Você já está na lista!')` : `candidatarAoJogo(${game.id})`;
        
        container.innerHTML += `
            <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:start;">
                    <span class="badge">${game.type}</span>
                    <small style="color:var(--text-muted); cursor:pointer;" onclick="verOrganizador(${game.id})">🛡️ Info</small>
                </div>
                <h3>${game.title}</h3>
                <p>📍 ${game.local} | ⏰ ${game.hora}</p>
                <p>💰 <strong>${game.pay}</strong></p>
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button class="btn btn-outline" style="margin-top:0; font-size:0.85em;" onclick="verOrganizador(${game.id})">👤 Ver Org.</button>
                    <button class="btn ${btnClass}" style="margin-top:0;" onclick="${action}">${btnText}</button>
                </div>
            </div>`;
    });
}

function candidatarAoJogo(id) {
    const jogo = gamesDB.find(g => g.id === id);
    if (jogo) {
        jogo.inscrito = true;
        if(!jogo.candidates) jogo.candidates = [];
        jogo.candidates.push({
            id: Date.now(),
            name: userProfile.nome,
            age: 25,
            pos: jogo.type, 
            rating: "5.0 ⭐",
            avatar: userProfile.avatar,
            status: "pendente"
        });

        salvarDados(); 
        renderJogos();
        renderMeusJogosCriados();
        alert(`Inscrição salva para: ${jogo.title}`);
    }
}

// ===========================================
// --- MERCADO DA BOLA ---
// ===========================================

function renderJogadores(lista) {
    const container = document.getElementById('players-market');
    container.innerHTML = '';
    if(lista.length === 0) container.innerHTML = '<p style="color:var(--text-muted)">Nenhum jogador encontrado.</p>';
    
    lista.forEach(player => {
        const btnClass = player.propostaEnviada ? 'btn-secondary' : 'btn-primary';
        const btnText = player.propostaEnviada ? '✔ Enviada' : 'Fazer Proposta';
        const action = player.propostaEnviada ? '' : `enviarProposta(${player.id})`;
        
        container.innerHTML += `
            <div class="card">
                <div style="display:flex; justify-content:space-between;">
                    <div class="player-header">
                        <div class="avatar" style="border:none; background:transparent; padding:0; overflow:hidden;">${player.img}</div>
                        <div><h3 style="margin:0">${player.name}</h3><small>${player.rating}</small></div>
                    </div>
                    <div style="cursor:pointer;" onclick="verPerfilJogador(${player.id})" title="Ver Detalhes">🔍</div>
                </div>
                <p>Posição: <strong>${player.pos}</strong> | Cachê: ${player.price}</p>
                <div style="display:flex; gap:10px; margin-top:10px;">
                    <button class="btn btn-outline" style="width:40%; font-size:0.8em; margin:0;" onclick="verPerfilJogador(${player.id})">Ver Perfil</button>
                    <button class="btn ${btnClass}" style="width:60%; margin:0;" onclick="${action}">${btnText}</button>
                </div>
            </div>`;
    });
}

function enviarProposta(id) {
    const jogador = playersDB.find(p => p.id === id);
    if(jogador) {
        jogador.propostaEnviada = true;
        salvarDados(); 
        renderJogadores(playersDB); 
        alert(`Proposta salva e enviada para ${jogador.name}!`);
    }
}

function verPerfilJogador(id) {
    const player = playersDB.find(p => p.id === id);
    if (!player) return;

    const verificadoBadge = player.verified ? 
        '<span style="color:#2ecc71; font-weight:bold; font-size:0.9em;">✅ Identidade Verificada</span>' : 
        '<span style="color:#f39c12; font-weight:bold; font-size:0.9em;">⚠️ Não verificado</span>';

    abrirModalGenerico(`
        <div style="text-align:center;">
            <div class="avatar" style="margin: 0 auto 15px auto; width: 80px; height: 80px; font-size: 1.5em; border:none; background:transparent; padding:0; overflow:hidden;">${player.img}</div>
            <h2 style="margin-bottom: 5px;">${player.name}</h2>
            <span class="badge">${player.pos}</span><br><br>${verificadoBadge}
            <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;">
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: center;">
            <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 10px;">
                <small style="color:var(--text-muted)">Idade</small>
                <div style="font-weight:bold; font-size:1.1em;">${player.age} anos</div>
            </div>
            <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 10px;">
                <small style="color:var(--text-muted)">Jogos</small>
                <div style="font-weight:bold; font-size:1.1em;">${player.matches}</div>
            </div>
        </div>
        <button class="btn btn-primary" style="margin-top: 20px;" onclick="enviarProposta(${player.id}); fecharModal();">Fazer Proposta</button>
        <button class="btn btn-outline" style="margin-top: 10px;" onclick="fecharModal()">Fechar</button>
    `);
}

function filtrarJogadores() {
    const termo = document.getElementById('busca-jogador').value.toLowerCase();
    const filtrados = playersDB.filter(p => p.name.toLowerCase().includes(termo) || p.pos.toLowerCase().includes(termo));
    renderJogadores(filtrados);
}

// ===========================================
// --- SUPORTE, NOTIFICAÇÕES E UTILITÁRIOS ---
// ===========================================

function abrirModalGenerico(html) {
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = html;
    document.getElementById('modal-overlay').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

function verOrganizador(id) {
    const jogo = gamesDB.find(g => g.id === id);
    if (!jogo) return;
    const org = jogo.organizer;
    abrirModalGenerico(`
        <div style="text-align:center;">
            <div class="avatar" style="margin: 0 auto 15px auto; width: 80px; height: 80px; font-size: 1.5em; border:none; background:transparent; padding:0; overflow:hidden;">${org.avatar}</div>
            <h2>${org.name}</h2>
            <p>Idade: ${org.age} | Partidas: ${org.matches}</p>
        </div>
        <button class="btn btn-primary" onclick="fecharModal()">Fechar</button>
    `);
}

function salvarArquivoSuporte() {
    const tipo = document.getElementById('tipo-suporte').value;
    const assunto = document.getElementById('assunto-suporte').value;
    const msg = document.getElementById('msg-suporte').value;
    if(!assunto || !msg) { alert("Preencha tudo!"); return; }
    
    historicoSuporte.push({ id: Date.now(), tipo, assunto, data: new Date().toLocaleString() });
    salvarDados(); 
    renderizarHistorico();
    alert("Mensagem salva!");
    document.getElementById('assunto-suporte').value = '';
    document.getElementById('msg-suporte').value = '';
}

function renderizarHistorico() {
    const container = document.getElementById('historico-suporte');
    container.innerHTML = '';
    if(historicoSuporte.length === 0) { container.innerHTML = 'Nada recente.'; return; }
    historicoSuporte.reverse().forEach(h => {
        container.innerHTML += `<div style="border-left:4px solid gray; padding:10px; margin-bottom:5px; background:var(--bg-card);"><small>${h.data}</small><br><strong>${h.tipo}:</strong> ${h.assunto}</div>`;
    });
}

function renderNotificacoes() {
    const container = document.getElementById('notifications-list');
    container.innerHTML = notificacoesDB.length ? '' : 'Sem notificações.';
    notificacoesDB.forEach(n => {
        container.innerHTML += `<div class="card"><p>${n.msg}</p><button class="btn btn-primary" onclick="notificacoesDB=[]; renderNotificacoes();">Limpar</button></div>`;
    });
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    carregarTema();
    if(window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addListener(() => {
            if (!localStorage.getItem('tema')) carregarTema();
        });
    }
    document.getElementById('menu-toggle')?.addEventListener('click', () => {
        document.getElementById('main-menu').classList.toggle('aberto');
    });
    
    // Atualiza a interface ao carregar
    atualizarInterfaceComDadosSalvos();
});