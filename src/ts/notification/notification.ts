import { GetNotification } from "./service-notification.ts"

const notif = document.querySelector("#notification")

if (!localStorage.getItem("accessToken")) {
  window.location.href = "../"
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
        <a href="./delete/?id=${(notification as unknown as { notification_id: string }).notification_id}" class="button-one" id="close-notification">X</a>
      </div>
    `
    })
    if (notif) {
      notif.innerHTML = htmlContent
    }
  })
  .catch((error) => {
    console.error(error)
  })
