<script lang="ts" setup>
import InputField from '@/components/atoms/input/InputField.vue'
</script>

<template>
  <div>
    <div class="tw-my-2 tw-flex tw-items-center tw-justify-between">
      <el-button size="large">EXPORT</el-button>

      <div>
        <InputField placeholder="Search" />
      </div>
    </div>
    <el-table :data="[]">
      <el-table-column type="selection" :width="55" />
      <el-table-column property="address_name" label="ADDRESS NAME" :width="175" />
      <el-table-column property="street_name" label="STREET NAME" :width="175" />
      <el-table-column property="city" label="CITY" :width="175" />
      <el-table-column property="district" label="DISTRICT" :width="175" />
      <el-table-column property="village" label="VILLAGE" :width="175" />
      <el-table-column property="postal_code" label="POSTAL CODE" :width="175" />
      <el-table-column property="country" label="COUNTRY" :width="175" />
      <el-table-column property="detail_address" label="DETAIL ADDRESS" :width="175" />
      <el-table-column property="longitude" label="LONGITUDE" :width="175" />
    </el-table>
  </div>
</template>
