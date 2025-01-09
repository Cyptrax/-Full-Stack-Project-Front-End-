import { FormValidator } from "../formvalidator.ts"

const transactionform = document.querySelector(
  "#transaction-form",
) as HTMLFormElement
const credit_card_div = document.getElementById(
  "credit_card_div",
) as HTMLDivElement
const paypal_div = document.getElementById("paypal_div") as HTMLDivElement
const radioButtons = document.querySelectorAll('input[name="payment"]')

if (!transactionform) {
  throw new Error("Cannot find transaction form")
}

if (!localStorage.getItem("accessToken")) {
  window.location.href = "../"
}

const formValidator = new FormValidator(transactionform)

paypal_div.style.display = "none"
credit_card_div.style.display = "none"

formValidator.addValidator({
  name: "city",
  method: (field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      return field.value.trim().length > 0
    }
    return false
  },
  message: "Invalid amount",
})

formValidator.addValidator({
  name: "address",
  method: (field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      return field.value.trim().length > 0
    }
    return false
  },
  message: "Invalid amount",
})

formValidator.addValidator({
  name: "nummer",
  method: (field) => {
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ) {
      return field.value.trim().length > 0
    }
    return false
  },
  message: "Invalid amount",
})

radioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    if ((radio as HTMLInputElement).value === "paypal") {
      credit_card_div.style.display = "none"
      paypal_div.style.display = "block"
    } else {
      credit_card_div.style.display = "block"
      paypal_div.style.display = "none"
    }
  })
})
