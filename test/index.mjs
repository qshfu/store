
const index = import.meta.url.indexOf('?')

export const modules = await import(`./8/index.mjs${index > -1 ? import.meta.url.substring(index) : ''}`)

export const close = modules.close
export const remark = modules.remark
export const version = 8
export const getStruct = modules.getStruct

/**
 * @type {import('./8/type').Storage}
 */
export const storage = modules.default

export default storage
