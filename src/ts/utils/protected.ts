// DIT IS EEN VOORBEELD JE KUNT DIT GEBRUIKEN VOOR ADMIN PAGINA'S
import { hasRole } from "../utils/auth.ts"

if (!hasRole("user")) {
  location.assign(`../401/?from=${window.location.href}`)
  // I've added the 'from='
  // just in case I want to perform a redirect later,
  // after succesful login for instance.
}
