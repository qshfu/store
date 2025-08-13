export interface Gen {
    appendSet(name: String, set: Object, remark?: String): void
    updateCol(name: String, set: Object): void
    renameSet(name: String, newName: String): void
    /**
     * @example
     * renameCol('name', {
     *     oldName: 'newName'
     * })
     */
    renameCol(name: String, set: Object): void
    deleteSet(name: String): void
    deleteCol(name: String, colName: String): void
    updateSetRemark(name: String, remark: String): void
    updateIndex(name: String, set: Object): void
    /**
     * 提交修改
     */
    submit(): void
}
