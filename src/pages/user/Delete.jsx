import { useState } from "react"
import { useNavigate } from "react-router-dom"
import ConfirmModal from "@/components/ConfirmModal"
import PasswordConfirm from "@/components/PasswordConfirm"
import axios from "@/api/axios"
import { useDispatch } from "react-redux"
import { logout } from "@/features/user/userSlice"

const Delete = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // step1: 탈퇴 안내
  const [modalShow, setModalShow] = useState(false)
  const [loading, setLoading] = useState(false)

  // 비밀번호 입력 후 탈퇴
  const deleteUserAccount = async (password) => {
    try {
      setLoading(true) // 로딩 상태 시작
      await axios.post("/users/deleteUser", { password })

      alert("회원 탈퇴가 완료되었습니다.")
      // Redux의 logout 액션 디스패치
      dispatch(logout())
      setTimeout(() => {
        navigate("/", { replace: true })
      }, 500) 
    } catch (error) {
      console.error("회원 탈퇴 실패:", error.response?.data?.message || error.message)
      alert("비밀번호가 올바르지 않거나 서버 오류가 발생했습니다.")
    } finally {
      setLoading(false) // 로딩 상태 종료
    }
  }

  const onSubmit = async ({ password }) => {
    await deleteUserAccount(password)
  }

  // 모달 닫기
  const modalClose = () => setModalShow(false)

  // 안내 모달 확인 → step2(비밀번호 입력)
  const modalConfirm = () => {
    setModalShow(false)
    setStep(2)
  }

  return (
    <>
      {step === 1 && (
        <div className="contents">
          <div className="container-md">
            <h2 className="sub-tit">
              정말 회원탈퇴를 진행하시겠습니까?<br />
              <span className="highlight-r">회원 탈퇴 시 모든 데이터가 삭제</span>되며, 복구할 수 없습니다.<br />
              신중하게 결정해 주세요.
            </h2>
            <div className="flex-start">
              <button
                className="btn-primary md w-200"
                type="button"
                onClick={() => setModalShow(true)}
              >
                탈퇴하기
              </button>
              <button
                className="btn-line md w-200"
                type="button"
                onClick={() => navigate(-1)}
              >
                돌아가기
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <PasswordConfirm
          title={
            <>
              회원탈퇴를 진행하시려면<br />
              비밀번호를 입력해주세요.
            </>
          }
          buttonText={loading ? "처리 중..." : "회원탈퇴"}
          onSubmit={onSubmit}
          disabled={loading}
        />
      )}

      <ConfirmModal
        show={modalShow}
        title="회원 탈퇴"
        text="정말 탈퇴하시겠습니까?"
        onClose={modalClose}
        onConfirm={modalConfirm}
      />
    </>
  )
}

export default Delete