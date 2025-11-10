// 输入框属性接口
export interface InputProps {
	maxlength?: number
	showWordLimit?: boolean
	disabled?: boolean
	readonly?: boolean
	size?: 'large' | 'default' | 'small'
	prefixIcon?: string
	suffixIcon?: string
	clearable?: boolean
	showPassword?: boolean
	placeholder?: string
	[key: string]: any // 允许其他 el-input 属性
}

// 下拉选择框属性接口
export interface SelectProps {
	multiple?: boolean
	disabled?: boolean
	size?: 'large' | 'default' | 'small'
	clearable?: boolean
	filterable?: boolean
	allowCreate?: boolean
	noDataText?: string
	noMatchText?: string
	loading?: boolean
	loadingText?: string
	[key: string]: any // 允许其他 el-select 属性
}

// 日期选择器属性接口
export interface DatePickerProps {
	disabled?: boolean
	size?: 'large' | 'default' | 'small'
	clearable?: boolean
	placeholder?: string
	startPlaceholder?: string
	endPlaceholder?: string
	format?: string
	valueFormat?: string
	[key: string]: any // 允许其他 el-date-picker 属性
}

// 筛选项接口
export interface FilterItem {
	label: string
	prop: string | string[]
	type: 'input' | 'select' | 'datetimerange' | 'daterange' | 'slot'
	placeholder?: string
	options?: { label: string; value: string | number }[]
	hideLabel?: boolean
	css?: string
	name?: string
	value?: any
	width?: string
	// 日期选择器专用属性
	startText?: string
	endText?: string
	// 新增：各类型组件的原生属性
	inputProps?: InputProps
	selectProps?: SelectProps
	datePickerProps?: DatePickerProps
}

// 按钮项接口
export interface ButtonItem {
	label: string
	method: string
	type?: string
}

export interface StructuredData {
	filter?: {
		filterItem: FilterItem[]
		buttons: ButtonItem[]
	}
	tableList?: {
		columnTitle: TableColumnItem[]
		tableData: any
	}
}
interface TableColumnItem {
	type?: string
	prop: string
	label: string
	minWidth?: string
	width?: string
	className?: string
	align?: string
	slot?: boolean // 确保存在，避免 TS 报错
	sortable?: boolean
	fixed?: any // true  'right' 'left'
}
