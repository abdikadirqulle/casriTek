/**
 * Organisations CasriTek partners with.
 *
 * Deliberately empty. No partner assets exist in the repository yet, and a
 * relationship is never inferred from a logo file alone.
 *
 * To add one: drop the logo in /public/partners/, add an entry here, and the
 * section appears on the About page automatically. Only add an organisation
 * that is genuinely a partner and whose logo you have permission to display —
 * a client is not a partner, and should not be listed here.
 */
export type Partner = {
  name: string
  logo: string
}

export const partners: Partner[] = []
