import Icon from './Icons'

export default function ConfirmDialog({ title, text, ok, busy, icon = 'trash', onOk, onCancel }: {
  title: string; text: string; ok: string; busy?: boolean; icon?: string
  onOk: () => void; onCancel: () => void
}) {
  return (
    <div className="dlg-bg top" onClick={() => !busy && onCancel()}>
      <div className="dlg" role="alertdialog" aria-label={title} onClick={e => e.stopPropagation()}>
        <div className="dlg-ic"><Icon name={icon} size={26} /></div>
        <h3>{title}</h3>
        <p>{text}</p>
        <button className="btn primary" disabled={busy} onClick={onCancel}>Cancelar</button>
        <button className="btn dlg-out" disabled={busy} onClick={onOk}>{busy ? 'Eliminando…' : ok}</button>
      </div>
    </div>
  )
}