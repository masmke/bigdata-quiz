import { useEffect } from 'react'
import AnswerBox from './AnswerBox'
import styles from './QuizCard.module.css'

const TOPIC_COLORS = ['#4fc3f7', '#7c4dff', '#4caf50', '#ff9800', '#e91e63']

export default function QuizCard({
  question, questionNumber, totalQuestions, topics,
  phase, showHint, progress,
  onShowAnswer, onToggleHint, onRate,
  onNext, onPrev, canPrev, canNext,
}) {
  // ── Keyboard shortcuts ───────────────────────────────────────────────────
  useEffect(() => {
    function handleKey(e) {
      if (e.target.tagName === 'TEXTAREA') return
      switch (e.key) {
        case ' ':
          e.preventDefault()
          onShowAnswer()
          break
        case 'h': case 'H':
          onToggleHint()
          break
        case '1':
          if (phase === 'answer') onRate('fail')
          break
        case '2':
          if (phase === 'answer') onRate('partial')
          break
        case '3':
          if (phase === 'answer') onRate('pass')
          break
        case 'ArrowRight':
          onNext()
          break
        case 'ArrowLeft':
          onPrev()
          break
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [phase, onShowAnswer, onToggleHint, onRate, onNext, onPrev])

  const pct = Math.round((questionNumber / totalQuestions) * 100)
  const topicColor = TOPIC_COLORS[question.t % TOPIC_COLORS.length]

  const resultLabel = { pass: 'Lo sabías ✓', partial: 'Parcialmente ~', fail: 'No lo sabías ✗' }
  const resultClass = { pass: styles.badgePass, partial: styles.badgePartial, fail: styles.badgeFail }

  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.topic} style={{ color: topicColor, borderColor: topicColor }}>
            {topics[question.t]}
          </span>
          {progress && (
            <span className={`${styles.badge} ${resultClass[progress]}`}>
              {resultLabel[progress]}
            </span>
          )}
        </div>
        <div className={styles.counter}>
          {questionNumber} / {totalQuestions}
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>

      {/* Question */}
      <div className={styles.questionBox}>
        <span className={styles.qNumber}>#{questionNumber}</span>
        <p className={styles.questionText}>{question.q}</p>
      </div>

      {/* Hint */}
      {showHint && (
        <div className={styles.hint}>
          <span className={styles.hintLabel}>💡 Pista</span>
          <p>{question.hint}</p>
        </div>
      )}

      {/* Answer */}
      {phase === 'answer' && (
        <AnswerBox text={question.a} />
      )}

      {/* Action buttons */}
      <div className={styles.actions}>
        {phase === 'question' ? (
          <>
            <button className={styles.hintBtn} onClick={onToggleHint}>
              {showHint ? '👁 Ocultar pista' : '💡 Ver pista'} (H)
            </button>
            <button className={styles.revealBtn} onClick={onShowAnswer}>
              Ver respuesta (Espacio)
            </button>
          </>
        ) : (
          <div className={styles.rateSection}>
            <p className={styles.rateLabel}>¿Cómo te ha salido?</p>
            <div className={styles.rateButtons}>
              <button className={styles.btnFail}    onClick={() => onRate('fail')}>
                1 — No lo sabía
              </button>
              <button className={styles.btnPartial} onClick={() => onRate('partial')}>
                2 — Parcialmente
              </button>
              <button className={styles.btnPass}    onClick={() => onRate('pass')}>
                3 — Lo sabía bien
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className={styles.nav}>
        <button className={styles.navBtn} onClick={onPrev} disabled={!canPrev}>
          ← Anterior
        </button>
        <button className={styles.hintBtn} onClick={onToggleHint} style={{ fontSize: 12 }}>
          {showHint ? 'Ocultar pista' : 'Pista (H)'}
        </button>
        <button className={styles.navBtn} onClick={onNext} disabled={!canNext}>
          Siguiente →
        </button>
      </div>
    </div>
  )
}
