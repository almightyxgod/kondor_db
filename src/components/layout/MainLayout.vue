<template>
  <div class="main-layout">
    <!-- Простой layout без сложной логики -->
    <header class="layout-header">
      <nav class="main-nav">
        <router-link to="/" class="nav-brand">DB Кондор</router-link>
        <div class="nav-links">
          <router-link to="/">Главная</router-link>
          <router-link to="/list">Список</router-link>
          <router-link to="/edit">Добавить</router-link>
          <router-link to="/table">Таблица</router-link>
          <router-link to="/admin">Админка</router-link>
        </div>
      </nav>
    </header>

    <main class="layout-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
// Базовая логика
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  background: #2c3e50;
  color: white;
  padding: 0 20px;
}

.main-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
}

.nav-brand {
  font-weight: bold;
  color: white;
  text-decoration: none;
  font-size: 18px;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 3px;
  transition: background-color 0.3s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background-color: #34495e;
}

.layout-main {
  flex: 1;
  padding: 20px;
}
</style>