<template>
  <el-card class="tw-mt-6">
    <el-form
      ref="pinFormRef"
      :model="form"
      :rules="rules"
      label-position="top"
      @submit.prevent="onSubmit"
    >
      <!-- Field PIN -->
      <el-form-item label="PIN Baru" prop="pin">
        <el-input
          v-model="form.pin"
          placeholder="Masukkan 6 digit PIN"
          maxlength="6"
          show-password
          type="password"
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
        />
      </el-form-item>

      <!-- Tombol Submit -->
      <el-form-item>
        <el-button type="primary" @click="onSubmit">Simpan</el-button>
        <el-button @click="onReset">Reset</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<style></style>
<script setup lang="ts">
import { ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

// state form
const form = ref({
  pin: '',
  confirmPin: ''
})

const pinFormRef = ref<FormInstance>()

// validasi rules
const rules: FormRules = {
  pin: [
    { required: true, message: 'PIN wajib diisi', trigger: 'blur' },
    { min: 6, max: 6, message: 'PIN harus 6 digit', trigger: 'blur' },
    { pattern: /^[0-9]+$/, message: 'PIN hanya boleh angka', trigger: 'blur' }
  ],
  confirmPin: [
    { required: true, message: 'Konfirmasi PIN wajib diisi', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.value.pin) {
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
  pinFormRef.value?.validate((valid) => {
    if (valid) {
      console.log('Form submit:', form.value)
      // di sini bisa panggil API submit PIN
    }
  })
}

// reset form
const onReset = () => {
  pinFormRef.value?.resetFields()
}
</script>