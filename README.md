# ATS Resume Studio

> **Aplicação online:** [https://mvneves-dev.github.io/ats-resume-studio/](https://mvneves-dev.github.io/ats-resume-studio/)

Editor local de currículos com preview A4, exportação por impressão e análise determinística de aderência a vagas.

![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white) ![Lucide](https://img.shields.io/badge/Lucide_React-icons-F56565) ![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

## Problema e solução

Layouts com colunas, gráficos e texto convertido em imagem podem dificultar a leitura por parsers ATS. O estúdio mantém o currículo em uma estrutura editável, oferece três templates de coluna única com texto selecionável e imprime uma folha A4 diretamente pelo navegador. A análise local compara palavras da vaga com o conteúdo visível e verifica critérios estruturais objetivos.

## Arquitetura e decisões técnicas

- **Local-First:** currículos e configurações são salvos em `localStorage` sob `app:ats-resume-studio:`. O evento `StorageEvent` atualiza outras abas.
- **Impressão A4:** a folha é HTML/CSS e o modo de impressão isola o documento para gerar PDF vetorial com texto selecionável.
- **Análise determinística:** normalização de acentos, stopwords, extração de termos e checklist ficam em `lib/ats.ts`, separados da interface.
- **Integração opcional:** adaptador HTTP compatível com OpenAI Chat Completions aceita provedores que implementem o mesmo endpoint. A chave permanece no armazenamento local do navegador.
- **Estado reativo:** React mantém editor, análise e preview sincronizados com as alterações do documento.

```mermaid
flowchart LR
  UI[Editor e painéis React] --> State[Estado do workspace]
  State --> Domain[Domínio: ATS e currículos]
  State --> Local[(localStorage)]
  Local -->|StorageEvent| Tabs[Outras abas]
  State --> Preview[Preview HTML A4]
  Preview --> Print[Impressão / PDF]
  UI -->|pedido explícito| API[Endpoint OpenAI-compatible]
```

## Funcionalidades

| Fluxo | Recursos |
|---|---|
| Conteúdo | Dados pessoais, resumo, experiências, formação, projetos, habilidades e idiomas; criação e remoção de itens. |
| Layout | Três templates, margens, tipografia, visibilidade e ordenação das seções. |
| Análise ATS | Score de palavras-chave e auditoria estrutural; exemplo de vaga carregado para comparação imediata. |
| Documentos | Múltiplos currículos, duplicação, exclusão, restauração de exemplo e importação/exportação JSON. |
| Saída | Preview A4 com zoom e impressão em PDF. |
| API opcional | Teste de conexão e sugestões de revisão de bullets com endpoint configurável. |

## Stack tecnológica

| Tecnologia | Papel | Justificativa |
|---|---|---|
| React 18 | Interface | Composição por componentes e estado reativo. |
| TypeScript 5.6 | Tipagem | Contratos explícitos para documentos e configurações. |
| Vite 6 | Desenvolvimento e build | Servidor local rápido e empacotamento enxuto. |
| Tailwind CSS 3.4 | Base de estilos | Diretivas e configuração de utilitários junto ao CSS editorial próprio. |
| Lucide React | Ícones | Ícones vetoriais consistentes e leves. |

## Estrutura do projeto

```text
src/
├── App.tsx                    # Orquestra estado, painéis e importação/exportação
├── main.tsx                   # Bootstrap React
├── index.css                  # Tokens, design system, responsividade e impressão
├── vite-env.d.ts              # Tipos das variáveis Vite
├── lib/
│   ├── tipos.ts               # Tipos de domínio
│   ├── nucleo.ts              # Persistência local e workspace inicial
│   ├── exemplos.ts            # Currículo e vaga de demonstração
│   ├── ats.ts                 # Análise determinística
│   └── ia.ts                  # Adaptador de API compatível
├── components/
│   ├── CampoTexto.tsx         # Campos, botões e seção editorial
│   ├── Topbar.tsx             # Controles globais do documento
│   ├── FolhaA4.tsx            # Templates imprimíveis
│   └── ModalApi.tsx           # Configuração/teste do endpoint
└── telas/
    ├── EditorConteudo.tsx     # Formulário estruturado
    ├── EditorLayout.tsx       # Templates, ordem e visibilidade
    └── PainelATS.tsx          # Comparação com vaga e auditoria
```

## Como executar localmente

```bash
git clone https://github.com/mvneves-dev/ats-resume-studio.git
cd ats-resume-studio
npm install
cp .env.example .env
npm run dev
```

As variáveis do `.env` são opcionais. Para validar o pacote:

```bash
npx tsc --noEmit
npm run build
```

## Roadmap técnico

- Testes unitários para parser de termos e regras de pontuação.
- Histórico de versões local com restauração por documento.
- Exportação de PDF com verificação visual de paginação para conteúdo extenso.
- Importação estruturada de formatos comuns de currículo.

## Autor

**Marcus V. Neves • NVX** — [github.com/mvneves-dev](https://github.com/mvneves-dev)
