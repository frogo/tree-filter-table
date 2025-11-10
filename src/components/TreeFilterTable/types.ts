export interface StructuredData {
  filter: {
    filterItem: FilterItem[];
    buttons: ButtonItem[];
  };
  tableList: {
    columnTitle: ColumnItem[];
    tableData: any[];
    hidePagination?: boolean;
  };
}

export interface FilterItem {
  type: string;
  label: string;
  name: string;
  prop: string;
  value?: any;
  placeholder?: string;
  options?: { label: string; value: any }[];
  hideLabel?: boolean;
  width?: string;
}

export interface ButtonItem {
  label: string;
  method: string;
  type?: string;
}

export interface ColumnItem {
  type?: string;
  prop?: string;
  label?: string;
  width?: string;
  minWidth?: string;
  align?: string;
  slot?: boolean;
  sortable?: boolean;
  fixed?: boolean;
  showOverflowTooltip?: boolean;
  [key: string]: any;
} 