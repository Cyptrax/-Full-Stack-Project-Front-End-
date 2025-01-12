export interface Response {
  message: string
  data: string
}
export interface RentalPayload {
  itemId: number
  months: number
  city: string
  street: string
  nummer: number
  tijd: string
}

export interface SalePayload {
  itemId: number
  city: string
  street: string
  nummer: number
}

export interface AuctionPayload {
  itemId: number
  bod: number
  city: string
  street: string
  nummer: number
}
