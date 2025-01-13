import { Item } from "../types"

export const detailTemplateSales = (item: Item): string => {
  return `
          <section class="product">
            <div class="product-image">
            <div class="space-between">
            <div>
              <a href="../../"><i class="fa-solid fa-angle-left"></i></a>
              <h1>Return</h1>
            </div>
          </div>
          <div class="image">
          <img src="${item.photo}" alt="Image of ${item.name}" />
          </div>
        </div>
        <div class="product-info">
          <h1>${item.name}</h1>
          <p>€${item.price}</p>
          <button class="button">Nu kopen</button>
        </div>
      </section>
        <section class="details">
        <div class="detail-info">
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
          </div>
        </section>
          `
}
