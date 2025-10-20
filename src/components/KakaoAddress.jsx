const KakaoAddress = ({ form, setForm, subAddressRef }) => {
  const handleAddressSearch = () => {
    if (typeof window.daum === "undefined") {
      alert("카카오 주소 검색 스크립트가 로드되지 않았습니다.")
      return
    }

    new window.daum.Postcode({
      oncomplete: function (data) {
        const fullAddress = data.userSelectedType === "R" ? data.roadAddress : data.jibunAddress

        setForm((prev) => ({
          ...prev,
          address: fullAddress,
          subAddress: "",
        }))

        if (subAddressRef.current) {
          subAddressRef.current.focus()
        }
      },
    }).open()
  }

  return (
    <button className="btn-primary sm w-100" type="button" onClick={handleAddressSearch}>
      주소검색
    </button>
  )
}

export default KakaoAddress