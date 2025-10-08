<template>
  <chance-cmp :tile="tile" />
</template>

<script>
import chanceCmp from './chance-cmp.vue'
export default {
  name: 'chancee-cmp',
  components: { chanceCmp },
  props: { tile: Object },
}
</script>

<style></style>
