import { useEffect } from "react"

const KakaoApprove = () => {
  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const pg_token = query.get("pg_token")
    const orderId = query.get("orderId")
    const userId = query.get("userId")

    if (window.opener) {
      window.opener.postMessage({ pg_token, orderId, userId }, "*")
      window.close()
    }
  }, [])

  return null
}

export default KakaoApprove