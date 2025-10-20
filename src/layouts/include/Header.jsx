import { logout } from "@/features/user/userSlice"
import TempSearchHd from "@/layouts/include/TempSearchHd"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

const Header = () => {
	const dispatch = useDispatch()
  const navigate = useNavigate()

	const { isLoggedIn, name } = useSelector((state) => state.user)
	
	const handleLogout = () => {
		dispatch(logout())
		navigate("/")
	}

	return (
		<>
			<header>
				<div className="inner">
					<div className="flex-between-top">
						<h1 className="main-logo"><Link to="/">BOOKSTORE.</Link></h1>
						<ul className="flex-center">
							{isLoggedIn ? (
								<>
									<li><Link to="/mypage"><span>{name} 님</span>&nbsp;&nbsp;&nbsp;마이페이지</Link></li>
									<li><Link to="/cart">장바구니</Link></li>
									<li><button onClick={handleLogout} className="btn-text">로그아웃</button></li>
								</>
							) : (
								<>
									<li><Link to="/login">로그인</Link></li>
									<li><Link to="/terms">회원가입</Link></li>
								</>
							)}
						</ul>
					</div>
					<div className="flex-between">
						<nav>
							<ul>
								<li className="home-link"><Link to="/">B</Link></li>
								<li><Link to="/">베스트셀러</Link></li>
								<li><Link to="/">스테디셀러</Link></li>
								<li><Link to="/">신간도서</Link></li>
								<li><Link to="/">국내도서</Link></li>
								<li><Link to="/">외국도서</Link></li>
							</ul>
						</nav>
						<TempSearchHd />
					</div>
				</div>
			</header>
		</>
	)
}

export default Header