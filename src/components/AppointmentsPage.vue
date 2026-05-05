<script setup>
import { ref, computed } from 'vue'

const appointments = ref([
  {
    id: 1,
    patientName: 'John Doe',
    doctor: 'Dr. Smith',
    date: '2026-05-06',
    time: '10:00 AM',
    type: 'Consultation',
    status: 'confirmed',
    notes: 'Regular checkup'
  },
  {
    id: 2,
    patientName: 'Jane Smith',
    doctor: 'Dr. Johnson',
    date: '2026-05-06',
    time: '2:00 PM',
    type: 'Follow-up',
    status: 'pending',
    notes: 'Post-surgery check'
  },
  {
    id: 3,
    patientName: 'Bob Wilson',
    doctor: 'Dr. Brown',
    date: '2026-05-07',
    time: '11:00 AM',
    type: 'Consultation',
    status: 'confirmed',
    notes: 'New patient'
  }
])

const filterStatus = ref('all')
const searchQuery = ref('')

const filteredAppointments = computed(() => {
  let filtered = appointments.value

  if (filterStatus.value !== 'all') {
    filtered = filtered.filter(apt => apt.status === filterStatus.value)
  }

  if (searchQuery.value) {
    filtered = filtered.filter(apt =>
      apt.patientName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  return filtered
})

const stats = computed(() => ({
  total: appointments.value.length,
  confirmed: appointments.value.filter(apt => apt.status === 'confirmed').length,
  pending: appointments.value.filter(apt => apt.status === 'pending').length,
  cancelled: appointments.value.filter(apt => apt.status === 'cancelled').length,
}))

const getStatusClass = (status) => {
  const classes = {
    confirmed: 'confirmed',
    pending: 'pending',
    cancelled: 'cancelled'
  }
  return classes[status] || 'pending'
}

const getStatusText = (status) => {
  const texts = {
    confirmed: 'Confirmed',
    pending: 'Pending',
    cancelled: 'Cancelled'
  }
  return texts[status] || 'Pending'
}
</script>

<template>
  <div class="appointments-page">
    <header class="page-header">
      <h2>Appointments Management</h2>
      <div class="header-actions">
        <button class="btn btn-primary">Schedule New Appointment</button>
        <button class="btn btn-secondary">Calendar View</button>
      </div>
    </header>

    <main class="page-content">
      <!-- Appointment Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Appointments</h3>
          <div class="stat-value">{{ stats.total }}</div>
        </div>
        <div class="stat-card">
          <h3>Confirmed</h3>
          <div class="stat-value">{{ stats.confirmed }}</div>
        </div>
        <div class="stat-card">
          <h3>Pending</h3>
          <div class="stat-value">{{ stats.pending }}</div>
        </div>
        <div class="stat-card">
          <h3>Cancelled</h3>
          <div class="stat-value">{{ stats.cancelled }}</div>
        </div>
      </div>

      <!-- Appointments List -->
      <div class="appointments-section">
        <div class="section-header">
          <h3>All Appointments</h3>
          <div class="filters">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search appointments..."
              class="search-input"
            />
            <select v-model="filterStatus" class="filter-select">
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div v-if="filteredAppointments.length === 0" class="empty-state">
          <p>No appointments found.</p>
          <button class="btn btn-primary">Schedule First Appointment</button>
        </div>

        <div v-else class="appointments-table-container">
          <table class="appointments-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="appointment in filteredAppointments" :key="appointment.id">
                <td>{{ appointment.id }}</td>
                <td>{{ appointment.patientName }}</td>
                <td>{{ appointment.doctor }}</td>
                <td>{{ appointment.date }} at {{ appointment.time }}</td>
                <td>{{ appointment.type }}</td>
                <td>
                  <span class="status-badge" :class="getStatusClass(appointment.status)">
                    {{ getStatusText(appointment.status) }}
                  </span>
                </td>
                <td class="actions-cell">
                  <button class="action-btn view-btn">👁️</button>
                  <button class="action-btn edit-btn">✏️</button>
                  <button class="action-btn cancel-btn">❌</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Today's Schedule -->
      <div class="schedule-section">
        <h3>Today's Schedule</h3>
        <div class="schedule-timeline">
          <div v-for="appointment in filteredAppointments.filter(apt => apt.date === '2026-05-06')" :key="appointment.id" class="schedule-item">
            <div class="time-slot">{{ appointment.time }}</div>
            <div class="appointment-info">
              <h4>{{ appointment.patientName }}</h4>
              <p>{{ appointment.doctor }} • {{ appointment.type }}</p>
              <span class="status-badge small" :class="getStatusClass(appointment.status)">
                {{ getStatusText(appointment.status) }}
              </span>
            </div>
          </div>
          <div v-if="filteredAppointments.filter(apt => apt.date === '2026-05-06').length === 0" class="no-schedule">
            No appointments scheduled for today.
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.appointments-page {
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

.appointments-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  margin-bottom: 24px;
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

.appointments-table-container {
  overflow-x: auto;
}

.appointments-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.appointments-table thead {
  background: #f9fafb;
}

.appointments-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
}

.appointments-table td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.appointments-table tbody tr:hover {
  background: #f9fafb;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.confirmed {
  background: #d1fae5;
  color: #065f46;
}

.status-badge.pending {
  background: #fef3c7;
  color: #d97706;
}

.status-badge.cancelled {
  background: #fee2e2;
  color: #dc2626;
}

.status-badge.small {
  font-size: 10px;
  padding: 2px 8px;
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

.cancel-btn {
  background: #fee2e2;
  color: #dc2626;
}

.cancel-btn:hover {
  background: #fecaca;
}

.schedule-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.schedule-section h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
  color: #1f2937;
}

.schedule-timeline {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.schedule-item {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 8px;
  border-left: 4px solid #1e3a8a;
}

.time-slot {
  font-weight: 600;
  color: #1e3a8a;
  min-width: 80px;
}

.appointment-info h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  color: #1f2937;
}

.appointment-info p {
  margin: 0 0 8px 0;
  color: #6b7280;
  font-size: 14px;
}

.no-schedule {
  text-align: center;
  padding: 40px;
  color: #6b7280;
  font-style: italic;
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
