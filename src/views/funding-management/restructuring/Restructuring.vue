<script lang="ts" setup>
import useFunding from '@/api/queries/funding/useFunding'
import useScreenType from '@/composables/useScreenType'
import filters from '@/helpers/filters'
import type { TFundingHistory } from '@/types/funding'
import { useDebounce } from '@vueuse/core'
import { dayjs, ElMessage } from 'element-plus'
import { computed, onMounted, reactive, ref, watch } from 'vue'

// Hooks
const { isMobile } = useScreenType()

const params = reactive({
  search: '',
  length: 10,
  start: 1
})

const search = computed(() => params.search)
const debouncedSearch = useDebounce(search, 300)

const { mutate: getRestructuringLoans, isPending: isLoading } = useFunding.getRestructuringLoans()

const data = ref<{ data: TFundingHistory[]; totalCount: number }>({
  data: [],
  totalCount: 0
})

const handleFetchData = () => {
  getRestructuringLoans(params, {
    onSuccess: (res) => {
      data.value = res
    },
    onError: (err: any) => {
      ElMessage.error(err.data?.message || 'Gagal memuat data pinjaman restruktur')
    }
  })
}

const handleChangePage = (value: number) => {
  params.start = value
}

const handleChangeLimit = (value: number) => {
  params.length = value
  params.start = 1
}

const offeringIds = ref<string[]>([])
const handleSelection = (newSelection: any[]) => {
  offeringIds.value = newSelection.map((it) => it.id)
}

const tableRowClassName = ({ row }: { row: any }) => {
  if (offeringIds.value.includes(row.id)) {
    return 'selected-row'
  }
  return ''
}

const renderColorTag = (status: string) => {
  let styles = {
    background: '',
    color: ''
  }

  if (status === 'Active') {
    styles = {
      background: '#FFF6E5',
      color: '#FDB528'
    }
  } else if (status === 'Overdue') {
    styles = {
      background: '#FFE4E4',
      color: '#FF4D49'
    }
  } else if (status === 'Closed (Write-Off)') {
    styles = {
      background: 'rgba(222, 79, 63, 0.15)',
      color: '#DE4F3F'
    }
  } else if (status === 'Closed (Restructured)') {
    styles = {
      background: '#E5F8FE',
      color: '#26C6F9'
    }
  } else if (status === 'Closed') {
    styles = {
      background: '#D9F2E9',
      color: '#03AB6F'
    }
  } else {
    styles = {
      background: '#FFF6E5',
      color: '#FDB528'
    }
  }

  return styles
}

// Watch params to refetch when search, page, or limit changes
watch(
  () => ({ length: params.length, start: params.start, search: debouncedSearch }),
  (newParams) => {
    getRestructuringLoans(
      {
        ...newParams,
        search: debouncedSearch.value
      },
      {
        onSuccess: (res) => {
          data.value = res
        },
        onError: (err: any) => {
          ElMessage.error(err.data?.message || 'Gagal memuat data pinjaman restruktur')
        }
      }
    )
  },
  { deep: true }
)

onMounted(handleFetchData)
</script>

<template>
  <Card>
    <div
      class="tw-mb-6 tw-flex tw-flex-col tw-items-center tw-justify-between tw-gap-4 md:tw-flex-row"
    >
      <div class="tw-flex tw-gap-4 tw-w-full md:tw-w-max">
        <el-button size="large" class="tw-w-full md:tw-w-max" v-show="!isMobile" disabled>
          <v-icon name="md-fileupload-outlined" class="tw-mr-2" />Export
        </el-button>
        <el-button size="large" class="tw-w-full md:tw-w-max" v-show="!isMobile" @click="handleFetchData">
          <v-icon name="md-refresh-sharp" class="tw-mr-2 tw-transition-transform" />MUAT ULANG
        </el-button>
        <InputField
          clearable
          v-model="params.search"
          placeholder="Cari produk, status"
          v-show="isMobile"
        />
      </div>

      <div
        class="tw-flex tw-w-full tw-flex-col tw-items-center tw-gap-4 md:tw-w-max md:tw-flex-row"
      >
        <InputField
          clearable
          v-model="params.search"
          placeholder="Cari produk, status"
          v-show="!isMobile"
        />
        <el-button size="large" class="tw-w-full md:tw-w-max" v-show="isMobile" disabled>
          <v-icon name="md-fileupload-outlined" class="tw-mr-2" />Export
        </el-button>
        <el-button size="large" class="tw-w-full md:tw-w-max" v-show="isMobile" @click="handleFetchData">
          <v-icon name="md-refresh-sharp" class="tw-mr-2 tw-transition-transform" />MUAT ULANG
        </el-button>
      </div>
    </div>

    <el-table
      :data="data.data"
      :row-class-name="tableRowClassName"
      @selection-change="handleSelection"
      v-loading="isLoading"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column label="ID APLIKASI" :min-width="130">
        <template #default="scope">
          <p class="tw-text-primary">{{ scope.row.applicationIdSeq || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="ID PEMINJAM" :min-width="130">
        <template #default="scope">
          <p class="tw-text-primary">{{ scope.row.borrowerIdSeq || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="NAMA PEMINJAM" :min-width="180">
        <template #default="scope">
          <p class="tw-truncate">{{ scope.row.borrowerName || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="EMAIL PEMINJAM" :min-width="200">
        <template #default="scope">
          <p class="tw-truncate">{{ scope.row.borrowerEmail || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="NO. HANDPHONE" :min-width="150">
        <template #default="scope">
          <p>{{ scope.row.borrowerMobilePhone || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="NO. KTP" :min-width="180">
        <template #default="scope">
          <p>{{ scope.row.borrowerIdCardNumber || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="NAMA PRODUK" :min-width="140">
        <template #default="scope">
          <p>{{ scope.row.productName || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="TANGGAL PERMOHONAN" :min-width="175">
        <template #default="scope">
          <p>{{ scope.row.createdOn ? dayjs(scope.row.createdOn).format('DD MMMM YYYY') : '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="POKOK PINJAMAN" :min-width="160" align="right">
        <template #default="scope">
          <p>{{ filters.currency(Number(scope.row.amountPrinciple || 0)) }}</p>
        </template>
      </el-table-column>
      <el-table-column label="BIAYA PROVISI" :min-width="160" align="right">
        <template #default="scope">
          <p>{{ filters.currency(Number(scope.row.amountProvision || 0)) }}</p>
        </template>
      </el-table-column>
      <el-table-column label="JUMLAH PENCAIRAN" :min-width="160" align="right">
        <template #default="scope">
          <p>{{ filters.currency(Number(scope.row.amountDisburse || 0)) }}</p>
        </template>
      </el-table-column>
      <el-table-column label="JUMLAH PENGEMBALIAN" :min-width="180" align="right">
        <template #default="scope">
          <p>{{ filters.currency(Number(scope.row.ownerLenderAmount || 0)) }}</p>
        </template>
      </el-table-column>
      <el-table-column label="TENOR" :min-width="180">
        <template #default="scope">
          <p v-if="scope.row.termPeriod">
            {{ scope.row.termPeriod }} Periode
            <span v-if="scope.row.termDays">({{ scope.row.termDays }} Hari)</span>
          </p>
          <p v-else>-</p>
        </template>
      </el-table-column>
      <el-table-column label="DPD / DPD MAKS" :min-width="140">
        <template #default="scope">
          <p>{{ scope.row.dpd ?? '-' }} / {{ scope.row.dpdMax ?? '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="PERSETUJUAN LENDER" :min-width="180">
        <template #default="scope">
          <p>{{ scope.row.lenderApprovalStatusName || '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="TANGGAL KEPUTUSAN" :min-width="175">
        <template #default="scope">
          <p>{{ scope.row.modifiedOn ? dayjs(scope.row.modifiedOn).format('DD MMMM YYYY') : '-' }}</p>
        </template>
      </el-table-column>
      <el-table-column label="STATUS" :min-width="160">
        <template #default="scope">
          <div
            v-if="scope.row.loanStatusName"
            class="tw-rounded-full tw-px-3 tw-py-1 tw-w-max"
            :style="renderColorTag(scope.row.loanStatusName)"
          >
            <p class="tw-text-xs">
              {{ scope.row.loanStatusName }}
            </p>
          </div>
          <span v-else>-</span>
        </template>
      </el-table-column>
    </el-table>

    <Pagination
      v-if="Number(data.totalCount) > 0"
      :totalData="Number(data.totalCount)"
      :current-page="params.start"
      @update:rowsPerPage="handleChangeLimit"
      @update:currentPage="handleChangePage"
    />
  </Card>
</template>
