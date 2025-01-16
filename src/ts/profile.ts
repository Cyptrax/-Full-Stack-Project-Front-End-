// profile.ts

import { myFetch } from "./utils/my-fetch.ts"
import { Item } from "./types"
import { fetchUserFavorites } from "./favourites.ts"
import { userFavorites } from "./utils/favorites-state"
import { createItemCard } from "./utils/itemCard"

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
      const card = createItemCard(item, {
        includeDeleteButton: true,
        onDelete: (itemId) => {
          void deleteItem(itemId)
        },
      })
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
    })

    if (response.ok) {
      currentProfileItems = currentProfileItems.filter(
        (item) => item.item_id !== itemId,
      )
      renderYourItems(currentProfileItems)
    } else {
      const errorData = (await response.json()) as { message?: string }
      throw new Error(errorData.message ?? "Failed to delete item.")
    }
  } catch (error) {
    console.error("Error deleting item:", error)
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
      const card = createItemCard(item)
      container.appendChild(card)
    })
  }
}

// Function to render the user's profile
async function renderProfile(): Promise<void> {
  const profileData = await fetchProfile()
  if (!profileData) {
    window.location.href = "../../"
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
        src="${profileData.user.profile_picture || "/images/pfp-placeholder.jpg"}" 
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
