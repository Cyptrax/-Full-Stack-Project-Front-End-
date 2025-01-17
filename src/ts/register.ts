import { FormValidator } from "./formvalidator.ts"
import { Field, Validator } from "./validator-types.ts"
import { postRegister, LoginPayload } from "./service.ts"
import { login } from "./utils/auth.ts" // Import the login function

// Utility function to get query parameters
const getQueryParam = (param: string): string | null => {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(param)
}

const registerForm = document.getElementById("register-form") as HTMLFormElement

if (!registerForm) {
  throw new Error("Cannot find register form")
}

const formValidator = new FormValidator(registerForm)

formValidator.addValidator({
  name: "username",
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
  message: "Invalid username",
})

formValidator.addValidator({
  name: "naam",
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
  message: "Invalid name",
})

formValidator.addValidator({
  name: "achternaam",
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
  message: "Invalid surname",
})

formValidator.addValidator({
  name: "geboorte",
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
  message: "Invalid date of birth",
})

formValidator.addValidator({
  name: "city",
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
  message: "Invalid city",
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
  name: "password-repeat",
  method: (field: Field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      const password = document.getElementById("password") as HTMLInputElement
      return field.value === password.value
    }
    return false
  },
  message: "Passwords do not match",
})

registerForm.addEventListener("submit", function (e: SubmitEvent) {
  e.preventDefault()

  if (!formValidator.validate()) {
    return
  }

  const formData = new FormData(this)
  const data = {
    username: formData.get("username") as string,
    naam: formData.get("naam") as string,
    achternaam: formData.get("achternaam") as string,
    geboorte: formData.get("geboorte") as unknown as Date,
    city: formData.get("city") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  }

  postRegister(data)
    .then((json) => {
      console.log(json)
      console.log("Succesvol geregistreerd")

      // Automatically log in the user after registration
      const loginData: LoginPayload = {
        email: data.email,
        password: data.password,
      }

      return login(loginData)
    })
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

      registerForm.reset()
    })
    .catch((error) => {
      console.error(error)
      formValidator.showSummary(error as Validator[])
    })
})
