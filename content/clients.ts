/**
 * Organisations whose logos may be displayed.
 *
 * Deliberately empty. The previous logo strip reused images taken from a
 * client's own partner list and presented them as Casritek clients — none of
 * those relationships were verified, so the logos were removed.
 *
 * To bring the section back: add the logo file under /public/clients/, add an
 * entry here with `relationship: "client"`, and it renders automatically on the
 * About page. Only add an organisation you have permission to name.
 */
export type Client = {
  name: string
  logo: string
  relationship: "client" | "unconfirmed"
}

export const clients: Client[] = []

export const confirmedClients = clients.filter((c) => c.relationship === "client")
