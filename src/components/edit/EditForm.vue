<template>
  <div class="edit-form-container">
    <div class="form-header">
      <h2>{{ isEditMode ? 'Изменение записи' : 'Новая запись' }}</h2>
      <div class="form-actions">
        <button @click="handleSave" :disabled="loading" class="btn btn-save">
          {{ loading ? 'Сохранение...' : 'Сохранить' }}
        </button>
        <button @click="handleCancel" class="btn btn-cancel">Отмена</button>
      </div>
    </div>

    <form @submit.prevent="handleSave" class="edit-form">
      <table class="form-table">
        <tbody>
          <!-- Строка 1: ID, Дата, Время -->
          <tr>
            <td class="label">id</td>
            <td class="field">
              <input
                v-model="formData.id"
                type="text"
                class="form-input id-field"
                placeholder="ID"
                readonly
              >
            </td>
            
            <td class="label">Дата</td>
            <td class="field">
              <input
                v-model="formData.d_rec"
                type="text"
                class="form-input date-field"
                placeholder="Дата приема"
                readonly
              >
            </td>
            
            <td class="label">Время</td>
            <td class="field">
              <input
                v-model="formData.t_rec"
                type="text"
                class="form-input time-field"
                placeholder="Время приема"
                readonly
              >
            </td>
          </tr>
          
          <!-- Строка 2: Принял, ФИО -->
          <tr>
            <td class="label">Принял</td>
            <td class="field">
              <select v-model="formData.received" class="form-select">
                <option value="">Выберите...</option>
                <option value="Алексей">Алексей</option>
                <option value="Максим">Максим</option>
                <option value="Павел">Павел</option>
                <option value="Женя">Женя</option>
              </select>
            </td>
            
            <td class="label">ФИО</td>
            <td colspan="3" class="field">
              <input
                v-model="formData.name"
                type="text"
                class="form-input"
                placeholder="ФИО клиента"
                required
              >
            </td>
          </tr>
          
          <!-- Строка 3: Телефоны -->
          <tr>
            <td class="label">Дом.тел</td>
            <td class="field">
              <input
                v-model="formData.d_tel"
                type="text"
                class="form-input phone-input"
                placeholder="Дом.тел"
                v-mask="'##-##-##'"
              >
            </td>
        
            <td class="label">Моб.тел</td>
            <td colspan="3" class="field">
              <input
                v-model="formData.m_tel"
                type="text"
                class="form-input phone-input"
                placeholder="Моб.тел"
                v-mask="'#(###)###-##-##'"
              >
            </td>
          </tr>	
          
          <!-- Строка 4: Дата покупки, Гарантия, Наш -->
          <tr>
            <td class="label">Дата покупки</td>
            <td class="field">
              <input
                v-model="formData.d_bay"
                type="text"
                class="form-input date-input"
                placeholder="Дата покупки"
                v-mask="'##.##.####'"
              >
            </td>
            
            <td class="label">Гарантия</td>
            <td class="field">
              <select v-model="formData.warranty" class="form-select">
                <option value="Нет">Нет</option>
                <option value="Да">Да</option>
              </select>
            </td>
            
            <td class="label">Наш</td>
            <td class="field">
              <select v-model="formData.nash" class="form-select">
                <option value="Нет">Нет</option>
                <option value="Да">Да</option>
              </select>
            </td>
          </tr>
          
          <!-- Строка 5: Доп.инфо -->
          <tr>
            <td class="label">Доп.инфо</td>
            <td colspan="5" class="field">
              <input
                v-model="formData.info"
                type="text"
                class="form-input"
                placeholder="Дополнительная информация"
              >
            </td>
          </tr>
          
          <!-- Строка 6: Комплектация -->
          <tr>
            <td class="label">Комплектация</td>
            <td colspan="5" class="field">
              <input
                v-model="formData.set"
                type="text"
                class="form-input tags-input"
                placeholder="Комплектация"
                list="setTags"
              >
              <datalist id="setTags">
                <option v-for="tag in availableTags.set" :key="tag" :value="tag" />
              </datalist>
            </td>
          </tr>
          
          <!-- Строка 7: Неисправность -->
          <tr>
            <td class="label">Неисправность</td>
            <td colspan="5" class="field">
              <input
                v-model="formData.defect"
                type="text"
                class="form-input tags-input"
                placeholder="Неисправность"
                list="defectTags"
              >
              <datalist id="defectTags">
                <option v-for="tag in availableTags.defect" :key="tag" :value="tag" />
              </datalist>
            </td>
          </tr>
          
          <!-- Строка 8: Статус, Исполнитель -->
          <tr>
            <td class="label">Состояние</td>
            <td class="field">
              <select v-model="formData.status" class="form-select">
                <option value="В ремонте">В ремонте</option>
                <option value="В ремонте Евгений">В ремонте Евгений</option>
                <option value="Ожидает ЗЧ">Ожидает ЗЧ</option>
                <option value="В сервисе">В сервисе</option>
                <option value="Вызов">Вызов</option>
                <option value="Выполнено">Выполнено</option>
                <option value="Отдано">Отдано</option>
              </select>
            </td>
            
            <td class="label">Выполняет</td>
            <td colspan="3" class="field">
              <select v-model="formData.perform" class="form-select">
                <option value="">Никто</option>
                <option value="Алексей">Алексей</option>
                <option value="Максим">Максим</option>
                <option value="Павел">Павел</option>
                <option value="Женя">Женя</option>
                <option value="Евгений">Евгений</option>
              </select>
            </td>
          </tr>
          
          <!-- Строка 9: Ход работы -->
          <tr>
            <td colspan="6" class="field">
              <textarea
                v-model="formData.progress"
                class="form-textarea"
                placeholder="Ход работы"
                rows="28"
              ></textarea>
            </td>
          </tr>
          
          <!-- Строка 10: Гарантия, Дата гарантии, Сумма -->
          <tr>
            <td class="label">Гарант.талон</td>
            <td class="field">
              <input
                v-model="formData.ticket"
                type="text"
                class="form-input"
                placeholder="Гарант.талон"
              >
            </td>
            
            <td class="label">Гарант.дата</td>
            <td class="field">
              <input
                v-model="formData.d_ticket"
                type="text"
                class="form-input date-input"
                placeholder="Гарант.дата"
                v-mask="'##.##.####'"
              >
            </td>
            
            <td class="label">Сумма</td>
            <td class="field">
              <input
                v-model="formData.sum"
                type="text"
                class="form-input"
                placeholder="Сумма"
              >
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/appStore'
import { mask } from 'vue-the-mask'

const route = useRoute()
const router = useRouter()
const store = useAppStore()

const loading = ref(false)
const formData = ref(createEmptyForm())

// Директива для маски
const vMask = mask

const isEditMode = computed(() => !!route.params.id)

// Доступные теги для автозаполнения
const availableTags = ref({
  set: [
    'Системный блок',
    'Монитор',
    'Клавиатура',
    'Мышь',
    'Блок питания',
    'Кабели',
    'Документы'
  ],
  defect: [
    'Не включается',
    'Нет изображения',
    'Перегрев',
    'Шумит',
    'Не загружается',
    'Вирусы',
    'Медленно работает'
  ]
})

// Создание пустой формы
function createEmptyForm() {
  const now = new Date()
  return {
    id: '',
    name: '',
    received: '',
    d_rec: now.toLocaleDateString('ru-RU'),
    t_rec: now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
    nash: 'Нет',
    warranty: 'Нет',
    d_bay: '',
    d_tel: '',
    m_tel: '',
    info: '',
    set: '',
    defect: '',
    status: 'В ремонте',
    perform: '',
    progress: '',
    sum: '',
    ticket: '',
    d_ticket: ''
  }
}

// Загрузка данных для редактирования
const loadRecordData = async (id) => {
  if (!id) return
  
  loading.value = true
  try {
    const record = await store.fetchItem(id)
    if (record) {
      formData.value = { ...record }
    }
  } catch (error) {
    console.error('Ошибка загрузки записи:', error)
  } finally {
    loading.value = false
  }
}

// Сохранение формы
const handleSave = async () => {
  if (!formData.value.name) {
    alert('Поле "ФИО" обязательно для заполнения')
    return
  }

  loading.value = true
  try {
    if (isEditMode.value) {
      await store.updateItem(route.params.id, formData.value)
    } else {
      await store.createItem(formData.value)
    }
    
    router.push('/list')
  } catch (error) {
    console.error('Ошибка сохранения:', error)
    alert('Ошибка сохранения: ' + error.message)
  } finally {
    loading.value = false
  }
}

// Отмена
const handleCancel = () => {
  router.back()
}

// Инициализация
onMounted(() => {
  if (isEditMode.value) {
    loadRecordData(route.params.id)
  } else {
    // Новая запись - устанавливаем текущие дату и время
    formData.value = createEmptyForm()
  }
})
</script>

<style scoped>
.edit-form-container {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
  font-family: Verdana, Arial, Helvetica, sans-serif;
  font-size: 10pt;
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #34495e;
}

.form-header h2 {
  color: #2c3e50;
  margin: 0;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 10pt;
  font-family: inherit;
  transition: all 0.3s;
}

.btn-save {
  background: #28a745;
  color: white;
  border-color: #28a745;
}

.btn-save:hover:not(:disabled) {
  background: #218838;
}

.btn-save:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.btn-cancel {
  background: #6c757d;
  color: white;
  border-color: #6c757d;
}

.btn-cancel:hover {
  background: #545b62;
}

.edit-form {
  background: #f8f9fa;
  border-radius: 4px;
  padding: 1px;
}

.form-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 10pt;
  background: white;
  border: 1px solid #dee2e6;
}

.form-table td {
  padding: 6px 8px;
  border: 1px solid #dee2e6;
  vertical-align: top;
}

.label {
  width: 100px;
  text-align: right;
  background: #e9ecef;
  font-weight: bold;
  color: #495057;
}

.field {
  background: white;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #ced4da;
  border-radius: 3px;
  font-size: 10pt;
  font-family: inherit;
  box-sizing: border-box;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.form-input:read-only {
  background: #e9ecef;
  color: #6c757d;
  border-color: #ced4da;
}

.id-field,
.date-field,
.time-field {
  color: #007bff;
  font-weight: bold;
}

.phone-input,
.date-input {
  font-family: 'Courier New', monospace;
}

.form-textarea {
  resize: vertical;
  min-height: 400px;
  line-height: 1.4;
}

.tags-input {
  background: #fff3cd;
}

/* Адаптивность */
@media (max-width: 768px) {
  .edit-form-container {
    padding: 10px;
  }
  
  .form-header {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
  
  .form-table {
    font-size: 9pt;
  }
  
  .label {
    width: 80px;
  }
}
</style>