# TreeFilterTable 组件文档

## 组件背景

在当今的企业级后台系统中，列表页面是最基础且最常用的功能模块之一。传统的列表页面开发往往需要重复引入多个组件（如 Element Plus 的表格、分页器等），并手动处理筛选条件、布局适配等细节，这不仅增加了开发工作量，也降低了开发效率。

为此，我们基于 Element Plus 组件库，对筛选表单、表格列表、分页功能以及可选的左侧树形菜单进行了深度封装，推出了这款高度集成的列表组件。开发者只需通过配置化的 JSON 数据，即可快速构建功能完整的列表页面。同时，组件提供了丰富的自定义插槽和回调方法，满足各种定制化需求。

在布局方面，组件内置了自适应的高度计算逻辑，无需开发者额外处理页面布局问题。虽然组件已经覆盖了大多数常见场景，但如果您有特殊需求，欢迎提出建议，我们会持续优化和更新。

## 组件介绍
TreeFilterTable 是一个功能强大的后台管理系统列表页面组件，它集成了筛选、表格、分页等常用功能，并提供了丰富的自定义选项。该组件基于 Vue 3 + TypeScript 开发，采用 Element Plus 作为 UI 组件库，具有以下特点：

### 核心特性
1. **高度集成**
   - 集成了筛选、表格、分页等常用功能
   - 支持左侧目录树展示
   - 内置多种常用的筛选组件类型
   - 统一的配置化方案，减少重复代码

2. **灵活配置**
   - 支持多种筛选条件类型：输入框、下拉选择、日期范围、自定义插槽等
   - 表格列支持自定义渲染、排序、固定列等功能
   - 可配置的按钮组，支持自定义事件处理
   - 支持自定义表头样式和单元格样式

3. **丰富的交互**
   - 支持表格行选择、批量操作
   - 支持表格数据排序
   - 支持自定义操作列
   - 支持树形结构展示和操作
   - 支持表格数据刷新和重置

4. **强大的扩展性**
   - 提供多个自定义插槽，支持个性化定制
   - 支持自定义筛选组件
   - 支持自定义表格列渲染
   - 支持自定义树节点操作

5. **开发友好**
   - 完整的 TypeScript 类型支持
   - 详细的配置文档和示例
   - 统一的错误处理和提示
   - 支持响应式布局

### 适用场景
- 后台管理系统的列表页面
- 需要复杂筛选条件的查询页面
- 需要树形结构展示的数据页面
- 需要批量操作的数据管理页面
- 需要自定义渲染的数据展示页面

### 技术特点
- 基于 Vue 3 Composition API 开发
- 使用 TypeScript 确保类型安全
- 采用 Element Plus 组件库
- 支持按需加载
- 支持主题定制

## 安装

### 标准安装
```bash
# 使用 npm
npm install @smart-city-platform/tree-filter-table 

# 使用 yarn
yarn add @smart-city-platform/tree-filter-table

# 使用 pnpm
pnpm add @smart-city-platform/tree-filter-table
```

### 私有仓库安装
如果通过标准方式无法下载，请使用以下方式：

1. 直接安装：
```bash
npm install @smart-city-platform/tree-filter-table --registry=https://depend.iflytek.com/artifactory/api/npm/npm-repo/
```

2. 配置 .npmrc：
如果项目中已存在 `.npmrc` 文件，请添加以下配置：
```ini
@smart-city-platform:registry=https://depend.iflytek.com/artifactory/api/npm/npm-repo/
```

## 组件注册

### 全局注册
在项目的入口文件（如 `main.ts`）中注册组件：

基础依赖(必需）
```typescript
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
const app = createApp(App)
// 注册组件
app.use(ElementPlus)
app.mount('#app')
```
TreeFilterTable组件引入
```typescript
import { TreeFilterTable } from '@smart-city-platform/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
app.component('TreeFilterTable', TreeFilterTable)
```
亦可
```typescript
import TreeFilterTable from '@smart-city-platform/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
app.use(TreeFilterTable)
```

### 局部注册
在需要使用组件的 Vue 文件中局部注册：

```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    @fetch-list-data="fetchListData"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TreeFilterTable } from '@smart-city-platform/tree-filter-table'
import type { StructuredData } from '@shuaijin2/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
// 组件配置数据
const structuredData = ref({
  filter: {
    filterItem: [
      {
        type: "input",
        label: "名称",
        name: "name",
        placeholder: "请输入名称",
        prop: "name"
      }
    ],
    buttons: [
      {
        label: "查询",
        method: "query",
        type: "primary"
      }
    ]
  },
  tableList: {
    columnTitle: [
      {
        type: "index",
        label: "序号",
        width: "60px"
      },
      {
        prop: "name",
        label: "名称",
        width: "200px"
      }
    ],
    tableData: []
  }
})

// 获取表格数据
const fetchListData = (params: any, callback: Function) => {
  // 实现数据获取逻辑
  const mockData = {
    tableData: [
      { id: 1, name: '测试数据1' },
      { id: 2, name: '测试数据2' }
    ],
    total: 2
  }
  callback(mockData)
}
</script>
```

## 基础用法
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    :show-left-tree="true"
    :tree-data="treeData"
    @fetch-list-data="fetchListData"
    @handle-button-call-back="handleButtonCallBack"
  />
</template>
```

## Props

| 参数 | 说明 | 类型 | 必填 | 默认值 |
|------|------|------|------|--------|
| structuredData | 组件配置数据 | StructuredData | 是 | - |
| showLeftTree | 是否显示左侧目录树 | boolean | 否 | false |
| treeData | 目录树数据 | array | 否 | [] |
| headerCellStyle | 表头单元格样式 | object | 否 | { height: '48px', background: 'linear-gradient(180deg,#ffffff, #ffffff)', 'font-weight': '400', color: '#282C38' } |

### StructuredData 类型定义
```typescript
interface StructuredData {
  filter: {
    filterItem: FilterItem[];  // 筛选条件配置数组
    buttons: ButtonItem[];     // 按钮配置数组
  };
  tableList: {
    columnTitle: ColumnItem[]; // 表格列配置数组
    tableData: any[];         // 表格数据
    hidePagination?: boolean; // 是否隐藏分页
  };
}
```

### StructuredData 配置示例
```typescript
const structuredData = {
  // 筛选区域配置
  filter: {
    // 筛选条件配置
    filterItem: [
      {
        type: "select",           // 筛选框类型：select/input/daterange/datetimerange/slot
        label: "标准数据分类",     // 标签文本
        name: "dataClassCode",    // 字段名称
        options: [                // 选项数据（select类型必需）
          { label: "全部", value: "all" },
          { label: "分类1", value: "1" }
        ],
        placeholder: "请选择",     // 占位文本
        prop: "dataClassCode",    // 表单字段名
        value: "all",            // 默认值
        hideLabel: false,        // 是否隐藏标签
        width: "200px"           // 输入框宽度
      },
      {
        type: "input",           // 输入框类型
        label: "标准数据名称",
        name: "dataItemName",
        placeholder: "请输入标准数据名称",
        prop: "dataItemName",
        value: "",              // 默认值为空字符串
        width: "200px"
      },
      {
        type: "daterange",      // 日期范围选择器
        label: "入监日期",
        name: "rjrq",
        placeholder: ["开始日期", "结束日期"],
        prop: "rjrq",
        value: ["2024-01-01", "2024-12-31"]
      },
      {
        type: "slot",           // 自定义插槽类型
        label: "自定义筛选项",
        name: "customFilter",   // 用于标识自定义筛选项
        prop: "customFilter",   // 用于表单数据绑定
        value: "default",       // 默认值
        hideLabel: false
      }
    ],
    // 按钮配置
    buttons: [
      {
        label: "查询",          // 按钮文本
        method: "query",        // 按钮方法名
        type: "primary"         // 按钮类型：primary/success/warning/danger/info
      },
      {
        label: "重置",
        method: "reset",
        type: "primary"
      }
    ]
  },
  // 表格区域配置
  tableList: {
    // 表格列配置
    columnTitle: [
      {
        type: "checkbox",       // 复选框列
        width: "50px"
      },
      {
        type: "index",          // 序号列
        width: "60px",
        label: "序号"
      },
      {
        prop: "dataClassName",  // 列字段名
        width: "150px",         // 列宽度
        label: "标准数据分类",   // 列标题
        sortable: true,         // 是否可排序
        align: "center"         // 对齐方式：left/center/right
      },
      {
        prop: "dataItemName",
        width: "200px",
        label: "标准数据名称",
        showOverflowTooltip: true  // 是否显示省略提示
      },
      {
        prop: "createTime",
        width: "180px",
        label: "创建时间",
        sortable: true
      },
      {
        prop: "action",         // 操作列
        width: "180px",
        label: "操作",
        slot: true,            // 使用自定义插槽
        fixed: "right"         // 固定在右侧
      }
    ],
    // 表格数据
    tableData: [
      {
        id: "1",
        dataClassName: "分类1",
        dataItemName: "数据项1",
        createTime: "2024-01-01 12:00:00"
      }
    ],
    // 是否隐藏分页
    hidePagination: false
  }
}
```

### 字段说明

#### filter.filterItem 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| type | 筛选框类型 | string | select/input/daterange/datetimerange/slot | - |
| label | 标签文本 | string | - | - |
| name | 字段名称 | string | - | - |
| prop | 表单字段名 | string | - | - |
| value | 默认值 | any | - | - |
| placeholder | 占位文本 | string/string[] | - | - |
| options | 选项数据(select类型) | array | - | - |
| hideLabel | 是否隐藏标签 | boolean | - | false |
| width | 输入框宽度 | string | - | - |

#### filter.buttons 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| label | 按钮文本 | string | - | - |
| method | 按钮方法名 | string | - | - |
| type | 按钮类型 | string | primary/success/warning/danger/info | primary |

#### tableList.columnTitle 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| type | 列类型 | string | index/checkbox | - |
| prop | 列字段名 | string | - | - |
| label | 列标题 | string | - | - |
| width | 列宽度 | string | - | - |
| minWidth | 最小列宽 | string | - | - |
| align | 对齐方式 | string | left/center/right | center |
| slot | 是否使用作用域插槽 | boolean | - | false |
| sortable | 是否可排序 | boolean | - | false |
| fixed | 固定位置 | string | left/right | - |
| showOverflowTooltip | 是否显示省略提示 | boolean | - | false |

### headerCellStyle 默认值
```typescript
{
  height: '48px',
  background: 'linear-gradient(180deg,#ffffff, #ffffff)',
  'font-weight': '400',
  color: '#282C38'  // 可以通过这个属性自定义表头文字颜色
}
```

### 自定义表头样式示例
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    :header-cell-style="{
      height: '48px',
      background: 'linear-gradient(180deg,#ffffff, #ffffff)',
      'font-weight': '500',
      color: '#409EFF'  // 自定义表头文字颜色
    }"
  />
</template>
```

### tableList 配置项
| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| columnTitle | 表格列配置 | ColumnItem[] | - |
| tableData | 表格数据 | any[] | [] |
| hidePagination | 是否隐藏分页 | boolean | false |

## 筛选区域配置

### FilterItem 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| type | 筛选框类型 | string | input/select/daterange/datetimerange/slot | - |
| label | 标签文本 | string | - | - |
| prop | 字段名 | string | - | - |
| value | 默认值 | any | - | - |
| placeholder | 占位文本 | string | - | - |
| options | 选项数据(select类型) | array | - | - |
| slotName | 自定义插槽名 | string | - | - |
| hideLabel | 是否隐藏标签 | boolean | - | false |
| css | 自定义样式 | string | - | - |
| width | 输入框宽度 | string | - | - |
| name | 字段名称 | string | - | - |

### ButtonItem 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| label | 按钮文本 | string | - | - |
| method | 按钮方法名 | string | - | - |
| type | 按钮类型 | string | primary/success/warning/danger/info | primary |

## 表格区域配置

### ColumnItem 配置项
| 参数 | 说明 | 类型 | 可选值 | 默认值 |
|------|------|------|------|--------|
| type | 列类型 | string | index/checkbox | - |
| prop | 字段名 | string | - | - |
| label | 列标题 | string | - | - |
| align | 对齐方式 | string | left/center/right | center |
| slot | 是否使用作用域插槽 | boolean | - | false |
| [key: string] | 任意 Element Plus Table Column 属性 | any | - | - |

### 表格列配置示例
```typescript
const columnTitle = [
  {
    type: "index",
    width: "60px",
    label: "序号"
  },
  {
    prop: "name",
    label: "名称",
    width: "200px",
    sortable: true,
    showOverflowTooltip: true,
    align: "left",
    // 可以传入任意 Element Plus Table Column 支持的属性
    resizable: true,
    formatter: (row: any) => row.name.toUpperCase(),
    filters: [
      { text: 'A', value: 'A' },
      { text: 'B', value: 'B' }
    ],
    filterMethod: (value: string, row: any) => row.name.startsWith(value)
  }
]
```

注意事项：
1. 除了基本的配置项外，您可以直接传入任何 Element Plus Table Column 支持的属性
2. 所有传入的属性都会被直接绑定到 el-table-column 组件上
3. 常用的额外属性包括：
   - width/minWidth: 列宽度
   - sortable: 是否可排序
   - resizable: 是否可调整宽度
   - showOverflowTooltip: 是否显示省略提示
   - filters: 过滤选项
   - filterMethod: 过滤方法
   - formatter: 格式化函数
   - fixed: 固定列位置
   - className: 自定义类名
   - headerAlign: 表头对齐方式
   - align: 列对齐方式

## 目录树配置

### TreeData 配置项
```typescript
interface TreeNode {
  id: number | string;
  label: string;
  children?: TreeNode[];
  [key: string]: any;
}
```

## Events

| 事件名 | 说明 | 回调参数 |
|------|------|------|
| fetch-list-data | 获取表格数据 | (pagination, callback) |
| handle-button-call-back | 按钮点击回调 | (method, formData) |
| row-click | 行点击事件 | (row, column, event) |
| checkbox-click | 复选框选择事件 | (selection, row) |
| checkbox-all-click | 全选事件 | (selection) |
| tree-node-click | 树节点点击事件 | (nodeData) |
| tree-node-command | 树节点命令事件 | ({command, nodeData}) |
| load | 组件加载完成事件 | - |

## Slots

### 1. 自定义筛选项
自定义筛选项需要两个步骤：

1. 在 `filterItem` 中配置自定义筛选项：
```typescript
const structuredData = {
  filter: {
    filterItem: [
      {
        type: "slot",  // 必须设置为 slot 类型
        label: "自定义数据名称1",
        placeholder: "请输入自定义数据名称1",
        name: "radio",  // 用于标识这个自定义筛选项
        value: "1",     // 默认值
        prop: "radio",  // 用于表单数据绑定的字段名
        hideLabel: false
      },
      {
        type: "slot",
        label: "自定义数据名称2",
        placeholder: "请输入自定义数据名称2",
        name: "switch",
        value: true,
        prop: "switch",
        hideLabel: false
      }
    ]
  }
}
```

2. 使用对应的具名插槽实现自定义内容：
```vue
<template>
  <TreeFilterTable :structured-data="structuredData">
    <!-- radio 类型的自定义筛选项 -->
    <template #radio="{ data }">
      <el-radio-group v-model="data.radio">
        <!-- v-model 需要和 filterItem 中 prop 字段保持一致 -->
        <el-radio label="radio1" value="1" />
        <el-radio label="radio2" value="2" />
      </el-radio-group>
    </template>

    <!-- switch 类型的自定义筛选项 -->
    <template #switch="{ data }">
      <el-switch v-model="data.switch" />
    </template>
  </TreeFilterTable>
</template>
```

注意事项：
1. `type` 必须设置为 "slot"
2. `name` 属性用于标识自定义筛选项，需要和插槽名称保持一致
3. `prop` 属性用于表单数据绑定的字段名，需要和自定义组件中的 v-model 保持一致
4. `value` 属性设置默认值
5. 插槽中的 `data` 参数包含当前筛选项的所有配置数据
6. 可以通过 `data.prop` 获取字段名，用于表单数据绑定

### 2. 中间区域
```vue
<template #between>
  <!-- 自定义内容 -->
</template>
```

### 3. 表格列自定义
表格列自定义需要两个步骤：

1. 在 `columnTitle` 中配置自定义列：
```typescript
const structuredData = {
  tableList: {
    columnTitle: [
      // ... 其他列配置
      {
        prop: "action",      // 列字段名
        width: "180",        // 列宽度
        label: "操作",       // 列标题
        slot: true          // 必须设置为 true，表示使用自定义插槽
      }
    ]
  }
}
```

2. 使用对应的具名插槽实现自定义内容：
```vue
<template>
  <TreeFilterTable :structured-data="structuredData">
    <!-- action 列的自定义内容 -->
    <template #action="scope">
      <el-button link type="primary" @click="handleRowEdit(scope.row)">
        编辑
      </el-button>
      <el-button link type="danger" @click="handleRowDelete(scope.row)">
        删除
      </el-button>
    </template>
  </TreeFilterTable>
</template>

<script setup>
// 行编辑处理函数
const handleRowEdit = (row) => {
  ElMessage.info('行编辑：' + JSON.stringify(row))
}

// 行删除处理函数
const handleRowDelete = (row) => {
  ElMessage.info('行删除：' + JSON.stringify(row))
}
</script>
```

注意事项：
1. 在列配置中必须设置 `slot: true`
2. 插槽名称需要和列的 `prop` 属性保持一致
3. 插槽参数 `scope` 包含以下属性：
   - `row`: 当前行的数据
   - `column`: 当前列的配置
   - `index`: 当前行的索引
4. 可以通过 `scope.row` 访问当前行的所有数据
5. 可以添加多个按钮或其他自定义内容
6. 按钮事件处理函数可以接收行数据作为参数

### 4. 树节点下拉菜单
```vue
<template #treeNodeDropdown="{ nodeData }">
  <el-dropdown-menu>
    <el-dropdown-item command="edit">编辑</el-dropdown-item>
    <el-dropdown-item command="delete">删除</el-dropdown-item>
    <el-dropdown-item command="add">添加子节点</el-dropdown-item>
  </el-dropdown-menu>
</template>
```

## 方法

| 方法名 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| getSelections | 获取表格选中行数据 | - | 选中的行数据数组 |
| clearSelection | 清空表格选中行 | - | - |
| toggleRowSelection | 切换行选中状态 | (row, selected) | - |
| toggleAllSelection | 切换全选状态 | - | - |
| fetchRemoteData | 刷新表格数据 | - | - |
| getFormData | 获取表单数据 | - | 表单数据对象 |

## 使用示例

### 1. 基础用法
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    @fetch-list-data="fetchListData"
  />
</template>
```

### 2. 带目录树用法
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    :show-left-tree="true"
    :tree-data="treeData"
    @tree-node-click="handleTreeNodeClick"
  />
</template>
```

### 3. 自定义筛选项
```vue
<template>
  <TreeFilterTable :structured-data="structuredData">
    <template #radio="{ data }">
      <el-radio-group v-model="data.radio">
        <el-radio label="1">选项1</el-radio>
        <el-radio label="2">选项2</el-radio>
      </el-radio-group>
    </template>
  </TreeFilterTable>
</template>
```

### 4. 获取选中行数据
```vue
<template>
  <TreeFilterTable
    ref="treeFilterTable"
    :structured-data="structuredData"
  />
</template>

<script setup>
const treeFilterTable = ref(null)

const getSelectedRows = () => {
  const selections = treeFilterTable.value.getSelections()
  console.log('选中的行数据：', selections)
}
</script>
```

### 5. 刷新表格数据
```vue
<template>
  <TreeFilterTable
    ref="treeFilterTable"
    :structured-data="structuredData"
  />
</template>

<script setup>
const treeFilterTable = ref(null)

const refreshTableData = () => {
  if (treeFilterTable.value) {
    treeFilterTable.value.fetchRemoteData()
    ElMessage.success('数据刷新成功')
  }
}
</script>
```

### 6. 获取表单数据
```vue
<template>
  <TreeFilterTable
    ref="treeFilterTable"
    :structured-data="structuredData"
  />
</template>

<script setup>
const treeFilterTable = ref(null)

const getFormData = () => {
  if (treeFilterTable.value) {
    const formData = treeFilterTable.value.getFormData()
    ElMessage.success('表单数据：' + JSON.stringify(formData))
  }
}
</script>
```

### 7. 表格选择操作
```vue
<template>
  <TreeFilterTable
    ref="treeFilterTable"
    :structured-data="structuredData"
  />
</template>

<script setup>
const treeFilterTable = ref(null)

// 全选表格数据
const selectAllTableData = () => {
  if (treeFilterTable.value) {
    treeFilterTable.value.toggleAllSelection()
    ElMessage.success('已全选表格数据')
  }
}

// 清除表格选择
const clearTableSelection = () => {
  if (treeFilterTable.value) {
    treeFilterTable.value.clearSelection()
    ElMessage.success('已清除表格选择')
  }
}

// 获取已选择的行数据
const getSelectedRows = () => {
  if (treeFilterTable.value) {
    const selectedRows = treeFilterTable.value.getSelections()
    if (selectedRows && selectedRows.length > 0) {
      ElMessage.success(`已选择 ${selectedRows.length} 行数据`)
      console.log('已选择的行数据：', selectedRows)
    } else {
      ElMessage.warning('未选择任何数据')
    }
  }
}
</script>
```

### 8. 左侧树控制
```vue
<template>
  <TreeFilterTable
    ref="treeFilterTable"
    :structured-data="structuredData"
    :show-left-tree="showLeftTree"
  />
</template>

<script setup>
const showLeftTree = ref(true)

// 切换左侧树显示
const toggleLeftTree = () => {
  showLeftTree.value = !showLeftTree.value
  ElMessage.success(showLeftTree.value ? '已显示左侧树' : '已隐藏左侧树')
}
</script>
```

### 9. 控制分页显示
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
  />
</template>

<script setup>
const structuredData = ref({
  filter: {
    // ... 筛选配置
  },
  tableList: {
    columnTitle: [
      // ... 列配置
    ],
    tableData: [],
    hidePagination: true  // 隐藏分页
  }
})
</script>
```

## 注意事项
1. 组件依赖 Element Plus，请确保项目中已安装
2. 表格数据获取需要实现 fetch-list-data 事件
3. 自定义筛选项需要同时配置 type: 'slot' 和对应的 slotName
4. 表格列自定义需要设置 slot: true
5. 目录树数据需要符合 TreeNode 接口定义
6. 表格选中行数据可以通过 ref 调用 getSelections 方法获取
7. 表头样式可以通过 headerCellStyle 属性自定义，支持所有 CSS 样式属性，包括：
   - height: 表头高度
   - background: 背景样式
   - font-weight: 字体粗细
   - color: 文字颜色
8. 表单数据可以通过 getFormData 方法获取
9. 使用 fetchRemoteData 方法可以手动刷新表格数据
10. 使用 toggleAllSelection 和 clearSelection 方法可以控制表格选择状态
11. 通过 tableList.hidePagination 可以控制分页的显示与隐藏

## 常见问题
1. 如何获取表格选中行数据？
   - 通过 ref 调用 getSelections 方法
   - 通过 checkbox-click 和 checkbox-all-click 事件获取

2. 如何自定义筛选项？
   - 配置 type: 'slot' 和 slotName
   - 使用对应的具名插槽

3. 如何控制目录树显示？
   - 设置 show-left-tree 属性
   - 提供 tree-data 数据

4. 如何自定义表格列？
   - 配置 slot: true
   - 使用对应的具名插槽

5. 如何刷新表格数据？
   - 使用 fetchRemoteData 方法
   - 该方法会重新触发 fetch-list-data 事件

6. 如何获取表单数据？
   - 通过 getFormData 方法获取
   - 返回包含所有筛选条件当前值的对象
   - 需要先获取组件实例的引用

7. 如何控制表格选择状态？
   - 使用 toggleAllSelection 方法进行全选
   - 使用 clearSelection 方法清除选择
   - 使用 getSelections 方法获取选中数据

8. 如何控制左侧树的显示？
   - 通过 show-left-tree 属性控制
   - 可以动态切换显示状态

9. 如何控制分页显示？
   - 在 tableList 配置中设置 hidePagination 属性
   - 设置为 true 时隐藏分页
   - 设置为 false 时显示分页（默认值）

## 更新日志
### v1.0.0
- 初始版本发布
- 支持基础筛选和表格功能
- 支持自定义筛选项
- 支持目录树展示
- 支持表格数据刷新
- 支持表单数据获取
- 支持表格选择操作
- 支持左侧树显示控制
- 支持分页显示控制

### 表格属性
除了以下默认属性外，您可以直接传入任何 Element Plus Table 支持的属性：

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 表格数据 | array | [] |
| height | 表格高度 | string/number | 自动计算 |
| header-cell-style | 表头样式 | object | { height: '48px', background: 'linear-gradient(180deg,#ffffff, #ffffff)', 'font-weight': '400', color: '#282C38' } |
| cell-style | 单元格样式 | object | { color: '#282C38' } |
| show-overflow-tooltip | 是否显示省略提示 | boolean | true |
| border | 是否显示边框 | boolean | true |
| row-key | 行数据的 Key | string | 'id' |

### 使用示例
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    :show-left-tree="true"
    :tree-data="treeData"
    @fetch-list-data="fetchListData"
    <!-- 可以传入任何 Element Plus Table 支持的属性 -->
    :max-height="500"
    :stripe="true"
    :highlight-current-row="true"
    :row-class-name="tableRowClassName"
    :default-sort="{ prop: 'date', order: 'descending' }"
    :span-method="objectSpanMethod"
    :summary-method="getSummaries"
    :row-style="rowStyle"
    :cell-class-name="cellClassName"
    :header-row-style="headerRowStyle"
    :header-row-class-name="headerRowClassName"
    :row-class-name="rowClassName"
    :empty-text="emptyText"
    :default-expand-all="true"
    :expand-row-keys="expandKeys"
    :tree-props="treeProps"
    :lazy="true"
    :load="load"
    :indent="20"
    :size="'small'"
    :fit="true"
    :show-header="true"
    :highlight-current-row="true"
    :current-row-key="currentRowKey"
    :row-class-name="rowClassName"
    :row-style="rowStyle"
    :cell-class-name="cellClassName"
    :header-row-class-name="headerRowClassName"
    :header-row-style="headerRowStyle"
    :row-key="rowKey"
    :empty-text="emptyText"
    :default-sort="{ prop: 'date', order: 'descending' }"
    :tooltip-effect="'dark'"
    :show-summary="true"
    :sum-text="'合计'"
    :summary-method="getSummaries"
    :span-method="objectSpanMethod"
    :select-on-indeterminate="true"
    :indent="20"
    :lazy="true"
    :load="load"
    :tree-props="treeProps"
    :default-expand-all="true"
    :expand-row-keys="expandKeys"
    :current-row-key="currentRowKey"
    :row-key="rowKey"
    :empty-text="emptyText"
    :default-sort="{ prop: 'date', order: 'descending' }"
    :tooltip-effect="'dark'"
    :show-summary="true"
    :sum-text="'合计'"
    :summary-method="getSummaries"
    :span-method="objectSpanMethod"
    :select-on-indeterminate="true"
  />
</template>

<script setup lang="ts">
// 示例方法
const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex === 1) {
    return 'warning-row'
  } else if (rowIndex === 3) {
    return 'success-row'
  }
  return ''
}

const objectSpanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (rowIndex % 2 === 0) {
    if (columnIndex === 0) {
      return {
        rowspan: 2,
        colspan: 1
      }
    } else if (columnIndex === 1) {
      return {
        rowspan: 0,
        colspan: 0
      }
    }
  }
}

const getSummaries = (param) => {
  const { columns, data } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }
    const values = data.map(item => Number(item[column.property]))
    if (!values.every(value => isNaN(value))) {
      sums[index] = values.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    } else {
      sums[index] = 'N/A'
    }
  })
  return sums
}

const rowStyle = ({ row, rowIndex }) => {
  if (rowIndex === 1) {
    return {
      backgroundColor: '#fdf6ec',
      color: '#f56c6c'
    }
  }
}

const cellClassName = ({ row, column, rowIndex, columnIndex }) => {
  if (rowIndex === 2 && columnIndex === 1) {
    return 'warning-cell'
  }
}

const headerRowStyle = ({ row, rowIndex }) => {
  return {
    backgroundColor: '#f5f7fa',
    color: '#606266'
  }
}

const headerRowClassName = ({ row, rowIndex }) => {
  return 'header-row'
}

const rowClassName = ({ row, rowIndex }) => {
  if (rowIndex === 1) {
    return 'warning-row'
  } else if (rowIndex === 3) {
    return 'success-row'
  }
  return ''
}

const load = (tree, treeNode, resolve) => {
  setTimeout(() => {
    resolve([
      {
        id: 31,
        label: '一级 3-1',
        children: [{
          id: 311,
          label: '二级 3-1-1'
        }]
      }
    ])
  }, 1000)
}

const treeProps = {
  children: 'children',
  label: 'label'
}

const expandKeys = [1, 2, 3]
const currentRowKey = 1
const rowKey = 'id'
const emptyText = '暂无数据'
</script>

<style>
.warning-row {
  background-color: #fdf6ec;
}
.success-row {
  background-color: #f0f9eb;
}
.warning-cell {
  background-color: #fdf6ec;
}
.header-row {
  background-color: #f5f7fa;
}
</style>

### 树组件属性
除了以下默认属性外，您可以直接传入任何 Element Plus Tree 支持的属性和事件：

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 展示数据 | array | [] |
| props | 配置选项 | object | { children: 'children', label: 'label' } |
| filter-node-method | 对树节点进行筛选时执行的方法 | Function | - |
| node-key | 每个树节点用来作为唯一标识的属性 | string | 'id' |
| highlight-current | 是否高亮当前选中节点 | boolean | true |
| default-expand-all | 是否默认展开所有节点 | boolean | true |

### 树组件使用示例
```vue
<template>
  <TreeFilterTable
    :structured-data="structuredData"
    :show-left-tree="true"
    :tree-data="treeData"
    <!-- 可以传入任何 Element Plus Tree 支持的属性 -->
    :accordion="true"
    :indent="20"
    :icon-class="'el-icon-star-on'"
    :lazy="true"
    :load="load"
    :draggable="true"
    :allow-drop="allowDrop"
    :allow-drag="allowDrag"
    :expand-on-click-node="false"
    :check-on-click-node="true"
    :current-node-key="currentNodeKey"
    :filter-node-method="filterNode"
    :props="{
      children: 'children',
      label: 'label',
      disabled: 'disabled',
      isLeaf: 'isLeaf'
    }"
    <!-- 可以监听任何 Element Plus Tree 支持的事件 -->
    @node-click="handleNodeClick"
    @node-contextmenu="handleNodeContextMenu"
    @check-change="handleCheckChange"
    @check="handleCheck"
    @current-change="handleCurrentChange"
    @node-expand="handleNodeExpand"
    @node-collapse="handleNodeCollapse"
    @node-drag-start="handleDragStart"
    @node-drag-enter="handleDragEnter"
    @node-drag-leave="handleDragLeave"
    @node-drag-over="handleDragOver"
    @node-drag-end="handleDragEnd"
    @node-drop="handleDrop"
  />
</template>

<script setup lang="ts">
// 示例方法
const load = (node, resolve) => {
  if (node.level === 0) {
    return resolve([{ name: 'region' }])
  }
  if (node.level > 1) return resolve([])

  const hasChild = Math.random() > 0.5
  setTimeout(() => {
    const data = hasChild
      ? [
          { name: 'zone' }
        ]
      : []
    resolve(data)
  }, 500)
}

const allowDrop = (draggingNode, dropNode, type) => {
  if (type === 'inner') {
    return true
  }
  return false
}

const allowDrag = (node) => {
  return node.level !== 1
}

const handleNodeClick = (data, node, element) => {
  console.log('节点点击', data, node, element)
}

const handleNodeContextMenu = (event, data, node) => {
  console.log('节点右键点击', event, data, node)
}

const handleCheckChange = (data, checked, indeterminate) => {
  console.log('节点选中状态变化', data, checked, indeterminate)
}

const handleCheck = (data, { checkedNodes, checkedKeys }) => {
  console.log('节点选中', data, checkedNodes, checkedKeys)
}

const handleCurrentChange = (data, node) => {
  console.log('当前选中节点变化', data, node)
}

const handleNodeExpand = (data, node, element) => {
  console.log('节点展开', data, node, element)
}

const handleNodeCollapse = (data, node, element) => {
  console.log('节点收起', data, node, element)
}

const handleDragStart = (node, event) => {
  console.log('拖拽开始', node, event)
}

const handleDragEnter = (draggingNode, dropNode, event) => {
  console.log('拖拽进入', draggingNode, dropNode, event)
}

const handleDragLeave = (draggingNode, dropNode, event) => {
  console.log('拖拽离开', draggingNode, dropNode, event)
}

const handleDragOver = (draggingNode, dropNode, event) => {
  console.log('拖拽经过', draggingNode, dropNode, event)
}

const handleDragEnd = (draggingNode, dropNode, dropType, event) => {
  console.log('拖拽结束', draggingNode, dropNode, dropType, event)
}

const handleDrop = (draggingNode, dropNode, dropType, event) => {
  console.log('拖拽放置', draggingNode, dropNode, dropType, event)
}

const filterNode = (value, data) => {
  if (!value) return true
  return data.label.includes(value)
}

const currentNodeKey = '1'
</script>
```

注意事项：
1. 除了基本的配置项外，您可以直接传入任何 Element Plus Tree 支持的属性
2. 所有传入的属性都会被直接绑定到 el-tree 组件上
3. 如果传入的属性与默认属性冲突，传入的属性会覆盖默认属性
4. 常用的额外属性包括：
   - accordion: 是否每次只打开一个同级树节点
   - indent: 相邻级节点间的水平缩进
   - icon-class: 自定义树节点的图标
   - lazy: 是否懒加载子节点数据
   - load: 加载子节点数据的方法
   - draggable: 是否开启拖拽节点功能
   - allow-drop: 判断节点能否被拖拽放置
   - allow-drag: 判断节点能否被拖拽
   - expand-on-click-node: 是否在点击节点的时候展开或者收缩节点
   - check-on-click-node: 是否在点击节点的时候选中节点
   - current-node-key: 当前选中的节点
   - filter-node-method: 对树节点进行筛选时执行的方法
   - props: 配置选项，包括：
     - children: 指定子树为节点对象的某个属性值
     - label: 指定节点标签为节点对象的某个属性值
     - disabled: 指定节点选择框是否禁用为节点对象的某个属性值
     - isLeaf: 指定节点是否为叶子节点
5. 常用的事件包括：
   - node-click: 当节点被点击的时候触发
   - node-contextmenu: 当某一节点被鼠标右键点击时会触发
   - check-change: 当复选框被点击的时候触发
   - check: 当复选框被点击的时候触发
   - current-change: 当前选中节点变化时触发
   - node-expand: 当节点被展开的时候触发
   - node-collapse: 当节点被关闭的时候触发
   - node-drag-start: 节点开始拖拽时触发
   - node-drag-enter: 拖拽进入其他节点时触发
   - node-drag-leave: 拖拽离开某个节点时触发
   - node-drag-over: 在拖拽节点时触发
   - node-drag-end: 拖拽结束时触发
   - node-drop: 拖拽成功完成时触发
