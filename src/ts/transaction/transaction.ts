import { FormValidator } from "../formvalidator.ts"
import {
  AuctionTransaction,
  getItemCategory,
  RentalTransaction,
  SaleTransaction,
} from "./transaction-service.ts"
import { AuctionPayload, RentalPayload, SalePayload } from "./types.ts"
import { Validator } from "../validator-types.ts"

const transactionform = document.querySelector(
  "#transaction-form",
) as HTMLFormElement
const credit_card_div = document.getElementById(
  "credit_card_div",
) as HTMLDivElement
const paypal_div = document.getElementById("paypal_div") as HTMLDivElement
const radioButtons = document.querySelectorAll('input[name="drone"]')
const id = new URLSearchParams(location.search).get("id")
const bodparam = new URLSearchParams(location.search).get("bid_amount")
const hireparam = new URLSearchParams(location.search).get("hire_amount")
const tijdparam = new URLSearchParams(location.search).get("tijd")
const prijs = document.querySelector(".prijs") as HTMLInputElement
const tijd = document.querySelector(".tijd") as HTMLInputElement
const huurtijdfieldset = document.querySelector(
  "#huurtijdfieldset",
) as HTMLFieldSetElement

if (!transactionform) {
  throw new Error("Cannot find transaction form")
}

if (!localStorage.getItem("accessToken")) {
  window.location.href = "../"
}

const formValidator = new FormValidator(transactionform)

paypal_div.style.display = "none"
credit_card_div.style.display = "none"

const RemoveAllValidators = () => {
  formValidator.removeValidatorByName("cardnumber")
  formValidator.removeValidatorByName("name")
  formValidator.removeValidatorByName("date")
  formValidator.removeValidatorByName("cvv")
}

let cata: string
if (id) {
  getItemCategory(Number(id))
    .then((e: unknown) => {
      if (typeof e === "object" && e !== null && "item_type" in e) {
        cata = (e as { item_type: string }).item_type
        if (cata == "sale") {
          console.log("sale")
          prijs?.classList.add("hidden")
          tijd?.classList.add("hidden")
          huurtijdfieldset?.classList.add("hidden")
        } else if (cata == "rental") {
          const tijd = document.querySelector("#tijd") as HTMLInputElement
          tijd.value = hireparam as string
          console.log("rental")
          prijs?.classList.add("hidden")

          formValidator.addValidator({
            name: "huurtijd",
            method: () => {
              return Array.from(
                document.querySelectorAll('input[name="huurtijd"]'),
              ).some((radio) => (radio as HTMLInputElement).checked)
            },
            message: "Please select an item type",
          })

          formValidator.addValidator({
            name: "tijd",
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
            message: "Invalid tijd",
          })
          if (tijdparam == "maand") {
            console.log(tijdparam)
            const maandRadio = document.querySelector(
              'input[name="huurtijd"][value="maand"]',
            ) as HTMLInputElement
            maandRadio.checked = true
          } else if (tijdparam == "week") {
            console.log(tijdparam)
            const weekRadio = document.querySelector(
              'input[name="huurtijd"][value="week"]',
            ) as HTMLInputElement
            weekRadio.checked = true
          } else if (tijdparam == "dag") {
            console.log(tijdparam)
            const dagRadio = document.querySelector(
              'input[name="huurtijd"][value="dag"]',
            ) as HTMLInputElement
            dagRadio.checked = true
          }
        } else if (cata == "auction") {
          console.log("auction")
          tijd?.classList.add("hidden")
          huurtijdfieldset?.classList.add("hidden")
          const bodfield = document.querySelector("#prijs") as HTMLInputElement
          bodfield.value = bodparam as string
          formValidator.addValidator({
            name: "prijs",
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
            message: "Invalid prijs",
          })
        }
      } else {
        console.error("Unexpected type for 'e':", e)
      }
    })
    .catch((error) => {
      console.error(error)
    })
}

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
  message: "Invalid stad",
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
  message: "Invalid adress",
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
  message: "Invalid huisnummer",
})

formValidator.addValidator({
  name: "drone",
  method: () => {
    return Array.from(document.querySelectorAll('input[name="drone"]')).some(
      (radio) => (radio as HTMLInputElement).checked,
    )
  },
  message: "Please select an item type",
})

radioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    if ((radio as HTMLInputElement).value === "paypal") {
      credit_card_div.style.display = "none"
      paypal_div.style.display = "block"
      RemoveAllValidators()
    } else if ((radio as HTMLInputElement).value === "card") {
      credit_card_div.style.display = "block"
      paypal_div.style.display = "none"
      RemoveAllValidators()
      formValidator.addValidator({
        name: "cardnumber",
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
        name: "name",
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
        name: "date",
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
        name: "cvv",
        method: (field) => {
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          ) {
            return (
              field.value.trim().length > 0 && field.value.trim().length <= 4
            )
          }
          return false
        },
        message: "Invalid amount",
      })
    }
  })
})

transactionform.addEventListener("submit", function (e: SubmitEvent) {
  e.preventDefault()

  if (!formValidator.validate()) {
    return
  }

  const formData = new FormData(transactionform)

  // console.log(cata)

  if (cata === "auction") {
    console.log("auction")
    const payloadauction: AuctionPayload = {
      itemId: Number(id),
      bod: Number(formData.get("prijs")),
      city: formData.get("city") as string,
      street: formData.get("address") as string,
      nummer: Number(formData.get("nummer")),
    }
    // console.log(payloadauction)

    AuctionTransaction(payloadauction)
      .then((json) => {
        console.log(json)
        console.log("Succesvol rental toegevoegd")
        transactionform.reset()
        window.location.href = "../../transaction/thank-you/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
  } else if (cata === "rental") {
    console.log("rental")

    const selectedSoort = document.querySelector(
      'input[name="huurtijd"]:checked',
    ) as HTMLInputElement
    const soortValue = selectedSoort.value

    const payloadrental: RentalPayload = {
      itemId: Number(id),
      months: Number(formData.get("tijd")),
      city: formData.get("city") as string,
      street: formData.get("address") as string,
      nummer: Number(formData.get("nummer")),
      tijd: soortValue,
    }
    // console.log(payloadrental)
    // return
    RentalTransaction(payloadrental)
      .then((json) => {
        console.log(json)
        console.log("Succesvol rental toegevoegd")
        transactionform.reset()
        window.location.href = "../../transaction/thank-you/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
    console.log(payloadrental)
  } else if (cata === "sale") {
    console.log("sale")
    const payloadsale: SalePayload = {
      itemId: Number(id),
      city: formData.get("city") as string,
      street: formData.get("address") as string,
      nummer: Number(formData.get("nummer")),
    }
    SaleTransaction(payloadsale)
      .then((json) => {
        console.log(json)
        console.log("Succesvol sale toegevoegd")
        transactionform.reset()
        window.location.href = "../../transaction/thank-you/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
  } else {
    console.error("Invalid item type")
  }
})
