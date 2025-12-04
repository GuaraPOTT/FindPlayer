// ===========================================
// --- 1. DADOS INICIAIS (PADRÃO) ---
// ===========================================

// Lista de JOGOS
const defaultGames = [
    { id: 101, title: "Futebol Society - Quarta", local: "Arena Independência", hora: "20:00", pay: "R$ 40,00", type: "Goleiro", inscrito: false, organizer: { name: "Carlos", rating: "5.0", avatar: "CF" }, candidates: [] },
    { id: 102, title: "Racha de Sábado", local: "Quadra do Zé", hora: "Sábado, 09h", pay: "Gratuito", type: "Zagueiro", inscrito: false, organizer: { name: "Marcos", rating: "4.8", avatar: "MS" }, candidates: [] },
    { id: 103, title: "Campeonato Amador - Final", local: "Estádio Municipal", hora: "Domingo, 15h", pay: "R$ 150,00", type: "Atacante", inscrito: false, organizer: { name: "Liga Local", rating: "5.0", avatar: "LL" }, candidates: [] },
    { id: 104, title: "Preciso de Lateral", local: "Playball Center", hora: "Hoje, 22h", pay: "R$ 30,00", type: "Lateral", inscrito: false, organizer: { name: "João Pedro", rating: "3.5", avatar: "JP" }, candidates: [] },
    { id: 105, title: "Goleiro Mensalista", local: "Arena Power", hora: "Terças, 19h", pay: "R$ 50,00", type: "Goleiro", inscrito: false, organizer: { name: "Time Fênix", rating: "4.5", avatar: "TF" }, candidates: [] },
    { id: 106, title: "Meia Armador - Jogo Sério", local: "Clube A", hora: "Sábado, 10h", pay: "R$ 80,00", type: "Meio-Campo", inscrito: false, organizer: { name: "André", rating: "5.0", avatar: "AN" }, candidates: [] }
];

// Lista de JOGADORES
const defaultPlayers = [
    { 
        id: 4, name: "Paulo Victor Dias", pos: "Meio-Campo", rating: "⭐⭐⭐⭐⭐", price: "R$ 60", 
        img: "<div style='width:100%; height:100%; border-radius:50%; overflow:hidden;'><img src='img/imagem_jogador.jpg' style='width:100%; height:100%; object-fit:cover;' alt='Paulo'></div>", 
        age: 21, matches: 34, verified: true, propostaEnviada: false 
    },
    { id: 1, name: "João Silva", pos: "Goleiro", rating: "⭐⭐⭐⭐", price: "R$ 50", img: "JS", age: 28, matches: 102, verified: true, propostaEnviada: false },
    { id: 2, name: "Lucas Moura", pos: "Atacante", rating: "⭐⭐⭐⭐⭐", price: "R$ 80", img: "LM", age: 22, matches: 45, verified: true, propostaEnviada: false },
    { id: 3, name: "Pedro Santos", pos: "Zagueiro", rating: "⭐⭐⭐", price: "Gratuito", img: "PS", age: 19, matches: 15, verified: false, propostaEnviada: false },
    { id: 5, name: "Gabriel Jesus (Fake)", pos: "Atacante", rating: "⭐⭐⭐⭐⭐", price: "R$ 200", img: "GJ", age: 26, matches: 10, verified: false, propostaEnviada: false },
    { id: 6, name: "Rafael Cabral", pos: "Goleiro", rating: "⭐⭐⭐⭐", price: "R$ 70", img: "RC", age: 33, matches: 200, verified: true, propostaEnviada: false }
];

// Usuário Padrão com NOVOS CAMPOS
const defaultUsers = [
    { 
        email: "admin@findplayer.com", 
        senha: "123", 
        nome: "Jhader", 
        tipo: "jogador", 
        posicao: "Meio-Campo", 
        avatar: "JH",
        rating: "4.9",
        age: 23,
        foot: "Direito",
        status: "Disponível",
        stats: { games: 12, goals: 5, mvp: 3 }, 
        proposals: [
            { id: 901, time: "Futebol dos Amigos", oferta: "R$ 50,00", data: "Hoje, 14:00", status: "pendente" },
            { id: 902, time: "Real Matismo FC", oferta: "R$ 80,00", data: "Ontem", status: "pendente" }
        ]
    }
];

// --- CARREGAMENTO DO LOCALSTORAGE (Versão v14) ---
let gamesDB = JSON.parse(localStorage.getItem('fp_games_v14')) || defaultGames;
let playersDB = JSON.parse(localStorage.getItem('fp_players_v14')) || defaultPlayers;
let usersDB = JSON.parse(localStorage.getItem('fp_users_v14')) || defaultUsers;
let historicoSuporte = JSON.parse(localStorage.getItem('fp_suporte_v14')) || [];
let currentUser = JSON.parse(localStorage.getItem('fp_current_user')) || null;

function salvarDados() {
    localStorage.setItem('fp_games_v14', JSON.stringify(gamesDB));
    localStorage.setItem('fp_players_v14', JSON.stringify(playersDB));
    localStorage.setItem('fp_users_v14', JSON.stringify(usersDB));
    localStorage.setItem('fp_suporte_v14', JSON.stringify(historicoSuporte));
    if(currentUser) localStorage.setItem('fp_current_user', JSON.stringify(currentUser));
}

// ===========================================
// --- 2. SISTEMA DE LOGIN E CADASTRO ---
// ===========================================

function toggleAuth() {
    const login = document.getElementById('form-login');
    const cadastro = document.getElementById('form-cadastro');
    if(login.style.display === 'none') { login.style.display = 'block'; cadastro.style.display = 'none'; }
    else { login.style.display = 'none'; cadastro.style.display = 'block'; }
}

function tentarFazerLogin() {
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;
    const usuarioEncontrado = usersDB.find(u => u.email === email && u.senha === senha);

    if (usuarioEncontrado) {
        currentUser = usuarioEncontrado;
        // Garante que usuários antigos tenham os novos campos
        if(!currentUser.stats) currentUser.stats = { games: 0, goals: 0, mvp: 0 };
        if(!currentUser.proposals) currentUser.proposals = [];
        if(!currentUser.foot) currentUser.foot = "Direito";
        if(!currentUser.status) currentUser.status = "Disponível";
        
        localStorage.setItem('fp_current_user', JSON.stringify(currentUser));
        entrarNoSite(); 
    } else {
        alert("❌ E-mail ou senha incorretos!");
    }
}

function criarNovaConta() {
    const nome = document.getElementById('cad-nome').value;
    const email = document.getElementById('cad-email').value;
    const senha = document.getElementById('cad-senha').value;
    const tipo = document.getElementById('cad-tipo').value;

    if (usersDB.find(u => u.email === email)) { alert("⚠️ E-mail já cadastrado!"); return; }

    const novoUsuario = {
        email: email,
        senha: senha,
        nome: nome,
        tipo: tipo,
        posicao: "Meio-Campo",
        avatar: nome.substring(0,2).toUpperCase(),
        rating: "5.0",
        age: 20,
        foot: "Direito",
        status: "Disponível",
        stats: { games: 0, goals: 0, mvp: 0 },
        proposals: []
    };

    usersDB.push(novoUsuario);
    salvarDados();
    alert("✅ Conta criada! Faça login.");
    toggleAuth();
}

function entrarNoSite() {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('intro-screen').style.display = 'flex';
    document.getElementById('welcome-name').innerText = currentUser.nome;
}

function irParaApp(perfil) {
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('app-interface').style.display = 'block';
    
    atualizarTudo();

    if (perfil === 'contratante') {
        showTab('contratante');
    } else if (perfil === 'suporte') {
        showTab('suporte');
    } else {
        showTab('jogos');
    }
}

function fazerLogout() {
    currentUser = null;
    localStorage.removeItem('fp_current_user');
    location.reload();
}

// ===========================================
// --- 3. NAVEGAÇÃO E LÓGICA DE PERFIL (ATUALIZADO) ---
// ===========================================

function atualizarTudo() {
    renderJogos();
    renderJogadores(playersDB);
    renderMeusJogosCriados(); 
    renderizarPerfil();
    renderizarHistorico();
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu button').forEach(b => b.classList.remove('active'));
    
    const aba = document.getElementById(tabId);
    if(aba) aba.classList.add('active');
    
    const menu = document.getElementById('main-menu');
    if(menu.classList.contains('aberto')) {
        menu.classList.remove('aberto');
        document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
    }
}

// --- RENDERIZA O PERFIL "DASHBOARD" ---
function renderizarPerfil() {
    if(!currentUser) return;
    
    // Preencher Cartão Hero com os novos dados
    document.getElementById('nome-hero').innerText = currentUser.nome;
    document.getElementById('posicao-hero').innerText = currentUser.posicao;
    document.getElementById('profile-rating-display').innerText = currentUser.rating + " ★";
    document.getElementById('info-idade').innerText = currentUser.age || 20;
    document.getElementById('info-pe').innerText = currentUser.foot || 'Direito';
    
    const statusColor = currentUser.status === 'Disponível' ? 'var(--neon-accent)' : (currentUser.status === 'Indisponível' ? 'var(--accent)' : '#f1c40f');
    document.getElementById('info-status').innerHTML = `<span style="color:${statusColor}">${currentUser.status || 'Disponível'}</span>`;
    
    // Avatar
    const avatarDiv = document.getElementById('meu-avatar-hero');
    avatarDiv.innerHTML = currentUser.avatar;
    if(currentUser.avatar.includes('<img')) {
        avatarDiv.style.border = 'none';
        avatarDiv.style.background = 'transparent';
    } else {
        avatarDiv.style.display = 'flex';
        avatarDiv.style.alignItems = 'center';
        avatarDiv.style.justifyContent = 'center';
        avatarDiv.style.fontSize = '2.5em';
        avatarDiv.style.color = '#fff';
    }

    // Preencher Estatísticas
    if (currentUser.stats) {
        document.getElementById('stat-jogos').innerText = currentUser.stats.games;
        document.getElementById('stat-gols').innerText = currentUser.stats.goals;
        document.getElementById('stat-mvp').innerText = currentUser.stats.mvp;
    }

    // Preencher inputs do formulário de edição com os dados atuais
    document.getElementById('input-nome-perfil').value = currentUser.nome;
    document.getElementById('select-posicao-perfil').value = currentUser.posicao;
    document.getElementById('input-idade-perfil').value = currentUser.age;
    document.getElementById('select-pe-perfil').value = currentUser.foot;
    document.getElementById('select-status-perfil').value = currentUser.status;

    // Renderizar Propostas
    renderMinhasNotificacoes();
}

function alternarEdicaoPerfil() {
    const form = document.getElementById('form-editar-perfil');
    form.style.display = (form.style.display === 'none') ? 'block' : 'none';
}

function renderMinhasNotificacoes() {
    const container = document.getElementById('notifications-list');
    container.innerHTML = '';

    const pendentes = currentUser.proposals ? currentUser.proposals.filter(p => p.status === 'pendente') : [];

    if (pendentes.length === 0) {
        container.innerHTML = `
            <div style="padding:20px; text-align:center; color:#666; border:1px dashed #444; border-radius:10px;">
                Sem novas propostas no momento.
            </div>`;
        return;
    }

    pendentes.forEach(prop => {
        container.innerHTML += `
            <div class="proposal-card">
                <div class="proposal-info">
                    <h4>${prop.time}</h4>
                    <p>${prop.data}</p>
                    <p class="proposal-price">Oferta: ${prop.oferta}</p>
                </div>
                <div class="proposal-actions">
                    <button class="btn btn-primary btn-small" onclick="aceitarProposta(${prop.id})">✔ Aceitar</button>
                    <button class="btn btn-secondary btn-small" onclick="recusarProposta(${prop.id})">✖</button>
                </div>
            </div>`;
    });
}

function aceitarProposta(id) {
    const prop = currentUser.proposals.find(p => p.id === id);
    if(prop) {
        prop.status = 'aceito';
        currentUser.stats.games++; 
        salvarPerfilInterno(); 
        alert(`Parabéns! Você aceitou jogar no time ${prop.time}. Boa partida!`);
    }
}

function recusarProposta(id) {
    const prop = currentUser.proposals.find(p => p.id === id);
    if(prop) {
        prop.status = 'recusado';
        salvarPerfilInterno();
    }
}

function salvarPerfil() {
    // Captura os valores dos novos campos
    currentUser.nome = document.getElementById('input-nome-perfil').value;
    currentUser.posicao = document.getElementById('select-posicao-perfil').value;
    currentUser.age = document.getElementById('input-idade-perfil').value;
    currentUser.foot = document.getElementById('select-pe-perfil').value;
    currentUser.status = document.getElementById('select-status-perfil').value;
    
    if(!currentUser.avatar.includes('<img')) {
        currentUser.avatar = currentUser.nome.substring(0,2).toUpperCase();
    }
    
    salvarPerfilInterno();
    alternarEdicaoPerfil(); 
    alert("✅ Dados atualizados!");
}

function salvarPerfilInterno() {
    const index = usersDB.findIndex(u => u.email === currentUser.email);
    if(index !== -1) usersDB[index] = currentUser;
    salvarDados();
    renderizarPerfil();
}

function carregarFotoPerfil(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentUser.avatar = `<div style='width:100%; height:100%; border-radius:50%; overflow:hidden;'><img src='${e.target.result}' style='width:100%; height:100%; object-fit:cover;'></div>`;
            salvarPerfilInterno();
            alert("Foto salva!");
        }
        reader.readAsDataURL(file);
    }
}

// ===========================================
// --- 4. FUNÇÕES GERAIS ---
// ===========================================

function renderJogos() {
    const container = document.getElementById('games-feed');
    if(!container) return;
    container.innerHTML = '';
    
    [...gamesDB].reverse().forEach(game => {
        const estouInscrito = game.candidates && game.candidates.some(c => c.email === currentUser.email);
        const btnClass = estouInscrito ? 'btn-secondary' : 'btn-primary';
        const btnText = estouInscrito ? '✅ Inscrito' : 'Candidatar-se';
        const action = estouInscrito ? `alert('Você já está na lista!')` : `candidatarAoJogo(${game.id})`;
        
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
        if(!jogo.candidates) jogo.candidates = [];
        jogo.candidates.push({
            id: Date.now(),
            email: currentUser.email,
            name: currentUser.nome,
            age: currentUser.age, 
            pos: currentUser.posicao,
            rating: currentUser.rating,
            avatar: currentUser.avatar,
            status: "pendente"
        });
        salvarDados();
        renderJogos();
        alert(`Inscrição realizada para: ${jogo.title}`);
    }
}

function renderMeusJogosCriados() {
    const container = document.getElementById('my-games-list');
    if(!container) return;
    container.innerHTML = '';
    const meusJogos = gamesDB.filter(g => g.organizer.name === currentUser.nome);

    if(meusJogos.length === 0) container.innerHTML = '<p style="color:#777">Nenhum jogo criado.</p>';

    meusJogos.forEach(game => {
        const pendentes = game.candidates ? game.candidates.filter(c => c.status === 'pendente').length : 0;
        container.innerHTML += `
            <div class="card" style="border-left: 4px solid #d35400;">
                <h3>${game.title}</h3>
                <p>📍 ${game.local} | ⏰ ${game.hora}</p>
                <p><strong>Candidatos:</strong> <span style="color:var(--neon-accent)">${pendentes} novos</span></p>
                <button class="btn btn-secondary" onclick="verCandidatos(${game.id})">Gerenciar Candidatos</button>
            </div>`;
    });
}

function abrirModalCriarJogo() {
    abrirModalGenerico(`
        <h2 style="text-align:center;">Criar Nova Partida</h2>
        <form onsubmit="event.preventDefault(); salvarNovoJogo();">
            <label>Título</label><input type="text" id="novo-titulo" class="input-field" required>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                <div><label>Posição</label><select id="novo-posicao" class="input-field"><option>Goleiro</option><option>Zagueiro</option><option>Atacante</option></select></div>
                <div><label>Valor</label><input type="text" id="novo-valor" class="input-field" required></div>
            </div>
            <label>Local</label><input type="text" id="novo-local" class="input-field" required>
            <label>Horário</label><input type="text" id="novo-hora" class="input-field" required>
            <button type="submit" class="btn btn-primary" style="margin-top:15px;">🚀 Publicar</button>
        </form>
    `);
}

function salvarNovoJogo() {
    const novoJogo = {
        id: Date.now(),
        title: document.getElementById('novo-titulo').value,
        local: document.getElementById('novo-local').value,
        hora: document.getElementById('novo-hora').value,
        pay: document.getElementById('novo-valor').value,
        type: document.getElementById('novo-posicao').value,
        inscrito: false,
        organizer: { name: currentUser.nome, rating: currentUser.rating, avatar: currentUser.avatar },
        candidates: []
    };
    gamesDB.push(novoJogo);
    salvarDados();
    renderMeusJogosCriados();
    renderJogos();
    fecharModal();
    alert("Jogo criado!");
}

function verCandidatos(gameId) {
    const jogo = gamesDB.find(g => g.id === gameId);
    let listaHTML = '';
    if (!jogo.candidates || jogo.candidates.length === 0) listaHTML = '<p style="text-align:center; color:#888;">Nenhum candidato.</p>';
    else {
        jogo.candidates.forEach(cand => {
            let acoes = cand.status === 'pendente' ? 
                `<button class="btn btn-primary btn-small" onclick="processarCandidatura(${gameId}, ${cand.id}, 'aprovado')">Aprovar</button>
                 <button class="btn btn-secondary btn-small" onclick="processarCandidatura(${gameId}, ${cand.id}, 'recusado')">Recusar</button>` :
                (cand.status === 'aprovado' ? '<span style="color:#2ecc71;">Aprovado ✅</span>' : '<span style="color:red;">Recusado ❌</span>');
            
            listaHTML += `<div class="card" style="border:1px solid #444; padding:10px; margin-bottom:10px;">
                <div class="player-header"><div class="avatar" style="width:40px; height:40px; overflow:hidden;">${cand.avatar}</div>
                <div><strong>${cand.name}</strong><br><small>${cand.pos}</small></div></div>
                <div style="margin-top:5px;">${acoes}</div></div>`;
        });
    }
    abrirModalGenerico(`<h3>Candidatos: ${jogo.title}</h3>${listaHTML}<button class="btn btn-outline" onclick="fecharModal()">Fechar</button>`);
}

function processarCandidatura(gameId, candId, status) {
    const jogo = gamesDB.find(g => g.id === gameId);
    const cand = jogo.candidates.find(c => c.id === candId);
    cand.status = status;
    salvarDados();
    verCandidatos(gameId); 
    renderMeusJogosCriados(); 
}

function renderJogadores(lista) {
    const container = document.getElementById('players-market');
    if(!container) return;
    container.innerHTML = '';
    lista.forEach(player => {
        const btnClass = player.propostaEnviada ? 'btn-secondary' : 'btn-primary';
        const btnText = player.propostaEnviada ? '✔ Enviada' : 'Fazer Proposta';
        const action = player.propostaEnviada ? '' : `enviarProposta(${player.id})`;
        container.innerHTML += `
            <div class="card">
                <div style="display:flex; justify-content:space-between;">
                    <div class="player-header"><div class="avatar" style="border:none; bg:transparent; overflow:hidden;">${player.img}</div>
                    <div><h3 style="margin:0">${player.name}</h3><small>${player.rating}</small></div></div>
                    <div style="cursor:pointer;" onclick="verPerfilJogador(${player.id})">🔍</div>
                </div>
                <p>Pos: <strong>${player.pos}</strong> | ${player.price}</p>
                <div style="display:flex; gap:10px;"><button class="btn btn-outline" style="width:40%" onclick="verPerfilJogador(${player.id})">Ver</button>
                <button class="btn ${btnClass}" style="width:60%" onclick="${action}">${btnText}</button></div>
            </div>`;
    });
}

function verPerfilJogador(id) {
    const p = playersDB.find(x => x.id === id);
    abrirModalGenerico(`
        <div style="text-align:center;">
            <div class="avatar" style="margin:0 auto 15px; width:80px; height:80px; overflow:hidden;">${p.img}</div>
            <h2>${p.name}</h2>
            <p>${p.pos} | ${p.age} anos | ${p.matches} jogos</p>
            <button class="btn btn-primary" onclick="enviarProposta(${p.id}); fecharModal()">Fazer Proposta</button>
            <button class="btn btn-outline" onclick="fecharModal()">Fechar</button>
        </div>
    `);
}

function enviarProposta(id) {
    const p = playersDB.find(x => x.id === id);
    p.propostaEnviada = true;
    salvarDados();
    renderJogadores(playersDB);
    alert(`Proposta enviada para ${p.name}!`);
}

function filtrarJogadores() {
    const termo = document.getElementById('busca-jogador').value.toLowerCase();
    const filtrados = playersDB.filter(p => p.name.toLowerCase().includes(termo) || p.pos.toLowerCase().includes(termo));
    renderJogadores(filtrados);
}

function abrirModalGenerico(html) { document.getElementById('modal-body').innerHTML = html; document.getElementById('modal-overlay').style.display = 'flex'; }
function fecharModal() { document.getElementById('modal-overlay').style.display = 'none'; }

function verOrganizador(id) {
    const org = gamesDB.find(g => g.id === id).organizer;
    abrirModalGenerico(`<div style="text-align:center;"><div class="avatar" style="margin:0 auto; width:60px; height:60px;">${org.avatar}</div><h3>${org.name}</h3><p>${org.rating}</p><button class="btn btn-primary" onclick="fecharModal()">Fechar</button></div>`);
}

function salvarArquivoSuporte() {
    const assunto = document.getElementById('assunto-suporte').value;
    const msg = document.getElementById('msg-suporte').value;
    if(!assunto || !msg) { alert("Preencha tudo!"); return; }
    historicoSuporte.push({ data: new Date().toLocaleString(), assunto: assunto, tipo: document.getElementById('tipo-suporte').value });
    salvarDados();
    renderizarHistorico();
    alert("Mensagem enviada!");
}

function renderizarHistorico() {
    const c = document.getElementById('historico-suporte');
    c.innerHTML = historicoSuporte.length ? '' : 'Nada recente.';
    historicoSuporte.reverse().forEach(h => { c.innerHTML += `<div style="border-left:4px solid gray; padding:10px; margin-bottom:5px; background:var(--bg-card);"><small>${h.data}</small><br><strong>${h.tipo}</strong>: ${h.assunto}</div>`; });
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    const temaSalvo = localStorage.getItem('tema');
    if(temaSalvo === 'claro') document.body.classList.add('tema-claro');
    else if(temaSalvo === 'escuro') document.body.classList.add('tema-escuro');
    document.getElementById('menu-toggle')?.addEventListener('click', () => document.getElementById('main-menu').classList.toggle('aberto'));
    if(currentUser) entrarNoSite();
});

function alternarTema() {
    if(document.body.classList.contains('tema-claro')) { document.body.classList.remove('tema-claro'); document.body.classList.add('tema-escuro'); localStorage.setItem('tema', 'escuro'); }
    else { document.body.classList.remove('tema-escuro'); document.body.classList.add('tema-claro'); localStorage.setItem('tema', 'claro'); }
}
