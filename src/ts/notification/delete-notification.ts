const id = new URLSearchParams(location.search).get("id")

import { DeteleNotification } from "./service-notification.ts"

await DeteleNotification(Number(id))
  .then(() => {
    window.location.href = "../"
  })
  .catch((error) => {
    console.error(error)
    // window.location.href = "../"
  })
