1、列表是我们现在PC后台系统中十分常用的功能。  
2、通常我们在项目中开发列表功能，需要先引入element-plus库的el-table组件，再根据对应的需求，引入分页组件和开发筛选条件，这样开发一个列表页，我们就要频繁重复前面的操作，需要引入不同组件，需要考虑页面宽高的适应，这样使得我们的工作效率不能很好得到提高。  
3、所以我们根据elementPlus提供的组件对筛选、列表、翻页进行了二次封装，我们只需要传入对应的JSON数据即可生成通用包含筛选和分页的列表页，当然筛选、列表、分页均支持插入自定义内容，同时我们也提供了常用的回调方法，必要时我们只需要在自己的页面调用这些回调方法即可。  
4、列表宽高适应，组件中也已经做了处理，我们开发过程中不需要额外花时间去处理这些布局问题。  
5、由于开发组件时间有限，仅适用日常简单列表处理，可能会有未能满足的需求和缺陷，如使用者在使用中未满足，也请多多包涵，如有通用的需求，可以给出建议，作者会尽快修复。

<font color=red>提示：组件已集成到快速开发框架PC端中（src/components目录下），我们使用快速开发框架搭建工程后，根据以下步骤引入使用即可。</font>  
## 一、js引入组件（全局）
通常在main.ts中引入
```
import TreeFilterTable from '@smart-city-platform/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
app.use(TreeFilterTable)
```
亦可
```
import { TreeFilterTable } from '@smart-city-platform/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
app.component('TreeFilterTable', TreeFilterTable)
```
## 一、js引入组件（局部）
通常在main.ts中引入
```
import { TreeFilterTable } from '@smart-city-platform/tree-filter-table'
import type { StructuredData } from '@shuaijin2/tree-filter-table'
import '@smart-city-platform/tree-filter-table/dist/tree-filter-table.css
```
## 三、template中使用组件
```
<TreeFilterTable
  ref="TreeFilterTableRef"
  :structuredData="structuredData"
>
</TreeFilterTable>
```
## 四、structuredData为传入数据，需要包含filter和tableList两个对象，格式如下（API文档会详细介绍filter和tableList数据结构）
```
structuredData: {
  filter: {},
  tableList: {}
}
```

