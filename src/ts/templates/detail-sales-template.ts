import { Item } from "../types"

export const detailTemplateSales = (item: Item): string => {
  return `<div class="space-between">
            <div>
              <a href="../../"><i class="fa-solid fa-angle-left"></i></a>
              <h1>Return</h1>
            </div>
            <button><i class="fa-regular fa-heart"></i></button>
          </div>
          <img src="${item.photo}" alt="Image of ${item.name}" />
          <h1>${item.name}</h1>
          <p>€${item.price}</p>
          <button class="button">Nu kopen</button>
        </section>
        <section class="details">
          <details>
            <summary>
              Beschrijving:
              <div></div>
            </summary>
            <p>${item.description}</p>
          </details>
          <details>
            <summary>
              Categorieën:
              <div></div>
            </summary>
            <p>${item.item_type}</p>
          </details>
          `
}
