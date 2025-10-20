import axios from "@/api/axios"

// 장바구니 조회
export const cartList = async (query) => {
  const res = await axios.get("/pay/cart", {
    params: query
  })
  return res
}

// 장바구니 추가
export const cartAdd = async (data) => {
  const res = await axios.post("/pay/addCart", data)
  return res
}

// 상세페이지에서 장바구니 추가
export const cartDetailAdd = async (data) => {
  const res = await axios.post("/pay/cartDetail", data)
  return res
}

// 장바구니 수정
export const cartUpdate = async (data) => {
  const res = await axios.post("/pay/updateCart", data)
  return res
}

// 장바구니 삭제
export const cartDelete = async (data) => {
  const res = await axios.delete("/pay/delCart", data)
  return res
}

// 결제 준비 (카카오페이)
export const payReady = async (data) => {
  const res = await axios.post("/pay/ready", data)
  return res
}

// 결제 준비 (무통장입금)
export const payApproveCash = async (data) => {
  const res = await axios.post("/pay/approveCashPayment", data)
  return res
}

// 결제 승인
export const payApprove = async (query) => {
  const res = await axios.get("/pay/approve", {
    params: query
  })
  return res
}

// 주문 조회
export const payOders = async (query) => {
  const res = await axios.get("/pay/orders", {
    params: query
  })
  return res
}

// 결제 취소
export const payCancel = async (data) => {
  const res = await axios.post("/pay/cancelPayment", data)
  return res
}