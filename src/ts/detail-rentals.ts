import { detailTemplateRentals } from "./templates/detail-rentals-template"
import { ApiResponse, RentalItem } from "./types"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

const params = new URLSearchParams(window.location.search)
const id = Number(params.get("id")) || 1
const info = document.querySelector<HTMLElement>("#main")

async function getProduct(id: number): Promise<ApiResponse<RentalItem>> {
  const response = await fetch(`${apiUrl}/rentals/${id}`)
  // const response = await fetch(`http://localhost:8080//products/${id}`)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json() as Promise<ApiResponse<RentalItem>>
}

let item = {} as RentalItem

const renderDetailProducts = () => {
  // getProduct(+id!)
  getProduct(+id)
    .then((response: ApiResponse<RentalItem>) => {
      const data = response.data
      item = data
      if (!data) {
        const productElement = document.querySelector<HTMLElement>("#main")
        if (productElement) {
          productElement.style.display = "none"
        }
      }
      if (info) {
        if (data.item_type === "rental") {
          info.innerHTML = detailTemplateRentals(data)
          handleForm(data.item_id)
        } else {
          info.innerHTML = `<h1>Het gevraagde product is geen rental-item.</h1>`
          info.style.color = "red"
        }
      }
    })
    .catch((e) => {
      if (info) {
        info.innerHTML = `<h1>Het gevraagde product werd niet gevonden.</h1>`
        info.style.color = "red"
      } else console.log(e)
    })
}
renderDetailProducts()

//
// Function to handle form submission
const handleForm = (itemId: number): void => {
  const form = document.getElementById("form-hire") as HTMLFormElement
  const error = document.getElementById("error") as HTMLSpanElement

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault()

    const inputTotal = (
      document.getElementById("totalMonths") as HTMLInputElement
    ).value.trim()
    const tijd = (
      document.querySelector('input[name="tijd"]:checked') as HTMLInputElement
    ).value

    if (inputTotal === "") {
      error.textContent = "*Specifieer hoe lang je het product wilt huren."
      error.classList.remove("hidden")
      error.classList.add("visible")
      return
    }

    if (tijd === "dag" && Number(inputTotal) > 31) {
      error.textContent = "*Maximum periode voor huren per dag is 31 dagen."
      error.classList.remove("hidden")
      error.classList.add("visible")
      return
    }

    if (tijd === "week" && Number(inputTotal) > 4) {
      error.textContent = "*Maximum periode voor huren per week is 4 weken."
      error.classList.remove("hidden")
      error.classList.add("visible")
      return
    }

    if (tijd === "maand" && Number(inputTotal) > 12) {
      error.textContent = "*Maximum periode voor huren per maand is 12 maanden."
      error.classList.remove("hidden")
      error.classList.add("visible")
      return
    }

    if (
      Number(inputTotal) > (item.max_rental_period ?? 0) ||
      Number(inputTotal) < 0
    ) {
      error.textContent = `*De maximale huurperiode is ${item.max_rental_period} maanden.`
      error.classList.remove("hidden")
      error.classList.add("visible")
      return
    }

    // Redirect to transaction page with rental data
    window.location.href = `../../transaction/?id=${itemId}&hire_amount=${inputTotal}&tijd=${tijd}`
  })
}
