<script lang="ts" setup>
import useVerification from '@/api/queries/verification/useVerification'
import VerificationLayout from '@/components/templates/verification/VerificationLayout.vue'
import useScreenType from '@/composables/useScreenType'
import accessTokenStore from '@/stores/accessToken.store'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()
const { isMobile } = useScreenType()
const { setAccessToken } = accessTokenStore()

// Queries
const { mutate: login, isPending } = useVerification.postLogin()

interface RuleForm {
  username: string
  password: string
}
const form = reactive<RuleForm>({
  username: '',
  password: ''
})
const ruleFormRef = ref<FormInstance>()
const rules = reactive<FormRules<RuleForm>>({
  username: [
    {
      required: true,
      message: 'Email/No.Telepon harus diisi',
      trigger: 'change'
    }
  ],
  password: [
    {
      required: true,
      message: 'Password harus diisi',
      trigger: 'change'
    }
  ]
})

const isDisabledButton = ref(true)
const captchaId = ref('')
const refreshCaptchaCount = ref(0)

const handleCaptcha = (payload: { success: boolean; requestId: string }) => {
  isDisabledButton.value = !payload.success
  captchaId.value = payload.requestId || ''
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl || isDisabledButton.value) return
  await formEl.validate((valid) => {
    if (valid) {
      const payload = { ...form, captchaId: captchaId.value }
      login(payload, {
        onSuccess: (res) => {
          setAccessToken(res.token)
          router.push({ name: 'dashboard' })
        },
        onError: (res: any) => {
          refreshCaptchaCount.value++
          ElMessage.error(res.data.message)
          isDisabledButton.value = true
        }
      })
    }
  })
}

onMounted(() => {
  window.addEventListener('keydown', handleEnter)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEnter)
})

const handleEnter = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    submitForm(ruleFormRef.value)
  }
}
</script>

<template>
  <VerificationLayout>
    <h1 class="tw-text-4xl tw-font-semibold">
      Selamat Datang Kembali <br v-if="!isMobile" />
      Sahabat<span class="tw-text-primary"> Solusiku</span>
    </h1>
    <p class="tw-text-neutral-desc">
      Silahkan masukan Email/No.Telepon akun Lender <br v-if="!isMobile" />
      yang sudah pernah terdaftar.
    </p>

    <el-form
      ref="ruleFormRef"
      label-width="auto"
      class="tw-flex tw-w-full tw-flex-col tw-gap-4"
      status-icon
      :model="form"
      :rules="rules"
      @submit.prevent="submitForm(ruleFormRef)"
    >
      <el-form-item prop="username">
        <InputField
          v-model="form.username"
          label="Email/No.Telepon"
          placeholder="Cth: JhonDue@example.com"
        />
      </el-form-item>
      <el-form-item prop="password">
        <InputField
          v-model="form.password"
          type="password"
          label="Kata Sandi"
          placeholder="•••••••••••••••"
          show-password
        />
      </el-form-item>
      <Captcha :refresh-trigger="refreshCaptchaCount" @captcha-success="handleCaptcha" />
      <RouterLink to="forgot-password" class="tw-font-semibold tw-text-primary">
        Lupa Kata Sandi?
      </RouterLink>

      <!-- tombol submit hidden -->
      <button type="submit" style="display: none"></button>
    </el-form>
    <el-button
      round
      type="primary"
      size="large"
      style="width: 100%"
      :loading="isPending"
      :disabled="isDisabledButton"
      @click.prevent="submitForm(ruleFormRef)"
    >
      Masuk
    </el-button>

    <p class="tw-w-full tw-text-center">
      Belum Punya Akun?
      <RouterLink to="register-type" class="tw-font-semibold tw-text-primary"> Daftar </RouterLink>
    </p>
  </VerificationLayout>
</template>
