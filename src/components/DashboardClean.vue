<script setup>
import { computed, onMounted } from 'vue'
import { useClinicStore } from '../stores/clinicStore'
import PatientCheckIn from './PatientCheckIn.vue'
import PatientQueueTable from './PatientQueueTable.vue'

const clinicStore = useClinicStore()

const stats = computed(() => ({
  totalPatients: clinicStore.patients.length,
  checkedToday: clinicStore.patients.length,
  waiting: Math.max(0, clinicStore.patients.length),
  completed: 0,
}))

onMounted(() => {
  clinicStore.initStore()
})
</script>

<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h2>Dashboard</h2>
    </header>

    <main class="dashboard-content">
      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Patients</h3>
          <div class="stat-value">{{ stats.totalPatients }}</div>
        </div>
        <div class="stat-card">
          <h3>Checked in Today</h3>
          <div class="stat-value">{{ stats.checkedToday }}</div>
        </div>
        <div class="stat-card">
          <h3>Waiting</h3>
          <div class="stat-value">{{ stats.waiting }}</div>
        </div>
        <div class="stat-card">
          <h3>Completed</h3>
          <div class="stat-value">{{ stats.completed }}</div>
        </div>
      </div>

      <!-- Patient Check-In & Queue View -->
      <div class="main-section">
        <PatientCheckIn v-if="!clinicStore.isRegistered" />
        <PatientQueueTable v-else />
      </div>
    </main>
  </div>
</template>

<style scoped>
.dashboard {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f0f4f8;
  min-height: 100vh;
}

.dashboard-header {
  padding: 24px 32px;
  background: white;
  border-bottom: 1px solid #e5e7eb;
}

.dashboard-header h2 {
  margin: 0;
  font-size: 32px;
  color: #1f2937;
}

.dashboard-content {
  flex: 1;
  padding: 24px 32px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 28px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  transition: all 0.3s;
}

.stat-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.stat-card h3 {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-value {
  font-size: 36px;
  font-weight: 700;
  color: #1e3a8a;
}

.main-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}
</style>
