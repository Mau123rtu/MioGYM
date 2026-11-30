import { useEffect } from 'react'
import TermsText from './TermsText'

export default function TermsModal({ onAccept, onClose, accepted }: {
  onAccept: () => void; onClose: () => void; accepted: boolean
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  return (
    <div className="dlg-bg top" onClick={onClose}>
      <div className="dlg terms-dlg" role="dialog" aria-label="Términos y condiciones" onClick={e => e.stopPropagation()}>
        <h3>Términos y condiciones</h3>
        <div className="terms-scroll" style={{ maxHeight: '55vh' }}><TermsText /></div>
        {accepted
          ? <p className="hint" style={{ margin: '.6rem 0 0' }}>Ya aceptaste estos términos.</p>
          : <button className="btn primary" onClick={onAccept}>Aceptar</button>}
        <button className="btn" onClick={onClose}>Cerrar</button>
      </div>
    </div>
  )
}