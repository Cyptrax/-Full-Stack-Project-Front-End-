// utils/itemCard.ts

import { Item } from "../types"
import { handleHeartClick } from "../favourites"
import { userFavorites } from "./favorites-state"

// Helper function to determine detail page link based on item type
export const getDetailPageLink = (item: Item): string => {
  switch (item.item_type) {
    case "auction":
      return `http://localhost:5173/detail/auction/?id=${item.item_id}`
    case "sale":
      return `http://localhost:5173/detail/sales/?id=${item.item_id}`
    case "rental":
      return `http://localhost:5173/detail/rentals/?id=${item.item_id}`
    default:
      return "#"
  }
}

// Helper function to determine link button text based on item type
export const getLinkButtonText = (itemType: string): string => {
  switch (itemType) {
    case "auction":
      return "View Auction"
    case "sale":
      return "View Sale"
    case "rental":
      return "View Rental"
    default:
      return "View Details"
  }
}

interface CreateItemCardOptions {
  includeDeleteButton?: boolean
  onDelete?: (itemId: number) => void
}

// Shared createItemCard function
export const createItemCard = (
  item: Item,
  options: CreateItemCardOptions = {},
): HTMLElement => {
  // Destructure the options parameter
  const { includeDeleteButton = false, onDelete } = options

  const card = document.createElement("div")
  card.className = "item-card"

  // Heart Icon Container
  const heartContainer = document.createElement("div")
  heartContainer.className = "heart-container"

  const heartIcon = document.createElement("img")
  heartIcon.className = "heart-icon"
  heartIcon.src = userFavorites.has(item.item_id)
    ? "/images/heart_full.png"
    : "/images/heart_empty.png"
  heartIcon.alt = userFavorites.has(item.item_id) ? "Unfavorite" : "Favorite"
  heartIcon.dataset.itemId = item.item_id.toString()

  heartIcon.addEventListener("click", (event) => {
    handleHeartClick(event).catch((error) => {
      console.error("Error handling heart click:", error)
    })
  })

  heartContainer.appendChild(heartIcon)
  card.appendChild(heartContainer)

  // Image Container with Overlay Link
  const imgContainer = document.createElement("div")
  imgContainer.className = "image-container"

  const img = document.createElement("img")
  img.src = item.photo ? item.photo : "/images/placeholder.png"
  img.alt = item.name

  img.onerror = () => {
    if (img.src !== window.location.origin + "/images/placeholder.png") {
      img.src = "/images/placeholder.png"
    }
  }

  imgContainer.appendChild(img)

  // Overlay Link
  const overlayLink = document.createElement("a")
  overlayLink.className = "image-overlay"
  overlayLink.href = getDetailPageLink(item)
  overlayLink.setAttribute("aria-label", `View details for ${item.name}`)
  imgContainer.appendChild(overlayLink)

  card.appendChild(imgContainer)

  const details = document.createElement("div")
  details.className = "item-details"

  const title = document.createElement("h3")
  title.textContent = item.name

  const description = document.createElement("p")
  description.textContent = item.description || "No description available."
  description.className = "item-description"

  const price = document.createElement("p")
  if (item.item_type === "auction" && item.end_date) {
    price.className = "end-date"
    const endDate = new Date(item.end_date)
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
    price.textContent = `Ends on: ${endDate.toLocaleDateString(undefined, options)}`
  } else if (item.item_type === "rental" && item.price) {
    price.className = "price"
    price.textContent = `Price: €${item.price}/day`
  } else if (item.price !== null) {
    price.className = "price"
    price.textContent = `Price: €${item.price}`
  }

  details.appendChild(title)
  details.appendChild(description)
  details.appendChild(price)

  card.appendChild(details)

  // Link Button
  const link = document.createElement("a")
  link.className = "item-link-button"
  link.textContent = getLinkButtonText(item.item_type)
  link.href = getDetailPageLink(item)

  card.appendChild(link)

  // Action Buttons Container
  const actionButtons = document.createElement("div")
  actionButtons.className = "action-buttons"

  // If delete button is to be included
  if (includeDeleteButton && onDelete) {
    const deleteButton = document.createElement("button")
    deleteButton.className = "item-delete-button"
    deleteButton.textContent = "Delete"
    deleteButton.dataset.itemId = item.item_id.toString()

    // Accessibility: Add aria-label
    deleteButton.setAttribute("aria-label", `Delete ${item.name}`)

    deleteButton.addEventListener("click", () => {
      onDelete(item.item_id)
    })

    actionButtons.appendChild(deleteButton)
  }

  if (actionButtons.children.length > 0) {
    card.appendChild(actionButtons)
  }

  return card
}
