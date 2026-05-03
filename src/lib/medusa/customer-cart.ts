import { apiBaseUrl } from "@/lib/api-base-url"

export async function getLatestCustomerCart(token: string) {
  const cartId = localStorage.getItem('cart_id')
  if (!cartId) return null

  const API_URL = apiBaseUrl

  const res = await fetch(`${API_URL}/carts/${cartId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    console.warn('[getLatestCustomerCart] No se pudo obtener el carrito:', res.status)
    return null
  }

  const data = await res.json()
  return data
}
