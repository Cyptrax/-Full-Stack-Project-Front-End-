// admin.ts

import { getAccessToken, hasRole } from "./utils/auth.ts"
import { myFetch } from "./utils/my-fetch.ts"
import { User, Item } from "./types.ts"

// Check if the user has 'beheerder' role
if (!hasRole("beheerder")) {
  // Redirect non-admin users to homepage or show an error
  alert("Access denied. Admins only.")
  window.location.href = "../index.html"
}

// Define response interfaces
interface UsersResponse {
  data: User[]
}

interface ItemsResponse {
  data: Item[]
}

// Fetch and display users
const fetchUsers = async (): Promise<void> => {
  try {
    const response = await myFetch("/api/admin/users", {
      headers: {
        Authorization: `Bearer ${getAccessToken().accessToken}`,
      },
    })
    if (!response.ok) throw new Error("Failed to fetch users.")
    const data: UsersResponse = await response.json()
    renderUsers(data.data)
  } catch (error) {
    console.error(error)
    alert("Error fetching users.")
  }
}

// Fetch and display items
const fetchItems = async (): Promise<void> => {
  try {
    const response = await myFetch("/api/admin/items", {
      headers: {
        Authorization: `Bearer ${getAccessToken().accessToken}`,
      },
    })
    if (!response.ok) throw new Error("Failed to fetch items.")
    const data: ItemsResponse = await response.json()
    renderItems(data.data)
  } catch (error) {
    console.error(error)
    alert("Error fetching items.")
  }
}

// Render users in the DOM
const renderUsers = (users: User[]): void => {
  const container = document.getElementById("users-container")!
  container.innerHTML = ""

  // Get current user ID from JWT
  const currentUserId = getCurrentUserId()

  users.forEach((user) => {
    const card = document.createElement("div")
    card.className = "user-card"

    const username = document.createElement("h3")
    username.textContent = user.username

    const email = document.createElement("p")
    email.textContent = `Email: ${user.email}`

    const accountType = document.createElement("p")
    accountType.textContent = `Account Type: ${user["account-type"]}`

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.className = "delete-button"

    // Disable delete button for current user
    if (user.user_id === currentUserId) {
      deleteButton.disabled = true
      deleteButton.title = "You cannot delete yourself."
    } else {
      deleteButton.addEventListener("click", () => {
        // Use void to indicate that the promise is intentionally not awaited
        void deleteUser(user.user_id)
      })
    }

    card.appendChild(username)
    card.appendChild(email)
    card.appendChild(accountType)
    card.appendChild(deleteButton)

    container.appendChild(card)
  })
}

// Render items in the DOM
const renderItems = (items: Item[]): void => {
  const container = document.getElementById("items-container")!
  container.innerHTML = ""

  items.forEach((item) => {
    const card = document.createElement("div")
    card.className = "item-card"

    const name = document.createElement("h3")
    name.textContent = item.name

    const description = document.createElement("p")
    description.textContent = item.description || "No description."

    const price = document.createElement("p")
    price.textContent =
      item.price !== null
        ? `Price: €${item.price.toFixed(2)}`
        : "Price not set."

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.className = "delete-button"
    deleteButton.addEventListener("click", () => {
      void deleteItem(item.item_id)
    })

    card.appendChild(name)
    card.appendChild(description)
    card.appendChild(price)
    card.appendChild(deleteButton)

    container.appendChild(card)
  })
}

// Delete a user
const deleteUser = async (userId: number): Promise<void> => {
  if (!confirm("Are you sure you want to delete this user?")) return

  try {
    const response = await myFetch(`/api/admin/users/${userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getAccessToken().accessToken}`,
        "Content-Type": "application/json",
      },
    })
    if (!response.ok) throw new Error("Failed to delete user.")
    alert("User deleted successfully.")
    await fetchUsers()
  } catch (error) {
    console.error(error)
    alert("Error deleting user.")
  }
}

// Delete an item
const deleteItem = async (itemId: number): Promise<void> => {
  if (!confirm("Are you sure you want to delete this item?")) return

  try {
    const response = await myFetch(`/api/admin/items/${itemId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getAccessToken().accessToken}`,
        "Content-Type": "application/json",
      },
    })
    if (!response.ok) throw new Error("Failed to delete item.")
    alert("Item deleted successfully.")
    await fetchItems()
  } catch (error) {
    console.error(error)
    alert("Error deleting item.")
  }
}

// Get current user ID from JWT
interface JWTPayload {
  sub: number
  roles?: string[]
  // Add other fields as necessary
}

const getCurrentUserId = (): number => {
  const token = getAccessToken().accessToken
  const payloadBase64 = token.split(".")[1]
  if (!payloadBase64) {
    throw new Error("Invalid JWT token structure.")
  }

  try {
    const payloadJson = atob(payloadBase64)
    const payload: JWTPayload = JSON.parse(payloadJson)
    if (typeof payload.sub !== "number") {
      throw new Error("Invalid sub claim in JWT token.")
    }
    return payload.sub
  } catch (error) {
    console.error("Error parsing JWT token:", error)
    throw new Error("Failed to parse JWT token.")
  }
}

// Initialize the admin dashboard
const initAdminDashboard = async (): Promise<void> => {
  await fetchUsers()
  await fetchItems()
}

document.addEventListener("DOMContentLoaded", () => {
  void initAdminDashboard()
})
