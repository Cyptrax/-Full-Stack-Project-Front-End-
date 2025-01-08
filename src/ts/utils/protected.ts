// DIT IS EEN VOORBEELD JE KUNT DIT GEBRUIKEN VOOR ADMIN PAGINA'S

// WARNING
// This should redirect users without an access token, or with an expired access token to a 401 page.
// ⚠️ This is client side! So... this prevents no-one from actually seeing what's on the page if they really want to! This shouldn't really matter too much because your API-requests should also be authenticated.
// ⚠️ It also means the browser gets a 200 (success) status code and not the intended 401 (unauthenticated). See also the more commonly described: soft 404 errors
import { hasRole } from "../utils/auth.ts"

if (!hasRole("user")) {
  location.assign(`../401/?from=${window.location.href}`)
  // I've added the 'from='
  // just in case I want to perform a redirect later,
  // after succesful login for instance.
}
