<template>
  <div class="edit-view">
    <EditForm />
  </div>
</template>

<script setup>
import EditForm from '@/components/edit/EditForm.vue'
</script>

<style scoped>
.edit-view {
  height: 100%;
  overflow-y: auto;
  background: white;
}
</style>