<template>
  <div class="admin-panel">
    <div class="admin-header">
      <h2>Администрирование базы данных</h2>
      <div class="admin-actions">
        <button @click="refreshDatabase" class="btn btn-refresh">🔄 Обновить</button>
        <button @click="showBackup" class="btn btn-backup">💾 Бэкап</button>
      </div>
    </div>

    <!-- Iframe для phpLiteAdmin -->
    <div class="admin-frame-container">
      <iframe 
        v-if="showAdmin"
        ref="adminFrame"
        :src="adminUrl"
        class="admin-frame"
        @load="onFrameLoad"
      ></iframe>
      
      <div v-else class="admin-placeholder">
        <div class="placeholder-content">
          <h3>Панель администрирования базы данных</h3>
          <p>Для доступа к полному функционалу управления базой данных используется phpLiteAdmin</p>
          
          <div class="admin-features">
            <div class="feature">
              <h4>🛠️ Управление таблицами</h4>
              <p>Создание, редактирование и удаление таблиц</p>
            </div>
            <div class="feature">
              <h4>📊 SQL запросы</h4>
              <p>Выполнение произвольных SQL запросов</p>
            </div>
            <div class="feature">
              <h4>📤 Импорт/Экспорт</h4>
              <p>Импорт и экспорт данных в различных форматах</p>
            </div>
            <div class="feature">
              <h4>🔧 Структура БД</h4>
              <p>Управление индексами, триггерами и представлениями</p>
            </div>
          </div>

          <button @click="openAdmin" class="btn btn-primary">
            📋 Открыть phpLiteAdmin
          </button>
        </div>
      </div>
    </div>

    <!-- Статус базы данных -->
    <div class="database-status">
      <h4>Статус базы данных</h4>
      <div class="status-grid">
        <div class="status-item">
          <span class="status-label">Файл базы:</span>
          <span class="status-value">{{ dbInfo.path }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Размер:</span>
          <span class="status-value">{{ dbInfo.size }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Таблиц:</span>
          <span class="status-value">{{ dbInfo.tables }}</span>
        </div>
        <div class="status-item">
          <span class="status-label">Последнее изменение:</span>
          <span class="status-value">{{ dbInfo.modified }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '@/services/api'

const showAdmin = ref(false)
const adminFrame = ref(null)
const dbInfo = ref({
  path: '',
  size: '0 KB',
  tables: 0,
  modified: ''
})

const adminUrl = '/backend/admin.php'

// Загрузка информации о базе данных
const loadDatabaseInfo = async () => {
  try {
    const info = await api.getDatabaseInfo()
    dbInfo.value = info
  } catch (error) {
    console.error('Ошибка загрузки информации о БД:', error)
  }
}

// Открытие админки
const openAdmin = () => {
  showAdmin.value = true
}

// Обновление базы данных
const refreshDatabase = () => {
  loadDatabaseInfo()
  if (showAdmin.value && adminFrame.value) {
    adminFrame.value.contentWindow.location.reload()
  }
}

// Создание бэкапа
const showBackup = () => {
  // Здесь можно добавить функционал бэкапа
  alert('Функция бэкапа будет реализована в будущем')
}

// Обработка загрузки фрейма
const onFrameLoad = () => {
  console.log('Admin frame loaded')
}

// Инициализация
onMounted(() => {
  loadDatabaseInfo()
})
</script>

<style scoped>
.admin-panel {
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #e9ecef;
}

.admin-header h2 {
  color: #2c3e50;
  margin: 0;
}

.admin-actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-primary {
  background: #007bff;
  color: white;
  border-color: #007bff;
}

.btn-primary:hover {
  background: #0056b3;
}

.btn-refresh {
  background: #28a745;
  color: white;
  border-color: #28a745;
}

.btn-refresh:hover {
  background: #1e7e34;
}

.btn-backup {
  background: #ffc107;
  color: #212529;
  border-color: #ffc107;
}

.btn-backup:hover {
  background: #e0a800;
}

.admin-frame-container {
  flex: 1;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  overflow: hidden;
}

.admin-frame {
  width: 100%;
  height: 100%;
  border: none;
}

.admin-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: #f8f9fa;
}

.placeholder-content {
  text-align: center;
  max-width: 600px;
  padding: 40px;
}

.placeholder-content h3 {
  color: #495057;
  margin-bottom: 20px;
}

.placeholder-content p {
  color: #6c757d;
  margin-bottom: 30px;
  line-height: 1.6;
}

.admin-features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 30px 0;
}

.feature {
  padding: 15px;
  background: white;
  border-radius: 6px;
  border-left: 4px solid #007bff;
}

.feature h4 {
  margin: 0 0 8px 0;
  color: #495057;
  font-size: 14px;
}

.feature p {
  margin: 0;
  font-size: 12px;
  color: #6c757d;
}

.database-status {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 4px;
}

.database-status h4 {
  margin: 0 0 15px 0;
  color: #495057;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: white;
  border-radius: 4px;
  border: 1px solid #dee2e6;
}

.status-label {
  font-weight: bold;
  color: #495057;
  font-size: 12px;
}

.status-value {
  color: #6c757d;
  font-size: 12px;
  font-family: 'Courier New', monospace;
}

/* Адаптивность */
@media (max-width: 768px) {
  .admin-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
  
  .admin-features {
    grid-template-columns: 1fr;
  }
  
  .status-grid {
    grid-template-columns: 1fr;
  }
}
</style>