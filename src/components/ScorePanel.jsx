import styles from './ScorePanel.module.css'

export default function ScorePanel({ stats }) {
  const { total, pass, partial, fail, pending } = stats
  const rated = pass + partial + fail
  const pct = total > 0 ? Math.round((rated / total) * 100) : 0

  return (
    <div className={styles.panel}>
      <span className={styles.label}>Progreso</span>
      <div className={styles.bar}>
        <div className={styles.barPass}    style={{ width: `${(pass / total) * 100}%` }} />
        <div className={styles.barPartial} style={{ width: `${(partial / total) * 100}%` }} />
        <div className={styles.barFail}    style={{ width: `${(fail / total) * 100}%` }} />
      </div>
      <div className={styles.rows}>
        <Row color="var(--pass)"    label="Correctas"  value={pass}    />
        <Row color="var(--partial)" label="Parciales"  value={partial} />
        <Row color="var(--fail)"    label="Falladas"   value={fail}    />
        <Row color="var(--text-muted)" label="Pendientes" value={pending} />
      </div>
      <p className={styles.pct}>{pct}% completado</p>
    </div>
  )
}

function Row({ color, label, value }) {
  return (
    <div className={styles.row}>
      <span className={styles.dot} style={{ background: color }} />
      <span className={styles.rowLabel}>{label}</span>
      <span className={styles.rowValue}>{value}</span>
    </div>
  )
}
