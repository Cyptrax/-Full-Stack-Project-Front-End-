// login.ts

import { FormValidator } from "./formvalidator.ts"
import { Field } from "./validator-types.ts"
import { LoginPayload } from "./service.ts"
import { login } from "./utils/auth.ts"

// Utility function to get query parameters
const getQueryParam = (param: string): string | null => {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(param)
}

const registerButton = document.getElementById(
  "registreer-button",
) as HTMLButtonElement | null

if (registerButton) {
  registerButton.addEventListener("click", function () {
    window.location.href = "../register/"
  })
}

console.log("test")

// Check if the user is already logged in
if (localStorage.getItem("accessToken")) {
  const redirectParam = getQueryParam("redirect")
  const redirectUrl = redirectParam ? decodeURIComponent(redirectParam) : null

  if (redirectUrl) {
    // Validate the redirect URL to prevent open redirects
    // Ensure it starts with '/' and doesn't contain protocol (e.g., 'http://')
    const isValidRedirect =
      redirectUrl.startsWith("/") && !redirectUrl.startsWith("//")

    if (isValidRedirect) {
      window.location.href = redirectUrl
    } else {
      window.location.href = "../" // Fallback to homepage if validation fails
    }
  } else {
    window.location.href = "../"
  }
}

console.log("test")

const loginForm = document.querySelector("#login-form") as HTMLFormElement
const apiUrl = String(import.meta.env.VITE_API_BASE_URL)
console.log(apiUrl)

if (!loginForm) {
  throw new Error("Cannot find login form")
}

const formValidator = new FormValidator(loginForm)

formValidator.addValidator({
  name: "password",
  method: (field: Field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      return field.value.trim().length > 0
    }
    return false
  },
  message: "Invalid password",
})

formValidator.addValidator({
  name: "email",
  method: (field: Field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      return !!field.value
        .trim()
        .match(
          /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
        )
    }
    return false
  },
  message: "Invalid email",
})

loginForm.addEventListener("submit", function (e: SubmitEvent) {
  e.preventDefault()
  // const formData2 = new FormData(this)
  const formData = new FormData(this)
  const data: LoginPayload = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  }
  if (!formValidator.validate()) {
    return
  }

  login(data)
    .then(() => {
      // After successful login, determine where to redirect
      const redirectParam = getQueryParam("redirect")
      const redirectUrl = redirectParam
        ? decodeURIComponent(redirectParam)
        : null

      if (redirectUrl) {
        // Validate the redirect URL to prevent open redirects
        // Ensure it starts with '/' and doesn't contain protocol (e.g., 'http://')
        const isValidRedirect =
          redirectUrl.startsWith("/") && !redirectUrl.startsWith("//")

        if (isValidRedirect) {
          window.location.href = redirectUrl
        } else {
          window.location.href = "../" // Fallback to homepage if validation fails
        }
      } else {
        window.location.href = "../"
      }

      loginForm.reset()
    })
    .catch((error) => {
      // Handle login errors
      // Assuming `error` is a string message
      // If `error` is an array of validators, adjust accordingly
      // Example:
      // formValidator.showSummary(error as Validator[])

      // For simplicity, let's display the error message in a summary element
      const errorSummary = document.getElementById(
        "error-summary",
      ) as HTMLElement
      if (errorSummary) {
        errorSummary.textContent =
          error instanceof Error ? error.message : String(error)
        errorSummary.classList.remove("hidden")
      }
    })

  // Existing commented-out code remains unchanged
})
