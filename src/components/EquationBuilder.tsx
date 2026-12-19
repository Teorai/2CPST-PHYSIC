import { useState } from 'react'
import { MathText } from './MathText'
import { validateEquationBuilder } from '../utils/equationBuilder'
import type { Language } from '../domain/types'

interface EquationBuilderProps {
  language: Language
  chips: string[]
  acceptedAnswers: string[]
  disabled?: boolean
  onValidate?: (result: { correct: boolean; missing: string[]; extra: string[] }) => void
}

export function EquationBuilder({ language, chips, acceptedAnswers, disabled, onValidate }: EquationBuilderProps) {
  const [placed, setPlaced] = useState<string[]>([])
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const expression = placed.join(' ')
  const copy = {
    fr: { pool: 'Termes disponibles', undo: 'Annuler', clear: 'Effacer', validate: 'Valider', expression: 'Expression assemblée' },
    ar: { pool: 'الحدود المتاحة', undo: 'تراجع', clear: 'مسح', validate: 'تحقق', expression: 'التعبير المُركّب' },
    en: { pool: 'Available terms', undo: 'Undo', clear: 'Clear', validate: 'Validate', expression: 'Built expression' }
  }[language]

  const append = (chip: string) => {
    if (disabled) return
    setPlaced((value) => [...value, chip])
    setAnnouncement(`${chip}`)
  }
  const removeAt = (index: number) => {
    if (disabled) return
    setPlaced((value) => value.filter((_, itemIndex) => itemIndex !== index))
  }
  const reorder = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) return
    setPlaced((value) => {
      const next = [...value]
      const [moved] = next.splice(dragIndex, 1)
      next.splice(targetIndex, 0, moved)
      return next
    })
    setDragIndex(null)
  }
  const validate = () => {
    const result = validateEquationBuilder(expression, acceptedAnswers)
    onValidate?.(result)
  }

  return <div className="equation-builder" dir="ltr">
    <div className="equation-builder-label">{copy.expression}</div>
    <div className="equation-builder-area" aria-label={copy.expression}>
      {placed.length === 0 ? <span className="equation-builder-empty">＋</span> : placed.map((chip, index) => <button type="button" key={`${chip}-${index}`} className="equation-chip placed" draggable={!disabled} onDragStart={() => setDragIndex(index)} onDragOver={(event) => event.preventDefault()} onDragEnter={() => reorder(index)} onClick={() => removeAt(index)} aria-label={`Remove ${chip}`}>{chip === '+' || chip === '-' ? <span>{chip}</span> : <MathText text={`\\(${chip}\\)`} />}</button>)}
    </div>
    <div className="equation-preview" aria-live="polite"><MathText text={expression ? `\\[${expression}\\]` : '\\[\\square\\]'} /></div>
    <div className="equation-builder-label">{copy.pool}</div>
    <div className="equation-chip-pool">{chips.map((chip, index) => <button type="button" key={`${chip}-${index}`} className="equation-chip" disabled={disabled} onClick={() => append(chip)}><MathText text={`\\(${chip}\\)`} /></button>)}</div>
    <div className="equation-builder-actions"><button type="button" className="button button-quiet" disabled={disabled || placed.length === 0} onClick={() => setPlaced((value) => value.slice(0, -1))}>{copy.undo}</button><button type="button" className="button button-quiet" disabled={disabled || placed.length === 0} onClick={() => setPlaced([])}>{copy.clear}</button><button type="button" className="button button-primary" disabled={disabled || placed.length === 0} onClick={validate}>{copy.validate}</button></div>
    <span className="sr-only" aria-live="polite">{announcement}</span>
  </div>
}
