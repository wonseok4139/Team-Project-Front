import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "@/features/user/userSlice"
import { useNavigate } from "react-router-dom"

const useAutoLogout = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const expiresAt = useSelector((state) => state.user.expiresAt)
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn)

  // 10초 후 만료테스트
  // const expiresAt = now + 10 * 1000

  useEffect(() => {
    if (!isLoggedIn || !expiresAt) return

    const now = Date.now()
    const expireTime = new Date(expiresAt).getTime()
    const expiresIn = expireTime - now
    
    if (expiresIn <= 0) {
      dispatch(logout())
      navigate("/login")
      return
    }

    const timerId = setTimeout(() => {
      console.warn("토큰 만료로 자동 로그아웃 처리합니다.")
      dispatch(logout())
      navigate("/login")
    }, expiresIn)

    return () => clearTimeout(timerId)
  }, [expiresAt, isLoggedIn, dispatch, navigate])
}

export default useAutoLogout
