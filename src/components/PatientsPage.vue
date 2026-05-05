<script setup>
import { computed, onMounted, ref } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const clinicStore = useClinicStore()

const stats = computed(() => ({
  totalPatients: clinicStore.patients.length,
  activePatients: clinicStore.patients.filter(p => !p.completed).length,
  completedToday: clinicStore.patients.filter(p => p.completed).length,
}))

const getSymptomLabel = (symptomId) => {
  const symptoms = {
    1: 'Fever',
    2: 'Cough',
    3: 'Headache',
    4: 'Body Pain',
    5: 'Sore Throat',
  }
  return symptoms[symptomId] || `Symptom ${symptomId}`
}

const getStatusClass = (patient) => {
  if (patient.completed) return 'completed'
  if (patient.inProgress) return 'in-progress'
  return 'waiting'
}

const getStatusText = (patient) => {
  if (patient.completed) return 'Completed'
  if (patient.inProgress) return 'In Progress'
  return 'Waiting'
}
</script>

<template>
  <div class="patients-page">
    <header class="page-header">
      <h2>Patients Management</h2>
      <div class="header-actions">
        <button class="btn btn-primary">Add New Patient</button>
        <button class="btn btn-secondary">Import Patients</button>
      </div>
    </header>

    <main class="page-content">
      <!-- Patient Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Patients</h3>
          <div class="stat-value">{{ stats.totalPatients }}</div>
        </div>
        <div class="stat-card">
          <h3>Active Patients</h3>
          <div class="stat-value">{{ stats.activePatients }}</div>
        </div>
        <div class="stat-card">
          <h3>Completed Today</h3>
          <div class="stat-value">{{ stats.completedToday }}</div>
        </div>
        <div class="stat-card">
          <h3>Average Wait Time</h3>
          <div class="stat-value">12 min</div>
        </div>
      </div>

      <!-- Patient List -->
      <div class="patients-section">
        <div class="section-header">
          <h3>All Patients</h3>
          <div class="filters">
            <input type="text" placeholder="Search patients..." class="search-input" />
            <select class="filter-select">
              <option value="">All Status</option>
              <option value="waiting">Waiting</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div v-if="clinicStore.patients.length === 0" class="empty-state">
          <p>No patients registered yet.</p>
          <button class="btn btn-primary">Add First Patient</button>
        </div>

        <div v-else class="patients-table-container">
          <table class="patients-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>National ID</th>
                <th>Symptoms</th>
                <th>Status</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="patient in clinicStore.patients" :key="patient.queueNumber">
                <td>{{ patient.queueNumber }}</td>
                <td>{{ patient.name }}</td>
                <td>{{ patient.nationalID }}</td>
                <td class="symptoms-cell">
                  <span v-for="symptom in patient.symptoms" :key="symptom" class="symptom-tag">
                    {{ getSymptomLabel(symptom) }}
                  </span>
                </td>
                <td>
                  <span class="status-badge" :class="getStatusClass(patient)">
                    {{ getStatusText(patient) }}
                  </span>
                </td>
                <td>{{ patient.registeredAt }}</td>
                <td class="actions-cell">
                  <button class="action-btn view-btn">👁️</button>
                  <button class="action-btn edit-btn">✏️</button>
                  <button class="action-btn delete-btn">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.patients-page {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f0f4f8;
  min-height: 100vh;
}

.page-header {
  padding: 24px 32px;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-header h2 {
  margin: 0;
  font-size: 32px;
  color: #1f2937;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.page-content {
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

.patients-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h3 {
  margin: 0;
  font-size: 18px;
  color: #1f2937;
}

.filters {
  display: flex;
  gap: 12px;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #6b7280;
}

.empty-state p {
  margin-bottom: 20px;
  font-size: 16px;
}

.patients-table-container {
  overflow-x: auto;
}

.patients-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.patients-table thead {
  background: #f9fafb;
}

.patients-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
}

.patients-table td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.patients-table tbody tr:hover {
  background: #f9fafb;
}

.symptoms-cell {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.symptom-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.waiting {
  background: #fef3c7;
  color: #d97706;
}

.status-badge.in-progress {
  background: #dbeafe;
  color: #2563eb;
}

.status-badge.completed {
  background: #d1fae5;
  color: #065f46;
}

.actions-cell {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 6px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.view-btn {
  background: #dbeafe;
  color: #1e40af;
}

.view-btn:hover {
  background: #bfdbfe;
}

.edit-btn {
  background: #fef3c7;
  color: #d97706;
}

.edit-btn:hover {
  background: #fde68a;
}

.delete-btn {
  background: #fee2e2;
  color: #dc2626;
}

.delete-btn:hover {
  background: #fecaca;
}

.btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: #1e3a8a;
  color: white;
}

.btn-primary:hover {
  background: #1e40af;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn-secondary:hover {
  background: #d1d5db;
}
</style>
