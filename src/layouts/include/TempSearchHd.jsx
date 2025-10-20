import { useState } from "react"
import { useNavigate } from "react-router-dom"

const TempSearchHd = () => {
	const [keyword, setKeyword] = useState("")
	const navigate = useNavigate()

	const handleSearch = (e) => {
		e.preventDefault()
		if (!keyword.trim()) return
		navigate(`/book/search?query=${encodeURIComponent(keyword)}`)
	}

	return (
		<form className="search-box" onSubmit={handleSearch} >
			<input
				id="searchKeyword"
				name="searchKeyword"
				className="input-search"
				type="text"
				value={keyword}
				onChange={(e) => setKeyword(e.target.value)}
				placeholder="검색어를 입력하세요." />
			<button type="submit" className="btn-search"></button>
		</form>
	)
}

export default TempSearchHd