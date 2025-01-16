import { SalesItem } from "../types"

export const detailTemplateSales = (item: SalesItem): string => {
  return `
          <section class="product">
            <div class="product-image">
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
            <p>${item.categorie}</p>
          </details>
          </div>
        </section>
          `
}
