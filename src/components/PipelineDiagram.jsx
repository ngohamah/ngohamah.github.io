import { motion } from 'motion/react'

// Stage nodes joined by connectors with packets travelling along them.
export default function PipelineDiagram({ stages, delay = 0 }) {
  return (
    <div className="pipe" role="img" aria-label={`Pipeline: ${stages.join(' → ')}`}>
      {stages.map((s, i) => (
        <div className="pipe__seg" key={s}>
          <motion.div
            className="pipe__node"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mono pipe__n">{String(i + 1).padStart(2, '0')}</span>
            <span className="pipe__label">{s}</span>
          </motion.div>
          {i < stages.length - 1 && (
            <div className="pipe__link" aria-hidden="true">
              <motion.span
                className="pipe__line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: delay + i * 0.12 + 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <i style={{ animationDelay: `${i * 0.35}s` }} />
              <i style={{ animationDelay: `${i * 0.35 + 0.9}s` }} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
