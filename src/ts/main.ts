const button = document.querySelector("#menu") as HTMLButtonElement

const navbar = function () {
  if (button?.getAttribute("aria-expanded") === "true") {
    button?.setAttribute("aria-expanded", "false")
  } else {
    button?.setAttribute("aria-expanded", "true")
  }
}

button?.addEventListener("click", navbar)

function setupNavMenu() {
  const userId = localStorage.getItem("user_id") // Assuming user ID is stored post-login
  const loginLink = document.querySelector(
    "ul.nav-right a[href='../login/']",
  ) as HTMLAnchorElement

  if (userId && loginLink) {
    const dropdown = document.createElement("div")
    dropdown.classList.add("dropdown")
    dropdown.innerHTML = `
      <button class="dropdown-toggle">User Menu</button>
      <ul class="dropdown-menu">
        <li><a href="../profile/">Profile</a></li>
        <li><a href="#" id="logout">Logout</a></li>
      </ul>
    `
    loginLink.replaceWith(dropdown)

    document.getElementById("logout")?.addEventListener("click", () => {
      localStorage.removeItem("user_id")
      window.location.href = "../login/"
    })
  }
}

setupNavMenu()
