import { detailTemplateSales } from "./templates/detail-sales-template"
import { ApiResponse, SalesItem } from "./types"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

const params = new URLSearchParams(window.location.search)
const id = Number(params.get("id")) || 1
const info = document.querySelector<HTMLElement>("#main")

async function getProduct(id: number): Promise<ApiResponse<SalesItem>> {
  const response = await fetch(`${apiUrl}/products/${id}`)
  // const response = await fetch(`http://localhost:8080//products/${id}`)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json() as Promise<ApiResponse<SalesItem>>
}

const renderDetailProducts = () => {
  // getProduct(+id!)
  getProduct(+id)
    .then((response: ApiResponse<SalesItem>) => {
      const data = response.data
      if (!data) {
        const productElement = document.querySelector<HTMLElement>("#main")
        if (productElement) {
          productElement.style.display = "none"
        }
      }
      if (info) {
        if (data.item_type === "sale") {
          info.innerHTML = detailTemplateSales(data)
        } else {
          info.innerHTML = `<h1>Het gevraagde product is geen sale-item.</h1>`
          info.style.color = "red"
        }
      }

      const button = document.querySelector(".button") as HTMLButtonElement
      button.addEventListener("click", (e: Event) => {
        e.preventDefault()
        // Redirect to transaction page with sale data
        window.location.href = `../../transaction/?id=${id}&type=sale&price=${data.price}`
        // window.location.href = `../../transaction/?id=${id}`
      })
    })
    .catch((e) => {
      if (info) {
        info.innerHTML = `<h1>Het gevraagde product werd niet gevonden.</h1>`
        info.style.color = "red"
      } else console.log(e)
    })
}
renderDetailProducts()
