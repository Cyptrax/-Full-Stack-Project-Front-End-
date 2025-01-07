const button = document.querySelector("#menu") as HTMLButtonElement

const navbar = function () {
  if (button?.getAttribute("aria-expanded") === "true") {
    button?.setAttribute("aria-expanded", "false")
  } else {
    button?.setAttribute("aria-expanded", "true")
  }
}

button?.addEventListener("click", navbar)

document.addEventListener("DOMContentLoaded", () => {
  const loginItem = document.getElementById("login-item")!
  const registerItem = document.getElementById("register-item")!
  const myAccountItem = document.getElementById("my-account-item")!
  const logoutItem = document.getElementById("logout-item")!

  // Retrieve userId from sessionStorage
  const userId = sessionStorage.getItem("userId")

  // console.log("Checking login state. Retrieved userId:", userId)

  if (userId) {
    // console.log("User is logged in. Updating dropdown.")
    loginItem.classList.add("hidden")
    registerItem.classList.add("hidden")
    myAccountItem.classList.remove("hidden")
    logoutItem.classList.remove("hidden")
  } else {
    // console.log("No userId found. Showing login/register options.")
    loginItem.classList.remove("hidden")
    registerItem.classList.remove("hidden")
    myAccountItem.classList.add("hidden")
    logoutItem.classList.add("hidden")
  }

  // Logout functionality
  logoutItem.addEventListener("click", (e) => {
    e.preventDefault()
    sessionStorage.removeItem("userId")
    // console.log("User logged out. Reloading.")
    window.location.reload()
  })
})
