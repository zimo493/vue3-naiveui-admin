type Component = import("vue").Component;
type VNode = import("vue").VNode;
type GridFromItem = import("naive-ui").GridItemProps & import("naive-ui").FormItemProps;

/**
 * 表单组件类型
 */
type CompType =
  | "input"
  | "textarea"
  | "number"
  | "password"
  | "select"
  | "radio"
  | "radio-button"
  | "checkbox"
  | "date"
  | "time"
  | "color-picker"
  | "slider"
  | "switch"
  | "tree-select"
  | "text"
  | Component
  | (() => VNode);

/**
 * 基础表单项配置
 */
interface BaseFormItemConfig {
  /** 字段名 */
  name: string;
  /** 标签文本 */
  label?: string;
  /** 组件类型，默认 input */
  component?: CompType;
  /** 栅格跨度 1-24 */
  span?: number;
  /** 字典编码 */
  dict?: string;
  /** 是否隐藏字段 */
  hidden?: boolean;
  /** 组件属性 */
  props?: Record<string, any>;
  /** 表单项属性 */
  formItemProps?: Omit<GridFromItem, "path" | "span" | "label">;
  /** 标签提示信息 */
  labelMessage?: string;
  /** 是否反转标签提示图标位置 */
  labelReverse?: boolean;
  /** 组件下方的块状提示信息 */
  blockMessage?: string | Component | (() => VNode);
  /** 组件插槽 */
  slots?: Record<string, (val: never) => VNode[]>;
}

/**
 * 输入框配置
 */
interface InputFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component?: "input";
  /** 组件属性 */
  props?: import("naive-ui").InputProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NInput>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 文本域配置
 */
interface TextareaFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "textarea";
  /** 组件属性 */
  props?: import("naive-ui").InputProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NInput>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 密码框配置
 */
interface PasswordFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "password";
  /** 组件属性 */
  props?: import("naive-ui").InputProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NInput>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 数字输入框配置
 */
interface NumberFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "number";
  /** 组件属性 */
  props?: import("naive-ui").InputNumberProps;
  /** 不支持字典 */
  dict?: never;
}

/**
 * 选择器配置
 */
interface SelectFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "select";
  /** 组件属性 */
  props?: import("naive-ui").SelectProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NSelect>["$slots"];
}

/**
 * 树选择器配置
 */
interface TreeSelectFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "tree-select";
  /** 组件属性 */
  props?: import("naive-ui").TreeSelectProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NTreeSelect>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 单选组配置
 */
interface RadioGroupFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "radio";
  /** 组件属性 */
  props?: import("naive-ui").RadioGroupProps & {
    options: import("naive-ui").SelectOption[];
  };
}

/**
 * 单选按钮组配置
 */
interface RadioButtonGroupFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "radio-button";
  /** 组件属性 */
  props?: import("naive-ui").RadioGroupProps & {
    options: import("naive-ui").SelectOption[];
  };
}

/**
 * 多选组配置
 */
interface CheckboxGroupFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "checkbox";
  /** 组件属性 */
  props?: import("naive-ui").CheckboxGroupProps & {
    options: import("naive-ui").SelectOption[];
  };
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NCheckboxGroup>["$slots"];
}

/**
 * 日期选择器配置
 */
interface DatePickerFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "date";
  /** 组件属性 */
  props?: import("naive-ui").DatePickerProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NDatePicker>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 时间选择器配置
 */
interface TimePickerFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "time";
  /** 组件属性 */
  props?: import("naive-ui").TimePickerProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NTimePicker>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 颜色选择器配置
 */
interface ColorPickerFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "color-picker";
  /** 组件属性 */
  props?: import("naive-ui").ColorPickerProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NColorPicker>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 滑块配置
 */
interface SliderFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "slider";
  /** 组件属性 */
  props?: import("naive-ui").SliderProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NSlider>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 开关配置
 */
interface SwitchFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "switch";
  /** 组件属性 */
  props?: import("naive-ui").SwitchProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NSwitch>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 纯文本展示配置
 */
interface TextFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: "text";
  /** 组件属性 */
  props?: import("naive-ui").TextProps;
  /** 组件插槽 */
  slots?: InstanceType<typeof import("naive-ui").NText>["$slots"];
  /** 不支持字典 */
  dict?: never;
}

/**
 * 自定义组件配置
 */
interface CustomFormItemConfig extends BaseFormItemConfig {
  /** 组件类型 */
  component: Component | (() => VNode);
  /** 组件属性 */
  props?: Record<string, any>;
  /** 组件插槽 */
  slots?: Record<string, (val: any) => VNode[]>;
  /** 不支持字典 */
  dict?: never;
}

declare namespace FormProTypes {
  /**
   * 表单组件类型
   */
  type ComponentType = CompType;

  /**
   * 表单项配置联合类型
   */
  type FormItemConfig =
    | InputFormItemConfig
    | TextareaFormItemConfig
    | PasswordFormItemConfig
    | NumberFormItemConfig
    | SelectFormItemConfig
    | RadioGroupFormItemConfig
    | RadioButtonGroupFormItemConfig
    | CheckboxGroupFormItemConfig
    | DatePickerFormItemConfig
    | TimePickerFormItemConfig
    | ColorPickerFormItemConfig
    | SliderFormItemConfig
    | SwitchFormItemConfig
    | CustomFormItemConfig
    | TreeSelectFormItemConfig
    | TextFormItemConfig;

  /**
   * FormPro 组件属性
   */
  interface FormProProps<T = Recordable> {
    /** 表单配置 */
    formConfig?: FormItemConfig[];
    /** 表单属性（不含 model） */
    formProps?: Omit<import("naive-ui").FormProps, "model">;
    /** 栅格属性 */
    gridProps?: import("naive-ui").GridProps;
    /** 操作区栅格跨度 */
    operationSpan?: number;
    /** 表单模型值 */
    modelValue?: T;
  }

  /**
   * 表单实例方法
   */
  interface FormInstance {
    /** 校验表单 */
    validate: () => Promise<void>;
    /** 重置表单 */
    reset: () => void;
  }
}

declare namespace DataTablePro {
  /**
   * 表格搜索与编辑表单配置
   */
  interface Form {
    /** 表单项配置 */
    config?: FormProTypes.FormItemConfig[];
    /** 表单属性 */
    props?: FormProTypes.FormProProps["formProps"];
    /** 栅格属性 */
    gridProps?: FormProTypes.FormProProps["gridProps"];
    /** 确认按钮文本 */
    positiveText?: string;
    /** 取消按钮文本 */
    negativeText?: string;
  }
}

declare namespace DialogForm {
  /**
   * 弹窗表单配置
   */
  type Form = DataTablePro.Form;

  /**
   * 抽屉属性（不含 show）
   */
  type DrawerProps = Omit<import("naive-ui").DrawerProps, "show">;

  /**
   * 模态框属性（不含 show、segmented、preset）
   */
  type ModalProps = Omit<import("naive-ui").ModalProps, "show" | "segmented" | "preset">;

  /**
   * 弹窗表单实例方法
   */
  interface Instance<T> {
    /** 打开弹窗 */
    open: (title: string, data: T) => void;
    /** 关闭弹窗 */
    close: () => void;
  }
}
