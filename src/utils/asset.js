// Builds the correct address for a file in /public, whatever the base path is.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
