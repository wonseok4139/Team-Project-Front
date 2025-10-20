import { useLocation, useParams, useNavigate } from "react-router-dom";

const Detail = () => {
	const { isbn } = useParams();
	const location = useLocation();
	const navigate = useNavigate();

	const book = location.state;

	if (!book) {
		return (
			<div className="book-page">
				<p>잘못된 접근입니다.</p>
				<button onClick={() => navigate("/search")}>검색 페이지로</button>
			</div>
		);
	}

	return (
		<div className="book-page">
			<h1 className="page-title">{book.title}</h1>
			<div className="detail-card">
				<img src={book.thumbnail} alt={book.title} />
				<div className="book-info">
					<p className="authors">{book.authors?.join(", ")}</p>
					<p className="publisher">{book.publisher}</p>
					<p>{book.contents}</p>
					<a href={book.url} target="_blank" rel="noopener noreferrer">
						카카오 도서 링크 →
					</a>
				</div>
			</div>
		</div>
	);
}

export default Detail;