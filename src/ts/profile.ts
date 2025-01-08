const apiUrl = import.meta.env.VITE_API_BASE_URL as string

interface ProfileData {
  username: string
  profile_picture: string
  items: string[]
}

function getCurrentUserId(): string | null {
  return sessionStorage.getItem("userId")
}

async function fetchProfile(userId: string): Promise<ProfileData | null> {
  try {
    const response = await fetch(`${apiUrl}/${userId}`)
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
  const userId = getCurrentUserId()

  if (!userId) {
    console.warn("User not logged in or userId missing in sessionStorage.")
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
    profilePic.src = profileData.profile_picture || "default-avatar-url.jpg"
    const itemsList = document.querySelector("#my-items ul")!
    itemsList.innerHTML = profileData.items
      .map((item) => `<li>${item}</li>`)
      .join("")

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
