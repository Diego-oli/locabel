# Locabel - Sistema de Gestão de Locadora

Um sistema web moderno e responsivo para gerenciamento completo de locadoras de veículos, desenvolvido com React, Node.js e MySQL.

## 🎯 Funcionalidades Principais

### 1. **Dashboard Operacional**
- Visualização em tempo real de KPIs do dia
- Quantidade de carros alugados
- Clientes com pagamento pendente
- Receita do dia e do mês
- Veículos disponíveis para aluguel

### 2. **Gestão de Veículos**
- Cadastro e listagem dos 5 veículos da frota
- Atualização de status (Alugado/Disponível)
- Visualização de diária e placa
- Busca rápida por modelo ou placa

### 3. **Gestão de Clientes**
- Cadastro completo de motoristas
- Campos: Nome, CPF, CNH, Telefone, Endereço
- Listagem com busca por nome, CPF ou CNH
- Histórico de locações por cliente

### 4. **Controle de Aluguéis**
- Registro de novo aluguel com seleção de cliente e veículo
- Definição de datas de início e término
- Cálculo automático do valor total
- Rastreamento de status de pagamento (Pago/Pendente)
- Listagem com filtros

### 5. **Análise de Lucros**
- Cálculo automático de lucro por veículo
- Fórmula: (dias alugados × valor da diária) - despesas
- Gestão de despesas editáveis por veículo
- Visualização de receita, despesas e lucro total
- Análise mensal de desempenho

### 6. **Sistema de Notificações**
- Alertas de pagamentos pendentes
- Notificações de eventos do sistema
- Configurações de preferências de notificação

### 7. **Busca e Filtros**
- Busca rápida por nome, placa ou CPF
- Filtros para clientes em atraso
- Filtros para veículos disponíveis
- Busca integrada em todas as páginas

## 🎨 Design e Responsividade

- **Tema Visual**: Azul e preto moderno
- **Layout**: Sidebar navegável com menu colapsável
- **Responsividade**: Totalmente adaptado para mobile, tablet e desktop
- **Componentes**: Utiliza shadcn/ui para interface consistente

## 🔐 Autenticação

- Integração com Manus OAuth
- Login seguro para funcionários
- Gerenciamento de sessão automático
- Logout com limpeza de cookies

## 📊 Tecnologia

### Frontend
- React 19
- Tailwind CSS 4
- shadcn/ui
- Wouter (roteamento)
- tRPC (comunicação com backend)

### Backend
- Node.js com Express
- tRPC 11 (type-safe APIs)
- MySQL com Drizzle ORM
- Autenticação OAuth

### Banco de Dados
- 7 tabelas principais:
  - `users` - Funcionários do sistema
  - `vehicles` - Frota de veículos
  - `clients` - Cadastro de motoristas
  - `rentals` - Registro de aluguéis
  - `payments` - Controle de pagamentos
  - `expenses` - Despesas por veículo
  - `notifications` - Alertas do sistema

## 🚀 Como Usar

### Acesso ao Sistema
1. Abra o navegador e acesse a URL do projeto
2. Faça login com suas credenciais Manus
3. Você será redirecionado para o dashboard

### Fluxo Básico de Aluguel
1. Acesse **Aluguéis** no menu lateral
2. Clique em **Novo Aluguel**
3. Selecione cliente e veículo disponível
4. Defina as datas de início e término
5. O valor total será calculado automaticamente
6. Registre o aluguel
7. Acompanhe o status de pagamento

### Análise de Lucros
1. Acesse **Lucros** no menu lateral
2. Visualize o lucro de cada veículo
3. Adicione despesas conforme necessário
4. O lucro será recalculado automaticamente

## 📈 Métricas e Relatórios

O sistema fornece:
- Receita diária e mensal
- Lucro por veículo
- Taxa de ocupação da frota
- Histórico de clientes e aluguéis
- Alertas de inadimplência

## 🔧 Configuração

### Variáveis de Ambiente Necessárias
```
DATABASE_URL=mysql://user:password@host:port/database
JWT_SECRET=seu_secret_aqui
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
```

### Seed de Dados
Para popular o banco com os 5 veículos fixos:
```bash
node seed-vehicles.mjs
```

## 🧪 Testes

Execute os testes unitários:
```bash
pnpm test
```

Testes cobrem:
- Autenticação (login/logout)
- CRUD de veículos
- CRUD de clientes
- Gerenciamento de aluguéis
- Cálculo de despesas
- Notificações do sistema

## 📱 Responsividade

O sistema foi testado e otimizado para:
- **Desktop**: 1920x1080 e acima
- **Tablet**: 768px a 1024px
- **Mobile**: 320px a 767px

## 🔒 Segurança

- Autenticação via OAuth (Manus)
- Proteção de rotas com verificação de usuário
- Validação de entrada com Zod
- Senhas nunca são armazenadas (OAuth)
- HTTPS em produção

## 📝 Notas Importantes

- A frota é fixa com exatamente 5 veículos
- Status de pagamento: "Pago" ou "Pendente"
- Status de veículo: "Alugado" ou "Disponível"
- Cálculo de lucro: (dias alugados × diária) - despesas
- Despesas são editáveis manualmente por veículo

## 🆘 Suporte

Para dúvidas ou problemas:
1. Verifique o console do navegador (F12)
2. Consulte os logs do servidor
3. Execute os testes para validar a integridade

## 📄 Licença

Propriedade da empresa. Uso interno apenas.

---

**Versão**: 1.0.0  
**Data de Criação**: 29 de Abril de 2026  
**Última Atualização**: 29 de Abril de 2026
