import { onMounted, onUnmounted, ref, watchEffect } from 'vue'

export default function useScreenType() {
  const isMobile = ref(false)
  const isTablet = ref(false)
  const isDesktop = ref(false)

  const updateDeviceType = () => {
    const width = window.innerWidth

    if (width <= 768) {
      isMobile.value = true
      isTablet.value = false
      isDesktop.value = false
    } else if (width > 768 && width <= 1280) {
      isMobile.value = false
      isTablet.value = true
      isDesktop.value = false
    } else {
      isMobile.value = false
      isTablet.value = false
      isDesktop.value = true
    }
  }

  onMounted(() => {
    updateDeviceType()
    window.addEventListener('resize', updateDeviceType)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateDeviceType)
  })

  watchEffect(() => {
    console.log({isMobile: isMobile.value, isTablet: isTablet.value, isDesktop: isDesktop.value})
  })

  return { isMobile, isTablet, isDesktop }
}
