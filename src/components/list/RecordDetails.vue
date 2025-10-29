<template>
<script setup>
    const handlePrint = () => {
  if (props.record.id) {
    // Открываем страницу печати в новом окне с автопечатью
    const printUrl = `/print?id=${props.record.id}&autoPrint=true`
    window.open(printUrl, '_blank')
  }
}
</script>

  <div class="record-details">
    <!-- Таблица с деталями записи -->
    <table class="details-table">
      <tbody>
        <tr>
          <td class="label">id</td>
          <td class="value">{{ record.id || '-' }}</td>
          
          <td class="label">Дата</td>
          <td class="value">{{ record.d_rec || '-' }}</td>
          
          <td class="label">Время</td>
          <td class="value">{{ record.t_rec || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Принял</td>
          <td class="value">{{ record.received || '-' }}</td>
          
          <td class="label">ФИО</td>
          <td class="value" colspan="3">{{ record.name || '-' }}</td>
        </tr>

        <tr>
          <td class="label">Дом.тел</td>
          <td class="value">{{ record.d_tel || '-' }}</td>
        
          <td class="label">Моб.тел</td>
          <td class="value" colspan="3">{{ record.m_tel || '-' }}</td>
        </tr>	
        
        <tr>
          <td class="label">Дата покупки</td>
          <td class="value">{{ record.d_bay || '-' }}</td>
          <td class="label">Гарантия</td>
          <td class="value">{{ record.warranty || '-' }}</td>
          <td class="label">Наш</td>
          <td class="value">{{ record.nash || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Доп.инфо</td>
          <td class="value" colspan="5">{{ record.info || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Комплектация</td>
          <td class="value" colspan="5">{{ record.set || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Неисправность</td>
          <td class="value" colspan="5">{{ record.defect || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Состояние</td>
          <td class="value">{{ record.status || '-' }}</td>
          <td class="label">Выполняет</td>
          <td class="value" colspan="3">{{ record.perform || '-' }}</td>
        </tr>
        
        <tr>
          <td colspan="6">
            <textarea 
              readonly 
              class="progress-textarea" 
              :value="record.progress || ''"
              rows="28"
            ></textarea>
          </td>
        </tr>
        
        <tr>
          <td class="label">Гарант.талон</td>
          <td class="value">{{ record.ticket || '-' }}</td>
          <td class="label">Гарант.дата</td>
          <td class="value">{{ record.d_ticket || '-' }}</td>
          <td class="label">Сумма</td>
          <td class="value">{{ record.sum || '-' }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Кнопки действий -->
    <div class="action-buttons">
      <div class="button-group">
        <button @click="handleNewRecord" class="btn btn-primary">
          Новая запись
        </button>
        <button @click="handleEditRecord" class="btn btn-secondary" :disabled="!record.id">
          Изменить
        </button>
      </div>
      
      <div class="button-group">
        <button @click="handlePrint" class="btn btn-print" :disabled="!record.id">
          Печать
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  record: {
    type: Object,
    default: () => ({})
  }
})

const router = useRouter()

const handleNewRecord = () => {
  router.push('/edit')
}

const handleEditRecord = () => {
  if (props.record.id) {
    router.push(`/edit/${props.record.id}`)
  }
}

const handlePrint = () => {
  if (props.record.id) {
    // Открываем печать в новом окне
    const printUrl = `/print?id=${props.record.id}`
    window.open(printUrl, '_blank')
  }
}
</script>

<style scoped>
.record-details {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

.details-table {
  width: 100%;
  font-size: 10pt;
  border: 1px double black;
  border-collapse: collapse;
  margin-bottom: 20px;
  background: #eeeeee;
  box-shadow: 0 0 16px #D0D0D0;
}

.details-table td {
  padding: 8px;
  border: 1px solid #dddddd;
  vertical-align: top;
}

.label {
  width: 90px;
  text-align: right;
  background: #f8f9fa;
  font-weight: bold;
}

.value {
  background: white;
}

.progress-textarea {
  width: 100%;
  resize: vertical;
  border: 1px solid #ccc;
  padding: 8px;
  font-family: inherit;
  font-size: 10pt;
  box-sizing: border-box;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.button-group {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 10pt;
  font-family: Verdana, Arial, Helvetica, sans-serif;
}

.btn-primary {
  background: #007bff;
  color: white;
  border-color: #007bff;
}

.btn-primary:hover {
  background: #0056b3;
}

.btn-secondary {
  background: #6c757d;
  color: white;
  border-color: #6c757d;
}

.btn-secondary:hover {
  background: #545b62;
}

.btn-print {
  background: #28a745;
  color: white;
  border-color: #28a745;
}

.btn-print:hover {
  background: #1e7e34;
}

.btn:disabled {
  background: #6c757d;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>