// favourites-state.ts

export const userFavorites: Set<number> = new Set()

export const addFavoriteToSet = (itemId: number): void => {
  userFavorites.add(itemId)
}

export const removeFavoriteFromSet = (itemId: number): void => {
  userFavorites.delete(itemId)
}

export const isItemFavorited = (itemId: number): boolean => {
  return userFavorites.has(itemId)
}
