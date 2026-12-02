import './confirm.css'
import Icon from './Icons'

export default function ConfirmDialog({ title, text, ok, busy, busyText = 'Eliminando…', danger = true, icon = 'trash', onOk, onCancel }: {
  title: string; text: string; ok: string; busy?: boolean; busyText?: string; danger?: boolean; icon?: string
  onOk: () => void; onCancel: () => void
}) {
  return (
    <div className="cd-bg" onClick={() => !busy && onCancel()}>
      <div className={`cd${danger ? ' danger' : ''}`} role="alertdialog" aria-label={title} onClick={e => e.stopPropagation()}>
        <div className="cd-ic"><Icon name={icon} size={26} /></div>
        <h3>{title}</h3>
        <p>{text}</p>
        {danger ? (
          <>
            <button className="cd-btn main" disabled={busy} onClick={onCancel}>Cancelar</button>
            <button className="cd-btn del" disabled={busy} onClick={onOk}>{busy ? busyText : ok}</button>
          </>
        ) : (
          <>
            <button className="cd-btn main" disabled={busy} onClick={onOk}>{busy ? busyText : ok}</button>
            <button className="cd-btn" disabled={busy} onClick={onCancel}>Cancelar</button>
          </>
        )}
      </div>
    </div>
  )
}