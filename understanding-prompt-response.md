# Entendimento do Prompt — Explicação (formato: professor de TI)

1) O que é Git e o que é o GitHub?

- Git é um sistema de controle de versão distribuído. Ele registra o histórico de alterações dos arquivos no seu projeto, permitindo que você volte no tempo, compare versões e trabalhe com ramificações (branches). O Git roda localmente no seu computador.
- GitHub é um serviço baseado na nuvem que hospeda repositórios Git. Além de armazenamento remoto, o GitHub fornece colaboração (pull requests, issues), integração com CI/CD, e ferramentas sociais como revisão de código.

2) O que é uma 'branch'? Por que criei a branch 'desenvolvimento' em vez de usar a 'main'?

- Uma branch é uma linha independente de desenvolvimento dentro de um repositório Git. Ela permite que você trabalhe em funcionalidades ou correções sem afetar a versão principal do código.
- Usamos a branch `desenvolvimento` para separar trabalho em progresso da branch `main` (produção). Assim preservamos a `main` como a versão estável/oficial e fazemos testes e validações na `desenvolvimento` antes de mesclar.

3) O que é 'deploy'? O que a Vercel fez com o meu código?

- Deploy é o processo de publicar seu código em um servidor para que usuários possam acessá-lo via uma URL pública.
- A Vercel, ao conectar-se ao repositório, executou o processo de build (instalou dependências, rodou o comando `npm run build`, gerou os arquivos estáticos) e serviu esses arquivos em uma CDN, disponibilizando uma URL pública para acesso.

4) O que é 'CI/CD' (Integração Contínua/Deploy Contínuo)? O que aconteceu quando eu fiz o segundo 'push' e o site mudou sozinho?

- CI/CD é um conjunto de práticas e ferramentas que automatizam a integração de código (CI) e a entrega/implantação do software (CD). Em um fluxo típico, um push aciona pipelines que testam, constroem e fazem deploy automaticamente.
- Quando você fez o segundo `push` (corrigindo dependências e ajustes), a Vercel detectou o novo push na branch configurada (`desenvolvimento`), executou um novo build e atualizou o deploy automaticamente — por isso o site mudou sozinho.

---

Observação final: este arquivo foi gerado como resumo didático baseado nas ações feitas no repositório e no deploy.
