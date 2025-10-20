import { useState } from "react"

// 탑 배너
const TopBanner = () => {
  const [visible, setVisible] = useState(true)

  return (
    visible && (
      <div className="top-banner" onClick={() => setVisible(false)}>당신만을 위한 특별한 혜택! 지금, 가장 합리적인 쇼핑을 경험하세요.</div>
    )
  )
}

export default TopBanner