import axiosInstance from "@/api/axios"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const KakaoLogin = () => {
  const navigate = useNavigate()

  useEffect(() => {
    // redirect_uri 로 넘어온 code 추출
    const code = new URL(window.location.href).searchParams.get("code")

    if (code) {
      (async () => {
        try {
          const response = await axiosInstance.post("/auth/kakao", { code })
          const { accessToken, refreshToken } = response.data

          localStorage.setItem("accessToken", accessToken)
          localStorage.setItem("refreshToken", refreshToken)

          alert("카카오 로그인 성공!")
          navigate("/")
        } catch (err) {
          console.error("카카오 로그인 실패:", err)
          alert("카카오 로그인에 실패했습니다.")
        }
      })()
    }
  }, [navigate])

  return <div>카카오 로그인 처리 중...</div>
}

export default KakaoLogin
