import { useState } from "react"

// 이메일,비밀번호 확인
const PasswordConfirm = ({ title, buttonText, errorMsg, onSubmit }) => {
  
  const [passwordShow, setPasswordShow] = useState(false)
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (onSubmit) {
      onSubmit({ password })
    }
  }

  return (
    <div className="contents">
      <div className="login-container">
        <h2 className="sub-tit">{ title }</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="password">비밀번호</label>
            <div className="input-group">
              <input
                className="input-text"
                type={passwordShow ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
                required
              />
              <button className="btn" type="button" onClick={() => setPasswordShow(!passwordShow)}>
                {passwordShow ? <img src="src/assets/images/ico-show.png" alt="비밀번호 보기"/> :
                  <img src="src/assets/images/ico-hidden.png" alt="비밀번호 숨기기"/>}
              </button>
            </div>
          </div>
          <button className="btn-primary md" type="submit">{ buttonText }</button>
          <p className="text-error">{ errorMsg }</p>
        </form>
      </div>
    </div>
  )
}

export default PasswordConfirm