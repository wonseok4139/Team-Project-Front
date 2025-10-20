import axios from "@/api/axios"

// 로그인
export const login = async (data) => {
  const res = await axios.post("/users/login", data)
  return res.data
}

// 회원가입
export const signup = async (data) => {
  const res = await axios.post("/users/signup", data)
  return res
}

// 회원수정
export const modifyUser = async (payload) => {
  const res = await axios.put("/users/modifyUser", payload)
  return res.data
}

// 회원탈퇴  (body 로 넘길 때)
export const deleteUser = async (password) => {
  const res = await axios.delete("/users/deleteUser", {data: { password }   })
  return res.data
}

// // 회원탈퇴 (쿼리스트링으로 password 전달)
// export const deleteUser = async (password) => {
//   const res = await axios.delete(`/users/deleteUser`, {
//     params: { password }   // 🔹 body가 아니라 query로 넘김
//   })
//   return res.data
// }

// 내 정보
export const myPage = async () => {
  const res = await axios.get("/users/myPage")
  return res.data
}