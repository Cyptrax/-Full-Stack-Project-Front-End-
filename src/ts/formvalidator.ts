type Field =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement
  | NodeListOf<HTMLInputElement>

interface UserValidator {
  name: string
  method: (field: Field) => boolean
  message: string
}

interface Validator extends UserValidator {
  field: Field
}

type Error = Validator

class FormValidator {
  validators: Validator[] = []
  errors: Error[] = []
  private form: HTMLFormElement

  constructor(form: HTMLFormElement) {
    this.form = form
    this.form.addEventListener("submit", (event) => this.onSubmit(event))
  }

  addValidator(validator: UserValidator): void {
    const field = this.form.elements.namedItem(validator.name)
    if (!(field instanceof HTMLInputElement)) throw new Error("Field not found")

    this.validators.push({
      ...validator,
      field,
    })
  }

  validate(): boolean {
    this.errors = []
    this.validators.forEach((validator) => {
      if (this.errors.find((error) => error.name === validator.name)) {
        return
      }

      if (!validator.method(validator.field)) {
        this.errors.push(validator)
      }
    })

    return !this.errors.length
  }

  onSubmit(event: SubmitEvent): void {
    this.resetSummary() //-> ⚠️ uitbreiding voor thuis
    this.removeInlineErrors()
    if (!this.validate()) {
      event.preventDefault()
      event.stopImmediatePropagation()
      this.showSummary() //-> ⚠️ uitbreiding voor thuis
      this.showInlineErrors()
    }
  }

  createInlineError(error: Error): HTMLSpanElement {
    const span = document.createElement("span")
    span.classList.add("field-error")
    span.innerText = error.message
    span.setAttribute("id", "${error.name}-error")
    return span
  }

  showInlineErrors(): void {
    this.errors.forEach((error) => {
      const errorElement = this.createInlineError(error)
      if (error.field instanceof Node) {
        error.field.classList.add("invalid")
        error.field.setAttribute("aria-invalid", "true")

        const label = (error.field.labels || [])[0]
        if (label) {
          label.appendChild(errorElement)
        }
      } else if (error.field instanceof NodeList) {
        error.field.forEach((node) => {
          node.classList.add("invalid")
          node.setAttribute("aria-invalid", "true")
          node.setAttribute("aria-discibedby", errorElement.id)
        })
        const fieldSet = error.field[0]?.closest("fieldset")
        const legend = fieldSet?.querySelector("legend")
        if (legend) {
          legend.appendChild(errorElement)
        }
      }
    })
  }

  removeInlineErrors(): void {
    this.form
      .querySelectorAll(".field-error")
      .forEach((element) => element.remove())

    this.form.querySelectorAll(".invalid").forEach((element) => {
      element.removeAttribute("aria-invalid")
      element.removeAttribute("aria-describedby")
      element.classList.remove("invalid")
    })
  }

  resetSummary(): void {
    this.form
      .querySelectorAll(".field-error")
      .forEach((element) => element.remove())

    this.form.querySelectorAll(".invalid").forEach((element) => {
      element.removeAttribute("aria-invalid")
      element.removeAttribute("aria-describedby")
      element.classList.remove("invalid")
    })

    const errordiv = document.querySelector("#errorsummarytext")
    if (!errordiv) return
    errordiv.classList.add("hidden")
  }

  showSummary(errors = this.errors): void {
    errors.forEach((error) => {
      // const errorElement = this.createSummaryError(error)
      this.createSummaryError(error)
    })
    const errordiv = document.querySelector("#errorsummarytext")
    if (!errordiv) return
    errordiv.classList.remove("hidden")
  }

  createSummaryError(error: Error): HTMLLIElement {
    const li = document.createElement("li")
    const ul = document.querySelector(".ulSummary")
    li.classList.add("field-error")
    li.innerHTML = `
      <a href="#${error.name}">${error.message}</a>
      `
    li.setAttribute("id", "${error.name}-error")
    if (ul) {
      ul.appendChild(li)
    }
    return li
  }
}

export { FormValidator }
