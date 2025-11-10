<template>
	<div class="F__filterBox">
		<el-form :inline="true" :model="formModel" class="demo-form-inline">
			<el-row :gutter="16" class="filter-row">
				<el-col
					v-for="(item, index) in filterItem"
					:key="'el-form' + index"
					:span="6"
				>
					<el-form-item
						:label="item.hideLabel ? '' : item.label"
						:style="item.css || ''"
						style="width: 100%"
					>
						<!-- 输入框 -->
						<el-input
							v-if="item.type === 'input'"
							v-model="formModel[Array.isArray(item.prop) ? item.prop[0] : item.prop]"
							:placeholder="item.placeholder"
							:style="{ width: item.width || '100%' }"
							v-bind="item.inputProps || {}"
						/>

						<!-- 下拉选择框 -->
						<el-select
							v-if="item.type === 'select'"
							v-model="formModel[Array.isArray(item.prop) ? item.prop[0] : item.prop]"
							:placeholder="item.placeholder"
							:style="{ width: item.width || '100%' }"
							v-bind="item.selectProps || {}"
							@change="handleSelectChange(item)"
						>
							<el-option
								v-for="(_item, _index) in item.options"
								:key="'options' + _index"
								:label="_item.label"
								:value="_item.value"
							/>
						</el-select>

						<!-- 时间选择 -->
						<el-date-picker
							v-if="item.type === 'datetimerange'"
							v-model="formModel[item.name]"
							:shortcuts="shortcuts"
							type="datetimerange"
							value-format="YYYY-MM-DD HH:mm:ss"
							format="YYYY-MM-DD HH:mm:ss"
							range-separator="~"
							:start-placeholder="item.startText || '开始时间'"
							:end-placeholder="item.endText || '结束时间'"
							:style="{ width: item.width || '100%' }"
							v-bind="item.datePickerProps || {}"
						/>

						<!-- 日期选择 -->
						<el-date-picker
							v-if="item.type === 'daterange'"
							v-model="formModel[item.name]"
							:shortcuts="shortcuts"
							type="daterange"
							value-format="YYYY-MM-DD"
							format="YYYY-MM-DD"
							range-separator="~"
							:start-placeholder="item.startText || '开始日期'"
							:end-placeholder="item.endText || '结束日期'"
							:style="{ width: item.width || '100%' }"
							v-bind="item.datePickerProps || {}"
						/>

						<!-- 自定义插槽 -->
						<slot
							v-if="item.type === 'slot'"
							:name="item.name"
							:data="formModel"
						/>
					</el-form-item>
				</el-col>
				<el-col :span="6" class="button-col">
					<el-form-item v-if="buttonList.length" class="button-form-item">
						<el-button
							v-for="(item, index) in buttonList"
							:key="index"
							:type="item.type"
							@click="handleFunctionCallback(item.method)"
						>
							{{ item.label }}
						</el-button>
					</el-form-item>
				</el-col>
			</el-row>

			<!-- 按钮组 -->
		</el-form>
	</div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { FilterItem, ButtonItem } from './types/StructuredData'

interface Props {
	filterItem: FilterItem[]
	buttonList: ButtonItem[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
	(_event: 'handleButtonCallBack', _method: string, _formData: any): void
	(
		_event: 'selectChange',
		_data: { currentSelect: string | string[]; filterItem: any },
	): void
	(_event: 'load'): void
}>()

const formModel = ref<Record<string, any>>({})

const shortcuts = [
	{
		text: '近一周',
		value: () => {
			const end = new Date()
			const start = new Date()
			// start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
			start.setDate(start.getDate() - 7)
			return [start, end]
		},
	},
	{
		text: '近一月',
		value: () => {
			const end = new Date()
			const start = new Date()
			start.setMonth(start.getMonth() - 1)
			return [start, end]
		},
	},
	{
		text: '近三个月',
		value: () => {
			const end = new Date()
			const start = new Date()
			start.setMonth(start.getMonth() - 3)
			return [start, end]
		},
	},
]
const formAsParameter = computed(() => {
	const formCopy = JSON.parse(JSON.stringify(formModel.value))

	props.filterItem.forEach((item) => {
		if (
			(item.type === 'datetimerange' || item.type === 'daterange') &&
			Array.isArray(item.prop)
		) {
			const dateName = formCopy[item.name as string]
			formCopy[item.prop[0]] = dateName ? dateName[0] : ''
			formCopy[item.prop[1]] = dateName ? dateName[1] : ''
			delete formCopy[item.name as string]
		}
	})

	return formCopy
})

// 判断是否是合法的日期数组（支持 YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss）
const isValidDateArray = (arr: unknown): boolean => {
	if (!Array.isArray(arr) || arr.length !== 2) return false

	const datePattern = /^\d{4}-\d{2}-\d{2}$/
	const dateTimePattern = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/

	return arr.every(
		(date) =>
			typeof date === 'string' &&
			(datePattern.test(date) || dateTimePattern.test(date)),
	)
}
// 判断item是否有value属性
const hasValue = (item: any): boolean => {
	return (
		item !== undefined &&
		item !== null &&
		item.value !== undefined &&
		item.value !== null
	)
}

const initForm = (filterItem: FilterItem[]) => {
	const obj: Record<string, any> = {}
	filterItem.forEach((item) => {
		if (item.type === 'datetimerange' || item.type === 'daterange') {
			console.log(item.value)
			if (isValidDateArray(item.value)) {
				obj[item.name as string] = item.value
			} else {
				obj[item.name as string] = []
			}
		} else {
			if (hasValue(item)) {
				console.log('value', item.value)
				obj[item.name as string] = item.value
			} else {
				obj[item.name as string] = ''
			}

			// console.log(obj, item.name, item.value)
		}
	})

	console.log('obj', obj)
	return obj
}

onMounted(() => {
	if (props.filterItem.length > 0) {
		formModel.value = initForm(props.filterItem)
		emit('load')
	}
})

// 重置
const reset = () => {
	formModel.value = {}
	// console.log(this.filterItem)
	formModel.value = initForm(props.filterItem)
	// console.log('this.formModel', this.formModel)
}
// 清空
const empty = () => {
	Object.keys(formModel.value).forEach((item) => {
		formModel.value[item] = ''
	})
}
// 添加字符串索引签名
const methodMap: { [key: string]: () => void } = {
	reset,
	empty,
}

const handleFunctionCallback = (method: string) => {
	if (typeof method !== 'string') {
		throw new Error('传入的 method 参数必须是字符串类型')
	}
	const handler = methodMap[method]
	if (handler) {
		handler()
	} else {
		console.warn(`未定义的方法: ${method}`)
	}
	emit('handleButtonCallBack', method, formAsParameter.value)
}

const handleSelectChange = (item: FilterItem) => {
	emit('selectChange', {
		currentSelect: item.prop,
		filterItem: formAsParameter.value,
	})
}
// 将方法暴露给父组件
defineExpose({
	// formAsParameter,
	formModel,
})
</script>

<style lang="less">
.F__filterBox {
	padding: 0;
}

.filter-row {
	display: flex;
	flex-wrap: wrap;
}

.button-col {
	margin-left: auto;
	text-align: right;
}
.button-form-item {
	display: flex;
	justify-content: flex-end;
	margin-right: 0 !important;
}
</style>
