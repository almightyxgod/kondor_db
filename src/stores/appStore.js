import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/services/api'

export const useAppStore = defineStore('app', () => {
  const items = ref([])
  const filteredItems = ref([])
  const loading = ref(false)
  const currentItem = ref(null)
  const currentFilters = ref({})

  const itemsCount = computed(() => items.value.length)
  const filteredCount = computed(() => filteredItems.value.length)

  // Загрузка всех данных
  const fetchItems = async () => {
    loading.value = true
    try {
      items.value = await api.getTableData()
      filteredItems.value = [...items.value]
    } catch (error) {
      console.error('Error fetching items:', error)
    } finally {
      loading.value = false
    }
  }

  // Применение фильтров
  const applyFilters = async (filters) => {
    currentFilters.value = filters
    loading.value = true
    
    try {
      const response = await api.searchItems(filters)
      filteredItems.value = response
    } catch (error) {
      console.error('Error applying filters:', error)
      // Fallback на клиентскую фильтрацию
      filterItemsLocally(filters)
    } finally {
      loading.value = false
    }
  }

  // Локальная фильтрация (fallback)
  const filterItemsLocally = (filters) => {
    filteredItems.value = items.value.filter(item => {
      const matchId = filters.id === '%' || 
        item.id.toString().includes(filters.id.replace('%', ''))
      
      const matchName = !filters.name || 
        item.name?.toLowerCase().includes(filters.name.toLowerCase())
      
      const matchStatus = filters.status === '%' || 
        item.status === filters.status
      
      const matchPerform = filters.perform === '%' || 
        item.perform === filters.perform
      
      // Фильтр по дате покупки
      const matchDate = !filters.d_bay || 
        (item.d_bay && item.d_bay >= filters.d_bay)
      
      return matchId && matchName && matchStatus && matchPerform && matchDate
    })
  }

  // Сброс фильтров
  const resetFilters = () => {
    currentFilters.value = {}
    filteredItems.value = [...items.value]
    fetchItems() // Перезагружаем свежие данные
  }

  // Получение записи по ID
  const fetchItem = async (id) => {
    try {
      currentItem.value = await api.getItem(id)
      return currentItem.value
    } catch (error) {
      console.error('Error fetching item:', error)
      return null
    }
  }

  // Обновление записи
  const updateItem = async (id, data) => {
    try {
      await api.updateItem(id, data)
      await fetchItems() // Обновляем список
    } catch (error) {
      console.error('Error updating item:', error)
      throw error
    }
  }

 // Создание новой записи
const createItem = async (data) => {
  try {
    // Генерируем ID для новой записи
    const newId = generateNewId()
    const itemData = {
      ...data,
      id: newId,
      query: 'addnew'
    }
    
    await api.createItem(itemData)
    await fetchItems() // Обновляем список
    return newId
  } catch (error) {
    console.error('Error creating item:', error)
    throw error
  }
}

// Генерация нового ID
const generateNewId = () => {
  const now = new Date()
  const timestamp = now.getTime().toString()
  return timestamp.slice(-6) // Используем последние 6 цифр timestamp
}

// ... в return добавляем:
return {
  // ... существующие свойства ...
  createItem,
  generateNewId
}

  // Статистика по статусам
  const statusStats = computed(() => {
    const stats = {}
    filteredItems.value.forEach(item => {
      stats[item.status] = (stats[item.status] || 0) + 1
    })
    return stats
  })

  return {
    // Data
    items,
    filteredItems,
    loading,
    currentItem,
    currentFilters,
    
    // Computed
    itemsCount,
    filteredCount,
    statusStats,
    
    // Actions
    fetchItems,
    fetchItem,
    updateItem,
    createItem,
    applyFilters,
    resetFilters
  }
})