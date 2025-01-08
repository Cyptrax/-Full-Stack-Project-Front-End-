// src/ts/admin.ts

import { hasRole } from "./utils/auth.ts"
import { Item, User, ApiResponse, ErrorResponse } from "./types"
import { myFetch } from "./utils/my-fetch.ts"
import { isError } from "./utils/type-guards.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// Utility function to create user cards
const createUserCard = (user: User): HTMLElement => {
  const card = document.createElement("div")
  card.className = "user-card"

  const info = document.createElement("div")
  info.className = "user-info"

  const username = document.createElement("h3")
  username.textContent = user.username

  const email = document.createElement("p")
  email.textContent = `Email: ${user.email}`

  const role = document.createElement("p")
  role.textContent = `Role: ${user["account-type"]}`

  info.appendChild(username)
  info.appendChild(email)
  info.appendChild(role)

  const deleteButton = document.createElement("button")
  deleteButton.className = "delete-button"
  deleteButton.textContent = "Delete"
  deleteButton.addEventListener("click", () => {
    if (confirm(`Are you sure you want to delete user "${user.username}"?`)) {
      void deleteUser(user.user_id)
    }
  })

  card.appendChild(info)
  card.appendChild(deleteButton)

  return card
}

// Utility function to create item cards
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

  const deleteButton = document.createElement("button")
  deleteButton.className = "delete-button"
  deleteButton.textContent = "Delete"
  deleteButton.addEventListener("click", () => {
    if (confirm(`Are you sure you want to delete item "${item.name}"?`)) {
      void deleteItem(item.item_id)
    }
  })

  card.appendChild(img)
  card.appendChild(details)
  card.appendChild(deleteButton)

  return card
}

// Function to render all users
const renderUsers = (users: User[]): void => {
  const container = document.getElementById("users-container")
  if (!container) return

  container.innerHTML = ""

  users.forEach((user) => {
    const card = createUserCard(user)
    container.appendChild(card)
  })
}

// Function to render all items
const renderItems = (items: Item[]): void => {
  const container = document.getElementById("items-container")
  if (!container) return

  container.innerHTML = ""

  items.forEach((item) => {
    const card = createItemCard(item)
    container.appendChild(card)
  })
}

// Function to fetch all users
const loadAllUsers = async () => {
  try {
    const response = await myFetch(`${apiUrl}/admin/users`, {
      method: "GET",
    })

    if (!response.ok) {
      const errorBody: ErrorResponse = (await response.json()) as ErrorResponse
      throw new Error(errorBody.message || "Failed to fetch users")
    }

    const data: ApiResponse<User[]> = (await response.json()) as ApiResponse<
      User[]
    >
    const users: User[] = data.data
    renderUsers(users)
  } catch (error) {
    console.error("Error loading users:", error)
    const container = document.getElementById("users-container")
    if (container) {
      container.innerHTML = `<p class="error">Failed to load users.</p>`
    }
  }
}

// Function to fetch all items
const loadAllItems = async () => {
  try {
    const response = await myFetch(`${apiUrl}/admin/items`, {
      method: "GET",
    })

    if (!response.ok) {
      const errorBody: ErrorResponse = (await response.json()) as ErrorResponse
      throw new Error(errorBody.message || "Failed to fetch items")
    }

    const data: ApiResponse<Item[]> = (await response.json()) as ApiResponse<
      Item[]
    >
    const items: Item[] = data.data
    renderItems(items)
  } catch (error) {
    console.error("Error loading items:", error)
    const container = document.getElementById("items-container")
    if (container) {
      container.innerHTML = `<p class="error">Failed to load items.</p>`
    }
  }
}

// Function to delete a user
const deleteUser = async (userId: number) => {
  try {
    const response = await myFetch(`${apiUrl}/admin/users/${userId}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      const errorBody: ErrorResponse = (await response.json()) as ErrorResponse
      throw new Error(errorBody.message || "Failed to delete user")
    }

    // Reload users after deletion
    await loadAllUsers()
  } catch (error) {
    console.error("Error deleting user:", error)
    if (isError(error)) {
      alert(`Failed to delete user: ${error.message}`)
    } else {
      alert("An unknown error occurred while deleting the user.")
    }
  }
}

// Function to delete an item
const deleteItem = async (itemId: number) => {
  try {
    const response = await myFetch(`${apiUrl}/admin/items/${itemId}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      const errorBody: ErrorResponse = (await response.json()) as ErrorResponse
      throw new Error(errorBody.message || "Failed to delete item")
    }

    // Reload items after deletion
    await loadAllItems()
  } catch (error) {
    console.error("Error deleting item:", error)
    if (isError(error)) {
      alert(`Failed to delete item: ${error.message}`)
    } else {
      alert("An unknown error occurred while deleting the item.")
    }
  }
}

// Initialize admin page
const initAdmin = async () => {
  try {
    // Check if user is admin using hasRole
    if (!hasRole("beheerder")) {
      alert("Access denied. Admins only.")
      window.location.href = "../"
      return
    }

    await Promise.all([loadAllUsers(), loadAllItems()])
  } catch (error) {
    console.error("Error initializing admin page:", error)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  void initAdmin()
})
