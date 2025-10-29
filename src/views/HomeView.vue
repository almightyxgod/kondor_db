<template>
  <div class="home">
    <div class="home-header">
      <h1>DB Кондор - Система управления базой данных</h1>
      <p>Добро пожаловать в систему управления ремонтами компьютерной техники</p>
    </div>

    <div class="quick-actions">
      <router-link to="/list" class="action-card">
        <div class="action-icon">📋</div>
        <h3>Просмотр записей</h3>
        <p>Просмотр и редактирование существующих заявок</p>
      </router-link>

      <router-link to="/edit" class="action-card">
        <div class="action-icon">➕</div>
        <h3>Новая запись</h3>
        <p>Создание новой заявки на ремонт</p>
      </router-link>

      <router-link to="/table" class="action-card">
        <div class="action-icon">📊</div>
        <h3>Таблица данных</h3>
        <p>Просмотр всех заявок в табличном формате</p>
      </router-link>

      <router-link to="/admin" class="action-card">
        <div class="action-icon">⚙️</div>
        <h3>Администрирование</h3>
        <p>Управление базой данных</p>
      </router-link>
    </div>

    <div class="stats">
      <div class="stat-item">
        <div class="stat-number">{{ stats.totalRecords || 0 }}</div>
        <div class="stat-label">Всего записей</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">{{ stats.inProgress || 0 }}</div>
        <div class="stat-label">В ремонте</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">{{ stats.completed || 0 }}</div>
        <div class="stat-label">Выполнено</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const stats = ref({
  totalRecords: 0,
  inProgress: 0,
  completed: 0
})

onMounted(() => {
  console.log('HomeView mounted')
  // Здесь позже будет загрузка статистики
})
</script>

<style scoped>
.home {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.home-header {
  text-align: center;
  margin-bottom: 40px;
}

.home-header h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.home-header p {
  color: #7f8c8d;
  font-size: 16px;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.action-card {
  display: block;
  padding: 30px 20px;
  background: white;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  text-align: center;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
}

.action-card:hover {
  border-color: #3498db;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.action-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.action-card h3 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.action-card p {
  margin: 0;
  color: #7f8c8d;
  font-size: 14px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.stat-item {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  border: 1px solid #e9ecef;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 5px;
}

.stat-label {
  color: #7f8c8d;
  font-size: 14px;
}
</style>