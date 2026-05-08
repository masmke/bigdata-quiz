import styles from './FinishScreen.module.css'

export default function FinishScreen({
  queue, progress, questions, topics,
  onRepeatFailed, onRestart, onReset,
}) {
  const pass    = queue.filter(i => progress[i] === 'pass').length
  const partial = queue.filter(i => progress[i] === 'partial').length
  const fail    = queue.filter(i => progress[i] === 'fail').length
  const total   = queue.length

  const failedQuestions = queue.filter(i => progress[i] === 'fail' || progress[i] === 'partial')
  const hasRetry = failedQuestions.length > 0

  const emoji = pass === total ? '🎉' : pass >= total * 0.8 ? '✅' : pass >= total * 0.5 ? '💪' : '📚'

  return (
    <div className={styles.screen}>
      <div className={styles.hero}>
        <span className={styles.emoji}>{emoji}</span>
        <h1 className={styles.title}>Ronda completada</h1>
        <p className={styles.subtitle}>{total} preguntas respondidas</p>
      </div>

      <div className={styles.scoreRow}>
        <ScorePill color="var(--pass)"    label="Correctas"  value={pass}    total={total} />
        <ScorePill color="var(--partial)" label="Parciales"  value={partial} total={total} />
        <ScorePill color="var(--fail)"    label="Falladas"   value={fail}    total={total} />
      </div>

      <div className={styles.actions}>
        {hasRetry && (
          <button className={styles.btnRetry} onClick={onRepeatFailed}>
            🔄 Repetir solo las falladas ({failedQuestions.length})
          </button>
        )}
        <button className={styles.btnRestart} onClick={onRestart}>
          ↩ Repetir esta ronda
        </button>
        <button className={styles.btnReset} onClick={onReset}>
          🗑 Resetear todo el progreso
        </button>
      </div>

      {failedQuestions.length > 0 && (
        <div className={styles.failList}>
          <h2 className={styles.failTitle}>Preguntas para repasar</h2>
          <div className={styles.items}>
            {failedQuestions.map(i => (
              <div key={i} className={styles.item}>
                <span
                  className={styles.itemBadge}
                  style={{ background: progress[i] === 'fail' ? 'var(--fail)' : 'var(--partial)' }}
                >
                  {progress[i] === 'fail' ? '✗' : '~'}
                </span>
                <div className={styles.itemContent}>
                  <span className={styles.itemTopic}>{topics[questions[i].t]}</span>
                  <p className={styles.itemQ}>{questions[i].q}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ScorePill({ color, label, value, total }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0
  return (
    <div className={styles.pill} style={{ borderColor: color }}>
      <span className={styles.pillValue} style={{ color }}>{value}</span>
      <span className={styles.pillLabel}>{label}</span>
      <span className={styles.pillPct} style={{ color }}>{pct}%</span>
    </div>
  )
}
