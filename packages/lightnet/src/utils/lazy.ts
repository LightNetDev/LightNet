export const lazy = <TReturn>(compute: () => TReturn) => {
  let initialized = false
  let value: TReturn
  const get = () => {
    if (!initialized) {
      value = compute()
      initialized = true
    }
    return value
  }
  return { get }
}
