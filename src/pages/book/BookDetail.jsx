import { searchBook } from "@/api/naverApi"
import AutoScrollToTop from "@/components/AutoScrollToTop"
import { Minus, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { selectItems, cartDetailAddSet } from "@/features/order/cartSlice"
import { toInteger } from "@/utils/number"

// 도서 상세
const Detail = () => {
	const { isbn } = useParams()
  const { userId } = useSelector((state) => state.user)
	const navigate = useNavigate()
  const dispatch = useDispatch()

  const [count, setCount] = useState(1)
  const [book, setBook] = useState("")

  const increaseCount = () => setCount((prev) => prev + 1)
  const decreaseCount = () => setCount((prev) => Math.max(1, prev - 1))
  
  // isbn으로 책 정보 조회
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await searchBook(isbn)
        if (res.data && res.data.items && res.data.items.length > 0) {
          setBook(res.data.items[0])
        } else {
          setBook(null)
        }
      } catch (err) {
        console.error("책 정보 조회 실패:", err)
        setBook(null)
      } finally {
        // setLoading(false)
      }
    }
    fetchBook()
  }, [isbn])

  // 책 소개에서 첫 문장과 두 번째 문장만 추출
  const sentences = book?.description?.replace(/\n/g, " ").split(/\. |\? |! /) || []
  const firstTwo = sentences.slice(0, 2).join(". ") + (sentences.length > 2 ? "." : "")

  // 장바구니 담기
  const handleAddCart = async (book) => {
    // 장바구니 추가 로직
    const formatted = `${book.pubdate.slice(0,4)}-${book.pubdate.slice(4,6)}-${book.pubdate.slice(6,8)}`
    const data = {
      userId,
      bookId: book.isbn,
      quantity: count,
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
      const res = await dispatch(cartDetailAddSet(data))
      if (cartDetailAddSet.fulfilled.match(res)) {
        navigate("/cart")
      } else {
        console.error("장바구니 추가 실패: ", res.payload || res.error)
      }
    } catch (err) {
      console.error("장바구니 추가 중 오류:", err)
      alert("장바구니 추가 실패")
    }
  }

  // 구매하기
  const handlePayment = (book) => {
    const items = [{
      bookId: book.isbn,
      title: book.title,
      author: book.author,
      price: (book.discount / 0.9),
      coverImg: book.image,
      totalPrice: book.discount * count,
      quantity: count,
    }]
    dispatch(selectItems(items))
    navigate("/payment")
  }

	return (
    <>
      {!book ? <p className="no-data" style={{height: '500px'}}></p>
      : <>
        <AutoScrollToTop top={240}/>
          <div className="contents">
            <div className="inner">
              <div className="book-detail">
                <div className="book-top flex-between-top">
                  <img src={book.image} alt={book.title} />
                  <div className="book-description">
                    <ul className="tag">
                      <li className="">할인구매</li>
                      <li className="discount">10% 할인</li>
                    </ul>
                    <h2 className="book-title">{book.title.replace(/\s*\(.*\)/, "")}</h2>
                    <p className="book-sub-title">{book.title.match(/\((.*)\)/)?.[1] || ""}</p>
                    <p className="book-text">{firstTwo}</p>
                    <div>
                      <ul className="book-info">
                        <li><span className="ect-tit">저자/출판사</span><span className="ect-text">{book.author.replace(/\^/g, ", ")}/{book.publisher.replace(/\^/g, ", ")}</span></li>
                        <li><span className="ect-tit">발행일</span><span className="ect-text">{book.pubdate.replace(/(\d{4})(\d{2})(\d{2})/, "$1.$2.$3")}</span></li>
                        <li><span className="ect-tit">isbn</span><span className="ect-text">{book.isbn}</span></li>
                        <li><span className="ect-tit">배송정보</span><span className="ect-text">배송비 {Number(3000).toLocaleString("ko-KR")} 원</span></li>
                        <li><span className="ect-tit"></span><span className="ect-text">전국 어디서나 주 7일 배송 (일부 지역 제외)</span></li>
                      </ul>
                      <ul className="book-price">
                        {Number(book.discount) === 0
                          ? <li className="total">
                              <span className="ect-tit">총 결제 금액</span>
                              <span className="ect-txt">품절 (재고없음)</span>
                            </li>
                          : (
                          <>
                            <li className="price"><span className="ect-tit">정가</span><span><em className="ect-text">{toInteger(book.discount / 0.9).toLocaleString("ko-KR")}</em> 원</span></li>
                            <li className="price-discount"><span className="ect-tit">판매가</span><span><em className="ect-text">{toInteger(book.discount).toLocaleString("ko-KR")}</em> 원</span></li>
                            <li className="count">
                              <span className="ect-tit">수량</span>
                              <div className="flex-center">
                                <button type="button" className="btn" onClick={decreaseCount}><Minus size={15} /></button>
                                <span className="num">{count}</span>
                                <button type="button" className="btn" onClick={increaseCount}><Plus size={15} /></button>
                              </div>
                            </li>
                            <li className="total">
                              <span className="ect-tit">총 결제 금액</span>
                              <span><em className="ect-text">{toInteger(book.discount * count).toLocaleString("ko-KR")}</em> 원</span>
                            </li>
                            <li><span className="text-info">*배송업체와 지역에 따라 배송 소요 시간이 다를 수 있습니다.<br/>*총 수량과 결제 금액을 다시 확인해주세요.</span></li>
                          </>
                        )}
                      </ul>
                    </div>
                    {Number(book.discount) === 0 ? null :
                      <div className="book-buy flex-between">
                        <button type="button" className="btn-line md" onClick={() => handlePayment(book)}>구매하기</button>
                        <button type="button" className="btn-primary md" onClick={() => handleAddCart(book)}>장바구니</button>
                      </div>
                    }
                  </div>
                </div>
                <div className="book-contents">
                  <p className="title">책 소개</p>
                  <p className="content">{book.description}</p>
                </div>
            </div>
            </div>
          </div>
        </>
      }
    </>
	)
}

export default Detail