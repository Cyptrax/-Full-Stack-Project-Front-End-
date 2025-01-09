import { myFetch } from "./utils/my-fetch.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

interface ProfileData {
  user: {
    username: string
    first_name: string | null
    last_name: string | null
    profile_picture: string | null
    email: string
    city: string | null
  }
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

    const json = (await response.json()) as {
      message: string
      user: ProfileData["user"]
      items: Item[]
    }

    return {
      user: json.user,
      items: json.items.map((item) => ({
        item_id: item.item_id,
        name: item.name,
        description: item.description,
        price: item.price || null,
        photo: item.photo,
        item_type: item.item_type,
        end_date: item.end_date,
      })),
    }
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

  // Add user profile section to HTML
  const profileSection = document.createElement("section")
  profileSection.id = "user-profile"
  profileSection.innerHTML = `
    <div class="profile-header">
      <img 
        src="${profileData.user.profile_picture || "../img/placeholder.png"}" 
        alt="Profile picture" 
        class="profile-picture"
      />
      <div class="profile-info">
        <h1>${profileData.user.username}</h1>
        <p>${profileData.user.first_name ? `${profileData.user.first_name} ${profileData.user.last_name || ""}` : ""}</p>
        <p>${profileData.user.city || ""}</p>
      </div>
    </div>
  `

  // Insert profile section before items section
  const mainElement = document.getElementById("main")
  const itemsSection = document.getElementById("user-items")
  if (mainElement && itemsSection) {
    mainElement.insertBefore(profileSection, itemsSection)
  }

  // Render items (existing code)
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
