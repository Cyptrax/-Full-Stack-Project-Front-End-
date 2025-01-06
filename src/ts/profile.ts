interface ProfileData {
  username: string
  profile_picture: string
  items: string[]
}

// Function to fetch the current user's ID from localStorage or another authentication mechanism
function getCurrentUserId(): string | null {
  return localStorage.getItem("user_id") // Assuming user_id is stored in localStorage after login
}

async function fetchProfile(userId: string): Promise<ProfileData | null> {
  try {
    const response = await fetch(`http://localhost:8080/api/users/${userId}`) // Dynamic user ID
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
    alert("User not logged in!")
    window.location.href = "../login/"
    return
  }

  const loadingElement = document.getElementById("loading")
  const profileSections = document.querySelectorAll("#profile > section")
  if (loadingElement) loadingElement.classList.remove("hidden")

  const profileData = await fetchProfile(userId)

  if (loadingElement) loadingElement.classList.add("hidden")

  if (!profileData) return

  profileSections.forEach((section) => section.classList.remove("hidden"))

  const usernameElement = document.getElementById("username")
  if (usernameElement) {
    usernameElement.textContent = profileData.username
  }

  const profilePic = document.getElementById(
    "profile-picture",
  ) as HTMLImageElement | null
  if (profilePic) {
    profilePic.src =
      profileData.profile_picture ||
      "https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
  }

  const itemsList = document.querySelector("#my-items ul")
  if (itemsList) {
    profileData.items.forEach((item) => {
      const li = document.createElement("li")
      li.textContent = item
      itemsList.appendChild(li)
    })
  }
}

void renderProfile()
