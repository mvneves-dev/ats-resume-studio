import { useEffect, useMemo, useState } from 'react';
import { Check, CircleAlert, LoaderCircle, Sparkles } from 'lucide-react';
import type { ApiConfig, Curriculo } from '../lib/tipos';
import { analisarAts } from '../lib/ats';
import { sugerirMelhorias } from '../lib/ia';
import { vagaExemplo } from '../lib/exemplos';
import { Botao, CampoTexto, SecaoEditor } from '../components/CampoTexto';

type Props = { curriculo: Curriculo; vaga: string; api: ApiConfig; onVaga: (v: string) => void; onApi: () => void };
export default function PainelATS({ curriculo, vaga, api, onVaga, onApi }: Props) {
  const result = useMemo(() => analisarAts(curriculo, vaga), [curriculo, vaga]);
  const [draft, setDraft] = useState(vaga), [suggestions, setSuggestions] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  useEffect(() => setDraft(vaga), [vaga]);
  const run = async () => {
    setError(''); setSuggestions('');
    if (!curriculo.experiencias.some(e => e.conquistas.some(Boolean))) { setError('Adicione conquistas às experiências antes de solicitar sugestões.'); return; }
    onVaga(draft);
    setBusy(true);
    try { setSuggestions(await sugerirMelhorias(api, curriculo, draft)); }
    catch (e) { setError(e instanceof Error ? e.message : 'Falha ao obter sugestões.'); }
    finally { setBusy(false); }
  };
  return <div className="editor-stack">
    <SecaoEditor titulo="Descrição da vaga" action={<button className="text-action" onClick={() => { setDraft(vagaExemplo); onVaga(vagaExemplo); }}>Carregar exemplo</button>}>
      <CampoTexto multiline label="Cole o anúncio da vaga" value={draft} onChange={setDraft} rows={10}/>
      <Botao variant="primary" onClick={() => onVaga(draft)}>Comparar com a vaga</Botao>
      <p className="field-hint">A análise é local e compara termos da vaga com as seções visíveis do currículo.</p>
    </SecaoEditor>
    <section className="score-panel"><div className="score-top"><div><span className="section-kicker">ADERÊNCIA ESTIMADA</span><div className="score-value"><strong>{result.total}</strong><span>/ 100</span></div></div><div className="score-breakdown"><span>Palavras-chave <b>{result.keywordScore}/60</b></span><span>Estrutura ATS <b>{result.structureScore}/40</b></span></div></div><div className="score-track"><span style={{ width: `${result.total}%` }}/></div></section>
    <SecaoEditor titulo={`Palavras-chave (${result.coverage}% de cobertura)`}><div className="term-columns"><div><h4>Encontradas <span>{result.termosEncontrados.length}</span></h4><div className="term-list">{result.termosEncontrados.length ? result.termosEncontrados.map(x => <span className="term-tag found" key={x}>{x}</span>) : <span className="field-hint">Nenhum termo identificado.</span>}</div></div><div><h4>Ausentes <span>{result.termosAusentes.length}</span></h4><div className="term-list">{result.termosAusentes.map(x => <span className="term-tag" key={x}>{x}</span>)}</div></div></div></SecaoEditor>
    <SecaoEditor titulo="Auditoria estrutural">{result.checks.map(c => <div className="audit-row" key={c.id}><span className={c.ok ? 'audit-ok' : 'audit-warn'}>{c.ok ? <Check size={15} strokeWidth={1.5}/> : <CircleAlert size={15} strokeWidth={1.5}/>}</span><div><strong>{c.label}</strong><p>{c.detail}</p></div><span className="mono audit-points">{c.points} pts</span></div>)}</SecaoEditor>
    <SecaoEditor titulo="Sugestões para esta vaga"><p className="field-hint">O texto do currículo só é enviado ao endpoint configurado quando você pede sugestões.</p><Botao variant="primary" onClick={() => void run()} disabled={busy}>{busy ? <LoaderCircle size={15} className="spin" strokeWidth={1.5}/> : <Sparkles size={15} strokeWidth={1.5}/>}Sugerir melhorias nos bullets para esta vaga</Botao>{error && <p className="inline-error">{error} {error.includes('API') && <button className="text-action" onClick={onApi}>Abrir API</button>}</p>}{suggestions && <pre className="suggestion-box">{suggestions}</pre>}</SecaoEditor>
  </div>;
}
