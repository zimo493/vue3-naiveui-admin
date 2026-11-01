<template>
  <n-modal
    v-model:show="modal.visible"
    :style="{ width: `${width}px`, maxHeight: `${height}px` }"
    v-bind="{
      title: modal.title,
      draggable: true,
      preset: 'card',
      contentScrollable: true,
      segmented: {
        content: true,
        action: true,
      },
      ...props.props,
      closeOnEsc: !isAllowClose,
      maskClosable: !isAllowClose,
      onAfterLeave: cancel,
      onClose: handleClose,
    }"
  >
    <slot name="header" />
    <n-spin :show="loading">
      <FormPro
        ref="formPro"
        v-model:model-value="modelValue"
        :form-config="showFormConfig"
        :form-props="{ labelWidth: 'auto', ...(form?.props || {}) }"
        :grid-props="{ ...(form?.gridProps || {}) }"
      >
        <!-- 转发所有具名插槽 -->
        <template v-for="(_, name) in $slots" :key="name" #[name]="slotProps">
          <slot :name="name" v-bind="slotProps" />
        </template>
      </FormPro>
    </n-spin>
    <slot name="footer" />
    <template #action>
      <n-flex justify="end">
        <n-button
          v-if="useType === 'submit'"
          type="primary"
          :loading="loading"
          @click="handleSubmit"
        >
          <template #icon>
            <Icones icon="ant-design:check-outlined" />
          </template>
          {{ form?.positiveText ?? t("button.submit") }}
        </n-button>
        <n-button strong secondary :disabled="isAllowClose" @click="cancel">
          <template #icon>
            <Icones icon="ant-design:close-outlined" />
          </template>
          {{ form?.negativeText ?? t("button.cancel") }}
        </n-button>
      </n-flex>
    </template>
  </n-modal>
</template>

<script lang="ts" setup generic="T extends Recordable">
interface Props {
  props?: DialogForm.ModalProps;
  width?: number;
  height?: number;
  form?: DialogForm.Form;
  formConfig?: FormProTypes.FormItemConfig[];
  loading?: boolean;
  useType?: "submit" | "view";
}

defineOptions({ name: "ModalForm" });

const { t } = useI18n();

/**
 * 弹窗表单：加载态、尺寸与提交方式
 */
const props = withDefaults(defineProps<Props>(), {
  loading: false,
  width: 700,
  height: 800,
  useType: "submit",
});

// 表单参数
const modelValue = defineModel<T>("modelValue", {
  default: () => ({}),
});

const modal = ref<FormModal>({
  title: "",
  visible: false,
});

// 是否允许关闭
const isAllowClose = computed(() => props.loading);

// 展示的表单配置
const showFormConfig = computed(() =>
  (props.formConfig || props.form?.config || []).map((item) => ({
    ...item,
    span: item.span ?? 24,
  })),
);

/**
 * 提交或取消时触发
 */
const emit = defineEmits<{
  (e: "submit", v: T): void;
  (e: "cancel"): void;
}>();

const formProRef = useTemplateRef("formPro");
// 点击提交
const handleSubmit = async () => {
  await formProRef.value?.validate();
  emit("submit", modelValue.value);
};

/**
 * 关闭按钮
 */
const handleClose = () => !props.loading;
/**
 * 取消
 */
const cancel = () => {
  formProRef.value?.reset();
  modal.value = { title: "", visible: false };
  emit("cancel");
};

// 暴露表单实例方法
const dialogFormInstance: DialogForm.Instance<T> = {
  /**
   * 打开弹窗
   * @param title 标题
   * @param data 表单数据
   */
  open: (title: string, data: T) => {
    modal.value = { title, visible: true };
    modelValue.value = unref(data);
  },
  close: () => {
    formProRef.value?.reset();
    modal.value = { title: "", visible: false };
  },
};

/**
 * 暴露弹窗表单实例供父组件调用
 */
defineExpose(dialogFormInstance);
</script>
