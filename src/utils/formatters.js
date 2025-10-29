// Форматирование даты
export const formatDate = (dateString) => {
  if (!dateString) return '-'
  
  // Если дата в формате YYYY-MM-DD
  if (dateString.includes('-')) {
    const [year, month, day] = dateString.split('-')
    return `${day}.${month}.${year}`
  }
  
  return dateString
}

// Форматирование телефона
export const formatPhone = (phone) => {
  if (!phone) return '-'
  
  // Убираем все нецифровые символы
  const cleaned = phone.replace(/\D/g, '')
  
  // Форматируем в зависимости от длины
  if (cleaned.length === 11) {
    return `+${cleaned[0]} (${cleaned.slice(1,4)}) ${cleaned.slice(4,7)}-${cleaned.slice(7,9)}-${cleaned.slice(9)}`
  } else if (cleaned.length === 10) {
    return `+7 (${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6,8)}-${cleaned.slice(8)}`
  }
  
  return phone
}

// Получение класса для статуса
export const getStatusClass = (status) => {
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

// Получение цвета для статуса
export const getStatusColor = (status) => {
  const colorMap = {
    'Выполнено': '#28a745',
    'В ремонте': '#ffc107',
    'В ремонте Евгений': '#ffc107',
    'В сервисе': '#17a2b8',
    'Вызов': '#dc3545',
    'Отдано': '#6f42c1'
  }
  return colorMap[status] || '#6c757d'
}