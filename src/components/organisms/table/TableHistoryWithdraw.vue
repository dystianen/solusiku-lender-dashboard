<script lang="ts" setup>
import useWithdrawalHistory from '@/api/queries/withdrawal-history/useWithdrawalHistory'
import InputField from '@/components/atoms/input/InputField.vue'
import filters from '@/helpers/filters'
import { getStatusColor } from '@/helpers/status'
import type { TWithdrawalDetail, TWithdrawalHistory } from '@/types/withdrawal-history'
import { useDebounce } from '@vueuse/core'
import { dayjs } from 'element-plus'
import { computed, onMounted, reactive, ref, watch } from 'vue'

const { mutate: mutateWithdrawalHistory } = useWithdrawalHistory.getWithdrawalHistory()
const { mutate: mutateWithdrawalTransactions } = useWithdrawalHistory.getWithdrawalHTransactions()

const params = reactive({
  search: '',
  length: 10,
  start: 1
})
const search = computed(() => params.search)
const debouncedSearch = useDebounce(search, 300)

const withdrawalHistory = ref<{ data: TWithdrawalHistory[]; totalCount: number }>({
  data: [],
  totalCount: 0
})

const withdrawalDetail = ref<{ data: TWithdrawalDetail[]; totalCount: number }>({
  data: [],
  totalCount: 0
})

const handleFetchTopupHistory = () => {
  mutateWithdrawalHistory(params, {
    onSuccess: (res) => {
      withdrawalHistory.value = res
    }
  })
}

const handleExpand = (row: any) => {
  console.log(row.id)
  mutateWithdrawalTransactions(row.id, {
    onSuccess: (res) => {
      withdrawalDetail.value = res
    }
  })
}

watch(
  () => ({ length: params.length, start: params.start, search: debouncedSearch }),
  (newParams) => {
    mutateWithdrawalHistory(
      {
        ...newParams,
        search: debouncedSearch.value
      },
      {
        onSuccess: (res) => {
          withdrawalHistory.value = res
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
        <InputField clearable v-model="params.search" placeholder="Search" />
      </div>
    </div>
    <el-table :data="withdrawalHistory.data" @expand-change="handleExpand">
      <el-table-column type="expand">
        <template #default>
          <div m="4">
            <el-table :data="withdrawalDetail.data" :border="true">
              <el-table-column label="ID" prop="idSeq">
                <template #default="scope">
                  <p class="tw-text-primary">{{ scope.row.idSeq }}</p>
                </template>
              </el-table-column>
              <el-table-column label="ID Pinjaman" prop="loanIdSeq" />
              <el-table-column label="Status">
                <template #default="scope">
                  <el-tag
                    :type="getStatusColor(scope.row.status)"
                    size="small"
                    round
                    style="text-transform: uppercase"
                  >
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="Nama" prop="name" />
              <el-table-column label="Tipe Transaksi" prop="transactionAccountName" />
              <el-table-column label="Tanggal Transaksi">
                <template #default="scope">
                  <p>{{ dayjs(scope.row.transactionDate).format('DD MMMM YYYY') }}</p>
                </template>
              </el-table-column>
              <el-table-column label="Jumlah Dibayar" align="right">
                <template #default="scope">
                  {{ filters.currency(Number(scope.row.amount)) }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="ID" prop="idSeq">
        <template #default="scope">
          <p class="tw-text-primary">{{ scope.row.idSeq }}</p>
        </template>
      </el-table-column>
      <el-table-column label="Status">
        <template #default="scope">
          <el-tag
            :type="getStatusColor(scope.row.status)"
            size="small"
            round
            style="text-transform: uppercase"
          >
            {{ scope.row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="Tanggal Dibuat" prop="createdOn">
        <template #default="scope">
          <p>{{ dayjs(scope.row.createdOn).format('DD MMMM YYYY') }}</p>
        </template>
      </el-table-column>
      <el-table-column label="Jumlah" align="right">
        <template #default="scope">
          {{ filters.currency(Number(scope.row.amount)) }}
        </template>
      </el-table-column>
      <el-table-column label="Vendor" prop="vendorName" />
      <el-table-column label="Bank" prop="bankName" />
      <el-table-column label="Nomor Rekening" prop="bankAccountNumber" />
    </el-table>

    <Pagination
      v-if="Number(withdrawalHistory.totalCount) > 0"
      :totalData="Number(withdrawalHistory.totalCount)"
      :current-page="params.start"
      @update:rowsPerPage="handleChangeLimit"
      @update:currentPage="handleChangePage"
    />
  </div>
</template>
