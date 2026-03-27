function adicionar(valor) {
    const visor = document.getElementById('visor')
    visor.value += valor
}

function voltar() {
    const visor = document.getElementById('visor')
    visor.value = visor.value.slice(0, -1)
}

function limpar() {
    document.getElementById('visor').value = ''
}

const botaoTema = document.getElementById('botao-tema')

botaoTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-escuro')

    const escuro = document.body.classList.contains('modo-escuro')

    localStorage.setItem('tema', escuro ? 'escuro' : 'claro')
    botaoTema.innerText = escuro ? 'Modo Claro' : 'Modo Escuro'
})

window.addEventListener('DOMContentLoaded', () => {
    const tema = localStorage.getItem('tema')

    if (tema === 'escuro') {
        document.body.classList.add('modo-escuro')
        botaoTema.innerText = 'Modo Claro'
    }
})