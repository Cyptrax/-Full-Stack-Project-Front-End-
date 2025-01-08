// profile.ts

import { myFetch } from "./utils/my-fetch.ts"
import { verifyAccessToken } from "./utils/auth.ts"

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

async function fetchProfile(userId: string): Promise<ProfileData | null> {
  try {
    const response = await myFetch(`${apiUrl}/users/${userId}`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch profile data.")
    }
    const data = (await response.json()) as ProfileData
    return data
  } catch (error) {
    console.error("Error fetching profile data:", error)
    return null
  }
}

async function renderProfile(): Promise<void> {
  const decodedToken = verifyAccessToken()
  const userId = decodedToken?.sub.toString()

  if (!userId) {
    console.warn("User not logged in or userId missing in token.")
    alert("You must be logged in to access the profile page.")
    window.location.href = "../login/"
    return
  }

  try {
    const profileData = await fetchProfile(userId)
    if (!profileData) {
      alert("Error loading profile. Please try again later.")
      return
    }

    document.getElementById("username")!.textContent = profileData.username
    const profilePic = document.getElementById(
      "profile-picture",
    ) as HTMLImageElement
    profilePic.src = profileData.profile_picture || "../img/default-avatar.png"

    const itemsList = document.querySelector("#my-items ul")!
    itemsList.innerHTML = "" // Clear existing items

    profileData.items.forEach((item) => {
      const li = document.createElement("li")
      li.textContent = item.name
      itemsList.appendChild(li)
    })

    const loadingElement = document.getElementById("loading")
    if (loadingElement) {
      loadingElement.style.display = "none"
    }

    const sections = document.querySelectorAll("main#profile section.hidden")
    sections.forEach((section) => section.classList.remove("hidden"))
  } catch (error) {
    console.error("Error fetching profile data:", error)
  }
}

void renderProfile()
