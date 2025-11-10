<template>
	<div class="F__treeFilterTable__list">
		<!-- 主要内容区域 start -->
		<div class="F__main__content" :class="{ 'F__main__content--with-tree': showLeftTree }">
			<!--左侧树组件 start-->
			<div v-if="showLeftTree" class="F__left__tree">
				<div class="tree-container">
					<!-- 搜索框 -->
					<el-input
						v-model="treeSearchKeyword"
						placeholder="请输入关键字"
						class="tree-search"
						clearable
						@input="filterNode"
					>
						<template #prefix>
							<el-icon><Search /></el-icon>
						</template>
					</el-input>

					<!-- 树组件 -->
					<el-tree
						ref="treeRef"
						v-bind="mergedTreeProps"
						:data="treeData"
						:filter-node-method="filterNode"
						@node-click="handleNodeClick"
					>
						<template #default="{ node, data }">
							<div class="custom-tree-node">
								<span>{{ node.label }}</span>
								<el-dropdown
									@command="(command:any) => handleCommand(command, data)"
								>
									<el-button type="text" class="tree-dropdown-btn">
										<el-icon><More /></el-icon>
									</el-button>
									<template #dropdown>
										<slot name="treeNodeDropdown" :node-data="data" />
									</template>
								</el-dropdown>
							</div>
						</template>
					</el-tree>
				</div>
			</div>
			<!--左侧树组件 end-->
			<!--右侧内容 start-->
			<div :class="['F__right__content', { 'F__right__content--with-tree': showLeftTree }]">
				<!-- 搜索框 start -->
				<filter-box
					v-if="structuredData?.filter"
					ref="filterBox"
					:filter-item="structuredData?.filter?.filterItem"
					:button-list="structuredData?.filter?.buttons"
					v-bind="$attrs"
					@load="onFilterMounted"
					@handle-button-call-back="handleButtonCallBack"
				>
					<!-- 过滤框自定义 slot 中继 -->
					<template
						v-for="item in customFilterItemSlot"
						:key="item.name"
						#[item.name]="{ data }"
					>
						<slot :name="item.name" :data="data" :item="item" />
					</template>
					<!-- 过滤框自定义 slot 中继 -->
				</filter-box>

				<!-- 中间内容 -->
				<!--slot-->
				<div class="F__between__slot">
					<slot name="between" />
				</div>
				<!--slot-->

				<!-- 列表 -->
				<el-table
					ref="tableRef"
					v-bind="mergedTableProps"
					v-loading="loading"
					:data="tableData"
					:height="tableHeight"
					class="F__table"
					@selection-change="handleSelectionChange"
				>
					<template
						v-for="(item, index) in structuredData?.tableList?.columnTitle"
						:key="item.prop + '_' + index"
					>
						<el-table-column
							v-if="item.type === 'index'"
							:index="indexMethod"
							label="序号"
							type="index"
							align="center"
							width="56"
						/>
						<el-table-column
							v-else-if="item.type === 'checkbox'"
							type="selection"
							width="55"
						/>
						<el-table-column
							v-else
							v-bind="item"
							:prop="item.prop"
							:label="item.label"
							:align="item.align || 'center'"
						>
							<template v-if="item.slot" #default="scope">
								<slot :name="item.prop" :row="scope.row" :column="scope.column" :index="scope.$index" />
							</template>
							<template v-else #default="{ row }">
								<span :title="row[item.prop]">{{ row[item.prop] }}</span>
							</template>
						</el-table-column>
					</template>
				</el-table>
				<!-- 分页 -->
				<div class="pager">
					<el-pagination
						ref="paginationRef"
						v-model:current-page="pagination.currentPage"
						v-model:page-size="pagination.pageSize"
						:total="total"
						layout="total, sizes, prev, pager, next, jumper"
						:page-sizes="[10, 15, 20, 50]"
						@size-change="handlePageSizeChange"
						@current-change="handleCurrentPageChange"
					/>
				</div>
			</div>
			<!--右侧内容 end-->
		</div>
		<!-- 主要内容区域 end -->
	</div>
</template>

<script lang="ts" setup>
import { ref, computed, onBeforeUnmount, watch, nextTick, onMounted } from 'vue'
import FilterBox from './filterBox.vue'
import { StructuredData } from './types/StructuredData'
import { Search, More } from '@element-plus/icons-vue'
import { ElMessage, type TreeInstance } from 'element-plus'
import { PropType } from 'vue'

// 添加更严格的类型定义
// interface TableColumn {
// 	type?: 'index' | 'checkbox' | 'default'
// 	prop: string
// 	label: string
// 	minWidth?: string
// 	width?: string
// 	className?: string
// 	align?: 'left' | 'center' | 'right'
// 	sortable?: boolean
// 	fixed?: boolean | 'left' | 'right'
// 	slot?: boolean
// }

// interface Pagination {
// 	currentPage: number
// 	pageSize: number
// }

// interface TableData {
// 	tableData: any[]
// 	total: number
// }

// 定义 TreeNode 类型
interface TreeNode {
	id: string | number
	label: string
	children?: TreeNode[]
	[key: string]: any
}

// 定义 Props
const props = defineProps({
	structuredData: {
		type: Object as PropType<StructuredData>,
		required: true,
		validator: (value: StructuredData): boolean => {
			return Boolean(value && (value.filter || value.tableList))
		}
	},
	showLeftTree: {
		type: Boolean,
		default: false
	},
	treeData: {
		type: Array as PropType<TreeNode[]>,
		default: () => []
	},
	// 添加表头样式配置
	headerCellStyle: {
		type: Object,
		default: () => ({
			height: '48px',
			background: 'linear-gradient(180deg,#ffffff, #ffffff)',
			fontWeight: '400',
			color: '#282C38'
		})
	},
	// el-table 原生属性配置
	tableProps: {
		type: Object,
		default: () => ({})
	},
	// el-tree 原生属性配置
	treeProps: {
		type: Object,
		default: () => ({})
	}
})
// 引用区域
const tableRef = ref<HTMLElement>()
const paginationRef = ref<HTMLElement>()
const filterBox = ref<InstanceType<typeof FilterBox> | null>(null)

// 树相关默认配置
const defaultProps = {
	children: 'children',
	label: 'label',
}

// 定义颜色变量
const TEXT_COLOR = '#282C38'

// 合并 el-table 属性：内部定义的属性优先，外部设置无效；内部未定义的，外部设置有效
// border 默认值为 true，但可以通过外部传入修改
const mergedTableProps = computed(() => {
	const internalProps: Record<string, any> = {
		// 内部已定义的属性，外部无法覆盖
		'header-cell-style': props.headerCellStyle,
		'cell-style': { color: TEXT_COLOR },
		'show-overflow-tooltip': true,
		'row-key': 'id'
	}
	
	// border 默认值为 true，但允许外部覆盖
	const externalProps = { ...props.tableProps }
	const merged: Record<string, any> = { ...internalProps }
	
	// 如果外部没有传入 border，则使用默认值 true
	merged.border = externalProps.border !== undefined ? externalProps.border : true
	
	Object.keys(externalProps).forEach((key) => {
		// 如果内部没有定义该属性，则使用外部传入的值
		if (!(key in internalProps)) {
			merged[key] = externalProps[key]
		}
		// 如果内部已定义，则忽略外部传入的值（内部优先）
	})
	
	return merged
})

// 合并 el-tree 属性：内部定义的属性优先，外部设置无效；内部未定义的，外部设置有效
const mergedTreeProps = computed(() => {
	const internalProps: Record<string, any> = {
		// 内部已定义的属性，外部无法覆盖
		props: defaultProps,
		'node-key': 'id',
		'highlight-current': true,
		'default-expand-all': true
	}
	
	// 合并外部传入的属性，但只保留内部未定义的属性
	const externalProps = { ...props.treeProps }
	const merged: Record<string, any> = { ...internalProps }
	
	Object.keys(externalProps).forEach((key) => {
		// 如果内部没有定义该属性，则使用外部传入的值
		if (!(key in internalProps)) {
			merged[key] = externalProps[key]
		}
		// 如果内部已定义，则忽略外部传入的值（内部优先）
	})
	
	return merged
})

// 过滤筛选表单slot
const customFilterItemSlot = computed(() => {
	return (
		props.structuredData?.filter?.filterItem?.filter(
			(item: any) => item.type === 'slot',
		) || []
	)
})
// loading状态
const loading = ref(false)

// 列表数据和翻页
const tableData = ref([])
const total = ref(0)
const pagination = ref({ currentPage: 1, pageSize: 10 })

// 翻页处理
const handlePageSizeChange = (val: any) => {
	pagination.value.pageSize = val
	pagination.value.currentPage = 1
	fetchRemoteData()
}
const handleCurrentPageChange = (val: any) => {
	pagination.value.currentPage = val
	fetchRemoteData()
}

// filter按钮回调
const handleButtonCallBack = (method?: string, formData?: any) => {
	console.log(method, formData)
	pagination.value.pageSize = 10
	pagination.value.currentPage = 1
	fetchRemoteData()
	// ElMessage.success(method)
}

// 表格高度计算
const tableHeight = ref(0)
// 计算表格高度的函数
const calculateTableHeight = async () => {
	await nextTick()
	// 获取整个容器
	const container = document.querySelector('.F__treeFilterTable__list') as HTMLElement
	if (!container) return

	const containerHeight = container.getBoundingClientRect().height

	// 获取过滤框高度
	const filterBoxElement = container.querySelector('.F__filterBox') as HTMLElement
	const filterBoxHeight = filterBoxElement
		? filterBoxElement.getBoundingClientRect().height
		: 0

	// 获取中间插槽高度
	const betweenSlot = container.querySelector('.F__between__slot') as HTMLElement
	const betweenSlotHeight = betweenSlot
		? betweenSlot.getBoundingClientRect().height
		: 0

	// 获取分页器高度
	const paginationElement = container.querySelector('.el-pagination') as HTMLElement
	const paginationHeight = paginationElement
		? paginationElement.getBoundingClientRect().height // 加上margin-bottom的16px
		: 0

	// 计算表格可用高度
	tableHeight.value =
		containerHeight -
		filterBoxHeight -
		betweenSlotHeight -
		paginationHeight -
		24 // 适当的边距调整
}

// 子组件装载完毕
const onFilterMounted = async () => {
	await fetchRemoteData()
	await calculateTableHeight()
}

// 动态更新表格高度
onMounted(async () => {
	window.addEventListener('resize', calculateTableHeight)
	document.documentElement.style.setProperty('--text-color', TEXT_COLOR)
	// 确保在组件挂载后计算一次高度
	await calculateTableHeight()
})

// 监听数据变化，重新计算高度
watch(
	() => [tableData.value, loading.value],
	async () => {
		await calculateTableHeight()
	},
	{ deep: true }
)

// 监听左侧树显示状态的变化
watch(
	() => props.showLeftTree,
	async () => {
		await calculateTableHeight()
	}
)

// 树相关
const treeRef = ref<TreeInstance>()
const treeSearchKeyword = ref('')

// 搜索过滤方法
const filterNode = (value: string, data: TreeNode) => {
	if (!value) return true
	return data.label.includes(value)
}

// 监听搜索关键词变化
watch(treeSearchKeyword, (val) => {
	treeRef.value?.filter(val)
})

// 节点点击事件
const handleNodeClick = (data: TreeNode) => {
	emit('treeNodeClick', data)
}

// 下拉菜单命令处理
const handleCommand = (command: string, nodeData: TreeNode) => {
	emit('treeNodeCommand', { command, nodeData })
}

// 定义事件
const emit = defineEmits([
	'fetchListData',
	'treeNodeClick',
	'treeNodeCommand',
	'selectionChange',
])

// 获取表格数据
const fetchRemoteData = async () => {
	loading.value = true
	try {
		let p = {
			param: filterBox.value?.formModel,
			offset: pagination.value.currentPage || 1,
			limit: pagination.value.pageSize || 10,
		}
		emit('fetchListData', p, (res: any) => {
			if (!res) {
				throw new Error('No response data')
			}
			tableData.value = res.tableData
			total.value = res.total
			loading.value = false
		})
	} catch (error: unknown) {
		if (error instanceof Error) {
			ElMessage.error('数据加载失败：' + error.message)
		} else {
			ElMessage.error('数据加载失败')
		}
		loading.value = false
	}
}

// 默认序号生成
const indexMethod = (index: any) => {
	// console.log('index', index)
	let num = index + 1
	if (paginationRef.value) {
		num =
			pagination.value.pageSize * (pagination.value.currentPage - 1) + index + 1
	}
	return num
}

const selectedRows = ref<any[]>([])

const handleSelectionChange = (selection: any[]) => {
	selectedRows.value = selection
	emit('selectionChange', selection)
}

// 在 setup 中添加方法
const getFormData = () => {
	return filterBox.value?.formModel
}

// 暴露方法
defineExpose({
	getSelections: () => selectedRows.value,
	clearSelection: () => {
		(tableRef.value as any)?.clearSelection()
	},
	toggleRowSelection: (row: any, selected?: boolean) => {
		(tableRef.value as any)?.toggleRowSelection(row, selected)
	},
	toggleAllSelection: () => {
		(tableRef.value as any)?.toggleAllSelection()
	},
	fetchRemoteData,
	getFormData  // 添加新方法
})
</script>

<style scoped>
/* FilterTableList组件必须 start */
.F__treeFilterTable__list {
	height: 100%;
	width: 100%;
}

.F__treeFilterTable__list p {
	font-size: 12px;
	line-height: 2em;
}

.F__treeFilterTable__list .F__main__content {
	height: 100%;
	display: flex;
	gap: 1%;
}

.F__treeFilterTable__list .F__main__content--with-tree {
	display: flex;
	gap: 1%;
}

.F__treeFilterTable__list .F__left__tree {
	width: 15%;
	padding-right: 12px;
	height: 100%;
}

.F__treeFilterTable__list .tree-container {
	height: 100%;
	overflow: auto;
}

.F__treeFilterTable__list .tree-search {
	margin-bottom: 8px;
}

.F__treeFilterTable__list .custom-tree-node {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 14px;
	padding-right: 8px;
	height: 2em;
}

.F__treeFilterTable__list .tree-dropdown-btn {
	margin-left: 8px;
}

.F__treeFilterTable__list .custom-tree-node .el-dropdown {
	position: absolute;
	right: 10px;
	z-index: 1000;
}

.F__treeFilterTable__list .el-tree-node {
	height: 2em;
}

.F__treeFilterTable__list .F__right__content {
	width: 100%;
}

.F__treeFilterTable__list .F__right__content--with-tree {
	width: 84%;
}

.F__treeFilterTable__list .F__filterBox {
	border-bottom: 1px solid #ebeef5;
}

.F__treeFilterTable__list .F__filterBox .el-form-item {
	margin-bottom: 10px;
}

.F__treeFilterTable__list .F__between__slot {
	overflow: hidden;
}

.F__treeFilterTable__list .F__table {
	width: 100%;
	margin-bottom: 16px;
}

.F__treeFilterTable__list .el-table td,
.F__treeFilterTable__list .el-table th {
	padding: 6px 0;
}

.F__treeFilterTable__list .pager {
	/*margin-bottom: 16px;*/
	display: flex;
	justify-content: flex-end;
}

/* Element Plus 样式覆盖 */
.F__treeFilterTable__list :deep(.el-table) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-table__header) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-table__body) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-pagination) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-form-item__label) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-input__inner) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-select__input) {
	color: var(--text-color);
}

.F__treeFilterTable__list :deep(.el-date-editor .el-input__inner) {
	color: var(--text-color);
}
</style>
