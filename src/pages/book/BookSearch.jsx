import { searchBook } from "@/api/naverApi"
import BookSkeleton from "@/components/skeleton/BookSkeleton"
import { cartAddSet } from "@/features/order/cartSlice"
import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { toInteger } from "@/utils/number"

// 도서 검색
const Search = () => {
	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(false)
  const { userId } = useSelector((state) => state.user)
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const query = new URLSearchParams(useLocation().search).get("query")

	useEffect(() => {
		if (!query) return
		const fetchData = async () => {
			setLoading(true)
			try {
				const bookData = await searchBook(query,50)
				// 로딩 테스트용 딜레이
				// await new Promise(() => {})
        setBooks(bookData.data.items)
				console.log(bookData)
			} catch (error) {
				console.error("error:", error)
			} finally {
				setLoading(false)
			}
		}
		fetchData()
	}, [query])

	const handleAddCart = async (book) => {
    const formatted = `${book.pubdate.slice(0,4)}-${book.pubdate.slice(4,6)}-${book.pubdate.slice(6,8)}`
    const data = {
      userId,
      bookId: book.isbn,
      quantity: 1,
      title: book.title,
      author: book.author,
      price: Number(book.discount),
      coverImg: book.image,
      publisher: book.publisher,
      pubdate: formatted,
      status: 0,
    }
		console.log(data);
    // 품절 체크
    if (!data.price || data.price === 0) {
      alert("품절된 도서입니다.")
      return
    }
    // 장바구니 추가
    try {
      const res = await dispatch(cartAddSet(data))
      if (cartAddSet.fulfilled.match(res)) {
        navigate("/cart")
      } else {
        console.error("장바구니 추가 실패: ", res.payload || res.error)
      }
    } catch (err) {
      console.error("장바구니 추가 중 오류:", err)
      alert("장바구니 추가 실패")
    }
  }

	return (
		<>
			<div>
				<div className="search-info">
					<p className="sub-tit">검색 결과: "{query}"</p>
				</div>
				<div className="inner">
					<div className="book-list">
						<ul className="flex-start-top">
							{loading
								? Array.from({ length: 10 }).map((_, idx) => <BookSkeleton key={idx} />)
								: Array.isArray(books) && books.map((book) => (
								<li key={book.isbn} onClick={() => navigate(`/book/detail/${book.isbn}`, { state: book })}>
									<div className="img-group">
										<img src={book.image || "/src/assets/images/no-cover.jpeg"} alt={book.title} />
										<div className="ect-con">
											<button
												type="button"
												className="btn ect-cart"
												aria-label="장바구니"
												onClick={(e) => {
													e.stopPropagation()
													handleAddCart(book)}
												}></button>
										</div>
									</div>
									<div className="des-group">
										<p className="title">{book.title.replace(/\(.*/, "")}</p>
										<p className="author">{book.author.replace(/\^/g, ", ")} ({book.publisher.replace(/\^/g, ", ")})</p>
										<p className="price">{toInteger(book.discount) === 0
                        ? <span>품절</span>
                        : `${toInteger(book.discount).toLocaleString("ko-KR")} 원`}</p>
									</div>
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