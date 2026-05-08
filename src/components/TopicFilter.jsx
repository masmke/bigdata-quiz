import styles from './TopicFilter.module.css'

export default function TopicFilter({ topics, value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor="topic-select">Tema</label>
      <select
        id="topic-select"
        className={styles.select}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
      >
        <option value={-1}>Todos los temas</option>
        {topics.map((t, i) => (
          <option key={i} value={i}>{t}</option>
        ))}
      </select>
    </div>
  )
}
