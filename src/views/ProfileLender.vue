<script lang="ts" setup>
import useUser from '@/api/queries/master/user/useUser'
import Avatar from '@/assets/images/avatar-square.svg'
import NewPin from '@/components/organisms/SetupPin/NewPin.vue'
import UpdatePin from '@/components/organisms/SetupPin/UpdatePin.vue'
import TableActivityLog from '@/components/organisms/table/TableActivityLog.vue'
import TableHistoryTopup from '@/components/organisms/table/TableHistoryTopup.vue'
import TableHistoryWithdraw from '@/components/organisms/table/TableHistoryWithdraw.vue'
import { computed } from '@vue/reactivity'
import { ref } from 'vue'

const activeName = ref('riwayat_hidup')

const { data: profile } = useUser.fetchProfile()

// Data kolom 2: Informasi umum
const dataColumn2 = computed(() => {
  if (!profile.value) return []

  return [
    {
      key: 'Lender ID',
      value: profile.value.userId || '-'
    },
    {
      key: 'Jenis Lender',
      value: profile.value.typeName || '-'
    },
    {
      key: 'No. Hp/Telepon',
      value: profile.value.mobilePhone || '-'
    },
    {
      key: 'Email Address',
      value: profile.value.email || '-'
    }
  ]
})

// Data kolom 3: Informasi status
const dataColumn3 = computed(() => {
  if (!profile.value) return []

  return [
    {
      key: 'Status Dokumen',
      value: profile.value.document_status || '-'
    },
    {
      key: 'Kependudukan Lender',
      value: profile.value.imNationality || '-'
    },
    {
      key: 'Tanggal & Waktu Registrasi',
      value: profile.value.registered_at || '-'
    },
    {
      key: 'Status Lender',
      value: profile.value.isActive || '-'
    }
  ]
})

const isNewPin = computed(() => profile.value?.isNewPin)
</script>

<template>
  <Card>
    <div class="tw-flex tw-flex-col md:tw-flex-row tw-gap-10">
      <div class="tw-flex tw-gap-4">
        <el-avatar shape="square" :size="100" :src="Avatar" />
        <h3 class="tw-text-xl tw-text-neutral-1/[.87]">{{ profile.fullname || '' }}</h3>
      </div>

      <div class="tw-flex tw-flex-col tw-gap-2">
        <div
          v-for="(item, i) in dataColumn2"
          :key="i"
          class="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-2"
        >
          <p class="tw-text-neutral-1/[.87]">{{ item.key }}</p>
          <p class="tw-col-span-2 tw-text-neutral-1/[.68]">: {{ item.value }}</p>
        </div>
      </div>

      <div class="tw-flex tw-flex-col tw-gap-2">
        <div
          v-for="(item, i) in dataColumn3"
          :key="i"
          class="tw-grid tw-grid-cols-1 md:tw-grid-cols-4 tw-gap-2"
        >
          <p class="md:tw-col-span-2 tw-text-neutral-1/[.87]">{{ item.key }}</p>

          <p v-if="item.key !== 'Status Lender'" class="tw-col-span-2 tw-text-neutral-1/[.68]">
            : {{ item.value }}
          </p>
          <el-tag
            v-else
            effect="light"
            :type="item.value ? 'success' : 'danger'"
            round
            class="tw-w-max"
          >
            {{ item.value ? 'Active' : 'Inactive' }}
          </el-tag>
        </div>
      </div>
    </div>
  </Card>

  <Card class="tw-mt-6 !tw-px-4 !tw-pt-0">
    <el-tabs v-model="activeName" class="demo-tabs">
      <el-tab-pane name="riwayat_hidup">
        <template #label>
          <span class="tw-flex tw-items-center tw-gap-1">
            <v-icon name="ri-history-fill" />
            <span>RIWAYAT TOPUP</span>
          </span>
        </template>

        <TableHistoryTopup />
      </el-tab-pane>
      <el-tab-pane name="riwayat_withdraw">
        <template #label>
          <span class="tw-flex tw-items-center tw-gap-1">
            <v-icon name="ri-database-2-fill" />
            <span>RIWAYAT WITHDRAW</span>
          </span>
        </template>

        <TableHistoryWithdraw />
      </el-tab-pane>
      <el-tab-pane name="setup_pin">
        <template #label>
          <span class="tw-flex tw-items-center tw-gap-1">
            <v-icon name="ri-tools-fill" />
            <span>SETUP PIN</span>
          </span>
        </template>
        <NewPin v-if="isNewPin" />
        <UpdatePin v-else />
      </el-tab-pane>
      <el-tab-pane name="log_activity">
        <template #label>
          <span class="tw-flex tw-items-center tw-gap-1">
            <v-icon name="md-workhistory-twotone" />
            <span>LOG ACTIVITY</span>
          </span>
        </template>

        <TableActivityLog />
      </el-tab-pane>
    </el-tabs>
  </Card>
</template>
