# SIGA-Drive — Frontend

**Demandante:** Autoescola Debrito.

**Integrantes:** Matheus Vieira e Jonas Vittor.

## Problema e solução

A autoescola precisa centralizar o controle de alunos, instrutores, veículos e finanças. Esta interface permite acessar os cadastros, as matrículas e o caixa do sistema.

## Tecnologias

Angular 19.2.25, TypeScript 5.8.3, MDB Angular 8.0.0, Node.js 22.19.0 e npm 10.9.3.

## Como executar

1. Instale Node.js 22 com npm.
2. Configure o banco e inicie a API seguindo o [README do backend](https://github.com/mvieira-coder/sgi-debrito-backend#readme).
3. Na pasta do frontend, execute no PowerShell:

```powershell
npm.cmd ci
npm.cmd start
```

Acesse **`http://localhost:4200`** e mantenha o terminal aberto. Entre com **`admin@prototipo.local`** e a senha escolhida na configuração do backend.

A API deve estar em **`http://localhost:8080`**, endereço configurado em [`public/config.js`](public/config.js).

## Evidências de funcionamento

- [Cadastro de alunos](docs/evidencias/alunos.png).
- [Matrícula](docs/evidencias/matriculas.png).
- [Caixa](docs/evidencias/caixa.png).
