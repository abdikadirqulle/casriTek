import next from "eslint-config-next"

/**
 * Flat config. `next lint` was removed in Next 16 and eslint-config-next now
 * ships a flat-config array, so the old .eslintrc.json could no longer load it.
 */
const config = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  ...next,
]

export default config
