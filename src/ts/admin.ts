// admin.ts

import { myFetch } from "./utils/my-fetch.ts"
import { hasRole } from "./utils/auth.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

interface User {
  user_id: number
  username: string
  email: string
}

interface Item {
  item_id: number
  name: string
  description: string | null
  price: number | null
}

document.addEventListener("DOMContentLoaded", () => {
  // Verify if the user has admin privileges
  if (!hasRole("beheerder")) {
    alert("You do not have permission to access this page.")
    window.location.href = "../"
    return
  }

  // Use void to explicitly ignore the Promise
  void loadUsers()
  void loadItems()
})

// Fetch all users
async function loadUsers() {
  try {
    const response = await myFetch(`${apiUrl}/admin/users`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch users.")
    }
    const users: User[] = (await response.json()) as User[]
    populateUsersTable(users)
  } catch (error) {
    console.error("Error loading users:", error)
    alert("Failed to load users.")
  }
}

// Fetch all items
async function loadItems() {
  try {
    const response = await myFetch(`${apiUrl}/admin/items`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch items.")
    }
    const items: Item[] = (await response.json()) as Item[]
    populateItemsTable(items)
  } catch (error) {
    console.error("Error loading items:", error)
    alert("Failed to load items.")
  }
}

// Populate Users Table
function populateUsersTable(users: User[]) {
  const usersTableBody = document.getElementById("users-table-body")!
  usersTableBody.innerHTML = ""

  users.forEach((user) => {
    const row = document.createElement("tr")

    const idCell = document.createElement("td")
    idCell.textContent = user.user_id.toString()

    const usernameCell = document.createElement("td")
    usernameCell.textContent = user.username

    const emailCell = document.createElement("td")
    emailCell.textContent = user.email

    const actionsCell = document.createElement("td")
    actionsCell.className = "actions" // Add class for styling

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.className = "delete-button"
    // Use void to ignore the Promise
    deleteButton.addEventListener("click", () => void deleteUser(user.user_id))
    actionsCell.appendChild(deleteButton)

    row.appendChild(idCell)
    row.appendChild(usernameCell)
    row.appendChild(emailCell)
    row.appendChild(actionsCell)

    usersTableBody.appendChild(row)
  })
}

// Populate Items Table
function populateItemsTable(items: Item[]) {
  const itemsTableBody = document.getElementById("items-table-body")!
  itemsTableBody.innerHTML = ""

  items.forEach((item) => {
    const row = document.createElement("tr")

    const idCell = document.createElement("td")
    idCell.textContent = item.item_id.toString()

    const nameCell = document.createElement("td")
    nameCell.textContent = item.name

    const descriptionCell = document.createElement("td")
    descriptionCell.textContent = item.description || "No description"

    const priceCell = document.createElement("td")
    priceCell.textContent =
      item.price !== null ? `€${item.price.toFixed(2)}` : "N/A"

    const actionsCell = document.createElement("td")
    actionsCell.className = "actions" // Add class for styling

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.className = "delete-button"
    // Use void to ignore the Promise
    deleteButton.addEventListener("click", () => void deleteItem(item.item_id))
    actionsCell.appendChild(deleteButton)

    row.appendChild(idCell)
    row.appendChild(nameCell)
    row.appendChild(descriptionCell)
    row.appendChild(priceCell)
    row.appendChild(actionsCell)

    itemsTableBody.appendChild(row)
  })
}

// Delete User
async function deleteUser(userId: number) {
  if (!confirm(`Are you sure you want to delete user with ID ${userId}?`)) {
    return
  }

  try {
    const response = await myFetch(`${apiUrl}/admin/users/${userId}`, {
      method: "DELETE",
    })
    if (!response.ok) {
      throw new Error("Failed to delete user.")
    }
    alert("User deleted successfully.")
    // Use void to ignore the Promise
    void loadUsers() // Refresh the users table
  } catch (error) {
    console.error("Error deleting user:", error)
    alert("Failed to delete user.")
  }
}

// Delete Item
async function deleteItem(itemId: number) {
  if (!confirm(`Are you sure you want to delete item with ID ${itemId}?`)) {
    return
  }

  try {
    const response = await myFetch(`${apiUrl}/admin/items/${itemId}`, {
      method: "DELETE",
    })
    if (!response.ok) {
      throw new Error("Failed to delete item.")
    }
    alert("Item deleted successfully.")
    // Use void to ignore the Promise
    void loadItems() // Refresh the items table
  } catch (error) {
    console.error("Error deleting item:", error)
    alert("Failed to delete item.")
  }
}
