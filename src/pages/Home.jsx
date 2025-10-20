import ListSection from "@/components/ListSection"

// 메인
const Home = () => {
  return (
    <>
      <main className="contents">
        <div className="inner">
          {/* <section>
            <h2 className="tit arrow-right">지금 사람들이 많이 보고 있는 도서를 확인해보세요!</h2>
            <div className="content-book-list">
              <ul className="flex-start">
                <li>
                  <div className="img-group">
                    <img src="/src/assets/images/book-image2.jpeg"/>
                    <div className="ect-con">
                      <button type="button" className={like? "btn ect-like-on" : "btn ect-like"} onClick={() => setLike(!like)} aria-label={like ? "좋아요 취소" : "좋아요"}></button>
                      <button type="button" className="btn ect-cart" aria-label="장바구니"></button>
                    </div>
                  </div>
                  <p className="title">언제가 우리가 같은 별을 바라본다면</p>
                  <p className="author">정대건</p>
                  <div className="ratings flex-start">
                    <span>평점</span>
                    <ul className="flex-start">
                      <li className="on"></li>
                      <li className="on"></li>
                      <li className="on"></li>
                      <li></li>
                      <li></li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </section> */}
          <ListSection author="한강" title=" 작가님의 TOP7, 지금 바로 확인하세요!" limit={7} />
          <ListSection author="AI" title="에 대해 알게되는 것들..." />
          <ListSection author="양귀자" title=" 작가님의 다양한 작품 모음" limit={10} />
          <ListSection author="정대건" title=" 작가 추천 도서" />
          <ListSection author="유시민" title=" 작가 베스트셀러" />
        </div>
      </main>
    </>
  )
}

export default Home