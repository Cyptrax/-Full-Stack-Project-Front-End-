// src/ts/profile.ts

import { verifyAccessToken } from "./utils/auth.ts"
import { Item, ApiResponse, ErrorResponse } from "./types"
import { myFetch } from "./utils/my-fetch.ts"
import { isError } from "./type-guards.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Utility function to create item cards (similar to home.ts)
const createItemCard = (item: Item): HTMLElement => {
  const card = document.createElement("div")
  card.className = "item-card"

  const img = document.createElement("img")
  img.src = item.photo ? item.photo : "../img/placeholder.png"
  img.alt = item.name

  img.onerror = () => {
    if (img.src !== window.location.origin + "../img/placeholder.png") {
      img.src = "/img/placeholder.png"
    }
  }

  const details = document.createElement("div")
  details.className = "item-details"

  const title = document.createElement("h3")
  title.textContent = item.name

  const description = document.createElement("p")
  description.textContent = item.description || "No description available."

  const price = document.createElement("p")
  if (item.item_type === "auction" && item.end_date) {
    price.className = "end-date"
    const endDate = new Date(item.end_date)
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
    price.textContent = `Ends on: ${endDate.toLocaleDateString(undefined, options)}`
  } else if (item.item_type === "rental" && item.price) {
    price.className = "price"
    price.textContent = `Price: €${item.price.toFixed(2)}/day`
  } else if (item.price !== null) {
    price.className = "price"
    price.textContent = `Price: €${item.price.toFixed(2)}`
  }

  details.appendChild(title)
  details.appendChild(description)
  details.appendChild(price)

  card.appendChild(img)
  card.appendChild(details)

  return card
}

// Function to render items in the profile
const renderUserItems = (items: Item[]): void => {
  const container = document.getElementById("user-items-container")
  const noItemsMessage = document.getElementById("no-items-message")

  if (!container || !noItemsMessage) return

  container.innerHTML = ""

  if (items.length === 0) {
    noItemsMessage.classList.remove("hidden")
    return
  } else {
    noItemsMessage.classList.add("hidden")
  }

  items.forEach((item) => {
    const card = createItemCard(item)
    container.appendChild(card)
  })
}

// Function to fetch user items
const loadUserItems = async () => {
  try {
    const decoded = verifyAccessToken()
    if (!decoded) {
      throw new Error("Invalid token")
    }

    const userId = decoded.sub // Assuming 'sub' contains the user ID

    const response = await myFetch(`${apiUrl}/api/users/${userId}`, {
      method: "GET",
    })

    if (!response.ok) {
      const errorBody: ErrorResponse = (await response.json()) as ErrorResponse
      throw new Error(errorBody.message || "Failed to fetch user items")
    }

    const data: ApiResponse<Item[]> = (await response.json()) as ApiResponse<
      Item[]
    >
    const items: Item[] = data.data
    renderUserItems(items)
  } catch (error) {
    console.error("Error loading user items:", error)
    if (isError(error)) {
      alert(`Failed to load your items: ${error.message}`)
    } else {
      alert("An unknown error occurred while loading your items.")
    }
    const container = document.getElementById("user-items-container")
    if (container) {
      container.innerHTML = `<p class="error">Failed to load your items.</p>`
    }
  }
}

// Initialize profile page
const initProfile = async () => {
  try {
    await loadUserItems()
  } catch (error) {
    console.error("Error initializing profile:", error)
  }
}

// Run initializer when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  void initProfile()
})
