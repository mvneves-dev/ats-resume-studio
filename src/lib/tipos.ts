export type Template = 'classico' | 'tecnico' | 'editorial';
export type FontSize = 'compacto' | 'padrao' | 'confortavel';
export type MarginSize = 'estreita' | 'padrao' | 'ampla';
export type SectionKey = 'resumo' | 'experiencias' | 'formacoes' | 'projetos' | 'habilidades' | 'idiomas';
export interface Experiencia { id: string; empresa: string; cargo: string; local: string; inicio: string; fim: string; atual: boolean; conquistas: string[] }
export interface Formacao { id: string; instituicao: string; curso: string; periodo: string; detalhes: string }
export interface Projeto { id: string; nome: string; stack: string; link: string; descricao: string }
export interface GrupoHabilidades { id: string; categoria: string; itens: string[] }
export interface Idioma { id: string; idioma: string; nivel: string }
export interface Curriculo {
  id: string; tituloDocumento: string; atualizadoEm: string;
  dadosPessoais: { nome: string; cargo: string; cidade: string; email: string; telefone: string; linkedin: string; github: string; portfolio: string };
  resumo: string; experiencias: Experiencia[]; formacoes: Formacao[]; projetos: Projeto[]; gruposHabilidades: GrupoHabilidades[]; idiomas: Idioma[];
  visibilidadeSecoes: Record<SectionKey, boolean>;
  configVisual: { template: Template; tamanhoFonte: FontSize; margem: MarginSize; ordem: SectionKey[] };
}
export interface ApiConfig { apiKey: string; baseUrl: string; model: string }
export interface Workspace { curriculos: Curriculo[]; curriculoAtivoId: string; vaga: string; api: ApiConfig }
export const criarId = () => crypto.randomUUID();
