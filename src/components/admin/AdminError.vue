<template>
  <div class="admin-error">
    <div class="error-content">
      <h3>⚠️ Ошибка загрузки админки</h3>
      <p>Не удалось загрузить панель администрирования. Возможные причины:</p>
      <ul>
        <li>Файл admin.php не найден в backend директории</li>
        <li>Проблемы с настройками сервера</li>
        <li>Отсутствует PHP на сервере</li>
      </ul>
      
      <div class="error-actions">
        <button @click="$emit('retry')" class="btn btn-primary">
          Повторить попытку
        </button>
        <button @click="$emit('close')" class="btn btn-secondary">
          Закрыть
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['retry', 'close'])
</script>

<style scoped>
.admin-error {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: #f8f9fa;
}

.error-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  max-width: 500px;
  text-align: center;
}

.error-content h3 {
  color: #dc3545;
  margin-bottom: 15px;
}

.error-content p {
  color: #6c757d;
  margin-bottom: 15px;
}

.error-content ul {
  text-align: left;
  color: #6c757d;
  margin-bottom: 20px;
}

.error-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}
</style>