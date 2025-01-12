// main.ts

import { hasRole, logout } from "./utils/auth"

// Select the menu button
import { getAccessToken } from "./utils/auth.ts"

// const button = document.querySelector("#menu") as HTMLButtonElement
//
// const navbar = function () {
//   if (button?.getAttribute("aria-expanded") === "true") {
//     button?.setAttribute("aria-expanded", "false")
//   } else {
//     button?.setAttribute("aria-expanded", "true")
//   }
// }
//
// button?.addEventListener("click", navbar)

// Initialize navigation based on JWT token
document.addEventListener("DOMContentLoaded", () => {
  const loginItem = document.getElementById("login-item")!
  const registerItem = document.getElementById("register-item")!
  const myAccountItem = document.getElementById("my-account-item")!
  const logoutItem = document.getElementById("logout-item")!
  const button = document.querySelector(".button-none")
  const dropdown = document.querySelector(".dropdown-menu")
  const login = document.getElementById("login")
  const account = document.getElementById("account")

  button?.addEventListener("click", () => {
    if (dropdown?.classList.contains("hidden")) {
      dropdown?.classList.remove("hidden")
      dropdown?.classList.add("block")
    } else {
      dropdown?.classList.add("hidden")
      dropdown?.classList.remove("block")
    }
  })

  document.addEventListener("click", (event) => {
    if (
      !button?.contains(event.target as Node) &&
      !dropdown?.contains(event.target as Node)
    ) {
      dropdown?.classList.add("hidden")
      dropdown?.classList.remove("block")
    }
  })

  // Retrieve userId from sessionStorage
  const userId = getAccessToken()

  // console.log("Checking login state. Retrieved userId:", userId)

  if (userId) {
    // console.log("User is logged in. Updating dropdown.")
    loginItem.classList.add("hidden")
    registerItem.classList.add("hidden")
    myAccountItem.classList.remove("hidden")
    logoutItem.classList.remove("hidden")
    account?.classList.remove("hidden")
    login?.classList.add("hidden")
  } else {
    // User is not logged in
    loginItem.classList.remove("hidden")
    registerItem.classList.remove("hidden")
    myAccountItem.classList.add("hidden")
    logoutItem.classList.add("hidden")
    login?.classList.remove("hidden")
    account?.classList.add("hidden")
  }

  // Attach logout functionality
  const logoutLink = logoutItem.querySelector("a")
  logoutLink?.addEventListener("click", (e) => {
    e.preventDefault()
    logout()
  })

  const adminItem = document.getElementById("admin-item")!
  if (hasRole("beheerder")) {
    adminItem.classList.remove("hidden")
  } else {
    adminItem.classList.add("hidden")
  }
  // adminItem.classList.add("hidden")
})
