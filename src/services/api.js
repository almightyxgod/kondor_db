import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.DEV ? '/api' : '/backend/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
})

// Обработка ошибок
const handleError = (error) => {
  if (error.response) {
    console.error('API Error:', error.response.status, error.response.data)
    throw new Error(error.response.data.error || 'Server error')
  } else if (error.request) {
    console.error('Network Error:', error.request)
    throw new Error('Network error - unable to connect to server')
  } else {
    console.error('Error:', error.message)
    throw error
  }
}

export const api = {
  // Получение данных для таблицы
  async getTableData() {
    try {
      const response = await apiClient.get('/table.php')
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Поиск с фильтрами
  async searchItems(filters) {
    try {
      const response = await apiClient.post('/table.php', filters)
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Получение деталей записи
  async getItem(id) {
    try {
      const response = await apiClient.post('/list.php', { str: id })
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Создание записи
  async createItem(data) {
    try {
      const response = await apiClient.post('/edit.php', data)
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Обновление записи
  async updateItem(id, data) {
    try {
      const updateData = {
        ...data,
        query: 'edit',
        id: id
      }
      const response = await apiClient.post('/edit.php', updateData)
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Данные для печати
  async getPrintData(id) {
    try {
      const response = await apiClient.post('/print.php', { id })
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Получение списка (для совместимости)
  async getList() {
    try {
      const response = await apiClient.get('/list.php')
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Получение информации о базе данных - ОБНОВЛЕННЫЙ МЕТОД
  async getDatabaseInfo() {
    try {
      // Используем прямой путь к admin.php, а не через apiClient
      const baseURL = import.meta.env.DEV ? '/backend' : '/backend'
      const response = await axios.get(`${baseURL}/admin.php?action=info`, {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (response.data.success) {
        return response.data.data
      } else {
        throw new Error(response.data.error || 'Unknown error')
      }
    } catch (error) {
      console.error('Error fetching database info:', error)
      // Возвращаем заглушку в случае ошибки
      return {
        path: 'database.db',
        size: '0 KB',
        tables: 0,
        modified: 'Неизвестно',
        table_list: []
      }
    }
  },

  // Выполнение SQL запроса (новый метод для админки)
  async executeSQL(sql) {
    try {
      const baseURL = import.meta.env.DEV ? '/backend' : '/backend'
      const response = await axios.post(`${baseURL}/admin.php?action=execute_sql`, 
        { sql },
        {
          timeout: 10000,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
      return response.data
    } catch (error) {
      console.error('Error executing SQL:', error)
      throw error
    }
  },

  // Получение данных таблицы (новый метод для админки)
  async getTableDataAdmin(tableName) {
    try {
      const baseURL = import.meta.env.DEV ? '/backend' : '/backend'
      const response = await axios.get(`${baseURL}/admin.php?action=table_data&table=${tableName}`, {
        timeout: 5000
      })
      return response.data
    } catch (error) {
      console.error('Error fetching table data:', error)
      throw error
    }
  },

  // Проверка бэкапа
  async backupCheck() {
    try {
      const response = await apiClient.get('/backup.php')
      return response.data
    } catch (error) {
      handleError(error)
    }
  },

  // Создание бэкапа
  async createBackup() {
    try {
      const response = await apiClient.post('/backup.php')
      return response.data
    } catch (error) {
      handleError(error)
    }
  }
}

export default api