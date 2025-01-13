import { RentalItem } from "../types"

export const detailTemplateRentals = (item: RentalItem): string => {
  return ` <section class="product">
            <div class="product-image">
              <div class="space-between">
                <div>
                  <a href="../../" class="h1"><i class="fa-solid fa-angle-left"></i> Return</a>
                </div>
              </div>
              <div class="image">
              <img src="${item.photo}" alt="Image of ${item.name}" />
              </div>
            </div>
            <div class="product-info">
              <h1>${item.name}</h1>
               ${item.price_per_month ? `<p>€${item.price_per_month} per maand</p>` : ""}
               ${item.price_per_week ? ` <p>€${item.price_per_week} per week</p>` : ""}
               ${item.price_per_day ? ` <p>€${item.price_per_day} per dag</p>` : ""}
              <p class="borg">€${item.deposit} borg</p>
              <form id="form-hire" action="#">
                <label for="totalMonths">Reserveren voor:</label>
                <input type="text" name="totalMonths" id="totalMonths" />
                <div class="flex">
                  <div>
                    <label for="dag">Dag(en)</label>
                    <input type="radio" name="tijd" id="dag" value="dag" required />
                  </div>
                  <div>
                    <label for="week">Week(en)</label>
                    <input
                      type="radio"
                      name="tijd"
                      id="week"
                      value="week"
                      required
                    />
                  </div>
                  <div>
                    <label for="maand">Maand(en)</label>
                    <input
                      type="radio"
                      name="tijd"
                      id="maand"
                      value="maand"
                      required
                    />
                  </div>
                </div>
                <p for="totalMonths" class="total-months"
                  >Maximaal ${item.max_rental_period} maanden</p
                >
                  <span id="error" class="error-message hidden"></span>
                <button class="button" type="submit">Nu huren</button>
              </form>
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
