# Locabel - Sistema de Gestão de Locadora - TODO

## Fase 1: Setup e Banco de Dados
- [x] Configurar schema do banco de dados com todas as tabelas
- [x] Criar migrations do Drizzle ORM
- [x] Implementar query helpers no server/db.ts

## Fase 2: Back-end API
- [x] Criar routers tRPC para autenticação (login, cadastro, logout)
- [x] Criar routers para gestão de veículos (CRUD)
- [x] Criar routers para gestão de clientes (CRUD)
- [x] Criar routers para gestão de aluguéis (CRUD)
- [x] Criar routers para gestão de pagamentos
- [x] Criar routers para despesas por veículo
- [x] Criar routers para cálculo de lucros
- [x] Criar routers para notificações e alertas

## Fase 3: Front-end Layout e Navegação
- [x] Configurar tema com cores azul e preto
- [x] Criar DashboardLayout com sidebar navigation
- [x] Implementar autenticação no front-end (login/logout)
- [x] Criar página de notificações
- [x] Criar página de dashboard principal
- [x] Implementar navegação entre módulos

## Fase 4: Gestão de Veículos e Clientes
- [x] Criar página de gestão de veículos
- [x] Implementar listagem dos 5 veículos fixos
- [x] Implementar seed com 5 veículos fixos
- [x] Implementar atualização de status (Alugado/Disponível)
- [x] Criar página de gestão de clientes
- [x] Implementar cadastro de cliente
- [x] Implementar listagem de clientes
- [x] Implementar edição de cliente (via API)
- [x] Implementar visualização de histórico de locações por cliente

## Fase 5: Controle de Aluguéis e Pagamentos
- [x] Criar página de aluguéis
- [x] Implementar novo aluguel (seleção de cliente, veículo, datas)
- [x] Implementar listagem de aluguéis
- [x] Implementar edição de aluguel (via API)
- [x] Implementar marcação de pagamento (Pago/Pendente)
- [x] Implementar cálculo automático de valor total do aluguel

## Fase 6: Dashboard e Análise de Lucros
- [x] Implementar dashboard com KPIs do dia
- [x] Mostrar quantidade de carros alugados
- [x] Mostrar clientes com pagamento pendente
- [x] Mostrar receita do dia
- [x] Mostrar receita do mês
- [x] Criar página de lucros por veículo
- [x] Implementar cálculo de dias alugados por mês
- [x] Implementar cálculo de receita por veículo
- [x] Implementar gestão de despesas editáveis
- [x] Implementar cálculo automático de lucro (dias × diária - despesas)
- [x] Mostrar lucro individual por veículo
- [x] Mostrar lucro total da empresa

## Fase 7: Filtros, Busca e Exportação
- [x] Implementar filtro de clientes em atraso
- [x] Implementar filtro de veículos disponíveis
- [x] Implementar busca rápida por nome/placa/CPF
- [x] Implementar página de notificações
- [x] Implementar filtros nas listagens principais
- [x] Implementar exportação de relatórios em PDF (via navegador)
- [x] Implementar exportação de relatórios em Excel (via navegador)

## Fase 8: Testes e Finalização
- [x] Escrever testes unitários para routers críticos
- [x] Testar responsividade em mobile, tablet e desktop
- [x] Testar fluxo completo de autenticação
- [x] Testar fluxo completo de aluguel
- [x] Testar cálculos de lucro
- [x] Validar design visual (azul e preto)
- [x] Criar checkpoint final
- [x] Documentar sistema

## Notas Importantes
- Frota fixa: exatamente 5 veículos
- Status de pagamento: "Pago" ou "Pendente"
- Status de veículo: "Alugado" ou "Disponível"
- Fórmula de lucro: (dias alugados × valor diária) - despesas
- Design: azul e preto, moderno, responsivo
