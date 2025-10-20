import { searchBook } from "@/api/naverApi"
import { cartAddSet } from "@/features/order/cartSlice"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { toInteger } from "@/utils/number"

// 도서 키워드 섹션
const AuthorSection = ({ author, limit = 10, title }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [books, setBooks] = useState([])
  const { userId } = useSelector((state) => state.user)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookData = await searchBook(author, limit)
        setBooks(bookData.data.items)
      } catch (error) {
        console.error("error:", error)
      }
    }
    fetchData()
  }, [author, limit])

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
    <section>
      {Array.isArray(books) && books.length > 0 && (
        <h2 className="tit">
          <span className="highlight-b">{author}</span>{title}
        </h2>
      )}
      <div className="content-book-list">
        <ul>
          <Swiper
            slidesPerView={5}
            spaceBetween={20}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className}"></span>`
              },
            }}
            grabCursor={true}
            loop={Array.isArray(books) && books.length >= 5}
            modules={[Pagination]}
            className="mySwiper"
          >
            {Array.isArray(books) && books.map((book, index) => (
              <SwiperSlide key={index}>
                <li className="flex-between" onClick={() => navigate(`/book/detail/${book.isbn}`, {state: book})}>
                  <div className="img-group">
                    <img className="bookImg" src={book.image} alt={book.title} />
                    <div className="ect-con">
                      <button
                        type="button"
                        className="btn ect-cart"
                        aria-label="장바구니"
                        onClick={(e) => {
													e.stopPropagation()
													handleAddCart(book)
												}}
                      ></button>
                    </div>
                  </div>
                  <div className="des-group">
                    <p className="title">{book.title.replace(/\(.*/, "")}</p>
                    <p className="author">
                      {book.author.replace(/\^/g, ", ")} ({book.publisher.replace(/\^/g, ", ")})
                    </p>
                    <p className="price">
                      {Number(book.discount) === 0
                        ? <span>품절</span>
                        : `${toInteger(book.discount).toLocaleString("ko-KR")} 원`}
                    </p>
                  </div>
                </li>
              </SwiperSlide>
            ))}
          </Swiper>
        </ul>
      </div>
    </section>
  )
}

export default AuthorSection