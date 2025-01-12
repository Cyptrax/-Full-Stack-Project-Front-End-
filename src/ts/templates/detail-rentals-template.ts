import { Item } from "../types"

export const detailTemplateRentals = (item: Item): string => {
  return `<div class="space-between">
            <div>
              <a href="../../"><i class="fa-solid fa-angle-left"></i></a>
              <h1>Return</h1>
            </div>
            <button><i class="fa-regular fa-heart"></i></button>
          </div>
          <img src="${item.photo}" alt="Image of ${item.name}" />
          <h1>${item.name}</h1>
          <p>${item.price} per maand</p>
          <form id="form-hire" action="#">
            <input type="text" name="totalMonths" id="totalMonths" />
            <div class="flex">
              <div>
                <label for="Dag">Dag(en)</label>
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
            <label for="totalMonths" class="total-months"
              >Maximaal ${item.rental_count} $</label
            >
          </form>
          <button class="button">Nu huren</button>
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
