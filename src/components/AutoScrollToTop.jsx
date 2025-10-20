import { useEffect } from "react"
import { useLocation } from "react-router-dom"

// 자동 스크롤 탑
const AutoScrollToTop = ({top = 0}) => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top , behavior: "smooth" })
  }, [pathname])

  return null
}

export default AutoScrollToTop