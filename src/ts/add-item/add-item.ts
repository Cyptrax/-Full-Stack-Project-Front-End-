import { FormValidator } from "../formvalidator.ts"
import { Field, Validator } from "../validator-types.ts"
import { AuctionPayload, RentalPayload, SalePayload } from "./types.ts"
import {
  addAuction,
  addRental,
  addSale,
  getCategories,
} from "./service-add-item.ts"

const radioButtons = document.querySelectorAll('input[name="drone"]')
const rental_div = document.getElementById("rental-div") as HTMLDivElement
const sale_div = document.getElementById("sale-div") as HTMLDivElement
const bid_div = document.getElementById("bid-div") as HTMLDivElement
let count = 0
const cat = document.querySelector("#cat")

if (!localStorage.getItem("accessToken")) {
  const currentPath =
    window.location.pathname + window.location.search + window.location.hash
  window.location.href = `../../login/?redirect=${encodeURIComponent(currentPath)}`
}

getCategories()
  .then((categories) => {
    console.log(categories)
    let htmlContent = '<legend id="category">Item category:</legend>'
    categories.forEach((category) => {
      console.log(category)
      htmlContent += `
        <div>
          <input type="checkbox" id="${(category as unknown as { name: string }).name}" name="category" />
          <label for="${(category as unknown as { name: string }).name}">${(category as unknown as { name: string }).name}</label>
        </div>
      `
    })
    if (cat) {
      cat.innerHTML = htmlContent
    }
  })
  .catch((error) => {
    console.error("Failed to fetch categories:", error)
  })

const addform = document.querySelector("#add-form") as HTMLFormElement

if (!addform) {
  throw new Error("Cannot find login form")
}

const RemoveAllValidators = () => {
  formValidator.removeValidatorByName("price-sale")
  formValidator.removeValidatorByName("start-price")
  formValidator.removeValidatorByName("end-date")
  formValidator.removeValidatorByName("price-rental")
  formValidator.removeValidatorByName("deposit")
  formValidator.removeValidatorByName("maxRental")
}

const formValidator = new FormValidator(addform)

sale_div.style.display = "none"
bid_div.style.display = "none"
rental_div.style.display = "none"
radioButtons.forEach((radio) => {
  radio.addEventListener("change", () => {
    if ((radio as HTMLInputElement).value === "rental") {
      count = 1
      rental_div.style.display = "block"
      sale_div.style.display = "none"
      bid_div.style.display = "none"
      RemoveAllValidators()
      formValidator.addValidator({
        name: "price-rental",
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
        message: "Invalid price",
      })

      formValidator.addValidator({
        name: "deposit",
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
        message: "Invalid deposit",
      })

      formValidator.addValidator({
        name: "maxRental",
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
        message: "Invalid maxRental",
      })
    } else if ((radio as HTMLInputElement).value === "sale") {
      count = 2
      rental_div.style.display = "none"
      sale_div.style.display = "block"
      bid_div.style.display = "none"
      RemoveAllValidators()
      formValidator.addValidator({
        name: "price-sale",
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
        message: "Invalid price",
      })
    } else if ((radio as HTMLInputElement).value === "bid") {
      count = 3
      rental_div.style.display = "none"
      sale_div.style.display = "none"
      bid_div.style.display = "block"
      RemoveAllValidators()
      formValidator.addValidator({
        name: "start-price",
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
        message: "Invalid start-price",
      })

      formValidator.addValidator({
        name: "end-date",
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
        message: "Invalid end-date",
      })
    } else {
      count = 0
    }
  })
})

if (count == 1) {
  console.log("rental")
} else if (count == 2) {
  console.log("sale")
} else if (count == 3) {
  console.log("bid")
}

formValidator.addValidator({
  name: "name",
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
  message: "Invalid title",
})

formValidator.addValidator({
  name: "description",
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
  message: "Invalid description",
})

formValidator.addValidator({
  name: "foto",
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
  message: "Invalid foto",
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

// formValidator.addValidator({
//   name: "field",
//   method: () => {
//     return Array.from(radioButtons).some(
//       (radio) => (radio as HTMLInputElement).checked,
//     )
//   },
//   message: "Please select an item type",
// })

addform.addEventListener("submit", function (e: SubmitEvent) {
  e.preventDefault()

  if (!formValidator.validate()) {
    return
  }

  const checkboxes = document.querySelectorAll('input[name="category"]')
  const formData = new FormData(addform)
  const selectedCategories = Array.from(checkboxes)
    .filter((checkbox) => (checkbox as HTMLInputElement).checked)
    .map((checkbox) => (checkbox as HTMLInputElement).id)

  if (count == 1) {
    const selectedSoort = document.querySelector(
      'input[name="rental"]:checked',
    ) as HTMLInputElement
    const soortValue = selectedSoort.value

    const data: RentalPayload = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: "rental",
      price: parseInt(formData.get("price-rental") as string),
      deposit: parseInt(formData.get("deposit") as string),
      soort: soortValue,
      maxRental: parseInt(formData.get("maxRental") as string),
      itemcat: selectedCategories, // Temp
      foto: formData.get("foto") as string,
    }
    console.log(data)
    addRental(data)
      .then((json) => {
        console.log(json)
        console.log("Succesvol rental toegevoegd")
        addform.reset()
        window.location.href = "./created/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
  } else if (count == 2) {
    const data: SalePayload = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: "sale",
      price: parseInt(formData.get("price-sale") as string),
      itemcat: selectedCategories, // Temp
      foto: formData.get("foto") as string,
    }
    addSale(data)
      .then((json) => {
        console.log(json)
        console.log("Succesvol sale toegevoegd")
        addform.reset()
        window.location.href = "./created/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
  } else if (count == 3) {
    const data: AuctionPayload = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: "auction",
      startPrice: parseInt(formData.get("start-price") as string),
      endDate: formData.get("end-date") as unknown as Date,
      itemcat: selectedCategories, // Temp
      foto: formData.get("foto") as string,
    }

    addAuction(data)
      .then((json) => {
        console.log(json)
        console.log("Succesvol sale toegevoegd")
        addform.reset()
        window.location.href = "./created/"
      })
      .catch((error) => {
        console.error(error)
        formValidator.showSummary(error as Validator[])
      })
  }
})
