<script lang="ts" setup>
import useTopupHistory from '@/api/queries/topup-history/useTopupHistory'
import InputField from '@/components/atoms/input/InputField.vue'
import type { TTopupHistory } from '@/types/topup-history'
import { useDebounce } from '@vueuse/core'
import { dayjs } from 'element-plus'
import { computed, onMounted, reactive, ref, watch } from 'vue'

const { mutate: mutateTopupHistory, isPending: isLoadingTopupHistory } =
  useTopupHistory.getTopupHistory()

const params = reactive({
  search: '',
  length: 10,
  start: 1
})
const search = computed(() => params.search)
const debouncedSearch = useDebounce(search, 300)

const topupHistory = ref<{ data: TTopupHistory[]; totalCount: number }>({
  data: [],
  totalCount: 0
})

const handleFetchTopupHistory = () => {
  mutateTopupHistory(params, {
    onSuccess: (res) => {
      topupHistory.value = res
    }
  })
}

watch(
  () => ({ length: params.length, start: params.start, search: debouncedSearch }),
  (newParams) => {
    mutateTopupHistory(
      {
        ...newParams,
        search: debouncedSearch.value
      },
      {
        onSuccess: (res) => {
          topupHistory.value = res
        }
      }
    )
  },
  { deep: true }
)

onMounted(handleFetchTopupHistory)

const handleChangePage = (value: number) => {
  params.start = value
}

const handleChangeLimit = (value: number) => {
  params.length = value
  params.start = 1
}
</script>

<template>
  <div>
    <div class="tw-my-2 tw-flex tw-items-center tw-justify-between">
      <div>
        <InputField placeholder="Search" clearable v-model="params.search" />
      </div>
    </div>
    <el-table :data="topupHistory.data" v-loading="isLoadingTopupHistory">
      <el-table-column label="ID" :min-width="120">
        <template #default="scope">
          <p class="tw-text-primary">{{ scope.row.idSeq }}</p>
        </template>
      </el-table-column>
      <el-table-column property="amount" label="JUMLAH" :width="175" />
      <el-table-column label="TANGGAL DIBUAT" :width="175">
        <template #default="scope">
          <p>{{ dayjs(scope.row.created).format('DD MMMM YYYY HH:mm') }}</p>
        </template>
      </el-table-column>
      <el-table-column label="TANGGAL DIUBAH" :width="175">
        <template #default="scope">
          <p>{{ dayjs(scope.row.updated).format('DD MMMM YYYY HH:mm') }}</p>
        </template>
      </el-table-column>
      <el-table-column property="bankCode" label="BANK" />
      <el-table-column property="accountNumber" label="NOMOR REKENING" :width="175" />
      <el-table-column label="STATUS" :min-width="220">
        <template #default="scope">
          <div
            class="tw-rounded-full tw-px-3 tw-py-1 tw-w-max"
            style="background: #d9f2e9; color: #03ab6f"
          >
            <p class="tw-text-xs">
              {{ scope.row.status }}
            </p>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <Pagination
      v-if="Number(topupHistory.totalCount) > 0"
      :totalData="Number(topupHistory.totalCount)"
      :current-page="params.start"
      @update:rowsPerPage="handleChangeLimit"
      @update:currentPage="handleChangePage"
    />
  </div>
</template>
