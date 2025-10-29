<template>
  <div class="data-table">
    <div class="table-header">
      <h3>Таблица заявок</h3>
      <div class="table-info">
        <span v-if="store.filteredCount !== store.itemsCount" class="filter-info">
          Показано: {{ store.filteredCount }} из {{ store.itemsCount }}
        </span>
        <button @click="refreshData" class="btn-refresh" title="Обновить">
          🔄
        </button>
      </div>
    </div>
    
    <div v-if="store.loading" class="loading">Загрузка...</div>
    <div v-else class="table-content">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ФИО</th>
            <th>Дата приема</th>
            <th>Статус</th>
            <th>Исполнитель</th>
            <th>Телефон</th>
            <th>Дата покупки</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="item in store.filteredItems" 
            :key="item.id"
            :class="{ 
              'selected': selectedItem === item.id,
              'status-completed': item.status === 'Выполнено',
              'status-in-progress': item.status === 'В ремонте',
              'status-given': item.status === 'Отдано'
            }"
            @click="selectItem(item)"
            class="clickable-row"
          >
            <td class="id-cell">{{ item.id }}</td>
            <td class="name-cell">{{ item.name }}</td>
            <td class="date-cell">{{ formatDate(item.d_rec) }}</td>
            <td class="status-cell">
              <span class="status-badge" :class="getStatusClass(item.status)">
                {{ item.status }}
              </span>
            </td>
            <td class="perform-cell">{{ item.perform }}</td>
            <td class="phone-cell">{{ formatPhone(item.m_tel) }}</td>
            <td class="date-cell">{{ formatDate(item.d_bay) }}</td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="store.filteredItems.length === 0" class="no-data">
        Нет данных для отображения
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'

const router = useRouter()
const store = useAppStore()
const selectedItem = ref(null)

const formatDate = (dateString) => {
  if (!dateString) return '-'
  // Конвертируем из YYYY-MM-DD в DD.MM.YYYY если нужно
  if (dateString.includes('-')) {
    const [year, month, day] = dateString.split('-')
    return `${day}.${month}.${year}`
  }
  return dateString
}

const formatPhone = (phone) => {
  if (!phone) return '-'
  return phone
}

const getStatusClass = (status) => {
  const statusMap = {
    'Выполнено': 'completed',
    'В ремонте': 'in-progress',
    'В ремонте Евгений': 'in-progress',
    'В сервисе': 'in-service',
    'Вызов': 'call',
    'Отдано': 'given'
  }
  return statusMap[status] || 'default'
}

const selectItem = (item) => {
  selectedItem.value = item.id
  router.push({ 
    path: '/list', 
    query: { id: item.id } 
  })
}

const refreshData = () => {
  store.fetchItems()
}

onMounted(() => {
  store.fetchItems()
})
</script>

<style scoped>
.data-table {
  padding: 15px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: white;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding: 0 10px;
}

.table-header h3 {
  color: #2c3e50;
  margin: 0;
  font-size: 16px;
}

.table-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.filter-info {
  font-size: 12px;
  color: #7f8c8d;
  background: #ecf0f1;
  padding: 4px 8px;
  border-radius: 4px;
}

.btn-refresh {
  background: none;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 14px;
}

.btn-refresh:hover {
  background: #ecf0f1;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
}

.table-content {
  flex: 1;
  overflow: auto;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  min-width: 800px;
}

.table th {
  background: #34495e;
  color: white;
  font-weight: bold;
  position: sticky;
  top: 0;
  padding: 8px 6px;
  border: 1px solid #2c3e50;
  text-align: left;
}

.table td {
  padding: 6px 4px;
  border-bottom: 1px solid #ecf0f1;
  border-right: 1px solid #ecf0f1;
}

.clickable-row {
  cursor: pointer;
  transition: background-color 0.2s;
}

.clickable-row:hover {
  background: #f8f9fa;
}

.selected {
  background: #e3f2fd !important;
  font-weight: bold;
}

/* Стили статусов */
.status-completed {
  background: #f8fff8;
}

.status-in-progress {
  background: #fff8f8;
}

.status-given {
  background: #f8f8ff;
}

.status-badge {
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: bold;
}

.status-badge.completed {
  background: #d4edda;
  color: #155724;
}

.status-badge.in-progress {
  background: #fff3cd;
  color: #856404;
}

.status-badge.in-service {
  background: #cce7ff;
  color: #004085;
}

.status-badge.call {
  background: #f8d7da;
  color: #721c24;
}

.status-badge.given {
  background: #d1ecf1;
  color: #0c5460;
}

.status-badge.default {
  background: #e2e3e5;
  color: #383d41;
}

/* Ширины колонок */
.id-cell {
  width: 60px;
  font-weight: bold;
  color: #2c3e50;
}

.name-cell {
  width: 180px;
  min-width: 150px;
}

.date-cell {
  width: 90px;
  text-align: center;
}

.status-cell {
  width: 120px;
}

.perform-cell {
  width: 80px;
  text-align: center;
}

.phone-cell {
  width: 100px;
  text-align: center;
}

.no-data {
  text-align: center;
  padding: 60px 20px;
  color: #7f8c8d;
  font-style: italic;
  background: #f8f9fa;
}

/* Скроллбар */
.table-content::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.table-content::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.table-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.table-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>