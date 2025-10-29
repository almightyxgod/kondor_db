<template>
  <div class="print-container" v-if="record.id">
    <!-- Логотип и заголовок -->
    <div class="header">
      <div class="logo">
        <img :src="logoUrl" alt="Кондор" width="86" height="86">
      </div>
      
      <div class="company-info">
        <h1>Компьютерный центр "Кондор"</h1>
        <p>Контактные телефоны <strong>3-61-88</strong>, <strong>8(904)95-888-11</strong></p>
        
        <table class="main-table">
          <tbody>
            <tr>
              <td class="label">Квитанция № {{ record.id }}</td>	
              <td class="value">{{ record.name }}</td>
              <td class="date">Дата приема: {{ record.d_rec }}</td>
            </tr>
            
            <tr>
              <td class="label">Комплектация</td>
              <td colspan="2" class="value">{{ record.set || '-' }}</td>
            </tr>
            
            <tr>
              <td class="label">Неисправность</td>
              <td colspan="2" class="value">{{ record.defect || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Информация о условиях -->
    <div class="terms">
      <p>Ремонт осуществляется в порядке общей очереди, <strong>при наличии запчастей</strong> в срок от 1 до 5 дней.</p>
      <p>После выявления причины поломки, инженер обязательно позвонит Вам и сообщит стоимость ремонта,</p>
      <p>чтобы получить Ваше согласие на работу.</p>
      <p>При отсутствии запчастей в наличии, срок оговаривается отдельно.</p>
      <p>Срочный ремонт (без очереди) <strong>+500руб</strong></p>
      <p><strong>ДИАГНОСТИКА НЕИСПРАВНОСТЕЙ ОПЛАЧИВАЕТСЯ ДАЖЕ В СЛУЧАЕ ОТКАЗА ОТ РЕМОНТА.</strong></p>
    </div>

    <!-- Детальная таблица -->
    <br><br>
    <table class="details-table">
      <tbody>
        <tr>
          <td class="label">ФИО Клиента</td>
          <td class="value">{{ record.name }}</td>
          <td class="label">id: {{ record.id }}</td>
          <td class="value">Принял: {{ record.received || '-' }}</td>
          <td colspan="2" class="value">Дата приема: {{ record.d_rec }}</td>
        </tr>
        
        <tr>
          <td class="label">Телефон</td>
          <td class="value">{{ record.d_tel || '-' }} / {{ record.m_tel || '-' }}</td>
          <td class="label">Гарантия: {{ record.warranty || '-' }}</td>
          <td class="value">Наш комп: {{ record.nash || '-' }}</td>
          <td colspan="2" class="value">Дата покупки: {{ record.d_bay || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Комплектация</td>
          <td colspan="5" class="value">{{ record.set || '-' }}</td>
        </tr>
        
        <tr>
          <td class="label">Неисправность</td>
          <td colspan="5" class="value">{{ record.defect || '-' }}</td>
        </tr>

        <tr>
          <td class="label">Доп. инфо.</td>
          <td colspan="4" class="value">{{ record.info || '-' }}</td>
          <td class="signature">Выполняет __________</td>
        </tr>

        <!-- Пустые строки для подписи -->
        <tr>
          <td colspan="6" class="empty-line">&nbsp;</td>
        </tr>
        
        <tr>
          <td colspan="6" class="empty-line">&nbsp;</td>
        </tr>
        
        <tr>
          <td colspan="6" class="empty-line signature-line">&nbsp;</td>
        </tr>
      </tbody>
    </table>

    <!-- Кнопка печати -->
    <div class="print-actions" v-if="!autoPrint">
      <button @click="handlePrint" class="btn-print">🖨️ Печать</button>
      <button @click="handleClose" class="btn-close">Закрыть</button>
    </div>
  </div>

  <div v-else class="loading">
    Загрузка данных для печати...
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/services/api'

const route = useRoute()
const router = useRouter()
const record = ref({})
const loading = ref(false)
const autoPrint = ref(false)

const logoUrl = '/logo_512.png'

// Загрузка данных для печати
const loadPrintData = async (id) => {
  if (!id) return
  
  loading.value = true
  try {
    const data = await api.getPrintData(id)
    record.value = data
  } catch (error) {
    console.error('Ошибка загрузки данных для печати:', error)
  } finally {
    loading.value = false
  }
}

// Печать
const handlePrint = () => {
  window.print()
}

// Закрытие
const handleClose = () => {
  router.back()
}

// Автопечать при открытии с параметром
onMounted(() => {
  const id = route.query.id
  if (id) {
    loadPrintData(id)
    autoPrint.value = route.query.autoPrint === 'true'
  }
})

// Отслеживаем изменения ID
watch(() => route.query.id, (newId) => {
  if (newId) {
    loadPrintData(newId)
  }
})

// Автоматическая печать после загрузки
watch(record, (newRecord) => {
  if (newRecord.id && autoPrint.value) {
    setTimeout(() => {
      window.print()
    }, 500)
  }
})
</script>

<style scoped>
.print-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
  font-family: Verdana, Arial, Helvetica, sans-serif;
  font-size: 8pt;
  background: white;
}

.header {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.logo {
  flex-shrink: 0;
}

.company-info {
  flex: 1;
}

.company-info h1 {
  font-size: 12pt;
  margin: 0 0 5px 0;
  color: black;
}

.company-info p {
  margin: 0 0 10px 0;
}

.main-table,
.details-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
}

.main-table td,
.details-table td {
  padding: 2px;
  border: 1px solid #000;
  vertical-align: top;
}

.label {
  width: 120px;
  text-align: right;
  font-weight: bold;
  background: #f0f0f0;
}

.value {
  text-align: left;
  padding-left: 8px !important;
}

.date {
  width: 180px;
  text-align: center;
}

.signature {
  text-align: center;
  font-weight: bold;
}

.empty-line {
  height: 20px;
  border-color: #888 #000 !important;
}

.signature-line {
  border-color: #000 !important;
}

.terms {
  margin: 15px 0;
  line-height: 1.3;
}

.terms p {
  margin: 2px 0;
}

.print-actions {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 10px;
}

.btn-print,
.btn-close {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  background: white;
  font-size: 10pt;
}

.btn-print:hover {
  background: #e0e0e0;
}

.btn-close:hover {
  background: #f0f0f0;
}

.loading {
  text-align: center;
  padding: 50px;
  font-size: 12pt;
}

/* Стили для печати */
@media print {
  .print-container {
    padding: 0;
    margin: 0;
  }
  
  .print-actions {
    display: none;
  }
  
  .empty-line {
    border-color: #000 !important;
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .header {
    flex-direction: column;
    text-align: center;
  }
  
  .logo {
    align-self: center;
  }
}
</style>