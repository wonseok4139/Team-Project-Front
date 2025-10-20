import { search } from "@/api/bookAPI"
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

const Search = () => {
	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()
	const query = new URLSearchParams(useLocation().search).get("query")

	useEffect(() => {
		if (!query) return
		const fetchData = async () => {
			setLoading(true)
			try {
				const res = await search({ query })
				console.log(res.data)
				setBooks(JSON.parse(res.data.data).documents || [])
			} catch (error) {
				console.error("error:", error)
			} finally {
				setLoading(false)
			}
		}
		fetchData()
	}, [query])

	return (
		<>
			<div>
				<div className="search-info">
					<p className="sub-tit">검색 결과: "{query}"</p>
				</div>
				<div className="inner">
					{loading && <p className="loading">검색 중...</p>}
					<div className="book-list">
						<ul className="flex-start-top">
							{books.map((book) => (
								<li key={book.isbn} onClick={() => navigate(`/detail/${book.isbn}`, { state: book })}>
									<div className="img-group">
										<img src={book.thumbnail || "/src/assets/images/no-cover.jpeg"} alt={book.title} />
										<div className="ect-con">
											<button
												type="button"
												className="btn ect-cart"
												aria-label="장바구니"
												onClick={(e) => {
													e.stopPropagation()
													navigate("/cart")}
												}></button>
										</div>
									</div>
									<p className="title">{book.title}</p>
									<p className="author">{book.authors?.join(", ")}</p>
									<p className="ratings flex-start-top">
										<span>평점</span>
										<ul className="flex-start">
											<li className="on"></li>
											<li className="on"></li>
											<li className="on"></li>
											<li></li>
											<li></li>
										</ul>
									</p>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</>
	)
}

export default Search