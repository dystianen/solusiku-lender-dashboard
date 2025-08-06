<template>
  <div id="captcha-element"></div>
</template>

<script setup>
import useVerification from '@/api/queries/verification/useVerification'
import useScreenType from '@/composables/useScreenType'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { isMobile, isTablet } = useScreenType()
console.log('🚀 ~ isMobile, isTablet:', isMobile, isTablet)

// Queries
const { mutateAsync: verifyCaptcha } = useVerification.verifyCaptcha()

const emit = defineEmits(['captcha-success'])
const props = defineProps({ refreshTrigger: Number })

const captcha = ref(null)
const captchaInitialized = ref(false)

const getCaptchaWidthFromParent = () => {
  const parent = document.getElementById('captcha-element')?.parentElement
  return parent?.getBoundingClientRect().width || 460
}

const initCaptcha = () => {
  const dynamicWidth = Math.floor(getCaptchaWidthFromParent())

  window.initAliyunCaptcha({
    SceneId: import.meta.env.VITE_APP_CAPTCHA_SCENE_ID,
    prefix: import.meta.env.VITE_APP_CAPTCHA_PREFIX,
    mode: 'embed',
    element: '#captcha-element',
    captchaVerifyCallback,
    getInstance,
    slideStyle: { width: dynamicWidth, height: 40 },
    language: 'en',
    region: 'cn',
    immediate: true,
    autoRefresh: false
  })
}

const getInstance = (instance) => {
  captcha.value = instance
}

function refreshCaptcha() {
  captcha.value?.refresh()
}

const resetEmit = () => {
  emit('captcha-success', {
    success: false,
    requestId: ''
  })
}

const captchaVerifyCallback = async (captchaVerifyParam) => {
  try {
    const res = await verifyCaptcha({ captchaVerifyParam })

    if (res.result.verifyResult) {
      emit('captcha-success', {
        success: true,
        requestId: res.requestId
      })
      return {
        captchaResult: true,
        bizResult: true
      }
    } else {
      resetEmit()
      return {
        captchaResult: false,
        bizResult: false
      }
    }
  } catch (error) {
    resetEmit()
    return {
      captchaResult: false,
      bizResult: false
    }
  }
}

const reInitCaptcha = () => {
  document.getElementById('captcha-element').innerHTML = ''
  initCaptcha()
}

onMounted(() => {
  if (captchaInitialized.value) return
  captchaInitialized.value = true

  if (!window.initAliyunCaptcha) {
    const script = document.createElement('script')
    script.src = 'https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js'
    script.onload = () => {
      initCaptcha()
      window.addEventListener('resize', reInitCaptcha)
    }
    document.body.appendChild(script)
  } else {
    initCaptcha()
    window.addEventListener('resize', reInitCaptcha)
  }
})

onBeforeUnmount(() => {
  captcha.value = null
  captchaInitialized.value = false
  document.getElementById('aliyunCaptcha-mask')?.remove()
  document.getElementById('aliyunCaptcha-window-popup')?.remove()
  window.removeEventListener('resize', reInitCaptcha)
})

watch(
  () => props.refreshTrigger,
  () => {
    refreshCaptcha()
  }
)
</script>
