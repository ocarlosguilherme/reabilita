import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowRight, Check, ChevronRight, CircleHelp, Dumbbell, HeartPulse, Play, RotateCcw, Timer } from 'lucide-react'

const weeks = [
  { phase: 'Base', title: 'Controle da dor e ativação', range: 'Semanas 1–4', goal: 'Criar tolerância com movimentos controlados e baixo impacto.' },
  { phase: 'Construção', title: 'Fortalecimento', range: 'Semanas 5–8', goal: 'Aumentar força de quadril, joelho e tronco.' },
  { phase: 'Força', title: 'Força e capacidade', range: 'Semanas 9–12', goal: 'Preparar o corpo para cargas e corrida gradual.' },
  { phase: 'Retorno', title: 'Retorno ao esporte', range: 'Semanas 13–16', goal: 'Consolidar força e retomar corrida progressivamente.' },
]

const exercises = [
  { name: 'Ponte de glúteos', category: 'Quadril', dose: '3 × 12–15', rest: '60 s', note: 'Suba com controle e mantenha as costelas alinhadas.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+glute+bridge' },
  { name: 'Mini agachamento', category: 'Joelho', dose: '3 × 12', rest: '90 s', note: 'Desça apenas até a amplitude confortável; joelhos acompanham os pés.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+mini+squat' },
  { name: 'Step-up baixo', category: 'Joelho', dose: '3 × 10/lado', rest: '60 s', note: 'Use degrau baixo e evite deixar o joelho cair para dentro.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+step+up' },
  { name: 'Bird dog', category: 'Core', dose: '3 × 8/lado', rest: '45 s', note: 'Mantenha a lombar neutra; alcance longo, sem girar o tronco.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+bird+dog' },
  { name: 'Pallof press', category: 'Core', dose: '3 × 12/lado', rest: '45 s', note: 'Resista à rotação. Ajuste a faixa para não haver dor lombar.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+pallof+press' },
  { name: 'Rotação externa com faixa', category: 'Ombro', dose: '3 × 15', rest: '45 s', note: 'Cotovelo junto ao corpo; movimento leve, sem dor no topo do ombro.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+band+external+rotation' },
  { name: 'Remada baixa', category: 'Ombro', dose: '3 × 12', rest: '60 s', note: 'Puxe com as costas e mantenha os ombros longe das orelhas.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+seated+row' },
  { name: 'Caminhada lateral com miniband', category: 'Quadril', dose: '3 × 12 passos', rest: '45 s', note: 'Passos curtos; pelve estável e ponta dos pés à frente.', link: 'https://www.youtube.com/results?search_query=E3+Rehab+lateral+band+walk' },
]

const sessions = {
  1: ['Ponte de glúteos', 'Bird dog', 'Rotação externa com faixa', 'Caminhada lateral com miniband'],
  2: ['Mini agachamento', 'Step-up baixo', 'Pallof press', 'Rotação externa com faixa'],
  3: ['Ponte de glúteos', 'Mini agachamento', 'Remada baixa', 'Bird dog'],
}

const areas = ['Joelho direito', 'Joelho esquerdo', 'Lombar', 'Cervical', 'Ombro direito']
const storageKey = 'reabilita-v1'

function readSaved() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {} } catch { return {} }
}

export default function App() {
  const saved = readSaved()
  const [tab, setTab] = useState('Hoje')
  const [week, setWeek] = useState(saved.week || 1)
  const [pain, setPain] = useState(saved.pain || Object.fromEntries(areas.map(a => [a, 0])))
  const [done, setDone] = useState(saved.done || [])
  const [category, setCategory] = useState('Todos')
  const [savedAt, setSavedAt] = useState(false)

  useEffect(() => localStorage.setItem(storageKey, JSON.stringify({ week, pain, done })), [week, pain, done])
  const currentPhase = weeks.findIndex(item => week >= Number(item.range.match(/\d+/)[0]) && week <= Number(item.range.match(/\d+$/)[0]))
  const todaySession = sessions[((new Date().getDay() + 2) % 3) + 1]
  const todayExercises = exercises.filter(exercise => todaySession.includes(exercise.name))
  const maxPain = Math.max(...Object.values(pain))
  const progression = maxPain <= 3 && done.length >= 3
  const filteredExercises = category === 'Todos' ? exercises : exercises.filter(item => item.category === category)

  function toggleDone(name) { setDone(old => old.includes(name) ? old.filter(item => item !== name) : [...old, name]) }
  function saveCheckIn() { setSavedAt(true); window.setTimeout(() => setSavedAt(false), 1800) }
  function resetData() { localStorage.removeItem(storageKey); setWeek(1); setPain(Object.fromEntries(areas.map(a => [a, 0]))); setDone([]) }

  return <main className="min-h-screen bg-canvas">
    <header className="border-b border-ink/10 bg-canvas/90 px-5 py-4 backdrop-blur md:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-ink text-lime"><Activity size={22}/></span><div><p className="font-semibold tracking-tight">reabilita</p><p className="text-xs text-ink/60">movimento com intenção</p></div></div>
        <button onClick={resetData} className="flex items-center gap-2 text-sm text-ink/60 hover:text-ink"><RotateCcw size={15}/> Redefinir</button>
      </div>
    </header>

    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[190px_1fr] md:px-10">
      <nav className="flex gap-2 overflow-auto md:flex-col">{['Hoje', 'Plano', 'Exercícios', 'Check-in'].map(item => <button key={item} onClick={() => setTab(item)} className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition ${tab === item ? 'bg-ink text-white shadow-sm' : 'hover:bg-clay'}`}>{item}</button>)}</nav>
      <section>
        {tab === 'Hoje' && <Today week={week} phase={weeks[currentPhase]} exercises={todayExercises} done={done} toggleDone={toggleDone} progression={progression} maxPain={maxPain} setTab={setTab}/>} 
        {tab === 'Plano' && <Plan week={week} setWeek={setWeek} currentPhase={currentPhase}/>} 
        {tab === 'Exercícios' && <Library exercises={filteredExercises} category={category} setCategory={setCategory}/>} 
        {tab === 'Check-in' && <CheckIn pain={pain} setPain={setPain} saveCheckIn={saveCheckIn} savedAt={savedAt} maxPain={maxPain}/>} 
      </section>
    </div>
  </main>
}

function Today({ week, phase, exercises, done, toggleDone, progression, maxPain, setTab }) {
  return <><div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-sm font-medium text-moss">SEMANA {week} DE 16</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Olá. Vamos cuidar do seu movimento.</h1></div><div className="rounded-2xl bg-lime px-4 py-3 text-sm"><span className="font-semibold">Dor máxima: {maxPain}/10</span><br/>Meta durante o treino: até 3/10</div></div>
  <div className="mb-7 grid gap-4 md:grid-cols-3"><Stat icon={<Dumbbell/>} label="Treino de hoje" value="Fortalecimento A"/><Stat icon={<Timer/>} label="Tempo estimado" value="35–45 min"/><Stat icon={<HeartPulse/>} label="Foco da semana" value={phase.phase}/></div>
  <article className="rounded-3xl bg-ink p-6 text-white md:p-8"><p className="text-sm font-medium text-lime">{phase.range}</p><h2 className="mt-2 text-2xl font-semibold">{phase.title}</h2><p className="mt-2 max-w-2xl text-white/70">{phase.goal}</p><button onClick={() => setTab('Plano')} className="mt-5 flex items-center gap-2 text-sm font-semibold text-lime">Ver cronograma <ArrowRight size={16}/></button></article>
  <div className="mt-8"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Sua sequência</h2><span className="text-sm text-ink/60">{done.filter(item => exercises.some(ex => ex.name === item)).length}/{exercises.length} concluídos</span></div><div className="space-y-3">{exercises.map((exercise, i) => <div key={exercise.name} className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4"><button aria-label={`Concluir ${exercise.name}`} onClick={() => toggleDone(exercise.name)} className={`grid size-8 shrink-0 place-items-center rounded-full border-2 ${done.includes(exercise.name) ? 'border-moss bg-moss text-white' : 'border-ink/20'}`}>{done.includes(exercise.name) && <Check size={16}/>}</button><div className="min-w-0 flex-1"><p className="font-semibold">{i + 1}. {exercise.name}</p><p className="mt-1 text-sm text-ink/65">{exercise.dose} · descanso {exercise.rest}</p></div><a href={exercise.link} target="_blank" rel="noreferrer" className="rounded-xl bg-clay p-3 hover:bg-lime" aria-label={`Ver vídeo de ${exercise.name}`}><Play size={17}/></a></div>)}</div></div>
  <div className={`mt-7 rounded-2xl p-5 ${progression ? 'bg-lime' : 'bg-clay'}`}><p className="font-semibold">{progression ? 'Pronto para progredir' : 'Mantenha a base'}</p><p className="mt-1 text-sm text-ink/75">{progression ? 'Você concluiu exercícios e relatou dor dentro da faixa combinada. Confirme com seu fisioterapeuta antes de avançar a semana.' : 'Conclua pelo menos 3 exercícios e mantenha a dor em até 3/10 para considerar uma progressão.'}</p></div></>
}

function Stat({ icon, label, value }) { return <div className="rounded-2xl border border-ink/10 bg-white p-4"><div className="mb-4 text-moss">{icon}</div><p className="text-xs font-medium uppercase tracking-wider text-ink/55">{label}</p><p className="mt-1 font-semibold">{value}</p></div> }

function Plan({ week, setWeek, currentPhase }) { return <><h1 className="text-3xl font-semibold tracking-tight">Seu plano de 16 semanas</h1><p className="mt-2 max-w-2xl text-ink/65">Ajuste a semana conforme a sua evolução clínica. A progressão é uma conversa com os seus sintomas e o seu fisioterapeuta.</p><div className="mt-8 space-y-3">{weeks.map((phase, index) => <div key={phase.phase} className={`rounded-2xl border p-5 ${index === currentPhase ? 'border-moss bg-white shadow-sm' : 'border-ink/10 bg-white/50'}`}><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-medium text-moss">{phase.range} · Fase {index + 1}</p><h2 className="mt-1 text-xl font-semibold">{phase.title}</h2><p className="mt-2 text-sm text-ink/65">{phase.goal}</p></div>{index === currentPhase && <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold">Em andamento</span>}</div></div>)}</div><div className="mt-8 rounded-2xl bg-clay p-5"><label className="text-sm font-semibold" htmlFor="week">Semana atual</label><div className="mt-3 flex items-center gap-4"><input id="week" type="range" min="1" max="16" value={week} onChange={e => setWeek(Number(e.target.value))} className="w-full accent-moss"/><output className="grid size-11 place-items-center rounded-xl bg-ink font-semibold text-white">{week}</output></div></div></> }

function Library({ exercises, category, setCategory }) { const categories = ['Todos', 'Joelho', 'Quadril', 'Core', 'Ombro']; return <><h1 className="text-3xl font-semibold tracking-tight">Biblioteca de movimentos</h1><p className="mt-2 text-ink/65">Referências de execução. Ajuste amplitude, carga e frequência com seu profissional.</p><div className="mt-6 flex flex-wrap gap-2">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm ${category === item ? 'bg-ink text-white' : 'bg-clay hover:bg-lime'}`}>{item}</button>)}</div><div className="mt-6 grid gap-4 md:grid-cols-2">{exercises.map(item => <article key={item.name} className="rounded-2xl border border-ink/10 bg-white p-5"><span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold">{item.category}</span><h2 className="mt-4 text-lg font-semibold">{item.name}</h2><p className="mt-1 text-sm text-ink/65">{item.dose} · descanso {item.rest}</p><p className="mt-4 text-sm leading-6 text-ink/75">{item.note}</p><a href={item.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-moss hover:underline"><Play size={15}/> Ver demonstração</a></article>)}</div></> }

function CheckIn({ pain, setPain, saveCheckIn, savedAt, maxPain }) { return <><h1 className="text-3xl font-semibold tracking-tight">Check-in de dor</h1><p className="mt-2 max-w-xl text-ink/65">Registre como você está hoje. Se a dor for aguda, houver travamento, formigamento ou piora persistente, interrompa o treino e procure avaliação profissional.</p><div className="mt-7 space-y-5 rounded-3xl bg-white p-6 shadow-sm">{areas.map(area => <label key={area} className="block"><span className="flex justify-between text-sm font-semibold"><span>{area}</span><span className={pain[area] > 3 ? 'text-red-600' : 'text-moss'}>{pain[area]}/10</span></span><input className="mt-3 w-full accent-moss" type="range" min="0" max="10" value={pain[area]} onChange={e => setPain({ ...pain, [area]: Number(e.target.value) })}/></label>)}<button onClick={saveCheckIn} className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-moss">{savedAt ? 'Check-in salvo ✓' : 'Salvar check-in'}</button></div><div className={`mt-6 flex gap-3 rounded-2xl p-5 ${maxPain > 3 ? 'bg-red-50 text-red-900' : 'bg-lime'}`}><CircleHelp className="shrink-0"/><p className="text-sm leading-6">{maxPain > 3 ? 'A dor passou da faixa usual de tolerância do plano. Considere reduzir a carga em 20–30% e converse com seu fisioterapeuta antes de progredir.' : 'Sua dor está dentro da faixa de tolerância planejada. Observe se ela retorna ao nível habitual em até 24 horas.'}</p></div></> }
