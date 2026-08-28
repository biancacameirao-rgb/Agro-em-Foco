// Função para adicionar comentário
document.getElementById('formComentarios').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;

    if (nome && email && assunto && mensagem) {
        // Criar elemento do comentário
        const comentario = document.createElement('div');
        comentario.className = 'comentario-item';
        
        const hoje = new Date();
        const dataFormatada = hoje.toLocaleDateString('pt-BR') + ' às ' + hoje.toLocaleTimeString('pt-BR');

        comentario.innerHTML = `
            <div class="comentario-autor">${nome}</div>
            <div class="comentario-data">${dataFormatada}</div>
            <div style="margin-bottom: 8px; font-size: 12px; color: #4a7c23; font-weight: bold;">Assunto: ${assunto}</div>
            <div class="comentario-texto">${mensagem}</div>
        `;

        // Adicionar à lista
        document.getElementById('comentariosLista').insertBefore(comentario, document.getElementById('comentariosLista').firstChild);

        // Limpar formulário
        document.getElementById('formComentarios').reset();

        // Mostrar mensagem de sucesso
        alert('Comentário enviado com sucesso! Obrigado por participar do Agro em Foco.');
    }
});

// Scroll suave para seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Marcar nav link como ativo ao scrollar
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Carregar comentários salvos do localStorage
window.addEventListener('load', function() {
    const comentariosSalvos = localStorage.getItem('comentariosAgroEmFoco');
    if (comentariosSalvos) {
        document.getElementById('comentariosLista').innerHTML = comentariosSalvos;
    }
});

// Salvar comentários no localStorage quando um novo for adicionado
function salvarComentarios() {
    const comentariosHTML = document.getElementById('comentariosLista').innerHTML;
    localStorage.setItem('comentariosAgroEmFoco', comentariosHTML);
}

// Modificar o evento de submit para salvar comentários
const formOriginal = document.getElementById('formComentarios');
formOriginal.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;

    if (nome && email && assunto && mensagem) {
        const comentario = document.createElement('div');
        comentario.className = 'comentario-item';
        
        const hoje = new Date();
        const dataFormatada = hoje.toLocaleDateString('pt-BR') + ' às ' + hoje.toLocaleTimeString('pt-BR');

        comentario.innerHTML = `
            <div class="comentario-autor">${nome}</div>
            <div class="comentario-data">${dataFormatada}</div>
            <div style="margin-bottom: 8px; font-size: 12px; color: #4a7c23; font-weight: bold;">Assunto: ${assunto}</div>
            <div class="comentario-texto">${mensagem}</div>
        `;

        document.getElementById('comentariosLista').insertBefore(comentario, document.getElementById('comentariosLista').firstChild);
        salvarComentarios();
        
        document.getElementById('formComentarios').reset();
        alert('Comentário enviado com sucesso! Obrigado por participar do Agro em Foco.');
    }
});
