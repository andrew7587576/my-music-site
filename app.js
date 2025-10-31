// Copilot, crie um array de objetos chamado 'musicas'. Cada objeto deve ter 'titulo', 'artista' e 'capaUrl'.
const musicas = [
  {
    titulo: 'Noite de Verão',
    artista: 'Banda Exemplo',
    capaUrl: 'https://picsum.photos/seed/m1/200/200'
  },
  {
    titulo: 'Ritmo Urbano',
    artista: 'DJ Teste',
    capaUrl: 'https://picsum.photos/seed/m2/200/200'
  },
  {
    titulo: 'Pôr do Sol',
    artista: 'Cantora Falsa',
    capaUrl: 'https://picsum.photos/seed/m3/200/200'
  }
];

// Função que renderiza as músicas na div com id 'lista-de-musicas'
function renderizarMusicas() {
  const container = document.getElementById('lista-de-musicas');
  if (!container) return;
  container.innerHTML = '';

  musicas.forEach(m => {
    const card = document.createElement('div');
    card.className = 'musica-card';

    const img = document.createElement('img');
    img.className = 'musica-capa';
    img.src = m.capaUrl;
    img.alt = `${m.titulo} - capa`;

    const info = document.createElement('div');
    info.className = 'musica-info';

    const titulo = document.createElement('div');
    titulo.className = 'titulo';
    titulo.textContent = m.titulo;

    const artista = document.createElement('div');
    artista.className = 'artista';
    artista.textContent = m.artista;

    info.appendChild(titulo);
    info.appendChild(artista);

    card.appendChild(img);
    card.appendChild(info);

    container.appendChild(card);
  });
}

// Executa a renderização quando o script carregar
document.addEventListener('DOMContentLoaded', renderizarMusicas);
