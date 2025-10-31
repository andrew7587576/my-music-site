# Spotify Lite

## Descrição
Spotify Lite é uma aplicação web simples inspirada no Spotify, que permite aos usuários navegar por uma lista de músicas, reproduzir faixas e gerenciar suas playlists. O projeto é construído com React e TypeScript, utilizando Vite como ferramenta de construção.

## Estrutura do Projeto
A estrutura do projeto é organizada da seguinte forma:

```
spotify-lite
├── src
│   ├── main.tsx          # Ponto de entrada da aplicação React
│   ├── App.tsx           # Componente principal da aplicação
│   ├── index.css         # Estilos globais da aplicação
│   ├── components        # Componentes reutilizáveis
│   │   ├── Player        # Componente de controle de áudio
│   │   ├── TrackList     # Componente para listar faixas
│   │   └── Sidebar       # Componente de navegação
│   ├── pages             # Páginas da aplicação
│   ├── hooks             # Hooks personalizados
│   ├── services          # Serviços para chamadas de API
│   ├── store             # Gerenciamento de estado
│   ├── types             # Tipos e interfaces TypeScript
│   └── utils             # Funções utilitárias
├── public
│   └── index.html        # Arquivo HTML principal
├── package.json          # Configuração do npm
├── tsconfig.json         # Configuração do TypeScript
├── vite.config.ts        # Configuração do Vite
├── .gitignore            # Arquivos a serem ignorados pelo Git
└── README.md             # Documentação do projeto
```

## Instalação
Para instalar as dependências do projeto, execute o seguinte comando:

```
npm install
```

## Execução
Para iniciar a aplicação em modo de desenvolvimento, utilize o comando:

```
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Contribuição
Sinta-se à vontade para contribuir com melhorias e correções. Para isso, faça um fork do repositório e envie um pull request.

## Licença
Este projeto está licenciado sob a MIT License.