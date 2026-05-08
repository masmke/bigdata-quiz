import styles from './AnswerBox.module.css'

// Keywords that indicate a line is SQL or DAX code
const CODE_LINE_RE = /^\s*(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|CROSS|FULL|GROUP\s+BY|ORDER\s+BY|HAVING|WITH|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|UNION|CASE|WHEN|THEN|ELSE|END\b|CALCULATE|MAXX|MINX|SUMX|AVERAGEX|FILTER|ALL\b|ALLEXCEPT|RELATED|RELATEDTABLE|DIVIDE|IF\s*\(|SWITCH|FORMAT|DATE\b|YEAR|MONTH|DAY\b|NOW\(\)|TODAY\(\)|VAR\s|RETURN\b|EVALUATE|MEASURE|DEFINE|SUM\s*\(|COUNT|AVERAGE|COALESCE|ISNULL|CAST|CONVERT)/i

function classifyLines(text) {
  const lines = text.split('\n')
  const segments = []
  let currentType = null
  let buffer = []

  const flush = () => {
    if (buffer.length > 0) {
      segments.push({ type: currentType, lines: [...buffer] })
      buffer = []
    }
  }

  for (const line of lines) {
    const isCode = CODE_LINE_RE.test(line) || /^\s{4,}\S/.test(line)
    const type = isCode ? 'code' : 'text'
    if (type !== currentType) { flush(); currentType = type }
    buffer.push(line)
  }
  flush()
  return segments
}

export default function AnswerBox({ text }) {
  const segments = classifyLines(text)

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>Respuesta correcta</div>
      <div className={styles.content}>
        {segments.map((seg, i) =>
          seg.type === 'code' ? (
            <pre key={i} className={styles.codeBlock}>
              <code>{seg.lines.join('\n')}</code>
            </pre>
          ) : (
            <div key={i} className={styles.textBlock}>
              {seg.lines.map((line, j) =>
                line.trim() === '' ? (
                  <br key={j} />
                ) : line.match(/^[•\-\d]+[.)]\s/) ? (
                  <p key={j} className={styles.bulletLine}>{line}</p>
                ) : line.match(/^\|/) ? (
                  <p key={j} className={styles.tableLine}><code>{line}</code></p>
                ) : (
                  <p key={j}>{line}</p>
                )
              )}
            </div>
          )
        )}
      </div>
    </div>
  )
}
