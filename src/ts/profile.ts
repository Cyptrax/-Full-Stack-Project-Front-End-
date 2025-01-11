// profile.ts

import { myFetch } from "./utils/my-fetch.ts"
import { Item } from "./types"
import { handleHeartClick, fetchUserFavorites } from "./favourites.ts"
import { userFavorites } from "./utils/favorites-state"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

interface ProfileData {
  user: {
    username: string
    first_name: string | null
    last_name: string | null
    profile_picture: string | null
    email: string
    city: string | null
  }
  items: Item[]
}

// Fetch the user's profile data
async function fetchProfile(): Promise<ProfileData | null> {
  try {
    const response = await myFetch(`${apiUrl}/users/`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch profile data.")
    }

    const json = (await response.json()) as {
      message: string
      user: ProfileData["user"]
      items: Item[]
    }

    return {
      user: json.user,
      items: json.items.map((item) => ({
        item_id: item.item_id,
        user_id: item.user_id, // Ensure this field is included
        name: item.name,
        description: item.description,
        price: item.price || null,
        photo: item.photo,
        item_type: item.item_type,
        status: item.status, // Ensure this field is included
        created_at: item.created_at, // Ensure this field is included
        end_date: item.end_date,
      })),
    }
  } catch (error) {
    console.error("Error fetching profile data:", error)
    return null
  }
}

// Fetch Item details based on an array of item IDs
async function fetchFavoriteItems(itemIds: number[]): Promise<Item[]> {
  try {
    const favoriteItems = await Promise.all(
      itemIds.map(async (itemId) => {
        try {
          const response = await myFetch(`${apiUrl}/items/${itemId}`, {
            method: "GET",
          })
          if (response.ok) {
            const data = (await response.json()) as {
              message: string
              item: Item
            }
            return data.item
          } else {
            const errorData = (await response.json()) as { message?: string }
            console.warn(
              `Failed to fetch item with ID ${itemId}: ${errorData.message ?? response.statusText}`,
            )
            return null
          }
        } catch (error) {
          console.warn(`Error fetching item with ID ${itemId}:`, error)
          return null
        }
      }),
    )
    return favoriteItems.filter((item): item is Item => item !== null)
  } catch (error) {
    console.error("Error fetching favorite items:", error)
    return []
  }
}

// Create an item card element
function createItemCard(
  item: Item,
  isFavoriteTab: boolean = false,
): HTMLElement {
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

  heartIcon.addEventListener("click", (event) => {
    handleHeartClick(event).catch((error) => {
      console.error("Error handling heart click:", error)
    })
  })

  heartContainer.appendChild(heartIcon)
  card.appendChild(heartContainer)

  // Item Image
  const img = document.createElement("img")
  img.src = item.photo ? item.photo : "../img/placeholder.png"
  img.alt = item.name

  img.onerror = () => {
    if (img.src !== window.location.origin + "../img/placeholder.png") {
      img.src = "/img/placeholder.png"
    }
  }

  // Item Details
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
    price.textContent = `Price: €${item.price}`
  }

  details.appendChild(title)
  details.appendChild(description)
  details.appendChild(price)

  card.appendChild(img)
  card.appendChild(details)

  // Action Buttons
  const actionButtons = document.createElement("div")
  actionButtons.className = "action-buttons"

  if (item.item_type === "auction") {
    const auctionLink = document.createElement("a")
    auctionLink.href = `../detail/auction/?id=${item.item_id}`
    auctionLink.className = "auction-link"
    auctionLink.textContent = "View Auction"
    actionButtons.appendChild(auctionLink)
  }

  if (isFavoriteTab) {
    // Optionally, add more actions specific to favorites
  } else {
    // "Your Items" Tab: Add Delete Button
    const deleteButton = document.createElement("button")
    deleteButton.className = "delete-button"
    deleteButton.textContent = "Delete"
    deleteButton.dataset.itemId = item.item_id.toString()

    deleteButton.addEventListener("click", () => {
      if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
        void deleteItem(item.item_id)
      }
    })

    actionButtons.appendChild(deleteButton)
  }

  card.appendChild(actionButtons)

  return card
}

// Function to render "Your Items" tab
function renderYourItems(items: Item[]): void {
  const container = document.getElementById("your-items-container")
  const noItemsMessage = document.getElementById("no-your-items-message")

  if (!container || !noItemsMessage) return

  container.innerHTML = ""

  if (items.length === 0) {
    noItemsMessage.classList.remove("hidden")
  } else {
    noItemsMessage.classList.add("hidden")
    items.forEach((item) => {
      const card = createItemCard(item)
      container.appendChild(card)
    })
  }
}

// Function to delete an item
async function deleteItem(itemId: number): Promise<void> {
  try {
    const token = localStorage.getItem("accessToken")
    if (!token) {
      window.location.href = "/login/"
      return
    }

    const response = await myFetch(`${apiUrl}/items/${itemId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })

    if (response.ok) {
      // Refresh the "Your Items" list
      renderYourItems(currentProfileItems)
    } else {
      const errorData = (await response.json()) as { message?: string }
      throw new Error(errorData.message ?? "Failed to delete item.")
    }
  } catch (error) {
    console.error("Error deleting item:", error)
    alert((error as Error).message)
  }
}

// Maintain a reference to current profile items
let currentProfileItems: Item[] = []

// Function to render "Favorites" tab
async function renderFavorites(): Promise<void> {
  const container = document.getElementById("favorites-container")
  const noFavoritesMessage = document.getElementById("no-favorites-message")

  if (!container || !noFavoritesMessage) return

  container.innerHTML = ""

  if (userFavorites.size === 0) {
    noFavoritesMessage.classList.remove("hidden")
  } else {
    noFavoritesMessage.classList.add("hidden")
    const favoriteIds = Array.from(userFavorites)
    const favoriteItems = await fetchFavoriteItems(favoriteIds)
    if (favoriteItems.length === 0) {
      noFavoritesMessage.classList.remove("hidden")
      return
    }
    favoriteItems.forEach((item) => {
      const card = createItemCard(item, true)
      container.appendChild(card)
    })
  }
}

// Function to render the user's profile
async function renderProfile(): Promise<void> {
  const profileData = await fetchProfile()
  if (!profileData) {
    alert("Error loading profile. Please try again later.")
    return
  }

  currentProfileItems = profileData.items

  // Get the existing user-profile section
  const profileSection = document.getElementById("user-profile")
  if (!profileSection) {
    console.error("Profile section not found in HTML.")
    return
  }

  // Populate the user-profile section
  profileSection.innerHTML = `
    <div class="profile-header">
      <img 
        src="${profileData.user.profile_picture || "../img/placeholder.png"}" 
        alt="Profile picture" 
        class="profile-picture"
      />
      <div class="profile-info">
        <h1>${profileData.user.username}</h1>
        <p>${profileData.user.first_name ? `${profileData.user.first_name} ${profileData.user.last_name || ""}` : ""}</p>
        <p>${profileData.user.city || ""}</p>
      </div>
    </div>
  `

  // Render "Your Items" Tab
  renderYourItems(profileData.items)
}

// Function to set up tab functionality
function setupTabs(): void {
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabContents = document.querySelectorAll(".tab-content")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      // Hide all tab contents
      tabContents.forEach((content) => content.classList.add("hidden"))
      // Add active class to the clicked button
      button.classList.add("active")
      // Show the corresponding tab content
      const targetTab = button.getAttribute("data-tab")
      if (targetTab) {
        const content = document.getElementById(targetTab)
        if (content) {
          content.classList.remove("hidden")
          content.classList.add("active")
          if (targetTab === "favorites") {
            void renderFavorites()
          }
        }
      }
    })
  })
}

// Initialization function for the profile page
async function initProfilePage(): Promise<void> {
  try {
    const token = localStorage.getItem("accessToken")
    if (token) {
      const favoriteIds = await fetchUserFavorites()
      favoriteIds.forEach((itemId) => userFavorites.add(itemId))
    }

    await renderProfile()
    setupTabs()

    // Initial render for the default active tab ("Your Items")
  } catch (error) {
    console.error("Error initializing profile page:", error)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  void initProfilePage()
})
