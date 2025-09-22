# Projeto Caixaverso

**Versão:** 1.0.0  
**Tecnologias:** Angular 19, TailwindCSS, Angular Material, Lottie, Lucide Icons, ngx-mask

---

## Descrição

O **Caixaverso** é um projeto Angular focado em aplicações modernas de front-end, com interface interativa, animações Lottie, componentes reutilizáveis e integração com formulários reativos.

O projeto utiliza:

- Angular 19 com Standalone Components
- TailwindCSS para estilização responsiva e moderna
- Angular Material para componentes de UI avançados
- `ngx-lottie` e `lottie-web` para animações
- `lucide-angular` para ícones
- `ngx-mask` para máscaras de input
- RxJS para programação reativa

---

## Requisitos

- Node.js >= 20
- npm >= 9
- Angular CLI >= 19

---

## Instalação

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>

```

## Scripts disponíveis

| Comando     | Descrição                                        |
| ----------- | ------------------------------------------------ |
| `npm serve` | Inicia a aplicação em modo de desenvolvimento.   |
| `npm test`  | Executa os testes unitários com Karma e Jasmine. |

---

## Estrutura do Projeto

- `src/app` - Contém todos os módulos, componentes, serviços e modelos.
- `src/module` - Contém todas as páginas e componentes relativos aos módulos do sistema.
- `src/core` - Contém componentes visuais genéricos, enums e modelos que são compartilhados pelos módulos
- `src/environments` - Configurações de ambiente (desenvolvimento, produção).
- `tailwind.config.js` - Configuração do TailwindCSS.

---

## Principais Funcionalidades

- Formulários reativos com validações
- Máscaras de input para valores monetários, percentuais e datas
- Animações Lottie para feedbacks visuais
- Componentes reutilizáveis como botões, inputs e modais
- Uso de Signals do Angular para estados reativos
- Layout responsivo com TailwindCSS

---

## Testes

O projeto utiliza **Karma** e **Jasmine** para testes unitários.

Para executar os testes:

```bash
npm test
```
