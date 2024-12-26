export type Field =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement
  | NodeListOf<HTMLInputElement>

export interface UserValidator {
  name: string
  method: (field: Field) => boolean
  message: string
}

export interface Validator extends UserValidator {
  field: Field
}

export type Error = Validator
