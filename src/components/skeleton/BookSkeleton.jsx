import Skeleton from 'react-loading-skeleton'

// 도서 로딩 스켈레톤
const BookSkeleton = () => {
  return (
    <li className="book-skeleton">
      <Skeleton height={280} style={{ marginBottom: '0.5rem' }}/>
      <Skeleton height={15} count={3} style={{ marginBottom: '0.252rem' }}/>
    </li>
  )
}

export default BookSkeleton