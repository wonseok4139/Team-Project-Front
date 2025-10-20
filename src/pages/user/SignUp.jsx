import { signup } from "@/api/userApi"
import AutoScrollToTop from "@/components/AutoScrollToTop"
import KakaoAddress from "@/components/KakaoAddress"
import { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

// 회원가입
const SignUp = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const subAddressRef = useRef(null)

  const [form, setForm] = useState({
    userId: "",
    password: "",
    confirmPassword: "",
    name: "",
    address: "",
    phone: "",
    subAddress: "",
    serviceAgreement: false,
    privacyAgreement: false,
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (location.state) {
      setForm((prev) => ({
        ...prev,
        serviceAgreement: location.state.serviceAgreement || false,
        privacyAgreement: location.state.privacyAgreement || false,
      }))
    }
  }, [location.state])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const validateForm = () => {
    const newErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/

    if (!form.name) newErrors.name = "이름을 입력해주세요."
    if (!form.userId || !emailRegex.test(form.userId))
      newErrors.userId = "올바른 이메일 주소를 입력해주세요."
    if (!form.password)
      newErrors.password = "비밀번호를 입력해주세요."
    else if (form.password.length < 8)
      newErrors.password = "비밀번호는 8자리 이상이어야 합니다."
    else if (!specialCharRegex.test(form.password))
      newErrors.password = "비밀번호에 특수문자가 포함되어야 합니다."
    if (!form.confirmPassword)
      newErrors.confirmPassword = "비밀번호 확인을 입력해주세요."
    else if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "비밀번호가 일치하지 않습니다."

    if (!form.phone) newErrors.phone = "휴대폰 번호를 입력해주세요."

		if (!form.subAddress) {
		newErrors.subAddress = "상세 주소를 입력해주세요."
		}
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

		try {
			const data = {
				name: form.name,
				userId: form.userId,
				password: form.password,
				address: form.address,
				phone: form.phone,
				subAddress: form.subAddress,
				serviceAgreement: form.serviceAgreement,
				privacyAgreement: form.privacyAgreement
			}

			const response = await signup(data)
      if (response.success) {
        alert("회원가입이 완료되었습니다.")
        navigate("/login")
      }
    } catch (error) {
			setErrors({}) // 기존 오류 초기화
      const serverError = error.response?.data
			if (serverError?.message) {
				if (serverError.message.includes("privacyAgreement")) {
					setErrors({
						privacyAgreement: "개인정보 이용 약관에 동의해야 합니다.",
					})
					alert("회원가입 실패: 개인정보 이용 약관에 동의해야 합니다.")
				} else if (serverError.message.includes("userId")) {
					setErrors({ userId: "이미 사용 중인 이메일입니다." })
				} else {
					alert("회원가입 실패: " + serverError.message)
				}
			} else {
				alert("회원가입 중 알 수 없는 오류가 발생했습니다. 다시 시도해 주세요.")
			}
    }
  }

  return (
		<>
			<AutoScrollToTop />
			<div className="contents">
				<div className="signup-container">
					<h2 className="sub-tit">지금 회원가입하고<br />더 많은 혜택을 누리세요!</h2>
					<form onSubmit={handleSubmit} className="signup-form">
						<p className="text-info align-right"><span className="asterisk">*</span>필수입력사항입니다.</p>
						<div className="form-group">
							<label htmlFor="userId">이메일<span className="asterisk">*</span></label>
							<input
								className="input-text"
								type="email"
								id="userId"
								name="userId"
								value={form.userId}
								onChange={handleChange}
								placeholder="이메일을 입력하세요"
								required
							/>
							{errors.userId && <p className="text-error">{errors.userId}</p>}
						</div>
						<div className="form-group">
							<label htmlFor="name">이름<span className="asterisk">*</span></label>
							<input
								className="input-text"
								type="text"
								id="name"
								name="name"
								value={form.name}
								onChange={handleChange}
								placeholder="이름을 입력하세요"
								required
							/>
							{errors.name && <p className="text-error">{errors.name}</p>}
						</div>
						<div className="form-group">
							<label htmlFor="password">
								비밀번호<span className="asterisk">*</span>
							</label>
							<input
								className="input-text"
								type="password"
								id="password"
								name="password"
								value={form.password}
								onChange={handleChange}
								placeholder="비밀번호를 입력하세요"
								required
							/>
							<p class="text-info">문자+숫자+특수문자+8자 이상</p>
							{errors.password && <p className="text-error">{errors.password}</p>}
						</div>
						<div className="form-group">
							<label htmlFor="confirmPassword">
								비밀번호 확인<span className="asterisk">*</span>
							</label>
							<input
								className="input-text"
								type="password"
								id="confirmPassword"
								name="confirmPassword"
								value={form.confirmPassword}
								onChange={handleChange}
								placeholder="비밀번호를 다시 입력하세요"
								required
							/>
							{errors.confirmPassword && (
								<p className="text-error">{errors.confirmPassword}</p>
							)}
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
									placeholder="주소를 검색하세요"
									disabled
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
							<label htmlFor="phone">
								휴대폰<span className="asterisk">*</span>
							</label>
							<input
								className="input-text"
								type="number"
								id="phone"
								name="phone"
								value={form.phone}
								onChange={handleChange}
								placeholder="숫자만 입력해주세요"
								required
							/>
							<p class="text-info"> - 제거하고 쓰세요</p>
							{errors.phone && <p className="text-error">{errors.phone}</p>}
						</div>
						<button className="btn-primary md" type="submit">
							가입하기
						</button>
					</form>
				</div>
			</div>
		</>
  )
}

export default SignUp