# SGI-Debrito — Frontend

Sistema interno da Autoescola Debrito para cadastros de Funcionários/Instrutores, Clientes e Usuários. Frontend Angular 19 integrado ao backend Spring Boot existente.

## Escopo desta entrega

- ADMIN: CRUD completo nos três módulos.
- ATENDENTE: CRUD completo somente em Clientes.
- Login totalmente mockado no frontend, independente dos registros do CRUD de Usuários.
- Cadastro e edição em modais MDB; exclusão física com confirmação SweetAlert2.
- Rotas filhas dentro de Principal, com Menu e router-outlet.
- Sem agendamento, financeiro, relatórios, status/inativação ou entidades adicionais.
- As simplificações confirmadas pelo solicitante prevalecem sobre a especificação original. Em especial, o DELETE é físico e não há autenticação real.
- Pela orientação final de simplicidade, os formulários são usados somente em modais, sem duplicação de fluxos por rota.

## Requisitos e versões

- Node.js 22.x (verificado com 22.19.0) e npm 10.x (verificado com 10.9.3).
- Angular 19.2.25; Angular CLI/build e CDK 19.2.19.
- TypeScript 5.8.3, MDB Angular UI Kit 8.0.0, RxJS 7.8.2, SweetAlert2 11.26.25.
- Backend Spring Boot e MySQL ativos. O backend foi testado com Java 17 e banco sgi_debrito.
- package-lock.json fixa as dependências. Não utilizar --force ou --legacy-peer-deps.

Compatibilidade consultada: [Angular](https://angular.dev/reference/versions) e [MDB](https://mdbootstrap.com/docs/angular/getting-started/changelog/), além dos peerDependencies de mdb-angular-ui-kit@8.0.0 no npm.

## Instalação e execução

Abra esta pasta no VS Code. No terminal, dentro da pasta que contém package.json:

```powershell
npm.cmd ci
npm.cmd start
```

Acesse http://localhost:4200. npm.cmd evita a restrição de execução do npm.ps1 no PowerShell.

Inicie também SgidebritoApplication pelo IntelliJ, na porta 8080, com o MySQL ativo. Use apenas uma instância de cada servidor. Se a porta estiver ocupada, encerre a instância anterior antes de iniciar outra.

Para gerar a versão de entrega:

```powershell
npm.cmd run build
```

O resultado fica em dist/sgidebrito/browser. O servidor de produção deve redirecionar rotas do Angular para index.html. Para a apresentação local, use npm.cmd start.

## Contas de demonstração

| Perfil | Login | Senha | Acesso |
|---|---|---|---|
| ADMIN | admin | admin123 | Funcionários, Clientes e Usuários |
| ATENDENTE | atendente | atendente123 | Clientes |

A conta admin/admin123 foi preservada do projeto antigo. A conta atendente é fixa e demonstrativa.

O perfil fica em sessionStorage, mantendo a sessão ao atualizar a página na mesma aba. Sair apaga a sessão. Uma função pequena em app.routes.ts impede navegação direta incompatível com o perfil e redireciona visitantes ao login.

**Essa verificação no navegador não constitui autorização real. O backend continua sem autenticação e seus endpoints permanecem acessíveis diretamente.** Não há JWT, token, interceptor, Spring Security ou hash.

Cadastrar ou editar um Usuario no CRUD não altera as contas mockadas. O campo papel desse cadastro é texto armazenado pelo backend, não controla endpoints e não recebe um enum inventado. A senha é enviada conforme o contrato acadêmico existente; a tabela não a exibe.

## Contrato da API

A base está em src/app/services/api.ts: http://localhost:8080.

| Entidade | Caminho | Campos |
|---|---|---|
| Funcionario | /funcionarios | id, nome, cpf, telefone, email, cargo, categoriaCnh |
| Cliente | /clientes | id, nome, cpf, telefone, email |
| Usuario | /usuarios | id, login, senha, papel |

Em cada caminho:
- GET: lista de objetos, HTTP 200.
- GET /{id}: objeto, HTTP 200; 404 se inexistente.
- POST: objeto criado, HTTP 201.
- PUT /{id}: objeto atualizado, HTTP 200; 404 se inexistente.
- DELETE /{id}: HTTP 204 sem corpo; 404 se inexistente.

Cada entidade tem service próprio, HttpClient com inject e Observable tipado. IDs são gerados pelo backend. O DELETE usa Observable<void>. Os outros métodos esperam JSON, não texto.

A configuração de CORS existente aceita http://localhost:4200 e foi preservada. Não abra o frontend por outra origem sem adequar o ambiente.

Os campos de texto aceitam null, conforme o backend. Não foram inventadas obrigatoriedades ou verificações de CPF único. A interface limita textos a 255 caracteres e verifica o formato do e-mail quando preenchido. O papel e a categoria CNH permanecem campos de texto.

## Organização

```text
src/app/
  components/
    layout/
      login/
      menu/
      principal/
    funcionarios/
      funcionarioslist/
      funcionariosdetails/
    clientes/
      clienteslist/
      clientesdetails/
    usuarios/
      usuarioslist/
      usuariosdetails/
  models/
  services/
  app.config.ts
  app.routes.ts
```

HTML, TypeScript e SCSS ficam separados.

- Models: classes simples com os campos do backend.
- Services de entidades: somente HTTP para o controller correspondente.
- Listagens: GET, abertura do modal, confirmação de DELETE e atualização da lista.
- Details: ngModel, validação e POST/PUT; retornam o objeto salvo por EventEmitter.
- LoginService: somente contas fixas e sessão simulada.

## Fluxo dos modais

O componente de lista usa ng-template, ViewChild, TemplateRef, MdbModalService e MdbModalRef. Ao editar, consulta GET por ID e copia o objeto. O formulário recebe @Input e devolve @Output tipado.

Salvar só mostra sucesso após a resposta da API. A listagem fecha o modal e recarrega o GET. Cancelar ou fechar não salva. Durante o envio, os botões ficam desabilitados para evitar duplicação. Em falha, os dados preenchidos são mantidos.

## Verificações

Build de produção concluído e dependências verificadas com npm ls --depth=0.

Testes de navegação e CRUD realizados no Microsoft Edge por automação Playwright externa ao projeto, com backend e MySQL reais. Não foram instaladas bibliotecas de teste na aplicação.

Veja docs/VERIFICACAO.md e docs/resultados-navegador.json para o registro dos cenários. Dados temporários identificados como TESTE_FRONT foram removidos após os testes, sem alterar registros preexistentes.

## Entrega e Git

O ZIP contém código, configurações, package-lock.json, README e documentação. Exclui node_modules, dist, .angular, logs, temporários e .git.

A pasta de trabalho contém repositório Git local na branch feat/frontend-angular19, com commits semânticos da implementação e documentação. A implementação foi assistida pelo Codex e adaptada do projeto antigo fornecido. Não foram criados commits em nome dos demais integrantes.

O histórico local não comprova participação individual de toda a equipe. Cada integrante deve realizar e registrar suas contribuições reais. O ZIP também não substitui o repositório remoto.

**Pendente:** publicar no GitHub com autorização, conferir o link e informá-lo na entrega. Nenhum repositório foi publicado nem houve push.

Para gerar um ZIP atualizado a partir de arquivos já commitados:

```powershell
git archive --format=zip --prefix=sgidebrito-frontend/ --output=../sgidebrito-frontend.zip HEAD
```

## Limitações conhecidas

- Login e controle de telas são apenas demonstração acadêmica.
- CRUDs dependem do backend e do MySQL. Falhas aparecem com mensagem, sem dados simulados de fallback.
- O build emite avisos de depreciação Sass/seletores do MDB 8 e CommonJS do SweetAlert2. O build conclui; as telas foram verificadas em desktop e celular.
- Aderência é ao escopo simplificado aprovado; não à autenticação real e inativação citadas na especificação original.
