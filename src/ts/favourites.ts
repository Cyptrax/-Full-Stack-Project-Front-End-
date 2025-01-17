// favourites.ts

import { Item, FavoritesResponse, ErrorResponse } from "./types"
import { myFetch } from "./utils/my-fetch"
import {
  userFavorites,
  addFavoriteToSet,
  removeFavoriteFromSet,
} from "./utils/favorites-state"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// **Fetch User's Favorites**
export const fetchUserFavorites = async (): Promise<number[]> => {
  try {
    const response = await myFetch(`${apiUrl}/favorites/`, {
      method: "GET",
    })

    if (!response.ok) {
      // **Type Assertion for ErrorResponse**
      const errorData = (await response.json()) as ErrorResponse
      throw new Error(errorData.message || "Failed to fetch favorites.")
    }

    // **Type Assertion for FavoritesResponse**
    const data = (await response.json()) as FavoritesResponse
    const favorites: Item[] = data.favorites
    return favorites.map((item) => item.item_id)
  } catch (error) {
    console.error("Error fetching user favorites:", error)
    return []
  }
}

// **Add an Item to Favorites**
export const addFavorite = async (itemId: number): Promise<void> => {
  try {
    const response = await myFetch(`${apiUrl}/favorites/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ item_id: itemId }),
    })

    if (!response.ok) {
      // **Type Assertion for ErrorResponse**
      const errorData = (await response.json()) as ErrorResponse
      throw new Error(errorData.message || "Failed to add favorite.")
    }

    // Update the shared favorites set
    addFavoriteToSet(itemId)
  } catch (error) {
    console.error("Error adding favorite:", error)
    throw error
  }
}

// **Remove an Item from Favorites**
export const removeFavorite = async (itemId: number): Promise<void> => {
  try {
    const response = await myFetch(`${apiUrl}/favorites/`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ item_id: itemId }),
    })

    if (!response.ok) {
      // **Type Assertion for ErrorResponse**
      const errorData = (await response.json()) as ErrorResponse
      throw new Error(errorData.message || "Failed to remove favorite.")
    }

    // Update the shared favorites set
    removeFavoriteFromSet(itemId)
  } catch (error) {
    console.error("Error removing favorite:", error)
    throw error
  }
}

// **Handle Heart Icon Click**
export const handleHeartClick = async (event: Event): Promise<void> => {
  const heartIcon = event.currentTarget as HTMLImageElement
  const itemId = parseInt(heartIcon.dataset.itemId || "0", 10)

  if (isNaN(itemId) || itemId <= 0) {
    console.error("Invalid item ID for favorite action.")
    return
  }

  // **Check if User is Logged In**
  const token = localStorage.getItem("accessToken")
  if (!token) {
    // **Store the Intended Favorite Action in Session Storage**
    sessionStorage.setItem("pending_favorite_id", itemId.toString())

    // **Redirect to Login Page with Redirect Parameter**
    const currentPath =
      window.location.pathname + window.location.search + window.location.hash
    window.location.href = `/login/?redirect=${encodeURIComponent(currentPath)}`
    return
  }

  try {
    if (userFavorites.has(itemId)) {
      // **Remove from Favorites**
      await removeFavorite(itemId)
      heartIcon.src = "/images/heart_empty.png"
      heartIcon.alt = "Favorite"
      removeFavoriteFromSet(itemId)
    } else {
      // **Add to Favorites**
      await addFavorite(itemId)
      heartIcon.src = "/images/heart_full.png"
      heartIcon.alt = "Unfavorite"
      addFavoriteToSet(itemId)
    }
  } catch (error) {
    alert((error as Error).message)
  }
}
