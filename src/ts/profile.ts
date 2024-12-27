// profile.ts
import { getUsername } from "./service"

document.addEventListener("DOMContentLoaded", () => {
  const welcomeMessage = document.getElementById("welcome-message")
  const username = getUsername()
  if (welcomeMessage) {
    welcomeMessage.textContent = username
      ? "Welcome, ${username}"
      : "Welcome,·Guest"
  }
})
