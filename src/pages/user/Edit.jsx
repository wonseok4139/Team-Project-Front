import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { myPage, modifyUser } from "@/api/userAPI"
import ConfirmModal from "@/components/ConfirmModal"
import KakaoAddress from "@/components/KakaoAddress"
import { useSelector } from "react-redux"

const Edit = () => {
  const userId = useSelector((state) => state.user)
  const navigate = useNavigate()
  const subAddressRef = useRef(null)

  const [form, setForm] = useState({
    userId: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    subAddress: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")
  const [modalShow, setModalShow] = useState(false)

  // 내 정보 불러오기
  useEffect(() => {
    const UserInfo = async () => {
      try {
        const res = await myPage()
        console.log(res)
        setForm((prev) => ({
          ...prev,
          userId: res.userId,
          name: res.name,
          email: res.email,
          phone: res.phone,
          address: res.address || "",
          subAddress: res.subAddress || "",
        }))
      } catch (error) {
        setErrorMsg("사용자 정보를 불러오지 못했습니다.")
      } finally {
        setLoading(false)
      }
    }
    UserInfo()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === "phone") {
      const onlyNumber = value.replace(/[^0-9]/g, "")
      setForm((prev) => ({ ...prev, [name]: onlyNumber }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
  }

  const modalClose = () => setModalShow(false)

  const modalConfirm = () => {
    modalClose()
    submitUpdate()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!form.phone.trim()) return setErrorMsg("휴대폰 번호를 입력해주세요.")
    if (!form.phone.match(/^\d+$/))
      return setErrorMsg("휴대폰 번호는 숫자만 입력 가능합니다.")

    if (form.email.trim()) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      if (!emailRegex.test(form.email))
        return setErrorMsg("유효한 이메일 형식이 아닙니다.")
    }

    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      return setErrorMsg("새 비밀번호와 확인 비밀번호가 일치하지 않습니다.")
    }

    setModalShow(true)
  }

  const submitUpdate = async () => {
    const payload = {
      userId: form.userId,
			address: form.address,
			subAddress: form.subAddress,
			phone: form.phone,
			email: form.email,
			newPassword: form.newPassword
    }
		//submitUpdate() // 호출이 처음에 안되서 한번 더 썻던건데 (무한루프?걸림) -> 지우니까 정상작동 ,,,
    if (form.email.trim()) payload.email = form.email
    if (form.address.trim()) payload.address = form.address
    if (form.subAddress.trim()) payload.subAddress = form.subAddress
    if (form.phone.trim()) payload.phone = form.phone
    if (form.newPassword.trim()) payload.password = form.newPassword
    try {
			await modifyUser(payload)
      setSuccessMsg("회원정보가 수정되었습니다.")
      setTimeout(() => navigate("/"), 1000)
			console.log("==========================================");
    } catch (error) {
      setErrorMsg("회원정보 수정에 실패했습니다.")
    }
  }

  if (loading) return <p>로딩 중...</p>

  return (
    <>
      <div className="contents">
        <div className="signup-container">
          <h2 className="sub-tit">회원정보 수정</h2>
          {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
          {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
          <form onSubmit={handleSubmit} className="signup-form">
            <p className="text-info align-right">
              <span className="asterisk">*</span>필수입력사항입니다.
            </p>
            <div className="form-group">
              <label htmlFor="userId">아이디</label>
              <input
                className="input-text"
                type="text"
                id="userId"
                name="userId"
                value={form.userId}
                readOnly
              />
            </div>
            <div className="form-group">
              <label htmlFor="name">닉네임</label>
              <input
                className="input-text"
                type="text"
                id="name"
                name="name"
                value={form.name}
                //readOnly
              />
            </div>
            {/* <div className="form-group">
              <label htmlFor="email">이메일</label>
              <input
                className="input-text"
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="이메일을 입력하세요"
              />
            </div> */}
            <div className="form-group">
              <label htmlFor="phone">
                휴대폰<span className="asterisk">*</span>
              </label>
              <input
                className="input-text"
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="숫자만 입력해주세요"
                required
                //readOnly
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">주소</label>
              <div className="form-group-item flex-between">
                <input
                  className="input-text"
                  type="text"
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="주소를 검색하세요"
                />
                <KakaoAddress
                  form={form}
                  setForm={setForm}
                  subAddressRef={subAddressRef}
                />
              </div>
              <input
                className="input-text"
                type="text"
                id="subAddress"
                name="subAddress"
                value={form.subAddress}
                onChange={handleChange}
                placeholder="상세주소를 입력하세요"
                ref={subAddressRef}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">새 비밀번호</label>
              <input
                className="input-text"
                type="password"
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="변경하실 비밀번호를 입력하세요"
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">비밀번호 확인</label>
              <input
                className="input-text"
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="비밀번호를 다시 입력하세요"
              />
            </div>
            <button className="btn-primary md" type="submit">
              수정하기
            </button>
          </form>
        </div>
      </div>
      <ConfirmModal
        show={modalShow}
        title={"수정하시겠습니까?"}
        text={"정말 수정하시겠습니까?"}
        onClose={modalClose}
        onConfirm={modalConfirm}
      />
    </>
  )
}

export default Edit
