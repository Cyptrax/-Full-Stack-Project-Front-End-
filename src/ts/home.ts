import { getPopularNow, getEndingSoon, getPopularForHire } from "./service"
import { Item, CategoriesResponse, Category } from "./types"
import { fetchUserFavorites, addFavorite } from "./favourites.ts"
import { userFavorites, addFavoriteToSet } from "./utils/favorites-state"
import { createItemCard } from "./utils/itemCard"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Function to render items in a given container
const renderItems = (items: Item[], containerId: string): void => {
  const container = document.getElementById(containerId)
  if (!container) return

  container.innerHTML = ""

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

// Function to populate category dropdown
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

// Function to perform pending favorite action
const performPendingFavorite = async (): Promise<void> => {
  const pendingFavoriteId = sessionStorage.getItem("pending_favorite_id")
  if (pendingFavoriteId) {
    const itemId = parseInt(pendingFavoriteId, 10)
    if (!isNaN(itemId)) {
      await addFavorite(itemId)
      addFavoriteToSet(itemId)

      const heartIcon = document.querySelector(
        `img[data-item-id="${itemId}"]`,
      ) as HTMLImageElement
      if (heartIcon) {
        heartIcon.src = "/images/heart_full.png"
        heartIcon.alt = "Unfavorite"
      }

      sessionStorage.removeItem("pending_favorite_id")
    }
  }
}

// Initialize homepage
const initHomepage = async (): Promise<void> => {
  try {
    const token = localStorage.getItem("accessToken")
    if (token) {
      const favoriteIds = await fetchUserFavorites()
      favoriteIds.forEach((itemId) => userFavorites.add(itemId))
    }

    await loadPopularNow()
    await loadEndingSoon()
    await loadPopularForHire()
    await populateCategoryDropdown()

    const searchButton = document.getElementById("search-button")
    const searchInput = document.getElementById(
      "search-input",
    ) as HTMLInputElement

    if (searchButton && searchInput) {
      searchButton.addEventListener("click", handleSearch)

      searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          handleSearch()
        }
      })
    }

    // **Perform Pending Favorite Action if Exists**
    await performPendingFavorite()
  } catch (error) {
    console.error("Error initializing homepage:", error)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  void initHomepage()
})
