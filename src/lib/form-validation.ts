/** Shared client/server form validation helpers. */

export type FieldErrors = Record<string, string>;

export function focusFirstInvalidField(fieldIds: string[]): void {
  for (const id of fieldIds) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus();
      return;
    }
  }
}

export function fieldErrorId(fieldName: string): string {
  return `${fieldName}-error`;
}

export function mergeFieldClass(
  base: string,
  invalid: boolean,
  invalidExtra = "border-coral focus:border-coral focus:ring-coral/25",
): string {
  return invalid ? `${base} ${invalidExtra}` : base;
}
