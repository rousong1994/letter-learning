<template>
  <div class="app-main-container">
    <transition mode="out-in" name="fade-transform">
      <vab-keep-alive />
    </transition>
    <vab-footer />
  </div>
</template>

<script>
  export default {
    name: 'AppMain',
  }
</script>
