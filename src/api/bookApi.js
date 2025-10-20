import axios from '@/api/axios.js'

// 도서 검색
export const search = (query) => {
  const res = axios.get('/book/search', {
    params: query
  })
  return res
}