// import { detailTemplateRentals } from "./templates/detail-rentals-template"
// import { detailTemplateSales } from "./templates/detail-sales-template"
// import { Item } from "./types"

// const apiUrl = import.meta.env.VITE_API_BASE_URL as string

// const id = window.location.pathname.split("/").pop()
// const info = document.querySelector<HTMLElement>(".product")

// async function getProduct(id: number): Promise<Item> {
//   const response = await fetch(`${apiUrl}/products/${id}`)
//   if (!response.ok) {
//     throw new Error(`HTTP error! status: ${response.status}`)
//   }
//   return response.json() as Promise<Item>
// }

// const renderDetailProducts = () => {
//   getProduct(+id!)
//     .then((data: Item) => {
//       if (!data) {
//         const productElement = document.querySelector<HTMLElement>(".product")
//         if (productElement) {
//           productElement.style.display = "none"
//         }
//       }
//       if (info) {
//         if (data.item_type === "sale") {
//           info.innerHTML = detailTemplateSales(data)
//         } else if (data.item_type === "rental") {
//           info.innerHTML = detailTemplateRentals(data)
//         }
//       }
//     })
//     .catch((e) => {
//       console.log(e)
//     })
// }
// renderDetailProducts()
