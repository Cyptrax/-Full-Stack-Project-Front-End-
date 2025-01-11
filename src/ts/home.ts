// home.ts

import { getPopularNow, getEndingSoon, getPopularForHire } from "./service"
import { Item, CategoriesResponse, Category } from "./types"
import { handleHeartClick, fetchUserFavorites } from "./favourites.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

const userFavorites: Set<number> = new Set()

// Utility function to create item cards
const createItemCard = (item: Item): HTMLElement => {
  const card = document.createElement("div")
  card.className = "item-card"

  // Heart Icon Container
  const heartContainer = document.createElement("div")
  heartContainer.className = "heart-container"

  const heartIcon = document.createElement("img")
  heartIcon.className = "heart-icon"
  heartIcon.src = userFavorites.has(item.item_id)
    ? "../img/heart_full.png"
    : "../img/heart_empty.png"
  heartIcon.alt = userFavorites.has(item.item_id) ? "Unfavorite" : "Favorite"
  heartIcon.dataset.itemId = item.item_id.toString()

  // Add click event listener to heart icon
  heartIcon.addEventListener("click", (event) => {
    handleHeartClick(event).catch((error) => {
      console.error("Error handling heart click:", error)
    })
  })

  heartContainer.appendChild(heartIcon)
  card.appendChild(heartContainer)

  const img = document.createElement("img")

  // Set the src to item.photo if available, otherwise use placeholder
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

  // Add link for auction items
  if (item.item_type === "auction") {
    const link = document.createElement("a")
    link.href = `../detail/auction/?id=${item.item_id}`
    link.className = "auction-link"
    link.textContent = "View Auction"
    card.appendChild(link)
  }

  return card
}

// Function to render items in a given container
const renderItems = (items: Item[], containerId: string): void => {
  const container = document.getElementById(containerId)
  if (!container) return

  container.innerHTML = "" // Clear existing content

  items.forEach((item) => {
    const card = createItemCard(item)
    container.appendChild(card)
  })
}

// Fetch and render Popular Now
const loadPopularNow = async (): Promise<void> => {
  try {
    const popularNowItems = await getPopularNow()
    renderItems(popularNowItems, "popular-now-items")
  } catch (error) {
    console.error("Error loading Popular Now:", error)
    renderError("Failed to load Popular Now items.", "popular-now-items")
  }
}

// Fetch and render Ending Soon
const loadEndingSoon = async (): Promise<void> => {
  try {
    const endingSoonItems = await getEndingSoon()
    renderItems(endingSoonItems, "ending-soon-items")
  } catch (error) {
    console.error("Error loading Ending Soon:", error)
    renderError("Failed to load Ending Soon items.", "ending-soon-items")
  }
}

// Fetch and render Popular for Hire
const loadPopularForHire = async (): Promise<void> => {
  try {
    const popularForHireItems = await getPopularForHire()
    renderItems(popularForHireItems, "popular-for-hire-items")
  } catch (error) {
    console.error("Error loading Popular for Hire:", error)
    renderError(
      "Failed to load Popular for Hire items.",
      "popular-for-hire-items",
    )
  }
}

// Function to render error messages
const renderError = (message: string, containerId: string): void => {
  const container = document.getElementById(containerId)
  if (!container) return

  container.innerHTML = `<p class="error">${message}</p>`
}

const populateCategoryDropdown = async (): Promise<void> => {
  try {
    const response = await fetch(`${apiUrl}/categories/`)
    if (!response.ok) {
      throw new Error("Failed to fetch categories.")
    }

    const data = (await response.json()) as CategoriesResponse
    const categorySelect = document.getElementById(
      "category-select",
    ) as HTMLSelectElement

    if (categorySelect) {
      data.data.forEach((category: Category) => {
        const option = document.createElement("option")
        option.value = category.name
        option.textContent = category.name
        categorySelect.appendChild(option)
      })
    }
  } catch (error) {
    console.error("Error populating categories:", error)
  }
}

// Function to handle search
const handleSearch = (): void => {
  const searchInput = document.getElementById(
    "search-input",
  ) as HTMLInputElement
  const categorySelect = document.getElementById(
    "category-select",
  ) as HTMLSelectElement

  if (searchInput && categorySelect) {
    const searchTerm = searchInput.value.trim()
    const selectedCategory = categorySelect.value

    const searchParams = new URLSearchParams({
      search: searchTerm,
      category: selectedCategory,
    })

    window.location.href = `/search/?${searchParams.toString()}`
  }
}

// Initialize homepage
const initHomepage = async (): Promise<void> => {
  try {
    await loadPopularNow()
    await loadEndingSoon()
    await loadPopularForHire()
    await populateCategoryDropdown()

    // Check if user is logged in and fetch favorites
    const token = localStorage.getItem("accessToken")
    if (token) {
      const favorites = await fetchUserFavorites()
      favorites.forEach((itemId) => userFavorites.add(itemId))
    }

    // Add event listeners for search
    const searchButton = document.getElementById("search-button")
    const searchInput = document.getElementById(
      "search-input",
    ) as HTMLInputElement

    if (searchButton && searchInput) {
      searchButton.addEventListener("click", handleSearch)

      // Allow pressing Enter to trigger search
      searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          handleSearch()
        }
      })
    }
  } catch (error) {
    console.error("Error initializing homepage:", error)
  }
}

// Run the initializer when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  void initHomepage()
})
