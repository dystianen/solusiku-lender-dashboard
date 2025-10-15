<template>
<el-form
  ref="pinFormRef"
  :model="form"
  :rules="rules"
  label-position="top"
  @submit.prevent="onSubmit"
>
  <!-- Field PIN -->
  <el-form-item label="PIN Lama" prop="oldPin">
    <el-input
      v-model="form.oldPin"
      placeholder="Masukkan 6 digit PIN Lama"
      maxlength="6"
      show-password
      type="password"
      class="tw-max-w-sm"
    />
  </el-form-item>
<!-- Field PIN -->
<el-form-item label="PIN Baru" prop="newPin">
  <el-input
    v-model="form.newPin"
    placeholder="Masukkan 6 digit PIN Baru"
    maxlength="6"
    show-password
    type="password"
    class="tw-max-w-sm"
  />
</el-form-item>

<!-- Field Konfirmasi PIN -->
<el-form-item label="Konfirmasi PIN" prop="confirmPin">
  <el-input
    v-model="form.confirmPin"
    placeholder="Ulangi PIN"
    maxlength="6"
    show-password
    type="password"
    class="tw-max-w-sm"
  />
</el-form-item>

<el-form-item>
  <div class="tw-flex tw-justify-end tw-gap-2">
    <el-button type="primary" @click="onSubmit" :loading="isLoading">Update</el-button>
    <el-button @click="onReset">Reset</el-button>
  </div>
</el-form-item>
</el-form>
</template>

<style></style>
<script setup lang="ts">
import { ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import SHA256 from 'crypto-js/sha256'
import useSetupPin from '@/api/queries/setup-pin/useSetupPin'
import { useQueryClient } from '@tanstack/vue-query'
import { ElMessage } from 'element-plus'

// state form
const form = ref({
  oldPin: '',
  newPin: '',
  confirmPin: ''
})

const queryClient = useQueryClient()
const oldHashed = ref('')
const hashed = ref('')
const loading = ref(false)
const pinFormRef = ref<FormInstance>()

const { mutate: updatePin, isPending: isLoading} = useSetupPin.postUpdatePin()

// validasi rules
const rules: FormRules = {
  oldPin: [
    { required: true, message: 'PIN Lama wajib diisi', trigger: 'blur' },
    { min: 6, max: 6, message: 'PIN Lama harus 6 digit', trigger: 'blur' },
    { pattern: /^[0-9]+$/, message: 'PIN Lama hanya boleh angka', trigger: 'blur' }
  ],
  newPin: [
    { required: true, message: 'PIN Baru wajib diisi', trigger: 'blur' },
    { min: 6, max: 6, message: 'PIN Baru harus 6 digit', trigger: 'blur' },
    { pattern: /^[0-9]+$/, message: 'PIN Baru hanya boleh angka', trigger: 'blur' }
  ],
  confirmPin: [
    { required: true, message: 'Konfirmasi PIN wajib diisi', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.value.newPin) {
          callback(new Error('PIN tidak sama'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

// submit handler
const onSubmit = () => {
  pinFormRef.value?.validate(async (valid) => {
    if (valid) {
      oldHashed.value = SHA256(form.value.oldPin).toString()
      hashed.value = SHA256(form.value.newPin).toString()
      console.log('Form submit update:', form.value)

      updatePin({
        newPin: hashed.value,
        oldPin: oldHashed.value
      },{
        onSuccess: () => {
          ElMessage.success('PIN berhasil diubah')
          queryClient.invalidateQueries({ queryKey: ['PROFILE'] })
          onReset()
        }
      });
    }
  })
}

// reset form
const onReset = () => {
  pinFormRef.value?.resetFields()
}

</script>