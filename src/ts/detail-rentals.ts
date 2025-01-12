import { detailTemplateRentals } from "./templates/detail-rentals-template"
import { ApiResponse, RentalItem } from "./types"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

const params = new URLSearchParams(window.location.search)
const id = Number(params.get("id")) || 1
const info = document.querySelector<HTMLElement>(".product")

async function getProduct(id: number): Promise<ApiResponse<RentalItem>> {
  const response = await fetch(`${apiUrl}/rentals/${id}`)
  // const response = await fetch(`http://localhost:8080//products/${id}`)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json() as Promise<ApiResponse<RentalItem>>
}

const renderDetailProducts = () => {
  // getProduct(+id!)
  getProduct(+id)
    .then((response: ApiResponse<RentalItem>) => {
      const data = response.data
      if (!data) {
        const productElement = document.querySelector<HTMLElement>(".product")
        if (productElement) {
          productElement.style.display = "none"
        }
      }
      if (info) {
        if (data.item_type === "rental") {
          info.innerHTML = detailTemplateRentals(data)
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
