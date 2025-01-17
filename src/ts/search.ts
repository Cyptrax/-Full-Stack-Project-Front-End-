import { Item, SearchResponse, CategoriesResponse, Category } from "./types"
import { fetchUserFavorites, addFavorite } from "./favourites.ts"
import { userFavorites, addFavoriteToSet } from "./utils/favorites-state.ts"
import { createItemCard } from "./utils/itemCard"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Function to get query parameters from URL
const getQueryParams = (): { search: string; category: string } => {
  const params = new URLSearchParams(window.location.search)
  const search = params.get("search") || ""
  const category = params.get("category") || ""
  return { search, category }
}

// Function to render search results
const renderSearchResults = (items: Item[]): void => {
  const container = document.getElementById("search-results-container")
  const noResults = document.getElementById("no-results-message")

  if (!container || !noResults) return

  container.innerHTML = ""

  if (items.length === 0) {
    noResults.classList.remove("hidden")
  } else {
    noResults.classList.add("hidden")
    items.forEach((item) => {
      const card = createItemCard(item)
      container.appendChild(card)
    })
  }
}

// Function to perform search
const performSearch = async (
  search: string,
  category: string,
): Promise<void> => {
  try {
    const response = await fetch(
      `${apiUrl}/search/?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch search results.")
    }

    const data = (await response.json()) as SearchResponse
    const items: Item[] = data.items
    renderSearchResults(items)
  } catch (error) {
    console.error("Error performing search:", error)
    const container = document.getElementById("search-results-container")
    const noResults = document.getElementById("no-results-message")
    if (container && noResults) {
      container.innerHTML = `<p class="error">Failed to load search results.</p>`
      noResults.classList.add("hidden")
    }
  }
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

      const { category: selectedCategory } = getQueryParams()
      if (selectedCategory) {
        categorySelect.value = selectedCategory
      }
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

// Initialize search page
const initSearchPage = async (): Promise<void> => {
  try {
    const token = localStorage.getItem("accessToken")
    if (token) {
      const favoriteIds = await fetchUserFavorites()
      favoriteIds.forEach((itemId) => userFavorites.add(itemId))
    }

    const { search, category } = getQueryParams()

    const searchButton = document.getElementById("search-button")
    const searchInput = document.getElementById(
      "search-input",
    ) as HTMLInputElement
    const categorySelect = document.getElementById(
      "category-select",
    ) as HTMLSelectElement

    if (searchInput) {
      searchInput.value = search
    }
    if (categorySelect) {
      categorySelect.value = category
    }

    await performSearch(search, category)
    await populateCategoryDropdown()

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
    console.error("Error initializing search page:", error)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  void initSearchPage()
})
