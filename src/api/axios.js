import axios from "axios"

// instance 인스턴스 생성
const instance = axios.create({
  baseURL: "/dev",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true
})

// 토큰 가져오기
export const getAccessToken = () => {
  try {
    const persistRoot = localStorage.getItem("persist:root")
    if (!persistRoot) return null
    const parsed = JSON.parse(persistRoot)
    const user = parsed?.user ? JSON.parse(parsed.user) : null
    return user?.accessToken
  } catch {
    return null
  }
}

// 요청 인터셉터
instance.interceptors.request.use(
  (config) => {
    // 인터셉터에서는 스토어 사용불가
    // 로그인 전에는 토큰값 null
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 응답 인터셉터
instance.interceptors.response.use(
  (res) => {
    console.log("응답 인터셉터 성공:", res.data)
    return res.data
  },
  async (error) => {
    const { config, response } = error

    if (response?.status === 401) {
      window.location.href = "/login"
    }

    // 401 Unauthorized 처리 토큰 만료 시
    // refresh 토큰 재발급 api 없음 이슈
    // if (response?.status === 401 && originalRequest.url !== "/refresh") {
    //   try {
    //     const refreshToken = localStorage.getItem("refreshToken")
    //     if (!refreshToken) {
    //       console.error("리프레시 토큰이 없습니다. 다시 로그인해주세요.")
    //       return Promise.reject(error);
    //     }

    //     // 리프레시 토큰으로 새 액세스 토큰 발급
    //     const refreshResponse = await instance.post("/refresh", {
    //       refreshToken,
    //     })
    //     const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
    //       refreshResponse.data;

    //     localStorage.setItem("accessToken", newAccessToken)
    //     if (newRefreshToken)
    //       localStorage.setItem("refreshToken", newRefreshToken)

    //     // 원래 요청에 새 토큰 적용 후 재요청
    //     originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`
    //     return instance(originalRequest);
    //   } catch (refreshError) {
    //     console.error(
    //       "리프레시 토큰 갱신 실패. 다시 로그인 필요:",
    //       refreshError
    //     )
    //     return Promise.reject(refreshError)
    //   }
    // }

    return Promise.reject(error)
  }
)

export default instance