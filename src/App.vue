<template>
  <div id="app">
    <MainLayout />
  </div>
</template>

<script setup>
import MainLayout from '@/components/layout/MainLayout.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Verdana', 'Arial', 'Helvetica', sans-serif;
  font-size: 10pt;
  background: #e0ebf6;
  color: #000;
}

#app {
  min-height: 100vh;
}
</style>