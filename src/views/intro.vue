<template>
  <div class="intro-container">
    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane label="DEMO 示例" name="demo" class="h-full">
        <div class="demo-container h-full">
          <TreeFilterTable
            ref="treeFilterTableRef"
            :structured-data="structuredData"
            :show-left-tree="showLeftTree"
            :tree-data="treeData"
            @fetch-list-data="fetchListData"
            @handle-button-call-back="handleButtonCallBack"
            @load="onFilterMounted"
            @tree-node-click="handleTreeNodeClick"
            @tree-node-command="handleTreeNodeCommand"
          >
            <!---slot过滤条件项自定义 start-->
            <template #radio="{ data }: { data: { radio: string } }">
              <el-radio-group v-model="data.radio">
                <el-radio label="radio1" value="1" />
                <el-radio label="radio2" value="2" />
              </el-radio-group>
            </template>

            <template #switch="{ data }: { data: { switch: boolean } }">
              <el-switch v-model="data.switch" />
            </template>
            <!--slot过滤条件项自定义 end-->

            <!--slot中间区域自定义 start-->
            <template #between>
              <div class="top-title-handle">
                <div class="left-view">
                  <div class="sep-div" />
                  <div class="main-title">标准数据列表</div>
                </div>
                <div>
                  <span v-for="i in btnList" :key="i.method" class="btn-text">
                    <el-button
                      :type="i.method === 'batch-delete' ? 'danger' : 'primary'"
                      link
                      @click="handleButtonMethod(i.method)"
                    >
                      <el-icon class="mr-1">
                        <Plus v-if="i.method === 'data-add'" />
                        <Delete v-else />
                      </el-icon>
                      {{ i.name }}
                    </el-button>
                  </span>
                </div>
              </div>
            </template>
            <!--slot中间区域自定义 end-->

            <!-- slot表格列自定义 start -->
            <template #action="scope">
              <el-button link type="primary" @click="handleRowEdit(scope.row)">
                编辑
              </el-button>
              <el-button link type="danger" @click="handleRowDelete(scope.row)">
                删除
              </el-button>
            </template>
            <!-- slot表格列自定义 end -->

            <!-- 自定义下拉菜单内容 -->
            <template #treeNodeDropdown="{ nodeData }">
              <el-dropdown-menu>
                <el-dropdown-item command="edit">编辑</el-dropdown-item>
                <el-dropdown-item command="delete">删除</el-dropdown-item>
                <el-dropdown-item command="add">添加子节点</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </TreeFilterTable>

          <!-- 添加右侧浮动操作栏 -->
          <div class="floating-sidebar" :class="{ 'expanded': isSidebarExpanded }">
            <div class="sidebar-header" @click="isSidebarExpanded = !isSidebarExpanded">
              <span class="title">一些方法</span>
              <el-icon class="expand-icon" :class="{ 'is-expanded': isSidebarExpanded }">
                <ArrowRight />
              </el-icon>
            </div>
            <div class="sidebar-content">
              <div class="button-item">
                <el-button
                  :type="showLeftTree ? 'primary' : 'default'"
                  circle
                  @click="toggleLeftTree"
                >
                  <el-icon><Menu /></el-icon>
                </el-button>
                <span class="button-label">{{ showLeftTree ? '隐藏左侧树' : '显示左侧树' }}</span>
              </div>

              <div class="button-item">
                <el-button type="primary" circle @click="refreshTableData">
                  <el-icon><Refresh /></el-icon>
                </el-button>
                <span class="button-label">刷新列表数据</span>
              </div>

              <div class="button-item">
                <el-button type="primary" circle @click="getFormData">
                  <el-icon><Document /></el-icon>
                </el-button>
                <span class="button-label">获取表单数据</span>
              </div>

              <div class="button-item">
                <el-button type="primary" circle @click="selectAllTableData">
                  <el-icon><Select /></el-icon>
                </el-button>
                <span class="button-label">全选表格数据</span>
              </div>

              <div class="button-item">
                <el-button type="primary" circle @click="getSelectedRows">
                  <el-icon><List /></el-icon>
                </el-button>
                <span class="button-label">获取已选择的行数据</span>
              </div>

              <div class="button-item">
                <el-button type="primary" circle @click="clearTableSelection">
                  <el-icon><CircleClose /></el-icon>
                </el-button>
                <span class="button-label">清除表格选择</span>
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="使用文档" name="docs">
        <div class="docs-container">
          <div class="markdown-body" v-html="markdownContent"></div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TreeFilterTable from '../components/TreeFilterTable/index.vue'
import { marked } from 'marked'
import type { StructuredData } from '../components/TreeFilterTable/types'
import { Menu, Refresh, Document, Select, CircleClose, List, ArrowRight, Plus, Delete } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { BASE_PATH } from '../config'
import '../styles/markdown.css'

const activeTab = ref('demo')
const markdownContent = ref('')
const treeFilterTableRef = ref(null)
const showLeftTree = ref(true)
const isSidebarExpanded = ref(false)

// 模拟接口返回的配置数据
const mockStructureData = {
  filter: {
    filterItem: [
      {
        type: "select",
        label: "标准数据分类",
        name: "dataClassCode",
        options: [
          { label: "全部", value: "all" },
          { label: "分类1", value: "1" },
          { label: "分类5", value: "5" },
          { label: "分类10", value: "10" }
        ],
        placeholder: "",
        prop: "dataClassCode",
        value: "all",
        // 新增：el-select 的原生属性配置
				selectProps: {
					clearable: true,
					filterable: true,
					size: 'default',
					noDataText: '暂无数据',
					noMatchText: '无匹配数据'
				}
      },
      {
        type: "input",
        label: "标准数据名称",
        name: "dataItemName",
        placeholder: "请输入标准数据名称",
        prop: "dataItemName",
        value: "TEST",
        hideLabel: false,
        width: "230px",
        // 新增：el-input 的原生属性配置
				inputProps: {
					maxlength: 50,
					showWordLimit: true,
					clearable: false,
					size: 'default',
					// prefixIcon: 'Search'
				}
      },
      {
        type: "daterange",
        label: "入监日期：",
        name: "rjrq",
        placeholder: "",
        prop: "rjrq",
        value: ["2022-01-01", "2023-06-01"]
      },
      {
        type: "datetimerange",
        label: "释放时间：",
        name: "sfrq",
        placeholder: "",
        prop: "sfrq",
        value: ["2022-01-01 18:12:23", "2023-06-01 19:12:23"]
      },
      {
        type: "slot",
        label: "自定义数据名称1",
        placeholder: "请输入自定义数据名称1",
        name: "radio",
        value: "1",
        prop: "radio",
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
    ],
    buttons: [
      { label: "查询", method: "query", type: "primary" },
      { label: "重置", method: "reset", type: "primary" },
      { label: "清空", method: "empty", type: "primary" }
    ]
  },
  tableList: {
    columnTitle: [
      {
        type: "checkbox",
        width: "",
      },
      {
        type: "index",
        width: "",
        label: "序号"
      },
      {
        prop: "dataClassName",
        width: "",
        label: "标准数据分类",
        sortable: true
      },
      {
        prop: "dataItemName",
        width: "",
        label: "标准数据名称"
      },
      {
        prop: "dataItem",
        width: "",
        label: "标准数据参数名"
      },
      {
        prop: "dataTypeName",
        width: "",
        label: "数据类型"
      },
      {
        prop: "createTime",
        width: "180",
        label: "创建时间",
        sortable: true
      },
      {
        prop: "remark",
        width: "",
        label: "备注"
      },
      {
        prop: "action",
        width: "220",
        label: "操作",
        slot: true
      }
    ],
    hidePagination: false,
    tableData: []
  }
}

// 模拟接口返回的表格数据
const mockTableData = {
  errorCode: "0",
  errorMessage: "success",
  data: [
    {
      id: "1",
      dataClassCode: "分类1",
      dataClassName: "分类122222",
      dataItemName: "参数名1",
      dataItem: "参数名1",
      dataTypeCode: "名称1",
      dataTypeName: "名称1",
      remark: "备注1",
      dictTypeCode: "类型1",
      dictTypeRemark: "类型1",
      createTime: new Date().toLocaleString()
    },
    {
      id: "2",
      dataClassCode: "分类2",
      dataClassName: "分类2",
      dataItemName: "参数名2",
      dataItem: "参数名2",
      dataTypeCode: "名称2",
      dataTypeName: "名称2",
      remark: "备注2",
      dictTypeCode: "类型2",
      dictTypeRemark: "类型2",
      createTime: new Date().toLocaleString()
    },
    {
      id: "3",
      dataClassCode: "分类3",
      dataClassName: "分类3",
      dataItemName: "参数名3",
      dataItem: "参数名3",
      dataTypeCode: "名称3",
      dataTypeName: "名称3",
      remark: "备注3",
      dictTypeCode: "类型3",
      dictTypeRemark: "类型3",
      createTime: new Date().toLocaleString()
    }
  ],
  total: 28,
  hasNote: false,
  level: null,
  success: true,
  title: null
}

const structuredData = ref<StructuredData | null>(null)
const treeData = ref([
  {
    id: 1,
    label: '一级节点',
    children: [
      {
        id: 2,
        label: '二级节点 1',
      },
      {
        id: 3,
        label: '二级节点 2',
      },
    ],
  }
])

onMounted(async () => {
  structuredData.value = mockStructureData
  // 加载文档内容
  try {
    const response = await fetch(`${BASE_PATH}README.md`)
    const text = await response.text()
    markdownContent.value = marked(text)
  } catch (error) {
    console.error('加载文档失败:', error)
  }
})

// 处理按钮回调方法
const handleButtonCallBack = (method: string, formData: any) => {
  ElMessage.info(`触发的 method: ${method}`)
  ElMessage.info(`表单数据: ${JSON.stringify(formData)}`)
}

const btnList = ref([
  {
    name: '新增',
    method: 'data-add',
    icon: 'plus',
  },
  {
    name: '批量删除',
    method: 'batch-delete',
    icon: 'delete',
  },
])

// 处理按钮方法
const handleButtonMethod = (method: string) => {
  switch (method) {
    case 'data-add':
      ElMessage.info('点击了新增按钮')
      break
    case 'batch-delete':
      const selectedRows = treeFilterTableRef.value?.getSelections()
      if (selectedRows && selectedRows.length > 0) {
        ElMessage.info(`准备删除选中的 ${selectedRows.length} 条数据`)
      } else {
        ElMessage.warning('请先选择要删除的数据')
      }
      break
  }
}

// 数据获取
const fetchListData = async (p: any, cb: Function) => {
  try {
    let pagerObj = { currentPage: p.offset, pageSize: p.limit }
    let params = { ...pagerObj, ...p.param }
    console.log('入参：', params)

    // 更新模拟数据中的创建时间
    const updatedData = mockTableData.data.map(item => ({
      ...item,
      createTime: new Date().toLocaleString()
    }))

    const { errorCode, errorMessage, total } = mockTableData
    const data = updatedData

    if (errorCode === '0' && data && data.length > 0) {
      let resObj = { tableData: data.slice(0, 10), total: total }
      setTimeout(() => {
        cb && cb(resObj)
      }, 500)
    } else {
      ElMessage.error(errorMessage)
    }
  } catch (error: any) {
    ElMessage.error('获取数据列表失败:', error)
  }
}

const handleRowEdit = (row: any) => {
  ElMessage.info('行编辑：' + JSON.stringify(row))
}

const handleRowDelete = (row: any) => {
  ElMessage.info('行删除：' + JSON.stringify(row))
}

const onFilterMounted = () => {
  ElMessage.info('filter组件加载完成')
}

const handleTreeNodeClick = (nodeData: any) => {
  ElMessage.info('节点被点击：' + JSON.stringify(nodeData))
  updateTableData()
}

const handleTreeNodeCommand = ({ command, nodeData }: { command: string, nodeData: any }) => {
  ElMessage.info('下拉菜单命令：' + command + '，节点数据：' + JSON.stringify(nodeData))
}

const updateTableData = () => {
  if (treeFilterTableRef.value) {
    treeFilterTableRef.value.fetchRemoteData()
  }
}

// 添加获取表单数据的方法
const getFormData = () => {
  if (treeFilterTableRef.value) {
    const formData = treeFilterTableRef.value.getFormData()
    ElMessage.success('表单数据：' + JSON.stringify(formData))
  }
}

// 添加刷新列表数据的方法
const refreshTableData = () => {
  if (treeFilterTableRef.value) {
    treeFilterTableRef.value.fetchRemoteData()
    ElMessage.success('数据刷新成功')
  }
}

// 添加全选表格数据的方法
const selectAllTableData = () => {
  if (treeFilterTableRef.value) {
    treeFilterTableRef.value.toggleAllSelection()
    ElMessage.success('已全选表格数据')
  }
}

// 添加清除表格选择的方法
const clearTableSelection = () => {
  if (treeFilterTableRef.value) {
    treeFilterTableRef.value.clearSelection()
    ElMessage.success('已清除表格选择')
  }
}

// 添加获取已选择行数据的方法
const getSelectedRows = () => {
  if (treeFilterTableRef.value) {
    const selectedRows = treeFilterTableRef.value.getSelections()
    if (selectedRows && selectedRows.length > 0) {
      ElMessage.success(`已选择 ${selectedRows.length} 行数据`)
      console.log('已选择的行数据：', selectedRows)
    } else {
      ElMessage.warning('未选择任何数据')
    }
  }
}

// 切换左侧树显示
const toggleLeftTree = () => {
  showLeftTree.value = !showLeftTree.value
  ElMessage.success(showLeftTree.value ? '已显示左侧树' : '已隐藏左侧树')
}
</script>

<style scoped>
.intro-container {
  padding: 5px;
  height: 100%;
}

.demo-container {
  padding: 20px;
  background-color: #fff;
  border-radius: 4px;
  height: 100%;
  position: relative;
}

.docs-container {
  padding: 40px;
  background-color: #fff;
  border-radius: 8px;
  max-width: 1200px;
  margin: 0 auto;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

:deep(.el-tabs__content) {
  height: calc(100vh - 120px);
  overflow-y: auto;
}

:deep(.markdown-body) {
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.8;
  color: #2c3e50;
  font-size: 16px;
}

:deep(.markdown-body h1) {
  font-size: 2.5em;
  margin: 1.5em 0 1em;
  padding: 0.5em 0;
  border-bottom: 3px solid #42b983;
  color: #1a1a1a;
  font-weight: 600;
  letter-spacing: -0.5px;
  position: relative;
}

:deep(.markdown-body h1::before) {
  content: '';
  position: absolute;
  left: -20px;
  top: 0;
  height: 100%;
  width: 4px;
  background: #42b983;
  border-radius: 2px;
}

:deep(.markdown-body h2) {
  font-size: 1.8em;
  margin: 1.5em 0 1em;
  padding: 0.4em 0;
  border-bottom: 2px solid #eaecef;
  color: #1a1a1a;
  font-weight: 600;
  letter-spacing: -0.3px;
  position: relative;
}

:deep(.markdown-body h2::before) {
  content: '';
  position: absolute;
  left: -15px;
  top: 0;
  height: 100%;
  width: 3px;
  background: #42b983;
  border-radius: 2px;
}

:deep(.markdown-body h3) {
  font-size: 1.4em;
  margin: 1.2em 0 0.8em;
  color: #1a1a1a;
  font-weight: 600;
  position: relative;
  padding-left: 15px;
}

:deep(.markdown-body h3::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 6px;
  background: #42b983;
  border-radius: 50%;
}

:deep(.markdown-body p) {
  margin: 1em 0;
  line-height: 1.8;
  color: #2c3e50;
}

:deep(.markdown-body code) {
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 0.9em;
  background-color: rgba(66, 185, 131, 0.1);
  border-radius: 4px;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
  color: #476582;
}

:deep(.markdown-body pre) {
  padding: 16px;
  overflow: auto;
  font-size: 0.9em;
  line-height: 1.6;
  background-color: #f8f9fa;
  border-radius: 6px;
  margin: 1em 0;
  border: 1px solid #eaecef;
  position: relative;
}

:deep(.markdown-body pre::before) {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #42b983, #3aa876);
  border-radius: 6px 6px 0 0;
}

:deep(.markdown-body pre code) {
  padding: 0;
  margin: 0;
  background-color: transparent;
  border: 0;
  color: #24292e;
}

:deep(.markdown-body blockquote) {
  padding: 1em 1.5em;
  color: #6a737d;
  border-left: 4px solid #42b983;
  background-color: #f8f9fa;
  border-radius: 0 6px 6px 0;
  margin: 1.5em 0;
  position: relative;
}

:deep(.markdown-body blockquote::before) {
  content: '"';
  position: absolute;
  left: 0.5em;
  top: 0;
  font-size: 3em;
  color: #42b983;
  opacity: 0.2;
  font-family: Georgia, serif;
}

:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  padding-left: 2em;
  margin: 1em 0;
}

:deep(.markdown-body li) {
  margin: 0.5em 0;
  line-height: 1.8;
  position: relative;
}

:deep(.markdown-body ul li::before) {
  content: '';
  position: absolute;
  left: -1.2em;
  top: 0.8em;
  width: 6px;
  height: 6px;
  background: #42b983;
  border-radius: 50%;
}

:deep(.markdown-body table) {
  display: block;
  width: 100%;
  overflow: auto;
  margin: 1.5em 0;
  border-spacing: 0;
  border-collapse: collapse;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

:deep(.markdown-body table th),
:deep(.markdown-body table td) {
  padding: 12px 16px;
  border: 1px solid #eaecef;
}

:deep(.markdown-body table th) {
  background: linear-gradient(to bottom, #f8f9fa, #f1f3f5);
  font-weight: 600;
  color: #2c3e50;
  text-align: left;
}

:deep(.markdown-body table tr) {
  background-color: #fff;
  border-top: 1px solid #eaecef;
  transition: background-color 0.2s ease;
}

:deep(.markdown-body table tr:hover) {
  background-color: #f8f9fa;
}

:deep(.markdown-body table tr:nth-child(2n)) {
  background-color: #f8f9fa;
}

:deep(.markdown-body hr) {
  height: 2px;
  padding: 0;
  margin: 2em 0;
  background: linear-gradient(90deg, transparent, #42b983, transparent);
  border: 0;
}

:deep(.markdown-body img) {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 1.5em 0;
  transition: transform 0.3s ease;
}

:deep(.markdown-body img:hover) {
  transform: translateY(-2px);
}

:deep(.markdown-body a) {
  color: #42b983;
  text-decoration: none;
  transition: all 0.2s ease;
  border-bottom: 1px solid transparent;
}

:deep(.markdown-body a:hover) {
  color: #3aa876;
  border-bottom-color: #3aa876;
}

:deep(.markdown-body strong) {
  font-weight: 600;
  color: #2c3e50;
  padding: 0 0.2em;
}

:deep(.markdown-body em) {
  font-style: italic;
  color: #2c3e50;
}

:deep(.markdown-body del) {
  text-decoration: line-through;
  color: #6a737d;
  opacity: 0.8;
}

:deep(.markdown-body .highlight) {
  margin: 1.5em 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

:deep(.markdown-body .highlight pre) {
  margin: 0;
  border-radius: 0;
  border: none;
}

:deep(.markdown-body .highlight .pl-s .pl-pds .pl-s1),
:deep(.markdown-body .highlight .pl-sr),
:deep(.markdown-body .highlight .pl-sr .pl-cce),
:deep(.markdown-body .highlight .pl-sr .pl-sre),
:deep(.markdown-body .highlight .pl-sr .pl-sra) {
  color: #032f62;
}

:deep(.markdown-body .highlight .pl-sr .pl-cce) {
  font-weight: bold;
  color: #22863a;
}

:deep(.markdown-body .highlight .pl-mh),
:deep(.markdown-body .highlight .pl-mh .pl-en),
:deep(.markdown-body .highlight .pl-ms) {
  font-weight: bold;
  color: #005cc5;
}

:deep(.markdown-body .highlight .pl-mi) {
  font-style: italic;
  color: #24292e;
}

:deep(.markdown-body .highlight .pl-mb) {
  font-weight: bold;
  color: #24292e;
}

:deep(.markdown-body .highlight .pl-md) {
  color: #b31d28;
  background-color: #ffeef0;
}

:deep(.markdown-body .highlight .pl-mi1) {
  color: #22863a;
  background-color: #f0fff4;
}

:deep(.markdown-body .highlight .pl-mc) {
  color: #e36209;
  background-color: #ffebda;
}

:deep(.markdown-body .highlight .pl-mi2) {
  color: #f6f8fa;
  background-color: #005cc5;
}

:deep(.markdown-body .highlight .pl-mdr) {
  font-weight: bold;
  color: #6f42c1;
}

:deep(.markdown-body .highlight .pl-ba) {
  color: #586069;
}

:deep(.markdown-body .highlight .pl-sg) {
  color: #959da5;
}

:deep(.markdown-body .highlight .pl-corl) {
  text-decoration: underline;
  color: #032f62;
}

/* 样式 */
.top-title-handle {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 28px;
  margin-top: 8px;
  margin-bottom: 8px;
}

.left-view {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.sep-div {
  height: 14px;
  width: 4px;
  border-radius: 3px;
  border-left: solid 4px rgba(71, 113, 212, 1);
  margin-right: 8px;
}

.main-title {
  font-size: 15px;
  font-weight: bold;
  color: #0b2d58;
}

.btn-text {
  padding-right: 1em;
}

.iconfont {
  margin-right: 5px;
}

.floating-sidebar {
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
}

.floating-sidebar .sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  background: #f5f7fa;
  cursor: pointer;
  border-bottom: 1px solid #e4e7ed;
}

.floating-sidebar .sidebar-header .title {
  font-size: 14px;
  font-weight: bold;
  color: #606266;
}

.floating-sidebar .sidebar-header .expand-icon {
  transition: transform 0.3s ease;
}

.floating-sidebar .sidebar-header .expand-icon.is-expanded {
  transform: rotate(90deg);
}

.floating-sidebar .sidebar-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
}

.floating-sidebar .button-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.floating-sidebar .button-label {
  font-size: 13px;
  color: #606266;
  white-space: nowrap;
}

.floating-sidebar .el-button {
  margin: 0;
}

/* 收起状态 */
.floating-sidebar:not(.expanded) .sidebar-content {
  display: none;
}

.floating-sidebar:not(.expanded) {
  width: auto;
}

/* 展开状态 */
.floating-sidebar.expanded {
  width: auto;
}

.mr-1 {
  margin-right: 4px;
}
</style>
