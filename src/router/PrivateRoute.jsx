import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom"

const PrivateRoute = () => {
  const accessToken = useSelector(state => state.user.accessToken)
  
  // 로그인 되어 있으면 자식 컴포넌트 렌더링
  // 아니면 로그인 페이지로 리다이렉트
  return accessToken ? <Outlet /> : <Navigate to="/login" replace />
}

export default PrivateRoute