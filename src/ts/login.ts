import { FormValidator } from "./formvalidator.ts"
import { Field, Validator } from "./validator-types.ts"
import { LoginPayload, postLogin } from "./service.ts"

const registerButton = document.getElementById(
  "registreer-button",
) as HTMLButtonElement | null
if (registerButton) {
  registerButton.addEventListener("click", function () {
    window.location.href = "../register/"
  })
}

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

  if (!formValidator.validate()) {
    return
  }

  const formData = new FormData(this)
  const data: LoginPayload = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  }
  // console.log(JSON.stringify(data))
  // console.log(data)
  postLogin(data)
    .then((json) => {
      console.log(json)
      console.log("Succesvol ingelogd")
      loginForm.reset()
      window.location.href = "../index.html"
    })
    .catch((error) => {
      console.error(error)
      formValidator.showSummary(error as Validator[])
    })
})
