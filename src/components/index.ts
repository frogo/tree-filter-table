import TreeFilterTable from './TreeFilterTable/index.vue'

// 创建插件对象
const plugin = {
  install: (app: any) => {
    app.component('TreeFilterTable', TreeFilterTable)
    // 未来可以在这里添加更多组件
    // app.component('TableDialog', TableDialog)
  }
}

// 默认导出插件，用于全局注册
export default plugin

// 命名导出组件，用于局部使用
export { TreeFilterTable }

// 导出类型定义
export type {
  StructuredData,
  FilterItem,
  ButtonItem,
  InputProps,
  SelectProps,
  DatePickerProps
} from './TreeFilterTable/types/StructuredData'

// 未来可以在这里导出更多组件
// export { TableDialog }
//export { default as MyInput } from './MyInput'
// 其他组件...