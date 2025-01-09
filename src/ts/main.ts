// main.ts

import { hasRole, logout } from "./utils/auth"

// Select the menu button
import { getAccessToken } from "./utils/auth.ts"

const button = document.querySelector("#menu") as HTMLButtonElement

// Toggle navbar visibility
const navbar = function () {
  if (button?.getAttribute("aria-expanded") === "true") {
    button?.setAttribute("aria-expanded", "false")
  } else {
    button?.setAttribute("aria-expanded", "true")
  }
}

button?.addEventListener("click", navbar)

// Initialize navigation based on JWT token
document.addEventListener("DOMContentLoaded", () => {
  const loginItem = document.getElementById("login-item")!
  const registerItem = document.getElementById("register-item")!
  const myAccountItem = document.getElementById("my-account-item")!
  const logoutItem = document.getElementById("logout-item")!
  const adminItem = document.getElementById("admin-item")! // Admin menu item

  // Retrieve userId from sessionStorage
  const userId = getAccessToken()

  // console.log("Checking login state. Retrieved userId:", userId)

  if (userId) {
    // console.log("User is logged in. Updating dropdown.")
    loginItem.classList.add("hidden")
    registerItem.classList.add("hidden")
    myAccountItem.classList.remove("hidden")
    logoutItem.classList.remove("hidden")

    // Show Admin menu item if user has 'beheerder' role
    if (hasRole("beheerder")) {
      adminItem.classList.remove("hidden")
    } else {
      adminItem.classList.add("hidden")
    }
  } else {
    // User is not logged in
    loginItem.classList.remove("hidden")
    registerItem.classList.remove("hidden")
    myAccountItem.classList.add("hidden")
    logoutItem.classList.add("hidden")
    adminItem.classList.add("hidden")
  }

  // Attach logout functionality
  const logoutLink = logoutItem.querySelector("a")
  logoutLink?.addEventListener("click", (e) => {
    e.preventDefault()
    logout()
  })
})
