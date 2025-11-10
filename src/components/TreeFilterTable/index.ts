import TreeFilterTable from './index.vue'

// 默认导出插件，用于 app.use() 方式
export default {
  install: (app: any) => {
    app.component('TreeFilterTable', TreeFilterTable)
  }
}

// 命名导出，用于 app.component() 方式
export { TreeFilterTable }