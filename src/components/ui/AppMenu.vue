<template>
  <nav class="app-menu">
    <div class="menu-container">
      <div class="menu-left">
        <router-link to="/" class="menu-brand">
          db Кондор
        </router-link>
        
        <div class="menu-links">
          <router-link to="/" class="menu-link">Главная</router-link>
          <router-link to="/admin" class="menu-link">Админка</router-link>
          <router-link to="/edit" class="menu-link">Добавить</router-link>
          <router-link to="/print" class="menu-link">Печать</router-link>
        </div>
      </div>

      <SearchForm @search="handleSearch" @reset="handleReset" />
    </div>
  </nav>
</template>

<script setup>
import { useAppStore } from '@/stores/appStore'
import SearchForm from '@/components/search/SearchForm.vue'

const store = useAppStore()

const handleSearch = (filters) => {
  store.applyFilters(filters)
}

const handleReset = () => {
  store.resetFilters()
}
</script>

<style scoped>
.app-menu {
  background: #2c3e50;
  color: white;
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 10px;
}

.menu-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.menu-brand {
  font-weight: bold;
  color: white;
  text-decoration: none;
  font-size: 16px;
  white-space: nowrap;
}

.menu-links {
  display: flex;
  gap: 15px;
}

.menu-link {
  color: white;
  text-decoration: none;
  padding: 4px 8px;
  border-radius: 3px;
  transition: background-color 0.3s;
  font-size: 12px;
  white-space: nowrap;
}

.menu-link:hover,
.menu-link.router-link-active {
  background-color: #34495e;
}
</style>