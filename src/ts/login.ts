// login.ts

import { FormValidator } from "./formvalidator.ts"
import { Field, Validator } from "./validator-types.ts"
import { LoginPayload } from "./service.ts"
import { login } from "./utils/auth.ts"

const registerButton = document.getElementById(
  "registreer-button",
) as HTMLButtonElement | null
if (registerButton) {
  registerButton.addEventListener("click", function () {
    window.location.href = "../register/"
  })
}

console.log("test")

if (localStorage.getItem("accessToken")) {
  window.location.href = "../"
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
      location.assign("../")
      loginForm.reset()
    })
    .catch((error) => {
      // console.error(error)
      formValidator.showSummary(error as Validator[])
    })

  // postLogin(data)
  //   .then((userId) => {
  //     // userId is the string returned from your backend (jsonResponse.data)
  //     console.log("Succesvol ingelogd, userId:", userId)
  //
  //     // Store the userId in sessionStorage
  //     sessionStorage.setItem("userId", userId)
  //
  //     // Reset form and redirect
  //     loginForm.reset()
  //     window.location.href = "../index.html"
  //   })
  //   .catch((error) => {
  //     console.error(error)
  //     formValidator.showSummary(error as Validator[])
  //   })
})
