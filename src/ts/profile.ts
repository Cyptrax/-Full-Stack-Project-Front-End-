import { myFetch } from "./utils/my-fetch.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

interface ProfileData {
  username: string
  profile_picture: string
  items: Item[]
}

interface Item {
  item_id: number
  name: string
  description: string | null
  price: number | null
  photo: string | null
  item_type: "auction" | "sale" | "rental"
  end_date?: string
}

async function fetchProfile(): Promise<ProfileData | null> {
  try {
    const response = await myFetch(`${apiUrl}/users/`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch profile data.")
    }

    const json = (await response.json()) as { message: string; data: Item[] }
    const profileData: ProfileData = {
      username: "placeholder", // Adjust if API provides this
      profile_picture: "placeholder", // Adjust if API provides this
      items: json.data.map((item) => ({
        item_id: item.item_id,
        name: item.name,
        description: item.description,
        price: item.price || null,
        photo: item.photo,
        item_type: item.item_type,
        end_date: item.end_date,
      })),
    }

    return profileData
  } catch (error) {
    console.error("Error fetching profile data:", error)
    return null
  }
}

async function renderProfile(): Promise<void> {
  const profileData = await fetchProfile()
  if (!profileData) {
    alert("Error loading profile. Please try again later.")
    return
  }

  const itemsContainer = document.getElementById("user-items-container")
  if (!itemsContainer) {
    console.error("Container for items not found.")
    return
  }

  if (profileData.items.length === 0) {
    document.getElementById("no-items-message")!.classList.remove("hidden")
  } else {
    profileData.items.forEach((item) => {
      const itemElement = document.createElement("div")
      itemElement.className = "item"

      itemElement.innerHTML = `
          <h3>${item.name}</h3>
          <p>${item.description || "No description available."}</p>
          <p>${item.price !== null ? `Price: $${Number(item.price).toFixed(2)}` : "Price not set."}</p>
          <img src="${item.photo || "../img/default-item.png"}" alt="${item.name}" />
          <p>Type: ${item.item_type}</p>
          ${item.end_date ? `<p>Ends on: ${new Date(item.end_date).toLocaleDateString()}</p>` : ""}
      `

      itemsContainer.appendChild(itemElement)
    })
  }
}

void renderProfile()
