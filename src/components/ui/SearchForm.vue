<template>
  <form class="search-form" @submit.prevent="handleSubmit">
    <div class="form-fields">
      <!-- ID -->
      <input
        v-model="formData.id"
        type="text"
        class="form-input"
        placeholder="id"
        style="width: 50px;"
      />
      
      <!-- Имя -->
      <input
        v-model="formData.name"
        type="text"
        class="form-input"
        placeholder="Имя"
        style="width: 200px;"
      />
      
      <!-- Дата покупки -->
      <input
        v-model="formData.d_bay"
        type="date"
        class="form-input"
        style="width: 120px;"
      />
      
      <!-- Статус -->
      <select v-model="formData.status" class="form-select" style="width: 140px;">
        <option value="%">Все статусы</option>
        <option value="В ремонте">В ремонте</option>
        <option value="В ремонте Евгений">В ремонте Евгений</option>
        <option value="В сервисе">В сервисе</option>
        <option value="Вызов">Вызов</option>
        <option value="Выполнено">Выполнено</option>
        <option value="Отдано">Отдано</option>
      </select>
      
      <!-- Исполнитель -->
      <select v-model="formData.perform" class="form-select" style="width: 100px;">
        <option value="%">Все</option>
        <option value="Алексей">Алексей</option>
        <option value="Максим">Максим</option>
        <option value="Павел">Павел</option>
        <option value="Дмитрий">Дмитрий</option>
        <option value="Ни кто">Ни кто</option>
      </select>
      
      <!-- Кнопки -->
      <button type="submit" class="btn btn-search">
        Поиск
      </button>
      
      <button type="button" @click="handleReset" class="btn btn-reset">
        Main
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['search', 'reset'])

const formData = ref({
  id: '%',
  name: '',
  d_bay: '',
  status: '%',
  perform: '%'
})

// Устанавливаем дату по умолчанию (месяц назад)
const setDefaultDate = () => {
  const oneMonthAgo = new Date()
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
  formData.value.d_bay = oneMonthAgo.toISOString().split('T')[0]
}

const handleSubmit = () => {
  emit('search', { ...formData.value })
}

const handleReset = () => {
  formData.value = {
    id: '%',
    name: '',
    status: '%',
    perform: '%'
  }
  setDefaultDate()
  emit('reset')
}

onMounted(() => {
  setDefaultDate()
})
</script>

<style scoped>
.search-form {
  display: flex;
  align-items: center;
}

.form-fields {
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-input,
.form-select {
  padding: 4px 6px;
  border: 1px solid #ccc;
  border-radius: 3px;
  font-size: 12px;
  font-family: Verdana, Arial, Helvetica, sans-serif;
  height: 28px;
  box-sizing: border-box;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #3498db;
}

.btn {
  padding: 4px 12px;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  font-family: Verdana, Arial, Helvetica, sans-serif;
  height: 28px;
  white-space: nowrap;
  transition: all 0.3s;
}

.btn-search {
  background: #3498db;
  color: white;
  border-color: #2980b9;
}

.btn-search:hover {
  background: #2980b9;
}

.btn-reset {
  background: #95a5a6;
  color: white;
  border-color: #7f8c8d;
}

.btn-reset:hover {
  background: #7f8c8d;
}
</style>