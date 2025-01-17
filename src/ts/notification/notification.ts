import { GetNotification } from "./service-notification.ts"
import { DeteleNotification } from "./service-notification.ts"

const notif = document.querySelector("#notification")

if (!localStorage.getItem("accessToken")) {
  const currentPath =
    window.location.pathname + window.location.search + window.location.hash
  window.location.href = `../../login/?redirect=${encodeURIComponent(currentPath)}`
}

GetNotification()
  .then((data) => {
    console.log(data)
    let htmlContent = ""
    if (data.length === 0) {
      htmlContent = "<h2>No notifications</h2>"
    }
    data.forEach((notification) => {
      htmlContent += `
      <div class="notification">
        <div class="notification-item">
        <a href="../../detail/${(notification as unknown as { item_type: string }).item_type === "rental" ? "rentals" : (notification as unknown as { item_type: string }).item_type}/?id=${(notification as unknown as { item_id: string }).item_id}" class="overlay-link">overlaylink</a>          <p>${(notification as unknown as { message: string }).message}: ${(notification as unknown as { itemname: string }).itemname}</p>
        </div>
        <button class="button-one" id="close-notification" data-item-id="${(notification as unknown as { notification_id: number }).notification_id}">X</button>
      </div>
    `
    })
    if (notif) {
      notif.innerHTML = htmlContent
    }
    const deletebuttons = document.querySelectorAll("#close-notification")
    deletebuttons.forEach((button) => {
      button.addEventListener("click", () => {
        // Do something when the button is pressed
        console.log("Delete button pressed")
        DeteleNotification(Number(button.getAttribute("data-item-id")))
          .then(() => {
            window.location.href = "./"
          })
          .catch((error) => {
            console.error(error)
            window.location.href = "../"
          })
      })
    })
  })
  .catch((error) => {
    console.error(error)
  })
