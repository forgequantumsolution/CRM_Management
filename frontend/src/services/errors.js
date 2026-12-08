/** Thrown by the service layer when the current user lacks a permission (maps to HTTP 403). */
export class ForbiddenError extends Error {
  constructor(message = 'You don’t have permission to do that.') { super(message); this.name = 'ForbiddenError'; this.status = 403 }
}
/** Thrown for business-rule violations (maps to HTTP 422). */
export class ValidationError extends Error {
  constructor(message) { super(message); this.name = 'ValidationError'; this.status = 422 }
}
