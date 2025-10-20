import { X } from "lucide-react"

// 확인모달
const ConfirmModal = ({ onClose, onConfirm, title, text, show, hideButtons = false }) => {
  if (!show) return null

  return (
    <>
      <div className="modal-background">
        <div className="modal">
          <div className="modal-top flex-between">
            <p className="modal-title">{ title }</p>
            <button type="button" className="btn" onClick={onClose}><X /></button>
          </div>
          <p className="modal-text">{ text }</p>
          <div className="modal-buttons">
            {!hideButtons && (
              <>
                <button className="btn btn-line" onClick={onClose}>취소</button>
                <button className="btn btn-primary" onClick={onConfirm}>확인</button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default ConfirmModal