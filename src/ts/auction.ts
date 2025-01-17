// auction.ts

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Define interfaces
export interface AuctionItem {
  item_id: number
  name: string
  description: string | null
  photo: string | null
  start_price: number
  end_date: string
  highest_bid: number | null
}

export interface Bid {
  bid_id: number
  auction_id: number
  user_id: number
  bid_amount: number
  bid_time: string
  username: string
}

// Define a generic interface for API responses
interface ApiResponse<T> {
  message: string
  data: T
}

// Utility function to get query parameters
const getQueryParams = (): Record<string, string> => {
  const params: Record<string, string> = {}
  const queryString = window.location.search.substring(1)
  const pairs = queryString.split("&")
  for (const pair of pairs) {
    const [key, value] = pair.split("=")
    if (key && value) {
      params[decodeURIComponent(key)] = decodeURIComponent(value)
    }
  }
  return params
}

// Function to fetch auction details
const fetchAuctionDetails = async (id: number): Promise<AuctionItem> => {
  const response = await fetch(`${apiUrl}/auction/${id}`)
  if (!response.ok) {
    throw new Error("Failed to fetch auction details.")
  }
  const data = (await response.json()) as ApiResponse<AuctionItem>
  return data.data
}

// Function to fetch bid history
const fetchBidHistory = async (auctionId: number): Promise<Bid[]> => {
  const response = await fetch(`${apiUrl}/auction/${auctionId}/bids`)
  if (!response.ok) {
    throw new Error("Failed to fetch bid history.")
  }
  const data = (await response.json()) as ApiResponse<Bid[]>
  return data.data
}

// Function to render auction details
const renderAuctionDetails = (item: AuctionItem): void => {
  const itemImage = document.getElementById("item-image") as HTMLImageElement
  const itemName = document.getElementById("item-name") as HTMLHeadingElement
  const itemDescription = document.getElementById(
    "item-description",
  ) as HTMLParagraphElement
  const currentPrice = document.getElementById(
    "current-price",
  ) as HTMLParagraphElement
  const endDate = document.getElementById("end-date") as HTMLParagraphElement

  itemImage.src = item.photo || "../../img/placeholder.png"
  itemImage.alt = item.name
  itemName.textContent = item.name
  itemDescription.textContent = item.description || "No description available."

  // Determine current highest bid
  const highestBid = item.highest_bid
    ? `€${item.highest_bid.toFixed(2)}`
    : `€${item.start_price.toFixed(2)}`
  currentPrice.textContent = `Current Price: ${highestBid}`

  const endDateObj = new Date(item.end_date)
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }
  endDate.textContent = `Ends on: ${endDateObj.toLocaleDateString(undefined, options)}`
}

const isLoggedIn = (): boolean => {
  return !!localStorage.getItem("accessToken")
}

const handleBidForm = (itemId: number, currentHighestBid: number): void => {
  const bidForm = document.getElementById("bid-form") as HTMLFormElement
  const bidAmountInput = document.getElementById(
    "bid-amount",
  ) as HTMLInputElement
  const bidError = document.getElementById("bid-error") as HTMLSpanElement

  bidForm.addEventListener("submit", (e: Event) => {
    e.preventDefault()

    if (!isLoggedIn()) {
      // Construct a relative URL for redirection
      const currentPath =
        window.location.pathname + window.location.search + window.location.hash
      window.location.href = `../../login/?redirect=${encodeURIComponent(currentPath)}`
      return
    }

    const bidAmount = bidAmountInput.value.trim()

    if (bidAmount === "") {
      // If input is empty
      bidError.textContent = "*Nothing in life is free"
      bidError.classList.remove("hidden")
      bidError.classList.add("visible")
      return
    }

    const bidValue = parseFloat(bidAmount)

    if (isNaN(bidValue) || bidValue <= currentHighestBid) {
      // If bid is not valid or not higher than the current highest bid
      bidError.textContent = `*Bid must be higher than the current highest bid: €${currentHighestBid.toFixed(2)}`
      bidError.classList.remove("hidden")
      bidError.classList.add("visible")
      return
    }

    // If valid, hide the error message
    bidError.classList.remove("visible")
    bidError.classList.add("hidden")

    // Redirect to transaction page with necessary data
    window.location.href = `../../transaction/?id=${itemId}&bid_amount=${bidValue}`
  })

  // Optional: Hide error message on input change
  bidAmountInput.addEventListener("input", () => {
    const bidAmount = bidAmountInput.value.trim()
    const bidValue = parseFloat(bidAmount)

    if (bidAmount === "" || isNaN(bidValue) || bidValue <= currentHighestBid) {
      // Keep showing the error if invalid
      bidError.classList.remove("hidden")
      bidError.classList.add("visible")
    } else {
      // Hide the error message if the input is valid
      bidError.classList.remove("visible")
      bidError.classList.add("hidden")
    }
  })
}

// Function to render bid history
const renderBidHistory = (bids: Bid[]): void => {
  const bidsTableBody = document.getElementById(
    "bids-table-body",
  ) as HTMLTableSectionElement
  bidsTableBody.innerHTML = ""

  bids.forEach((bid) => {
    const row = document.createElement("tr")

    const usernameCell = document.createElement("td")
    usernameCell.textContent = bid.username

    const amountCell = document.createElement("td")
    const bidAmount = parseFloat(bid.bid_amount as unknown as string) // Convert to a number
    amountCell.textContent = `€${bidAmount.toFixed(2)}`

    const timeCell = document.createElement("td")
    const bidTime = new Date(bid.bid_time)
    timeCell.textContent = bidTime.toLocaleString()

    row.appendChild(usernameCell)
    row.appendChild(amountCell)
    row.appendChild(timeCell)

    bidsTableBody.appendChild(row)
  })
}

// Initialize auction detail page
const initAuctionPage = async () => {
  const params = getQueryParams()
  const auctionId = parseInt(params["id"], 10)

  if (isNaN(auctionId)) {
    alert("Invalid auction ID.")
    window.location.href = "../../"
    return
  }

  try {
    const auctionItem = await fetchAuctionDetails(auctionId)
    renderAuctionDetails(auctionItem)

    const bidHistory = await fetchBidHistory(auctionId)
    renderBidHistory(bidHistory)

    const currentHighestBid = auctionItem.highest_bid || auctionItem.start_price
    handleBidForm(auctionItem.item_id, currentHighestBid)
  } catch (error) {
    console.error(error)
    window.location.href = `../../`
  }
}

document.addEventListener("DOMContentLoaded", () => {
  void initAuctionPage()
})
