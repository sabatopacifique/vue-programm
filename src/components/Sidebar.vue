<script setup>
import { ref } from 'vue'

const menuItems = [
  { id: 1, label: 'Dashboard', icon: '📊' },
  { id: 2, label: 'Patients', icon: '👥' },
  { id: 3, label: 'Appointments', icon: '📅' },
  { id: 4, label: 'Reports', icon: '📈' },
  { id: 5, label: 'Settings', icon: '⚙️' },
]

const activeMenu = ref(1)
const emits = defineEmits(['select-menu'])

const selectMenu = (item) => {
  activeMenu.value = item.id
  emits('select-menu', item.label)
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo-section">
        <div class="logo-badge">⚕️</div>
        <h1>HEALTH CARE</h1>
      </div>
    </div>

    <div class="clinic-info">
      <p class="phone"><strong>Phone:</strong> 0793850704</p>
      <p class="location"><strong>Rwanda</strong></p>
    </div>

    <nav class="sidebar-menu">
      <button
        v-for="item in menuItems"
        :key="item.id"
        class="menu-item"
        :class="{ active: activeMenu === item.id }"
        @click="selectMenu(item)"
      >
        <span class="menu-icon">{{ item.icon }}</span>
        <span class="menu-label">{{ item.label }}</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <button class="logout-btn">🚪 Logout</button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 226px;
  background: linear-gradient(135deg, #001f3f 0%, #003d7a 100%);
  color: white;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 0;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-header {
  padding: 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-badge {
  font-size: 28px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.sidebar-header h1 {
  font-size: 16px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 0.5px;
}

.clinic-info {
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
}

.clinic-info p {
  margin: 6px 0;
  opacity: 0.9;
}

.clinic-info .phone {
  color: #fff;
}

.clinic-info .location {
  color: #ccc;
}

.sidebar-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  gap: 2px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 14px;
  cursor: pointer;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.menu-item.active {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border-left: 3px solid #00bcd4;
  padding-left: 13px;
}

.menu-icon {
  font-size: 18px;
  width: 24px;
}

.menu-label {
  flex: 1;
}

.sidebar-footer {
  padding: 12px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.logout-btn:hover {
  background: rgba(255, 0, 0, 0.15);
  color: #ff6b6b;
}
</style>
