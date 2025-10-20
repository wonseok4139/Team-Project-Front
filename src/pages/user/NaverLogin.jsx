import axiosInstance from "@/api/axios"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const NaverLogin = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const code = new URL(window.location.href).searchParams.get("code")
    const state = new URL(window.location.href).searchParams.get("state")

    if (code && state) {
      (async () => {
        try {
          const response = await axiosInstance.post("/auth/naver", { code, state })
          const { accessToken, refreshToken } = response.data

          localStorage.setItem("accessToken", accessToken)
          localStorage.setItem("refreshToken", refreshToken)

          alert("네이버 로그인 성공!")
          navigate("/")
        } catch (err) {
          console.error("네이버 로그인 실패:", err)
          alert("네이버 로그인에 실패했습니다.")
        }
      })()
    }
  }, [navigate])

  return <div>네이버 로그인 처리 중...</div>
}

export default NaverLogin
