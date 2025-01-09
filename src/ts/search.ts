// search.ts

import { Item, SearchResponse, CategoriesResponse } from "./types"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Function to get query parameters from URL
const getQueryParams = (): { search: string; category: string } => {
  const params = new URLSearchParams(window.location.search)
  const search = params.get("search") || ""
  const category = params.get("category") || ""
  return { search, category }
}

// Function to create item cards (similar to home.ts)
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

// Function to render search results
const renderSearchResults = (items: Item[]): void => {
  const container = document.getElementById("search-results-container")
  const noResults = document.getElementById("no-results-message")

  if (!container || !noResults) return

  container.innerHTML = "" // Clear existing content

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
    const categories: string[] = data.categories
    const categorySelect = document.getElementById(
      "category-select",
    ) as HTMLSelectElement

    if (categorySelect) {
      categories.forEach((category) => {
        const option = document.createElement("option")
        option.value = category
        option.textContent = category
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
      category: selectedCategory, // Changed to 'category'
    })

    window.location.href = `/search/?${searchParams.toString()}`
  }
}

// Initialize search page
const initSearchPage = async () => {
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
}

// Run the initializer when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  void initSearchPage()
})
