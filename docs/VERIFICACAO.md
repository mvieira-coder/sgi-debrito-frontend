# Verificação da entrega

## Ambiente e resultado

- Execução local em 19/09/2026 (America/Sao_Paulo).
- Angular 19 e MDB 8 instalados sem forçar resolução de dependências.
- npm run build: concluído, com avisos das bibliotecas descritos no README.
- npm ls --depth=0: sem dependências inválidas.
- Backend Spring Boot existente: porta 8080, MySQL sgi_debrito, sem alteração de código.
- Frontend: porta 4200, Edge headless via Playwright externo.
- Nenhum erro JavaScript de execução nos cenários testados.
- Requisições reais nos CRUDs. Para cenários de indisponibilidade, a automação interrompeu a conexão HTTP do navegador, sem devolver respostas falsas.
- Testes gravaram somente registros identificados TESTE_FRONT e os removeram.
- Nenhum teste de formulário por rota: fluxo removido do escopo pela orientação final de simplicidade.

O arquivo resultados-navegador.json registra os cenários concluídos.

## Evidências por critério

| Critério | Evidência / situação |
|---|---|
| Git e participação individual (10) | Branch local e commits semânticos. Contribuição efetiva dos integrantes e fluxo remoto ainda dependem da equipe; não declarar pontuação integral. |
| Aderência ao negócio (10) | Três cadastros da autoescola e perfis conforme escopo simplificado aprovado. |
| ZIP e GitHub (10) | ZIP preparado. Link GitHub pendente; não houve publicação. |
| Modais (5) | Três formulários MDB com Input/Output, cancelar sem persistência e edição com cópia. |
| MDB-Angular (10) | MDB 8 com Forms, Modal, Collapse e Ripple importados; telas e menu verificados. |
| SweetAlert2 (5) | Sucessos, erros, login inválido e confirmar/cancelar exclusão verificados. |
| Angular 19 (5) | package.json, package-lock.json, npm ls e build confirmam major 19. |
| Login funcional (5) | ADMIN, ATENDENTE, inválido, sessão após reload e logout testados. |
| Services (15) | FuncionarioService, ClienteService e UsuarioService dedicados. |
| Models (5) | Classes Funcionario, Cliente e Usuario com tipos do contrato, sem any de domínio. |
| HTTP/Observables (10) | GET lista/ID, POST, PUT, DELETE reais nos três módulos; callbacks next/error e falhas verificadas. |
| Rotas filhas (5) | Principal com children; navegação direta e redirecionamentos por sessão/perfil testados. |
| Responsabilidades (5) | Models, services, list/details e layout separados; arquivos HTML/TS/SCSS por componente. |

Esta tabela registra evidências, não garante a nota atribuída pelo professor.

## Roteiro rápido para repetir manualmente

1. Inicie backend e frontend conforme README.
2. Tente credenciais incorretas e confira o alerta.
3. Entre com admin/admin123 e visite os três módulos.
4. Em cada módulo, crie um registro de teste, confira na tabela, recarregue a página e edite.
5. Edite sem salvar e cancele: a tabela e o banco devem manter o valor anterior.
6. Abra Excluir e cancele: o registro deve continuar.
7. Confirme Excluir: o registro deve desaparecer; GET por ID passa a 404.
8. Saia e abra /principal/usuarios: deve voltar ao login.
9. Entre com atendente/atendente123: só Clientes aparece. URLs de usuários e funcionários voltam para Clientes.
10. Repita o CRUD de Clientes como ATENDENTE.
11. Com o modal preenchido, interrompa o backend e tente salvar: deve haver erro e os dados devem permanecer. Reinicie o backend e tente novamente.
12. Confira menu e modais em janela estreita.

Use somente registros próprios de teste e remova-os ao concluir.
