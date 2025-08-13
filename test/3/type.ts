
interface Admin {
    
    /**
     * 
     */
    id: Number
    /**
     * 密码
     */
    pwd: String
    /**
     * 登录时间
     */
    time: Number | Date
    /**
     * 账号
     */
    uid: String
    /**
     * 是否有效
     */
    valid: Number
}

// @ts-ignore
interface AdminSet extends Array<Admin> {
    
    indexById(id: Number, id_2?: Number): Array<Admin>
    indexByUid(uid: String, uid_2?: String): Array<Admin>
    indexByValid(valid: Number, valid_2?: Number): Array<Admin>
    indexByTime({after, before}): Array<Admin>
    /**
     * 重写push方法
     */
    push(...item: Array<Admin>): Array<Admin>
    /**
     * 重写unshift方法
     */
    unshift(...item: Array<Admin>): Array<Admin>
    /**
     * 分页查询
     */
    page(predicate: Function, index: Number | String, size: Number | String, params: Object): Array<Admin>
    /**
     * 移除数据
     */
    remove(...items: Array<Admin>): void
    /**
     * 联合查询，类似LEFT JOIN
     */
    eachFlat(array: Array<Object>, predicate: Function | String): Array<Object>
    /**
     * 联合查询，类似INNER JOIN
     */
    filterFlat(array: Array<Object>, predicate: Function | String): Array<Object>
}

interface Log {
    
    /**
     * 内容
     */
    content: String
    /**
     * 
     */
    id: Number
    /**
     * 创建时间
     */
    time: Number | Date
    /**
     * 类型
     */
    type: Number
    /**
     * 账号
     */
    uid: String
}

// @ts-ignore
interface LogSet extends Array<Log> {
    
    indexById(id: Number, id_2?: Number): Array<Log>
    indexByUid(uid: String, uid_2?: String): Array<Log>
    indexByTime({after, before}): Array<Log>
    /**
     * 重写push方法
     */
    push(...item: Array<Log>): Array<Log>
    /**
     * 重写unshift方法
     */
    unshift(...item: Array<Log>): Array<Log>
    /**
     * 分页查询
     */
    page(predicate: Function, index: Number | String, size: Number | String, params: Object): Array<Log>
    /**
     * 移除数据
     */
    remove(...items: Array<Log>): void
    /**
     * 联合查询，类似LEFT JOIN
     */
    eachFlat(array: Array<Object>, predicate: Function | String): Array<Object>
    /**
     * 联合查询，类似INNER JOIN
     */
    filterFlat(array: Array<Object>, predicate: Function | String): Array<Object>
}

interface Test {
    
    /**
     * 
     */
    bigint: Number | BigInt
    /**
     * 
     */
    bigUint: Number | BigInt
    /**
     * 
     */
    buffer: Buffer
    /**
     * 
     */
    float: Number
    /**
     * 
     */
    id: Number
    /**
     * 
     */
    int: Number
    /**
     * 
     */
    string: String
    /**
     * 
     */
    text: String
    /**
     * 
     */
    time: Number | Date
    /**
     * 
     */
    uint: Number
}

// @ts-ignore
interface TestSet extends Array<Test> {
    
    indexById(id: Number, id_2?: Number): Array<Test>
    /**
     * 重写push方法
     */
    push(...item: Array<Test>): Array<Test>
    /**
     * 重写unshift方法
     */
    unshift(...item: Array<Test>): Array<Test>
    /**
     * 分页查询
     */
    page(predicate: Function, index: Number | String, size: Number | String, params: Object): Array<Test>
    /**
     * 移除数据
     */
    remove(...items: Array<Test>): void
    /**
     * 联合查询，类似LEFT JOIN
     */
    eachFlat(array: Array<Object>, predicate: Function | String): Array<Object>
    /**
     * 联合查询，类似INNER JOIN
     */
    filterFlat(array: Array<Object>, predicate: Function | String): Array<Object>
}

interface Test2 {
    
    /**
     * 
     */
    pwd: String
    /**
     * 
     */
    str: String
    /**
     * 
     */
    test: String
    /**
     * 
     */
    test2: String
    /**
     * 
     */
    test3: Number
    /**
     * 账
	 *                 户
     */
    uid: String
}

// @ts-ignore
interface Test2Set extends Array<Test2> {
    
    /**
     * 重写push方法
     */
    push(...item: Array<Test2>): Array<Test2>
    /**
     * 重写unshift方法
     */
    unshift(...item: Array<Test2>): Array<Test2>
    /**
     * 分页查询
     */
    page(predicate: Function, index: Number | String, size: Number | String, params: Object): Array<Test2>
    /**
     * 移除数据
     */
    remove(...items: Array<Test2>): void
    /**
     * 联合查询，类似LEFT JOIN
     */
    eachFlat(array: Array<Object>, predicate: Function | String): Array<Object>
    /**
     * 联合查询，类似INNER JOIN
     */
    filterFlat(array: Array<Object>, predicate: Function | String): Array<Object>
}


export interface Storage {
    admin: AdminSet,
    log: LogSet,
    test: TestSet,
    test2: Test2Set
}
