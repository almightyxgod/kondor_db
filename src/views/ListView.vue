<template>
  <div class="list-view">
    <div class="view-header">
      <h1>Просмотр записи</h1>
      <p>Детальная информация о выбранной заявке</p>
    </div>
    <div class="content">
      <p>Выберите запись из таблицы для просмотра деталей</p>
      <router-link to="/" class="back-link">← На главную</router-link>
    </div>
  </div>
</template>

<script setup>
// Будет реализовано позже
</script>

<style scoped>
.list-view {
  padding: 20px;
}

.view-header {
  margin-bottom: 30px;
}

.view-header h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.view-header p {
  color: #7f8c8d;
}

.content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  text-align: center;
}

.back-link {
  display: inline-block;
  margin-top: 20px;
  color: #3498db;
  text-decoration: none;
}
</style>