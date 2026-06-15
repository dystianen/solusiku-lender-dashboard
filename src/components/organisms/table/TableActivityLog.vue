<script lang="ts" setup>
import useActivityLog from '@/api/queries/activity-log/useActivityLog'
import InputField from '@/components/atoms/input/InputField.vue'
import type { TActivityLog } from '@/types/activity-log'
import { useDebounce } from '@vueuse/core'
import { dayjs } from 'element-plus'
import { computed, onMounted, reactive, ref, watch } from 'vue'

const { mutate: mutateActivityLog, isPending: isLoadingActivityLog } =
  useActivityLog.getActivityLog()

const params = reactive({
  search: '',
  length: 10,
  start: 1
})
const search = computed(() => params.search)
const debouncedSearch = useDebounce(search, 300)

const activityLog = ref<{ data: TActivityLog[]; totalCount: number }>({
  data: [],
  totalCount: 0
})

const handleFetchActivityLog = () => {
  mutateActivityLog(params, {
    onSuccess: (res) => {
      activityLog.value = res
    }
  })
}

watch(
  () => ({ length: params.length, start: params.start, search: debouncedSearch }),
  (newParams) => {
    mutateActivityLog(
      {
        ...newParams,
        search: debouncedSearch.value
      },
      {
        onSuccess: (res) => {
          activityLog.value = res
        }
      }
    )
  },
  { deep: true }
)

onMounted(handleFetchActivityLog)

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

    <el-table :data="activityLog.data" v-loading="isLoadingActivityLog">
      <el-table-column label="ID" width="80">
        <template #default="scope">
          <p class="tw-text-primary">{{ scope.row.idSeq }}</p>
        </template>
      </el-table-column>

      <el-table-column label="Tanggal Dibuat">
        <template #default="scope">
          <p>{{ dayjs(scope.row.createdOn).format('DD MMMM YYYY HH:mm') }}</p>
        </template>
      </el-table-column>

      <el-table-column label="Tanggal Diubah">
        <template #default="scope">
          <p>{{ dayjs(scope.row.modifiedOn).format('DD MMMM YYYY HH:mm') }}</p>
        </template>
      </el-table-column>

      <el-table-column property="name" label="Nama" :min-width="150" />

      <el-table-column property="message" label="Pesan" :min-width="180" />

      <el-table-column property="ipAddress" label="Alamat IP" :width="160" />
    </el-table>

    <Pagination
      v-if="Number(activityLog.totalCount) > 0"
      :totalData="Number(activityLog.totalCount)"
      :current-page="params.start"
      @update:rowsPerPage="handleChangeLimit"
      @update:currentPage="handleChangePage"
    />
  </div>
</template>
