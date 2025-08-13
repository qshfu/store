
import {Storage, Store} from '../../architect.mjs'
import {struct} from '../../generator.mjs'

const storage = new Storage(import.meta.url)

export const remark = Symbol('remark')

export const close = () => storage.close()

export const getStruct = name => struct(storage, remark, name)

export default new class extends Store {

}