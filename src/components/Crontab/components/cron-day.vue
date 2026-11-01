<template>
  <n-card>
    <n-radio-group v-model:value="radioValue" name="selectDay">
      <n-grid x-gap="20" y-gap="20" :cols="1">
        <n-gi>
          <n-flex align="center">
            <n-radio :value="1" />
            {{ t("crontab.wildcard.day") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex align="center">
            <n-radio :value="2" />
            {{ t("crontab.none") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex align="center">
            <n-radio :value="3" />
            {{ t("crontab.cycle") }}
            <n-input-number
              v-model:value="cycle01"
              :min="1"
              :max="30"
              clearable
              @update:value="radioChange(3)"
              @focus="radioChange(3)"
            />
            {{ t("crontab.to") }}
            <n-input-number
              v-model:value="cycle02"
              :min="cycle01 ? cycle01 + 1 : 2"
              :max="31"
              clearable
              @update:value="radioChange(3)"
              @focus="radioChange(3)"
            />
            {{ t("crontab.day") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex align="center">
            <n-radio :value="4" />
            {{ t("crontab.cycle") }}
            <n-input-number
              v-model:value="average01"
              :min="1"
              :max="30"
              clearable
              @update:value="radioChange(4)"
              @focus="radioChange(4)"
            />
            {{ t("crontab.days.title") }}{{ t("crontab.start") }}
            <n-input-number
              v-model:value="average02"
              :min="1"
              :max="31 - average01 || 1"
              clearable
              @update:value="radioChange(4)"
              @focus="radioChange(4)"
            />
            {{ t("crontab.day") }}{{ t("crontab.executeOnce") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex align="center">
            <n-radio :value="5" />
            {{ t("crontab.days.month") }}
            <n-input-number
              v-model:value="workday"
              :min="1"
              :max="31"
              clearable
              @update:value="radioChange(5)"
              @focus="radioChange(5)"
            />
            {{ t("crontab.days.title") }}{{ t("crontab.days.workday") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex align="center">
            <n-radio :value="6" />
            {{ t("crontab.days.last") }}
          </n-flex>
        </n-gi>
        <n-gi>
          <n-flex>
            <n-radio :value="7" />
            {{ t("crontab.specify") }}{{ t("crontab.day") }}
            <div style="flex: 1">
              <n-checkbox-group v-model:value="checkboxList" @update:value="radioChange(7)">
                <n-flex>
                  <n-checkbox
                    v-for="item in 31"
                    :key="item"
                    :value="item"
                    :label="zeroFill(item)"
                  />
                </n-flex>
              </n-checkbox-group>
            </div>
          </n-flex>
        </n-gi>
      </n-grid>
    </n-radio-group>
  </n-card>
</template>
<script lang="ts" setup>
import { checkNumber, zeroFill } from "@/utils";

defineOptions({ name: "CrontabDay" });
const { t } = useI18n();

const { modelValue } = defineProps({
  modelValue: { required: true, type: String },
});

/**
 * 更新日字段值
 */
const emit = defineEmits<{
  (e: "update:modelValue", v: string): void;
}>();

const radioValue = ref<number>(1);
const workday = ref<number>(1);
const cycle01 = ref<number>(1);
const cycle02 = ref<number>(2);
const average01 = ref<number>(1);
const average02 = ref<number>(1);
const checkboxList = ref<number[]>([]);

const value = computed({
  get: () => modelValue,
  set: (v) => emit("update:modelValue", v),
});

watch(
  () => value.value,
  () => assign(),
);
onMounted(() => assign());

// 赋值
const assign = () => {
  if (value.value === "*") {
    radioValue.value = 1;
  } else if (value.value === "?") {
    radioValue.value = 2;
  } else if (value.value.indexOf("-") > -1) {
    const indexArr = value.value.split("-");

    cycle01.value = isNaN(+indexArr[0]) ? 0 : +indexArr[0];
    cycle02.value = +indexArr[1];
    radioValue.value = 3;
  } else if (value.value.indexOf("/") > -1) {
    const indexArr = value.value.split("/");

    average01.value = isNaN(+indexArr[0]) ? 0 : +indexArr[0];
    average02.value = +indexArr[1];
    radioValue.value = 4;
  } else if (value.value.indexOf("W") > -1) {
    const indexArr = value.value.split("W");

    workday.value = isNaN(+indexArr[0]) ? 0 : +indexArr[0];
    radioValue.value = 5;
  } else if (value.value === "L") {
    radioValue.value = 6;
  } else {
    checkboxList.value = value.value.split(",").map((i) => +i);
    radioValue.value = 7;
  }
};

// 单选按钮值变化时
const radioChange = (v: number) => {
  if (radioValue.value !== v) {
    radioValue.value = v;
  }
};

watch(
  () => radioValue.value,
  (v) => {
    if (v === 1) {
      value.value = "*";
    } else if (v === 2) {
      value.value = "?";
    } else if (v === 3) {
      value.value = cycleTotal.value;
    } else if (v === 4) {
      value.value = averageTotal.value;
    } else if (v === 5) {
      value.value = workdayCheck.value;
    } else if (v === 6) {
      value.value = "L";
    } else if (v === 7) {
      value.value = checkboxString.value;
    } else {
      value.value = "*";
    }
  },
);

// 计算两个周期值
const cycleTotal = computed(() => {
  const cycle1 = checkNumber(cycle01.value, 1, 30);
  const cycle2 = checkNumber(cycle02.value, cycle1 ? cycle1 + 1 : 2, 31);

  return cycle1 + "-" + cycle2;
});

watch(
  () => cycleTotal.value,
  (v) => (value.value = v),
);

// 计算平均用到的值
const averageTotal = computed(() => {
  const average1 = checkNumber(average01.value, 1, 30);
  const average2 = checkNumber(average02.value, 1, 31 - average1 || 0);

  return average1 + "/" + average2;
});

watch(
  () => averageTotal.value,
  (v) => (value.value = v),
);

// 计算工作日格式
const workdayCheck = computed(() => {
  const clamped = checkNumber(workday.value, 1, 31);

  return clamped + "W";
});

watch(workday, (val) => {
  workday.value = checkNumber(val, 1, 31);
  value.value = workdayCheck.value;
});

// 计算勾选的checkbox值合集
const checkboxString = computed(() => {
  const str = checkboxList.value.join();

  return str === "" ? "*" : str;
});

watch(
  () => checkboxString.value,
  (v) => (value.value = v),
);
</script>
