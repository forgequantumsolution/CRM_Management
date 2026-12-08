import * as yup from 'yup'
import { validateField } from './validation'

/**
 * Build a Yup schema for Formik from DynamicForm field configs.
 * Each field gets one test that reuses validateField(), so rules (required, pattern, min/max, email,
 * custom validate(v, all)) and conditional visibility (showIf) behave the same everywhere.
 */
export function buildValidationSchema(fields) {
  return yup.object(Object.fromEntries(fields.map((f) => [
    f.name,
    yup.mixed().test(`${f.name}-rules`, '', function test(value) {
      const error = validateField(f, value, this.parent)
      return error ? this.createError({ message: error }) : true
    }),
  ])))
}
