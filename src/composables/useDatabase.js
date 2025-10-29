import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/appStore'

export function useDatabase() {
  const store = useAppStore()
  
  const searchQuery = ref('')
  const filter = ref('all')

  const filteredItems = computed(() => {
    let filtered = store.items
    
    if (searchQuery.value) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    }
    
    if (filter.value !== 'all') {
      filtered = filtered.filter(item => item.status === filter.value)
    }
    
    return filtered
  })

  return {
    searchQuery,
    filter,
    filteredItems,
    fetchItems: store.fetchItems,
    loading: store.loading
  }
}