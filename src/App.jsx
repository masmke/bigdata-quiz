import { useState, useEffect, useCallback } from 'react'
import { QUESTIONS, TOPICS } from './data/questions'
import { useProgress } from './hooks/useProgress'
import QuizCard from './components/QuizCard'
import ScorePanel from './components/ScorePanel'
import TopicFilter from './components/TopicFilter'
import FinishScreen from './components/FinishScreen'
import styles from './App.module.css'

// Build the ordered queue of question indices
function buildQueue(mode, topicFilter, progress) {
  let indices = QUESTIONS.map((_, i) => i)

  if (topicFilter >= 0) {
    indices = indices.filter(i => QUESTIONS[i].t === topicFilter)
  }

  if (mode === 'failed') {
    const failed = indices.filter(i => progress[i] === 'fail' || progress[i] === 'partial')
    // If nothing rated yet, show all filtered questions
    indices = failed.length > 0 ? failed : indices
  }

  if (mode === 'random') {
    indices = [...indices].sort(() => Math.random() - 0.5)
  }

  return indices
}

export default function App() {
  const { progress, setResult, resetAll, loaded } = useProgress()

  const [mode, setMode]               = useState('sequential')
  const [topicFilter, setTopicFilter] = useState(-1)
  const [queue, setQueue]             = useState([])
  const [cursor, setCursor]           = useState(0)
  const [phase, setPhase]             = useState('question') // 'question' | 'answer'
  const [showHint, setShowHint]       = useState(false)
  const [finished, setFinished]       = useState(false)

  // Rebuild queue whenever mode/filter/progress change (after load)
  useEffect(() => {
    if (!loaded) return
    const q = buildQueue(mode, topicFilter, progress)
    setQueue(q)
    setCursor(0)
    setPhase('question')
    setShowHint(false)
    setFinished(false)
  }, [mode, topicFilter, loaded]) // eslint-disable-line react-hooks/exhaustive-deps

  const currentIdx = queue[cursor]
  const question   = currentIdx !== undefined ? QUESTIONS[currentIdx] : null

  const handleShowAnswer = useCallback(() => {
    if (phase === 'question') setPhase('answer')
  }, [phase])

  const handleToggleHint = useCallback(() => setShowHint(h => !h), [])

  const handleRate = useCallback((result) => {
    if (currentIdx === undefined) return
    setResult(currentIdx, result)
    // Move to next question
    const next = cursor + 1
    if (next >= queue.length) {
      setFinished(true)
    } else {
      setCursor(next)
      setPhase('question')
      setShowHint(false)
    }
  }, [currentIdx, cursor, queue.length, setResult])

  const handleNext = useCallback(() => {
    if (cursor < queue.length - 1) {
      setCursor(c => c + 1)
      setPhase('question')
      setShowHint(false)
    }
  }, [cursor, queue.length])

  const handlePrev = useCallback(() => {
    if (cursor > 0) {
      setCursor(c => c - 1)
      setPhase('question')
      setShowHint(false)
    }
  }, [cursor])

  const handleRepeatFailed = useCallback(() => {
    setMode('failed')
    // queue rebuild is triggered by mode change in useEffect
  }, [])

  const handleReset = useCallback(() => {
    resetAll()
    const q = buildQueue(mode, topicFilter, {})
    setQueue(q)
    setCursor(0)
    setPhase('question')
    setShowHint(false)
    setFinished(false)
  }, [mode, topicFilter, resetAll])

  const handleRestart = useCallback(() => {
    const q = buildQueue(mode, topicFilter, progress)
    setQueue(q)
    setCursor(0)
    setPhase('question')
    setShowHint(false)
    setFinished(false)
  }, [mode, topicFilter, progress])

  // Stats
  const stats = {
    total:    queue.length,
    pass:     queue.filter(i => progress[i] === 'pass').length,
    partial:  queue.filter(i => progress[i] === 'partial').length,
    fail:     queue.filter(i => progress[i] === 'fail').length,
    pending:  queue.filter(i => !progress[i]).length,
  }

  if (!loaded) {
    return <div className={styles.loading}>Cargando...</div>
  }

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>📊</span>
          <span>BigData Quiz</span>
        </div>

        <div className={styles.sideSection}>
          <label className={styles.sideLabel}>Modo de estudio</label>
          <div className={styles.modeButtons}>
            {[
              { id: 'sequential', label: '↕ Secuencial' },
              { id: 'random',     label: '🔀 Aleatorio'  },
              { id: 'failed',     label: '🔴 Solo falladas' },
            ].map(({ id, label }) => (
              <button
                key={id}
                className={`${styles.modeBtn} ${mode === id ? styles.modeBtnActive : ''}`}
                onClick={() => setMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.sideSection}>
          <TopicFilter
            topics={TOPICS}
            value={topicFilter}
            onChange={setTopicFilter}
          />
        </div>

        <div className={styles.sideSection}>
          <ScorePanel stats={stats} />
        </div>

        <div className={styles.sideSection}>
          <button className={styles.resetBtn} onClick={handleReset}>
            🗑 Resetear progreso
          </button>
        </div>

        <div className={styles.shortcuts}>
          <p className={styles.sideLabel}>Atajos de teclado</p>
          <table className={styles.shortcutTable}>
            <tbody>
              <tr><td>Espacio</td><td>Ver respuesta</td></tr>
              <tr><td>H</td><td>Toggle pista</td></tr>
              <tr><td>1 / 2 / 3</td><td>Evaluar</td></tr>
              <tr><td>← →</td><td>Navegar</td></tr>
            </tbody>
          </table>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {finished ? (
          <FinishScreen
            queue={queue}
            progress={progress}
            questions={QUESTIONS}
            topics={TOPICS}
            onRepeatFailed={handleRepeatFailed}
            onRestart={handleRestart}
            onReset={handleReset}
          />
        ) : question ? (
          <QuizCard
            question={question}
            questionNumber={cursor + 1}
            totalQuestions={queue.length}
            topics={TOPICS}
            phase={phase}
            showHint={showHint}
            progress={progress[currentIdx]}
            onShowAnswer={handleShowAnswer}
            onToggleHint={handleToggleHint}
            onRate={handleRate}
            onNext={handleNext}
            onPrev={handlePrev}
            canPrev={cursor > 0}
            canNext={cursor < queue.length - 1}
          />
        ) : (
          <div className={styles.empty}>
            <p>No hay preguntas disponibles para este filtro.</p>
            <p>Selecciona otro tema o modo de estudio.</p>
          </div>
        )}
      </main>
    </div>
  )
}
