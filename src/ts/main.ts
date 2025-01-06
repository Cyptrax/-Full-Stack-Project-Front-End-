const button = document.querySelector("#menu") as HTMLButtonElement

const navbar = function () {
  if (button?.getAttribute("aria-expanded") === "true") {
    button?.setAttribute("aria-expanded", "false")
  } else {
    button?.setAttribute("aria-expanded", "true")
  }
}

button?.addEventListener("click", navbar)
