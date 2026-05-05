<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Dashboard from './components/Dashboard.vue'
import PatientsPage from './components/PatientsPage.vue'
import AppointmentsPage from './components/AppointmentsPage.vue'
import ReportsPage from './components/ReportsPage.vue'
import SettingsPage from './components/SettingsPage.vue'

const currentPage = ref('Dashboard')

const handleMenuSelect = (page) => {
  currentPage.value = page
}
</script>

<template>
  <div class="app-layout">
    <Sidebar @select-menu="handleMenuSelect" />
    <Dashboard v-if="currentPage === 'Dashboard'" />
    <PatientsPage v-else-if="currentPage === 'Patients'" />
    <AppointmentsPage v-else-if="currentPage === 'Appointments'" />
    <ReportsPage v-else-if="currentPage === 'Reports'" />
    <SettingsPage v-else-if="currentPage === 'Settings'" />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  background: #f0f4f8;
}
</style>
