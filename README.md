# SGI-Debrito - Frontend

Frontend do Sistema de Gestão Interna da Autoescola Debrito, desenvolvido em Angular 19 e integrado ao backend em Spring Boot.

## Funcionalidades

- CRUD de Funcionários
- CRUD de Clientes
- CRUD de Usuários
- Login mockado
- Perfil ADMIN com acesso aos três módulos
- Perfil ATENDENTE com acesso somente a Clientes
- Cadastro e edição em modais
- Feedback visual com SweetAlert2

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npm start
```

Acesse:

`http://localhost:4200`

O backend deve estar rodando em:

`http://localhost:8080`

## Contas de teste

### ADMIN

Login: `admin`  
Senha: `admin123`

### ATENDENTE

Login: `atendente`  
Senha: `atendente123`

## Endpoints utilizados

- `/funcionarios`
- `/clientes`
- `/usuarios`

## Tecnologias utilizadas

- Angular 19
- TypeScript
- HTML
- SCSS
- MDB Angular
- SweetAlert2
- HttpClient
- RxJS
