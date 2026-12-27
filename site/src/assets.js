export function asset(filename) {
  const directory = import.meta.env.DEV ? '' : 'assets/'
  return `${import.meta.env.BASE_URL}${directory}${filename}`
}
