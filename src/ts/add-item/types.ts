export interface Response {
  message: string
  data: string
}
export interface RentalPayload {
  name: string
  description: string
  category: string
  price: number
  deposit: number
  soort: string
  maxRental: number
  itemcat: string[]
  file: string
}

export interface SalePayload {
  name: string
  description: string
  category: string
  price: number
  itemcat: string[]
  file: string
}

export interface AuctionPayload {
  name: string
  description: string
  category: string
  startPrice: number
  endDate: Date
  itemcat: string[]
  file: string
}
