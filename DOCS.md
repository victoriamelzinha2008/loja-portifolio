
# Documentação Técnica - Essência Nativa

## 1. Arquitetura do Sistema
O sistema foi projetado seguindo o padrão de **Single Page Application (SPA)** utilizando React.

### Front-end
- **Framework:** React 18 (Hooks, Context API).
- **Linguagem:** TypeScript para tipagem estrita e segurança.
- **Estilização:** Tailwind CSS (Mobile-First, Design System baseado em tons naturais).
- **Ícones:** Lucide React.
- **Gráficos:** Recharts.

### Estado e Dados
- **Context API:** Utilizado para gerenciar produtos, estoque e vendas de forma global.
- **Persistência:** LocalStorage (Simulando um banco de dados NoSQL para demonstração imediata).
- **Arquitetura de Dados:**
    - `Product`: Entidade principal com controle de `stock`.
    - `Sale`: Registro de transações que impacta automaticamente o `stock`.

## 2. Modelo de Dados (Conceitual)

### Tabela: Products
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | string (PK) | Identificador único |
| name | string | Nome do produto |
| description | text | Detalhes do produto |
| price | decimal | Valor de venda |
| category | enum | Categoria do item |
| stock | integer | Quantidade disponível |
| image | string (url) | Link da foto |

### Tabela: Sales
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | string (PK) | ID da transação |
| productId | string (FK) | Relacionamento com produto |
| productName | string | Cópia do nome (snapshot) |
| quantity | integer | Qtd vendida |
| totalPrice | decimal | Total da venda |
| paymentMethod | enum | Pix, Cartão, Dinheiro |
| customerName | string | Nome opcional |
| date | datetime | Momento da venda |

## 3. Fluxos Principais
1. **Controle de Estoque:** Ao registrar uma venda no painel admin, a função `registerSale` localiza o produto e subtrai a quantidade vendida do campo `stock`.
2. **Alertas:** O sistema monitora o estoque e exibe alertas no Dashboard quando um item atinge 5 unidades ou menos.
3. **Catálogo Público:** Filtra dinamicamente produtos disponíveis e gera links de WhatsApp com mensagens pré-formatadas para facilitar a conversão.

## 4. Sugestão de Stack para Produção (Escalabilidade)
- **Back-end:** Node.js com NestJS ou Laravel.
- **Banco de Dados:** PostgreSQL (Relacional para consistência de vendas).
- **Hospedagem:** Vercel (Front) e Railway/Render (Back).
- **Imagens:** Cloudinary ou AWS S3.
