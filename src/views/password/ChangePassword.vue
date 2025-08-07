<script lang="ts" setup>
import useVerification from '@/api/queries/verification/useVerification'
import VerificationLayout from '@/components/templates/verification/VerificationLayout.vue'
import validatorPassword from '@/helpers/password'
import verificationTokenStore from '@/stores/verificationToken.store'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const { verificationToken } = verificationTokenStore()

const isLengthValid = ref(false)
const isComplexValid = ref(false)

// Queries
const { mutate: submitChangePassword, isPending } = useVerification.postChangePassword()

interface RuleForm {
  password: string
  confirmPassword: string
}
const form = reactive<RuleForm>({
  password: '',
  confirmPassword: ''
})
const ruleFormRef = ref<FormInstance>()

const validatorConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('Konfirmasi Kata Sandi harus diisi'))
  }
  if (value !== form.password) {
    callback(new Error('Konfirmasi kata sandi tidak cocok'))
  }

  if (value.length < 6 || value.length > 20) {
    return callback(new Error('Konfirmasi Kata Sandi harus terdiri dari 6-20 karakter'))
  }

  if (!/[A-Z]/.test(value)) {
    return callback(new Error('Konfirmasi Kata Sandi harus mengandung setidaknya 1 huruf besar'))
  }

  if (!/\d/.test(value)) {
    return callback(new Error('Konfirmasi Kata Sandi harus mengandung setidaknya 1 angka'))
  }

  callback()
}

const rules = reactive<FormRules<RuleForm>>({
  password: [
    {
      required: true,
      trigger: 'change',
      validator: validatorPassword
    }
  ],
  confirmPassword: [
    {
      required: true,
      trigger: 'change',
      validator: validatorConfirmPassword
    }
  ]
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      const payload = {
        password: form.password,
        token: verificationToken
      }
      submitChangePassword(payload, {
        onSuccess: () => {
          router.push({ name: 'success-update-password' })
        },
        onError: (err: any) => {
          ElMessage.error(err.data.message)
        }
      })
    }
  })
}

// Function to verify the password length and complexity
const verifyPassword = () => {
  isLengthValid.value = form.password.length >= 6 && form.password.length <= 20
  isComplexValid.value = /[A-Z]/.test(form.password) && /\d/.test(form.password)
}

// Watch the password for changes and verify on update
watch(() => form.password, verifyPassword)
</script>

<template>
  <VerificationLayout>
    <h1 class="tw-text-4xl tw-font-semibold">Buat Kata Sandi Baru</h1>
    <p class="tw-text-lg tw-text-neutral-desc">
      Masukan kata sandi yang sering digunakan agar mudah diingat.
    </p>
    <el-form
      ref="ruleFormRef"
      label-width="auto"
      class="tw-flex tw-w-full tw-flex-col tw-gap-4"
      status-icon
      :model="form"
      :rules="rules"
      @keydown.enter.prevent="submitForm(ruleFormRef)"
    >
      <el-form-item prop="password">
        <InputField
          v-model="form.password"
          type="password"
          label="Kata Sandi"
          placeholder="Masukan Kata sandi"
          show-password
        />
      </el-form-item>
      <el-form-item prop="confirmPassword">
        <InputField
          v-model="form.confirmPassword"
          type="password"
          label="Konfirmasi Kata Sandi"
          placeholder="Masukan Konfirmasi Kata sandi"
          show-password
        />
      </el-form-item>
    </el-form>

    <div class="tw-text-lg">
      <p>Kata sandi harus memiliki:</p>
      <div class="tw-flex tw-items-center tw-gap-2">
        <el-checkbox v-model="isLengthValid" size="large" color="green" disabled />
        <p class="tw-text-neutral-2">Minimal terdiri dari 6-20 karakter</p>
      </div>
      <div class="tw-flex tw-items-center tw-gap-2">
        <el-checkbox v-model="isComplexValid" size="large" color="green" disabled />
        <p class="tw-text-neutral-2">Minimal terdiri dari 1 huruf besar dan 1 angka</p>
      </div>
    </div>

    <el-button
      round
      type="primary"
      size="large"
      style="width: 100%"
      :loading="isPending"
      @click.prevent="submitForm(ruleFormRef)"
    >
      Selanjutnya
    </el-button>
  </VerificationLayout>
</template>

<style scoped>
:deep(.ep-checkbox.ep-checkbox--large .ep-checkbox__inner) {
  border-radius: 100%;
}

:deep(.ep-checkbox__input.is-checked .ep-checkbox__inner) {
  border-color: #03ab6f;
  background-color: #03ab6f;
}

:deep(.ep-checkbox.is-disabled),
:deep(.ep-checkbox__input.is-disabled .ep-checkbox__inner) {
  cursor: default;
}
:deep(.ep-checkbox__input.is-disabled.is-checked .ep-checkbox__inner::after) {
  border-color: white;
}
</style>
