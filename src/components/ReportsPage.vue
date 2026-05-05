<script setup>
import { ref, computed } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const clinicStore = useClinicStore()

const reports = ref([
  {
    id: 1,
    title: 'Daily Patient Report',
    type: 'patients',
    date: '2026-05-05',
    summary: 'Total patients checked in: 15',
    status: 'generated'
  },
  {
    id: 2,
    title: 'Monthly Appointments Summary',
    type: 'appointments',
    date: '2026-05-01',
    summary: 'Total appointments: 120',
    status: 'generated'
  },
  {
    id: 3,
    title: 'Symptom Analysis Report',
    type: 'symptoms',
    date: '2026-05-05',
    summary: 'Most common: Fever (45%)',
    status: 'pending'
  }
])

const selectedPeriod = ref('today')
const selectedType = ref('all')

const filteredReports = computed(() => {
  let filtered = reports.value

  if (selectedType.value !== 'all') {
    filtered = filtered.filter(report => report.type === selectedType.value)
  }

  return filtered
})

const stats = computed(() => ({
  totalReports: reports.value.length,
  generated: reports.value.filter(r => r.status === 'generated').length,
  pending: reports.value.filter(r => r.status === 'pending').length,
  todayReports: reports.value.filter(r => r.date === '2026-05-05').length,
}))

const generateReport = (type) => {
  const newReport = {
    id: reports.value.length + 1,
    title: `${type.charAt(0).toUpperCase() + type.slice(1)} Report`,
    type: type,
    date: new Date().toISOString().split('T')[0],
    summary: `Generated ${type} report for ${new Date().toLocaleDateString()}`,
    status: 'generated'
  }
  reports.value.push(newReport)
}

const downloadReport = (report) => {
  alert(`Downloading ${report.title}...`)
}

const deleteReport = (reportId) => {
  const index = reports.value.findIndex(r => r.id === reportId)
  if (index > -1) {
    reports.value.splice(index, 1)
  }
}
</script>

<template>
  <div class="reports-page">
    <header class="page-header">
      <h2>Reports & Analytics</h2>
      <div class="header-actions">
        <button @click="generateReport('patients')" class="btn btn-primary">Generate Patient Report</button>
        <button @click="generateReport('appointments')" class="btn btn-secondary">Generate Appointment Report</button>
      </div>
    </header>

    <main class="page-content">
      <!-- Report Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Reports</h3>
          <div class="stat-value">{{ stats.totalReports }}</div>
        </div>
        <div class="stat-card">
          <h3>Generated</h3>
          <div class="stat-value">{{ stats.generated }}</div>
        </div>
        <div class="stat-card">
          <h3>Pending</h3>
          <div class="stat-value">{{ stats.pending }}</div>
        </div>
        <div class="stat-card">
          <h3>Today's Reports</h3>
          <div class="stat-value">{{ stats.todayReports }}</div>
        </div>
      </div>

      <!-- Report Filters -->
      <div class="filters-section">
        <div class="filter-group">
          <label>Period:</label>
          <select v-model="selectedPeriod" class="filter-select">
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Type:</label>
          <select v-model="selectedType" class="filter-select">
            <option value="all">All Types</option>
            <option value="patients">Patients</option>
            <option value="appointments">Appointments</option>
            <option value="symptoms">Symptoms</option>
          </select>
        </div>
      </div>

      <!-- Reports List -->
      <div class="reports-section">
        <div class="section-header">
          <h3>Generated Reports</h3>
        </div>

        <div v-if="filteredReports.length === 0" class="empty-state">
          <p>No reports found for the selected filters.</p>
          <button @click="generateReport('patients')" class="btn btn-primary">Generate First Report</button>
        </div>

        <div v-else class="reports-grid">
          <div v-for="report in filteredReports" :key="report.id" class="report-card">
            <div class="report-header">
              <h4>{{ report.title }}</h4>
              <span class="report-type" :class="report.type">{{ report.type }}</span>
            </div>
            <div class="report-content">
              <p class="report-summary">{{ report.summary }}</p>
              <div class="report-meta">
                <span class="report-date">📅 {{ report.date }}</span>
                <span class="report-status" :class="report.status">
                  {{ report.status === 'generated' ? '✅ Generated' : '⏳ Pending' }}
                </span>
              </div>
            </div>
            <div class="report-actions">
              <button @click="downloadReport(report)" class="action-btn download-btn">📥 Download</button>
              <button @click="deleteReport(report.id)" class="action-btn delete-btn">🗑️ Delete</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="charts-section">
        <h3>Data Visualization</h3>
        <div class="charts-grid">
          <div class="chart-card">
            <h4>Patient Check-ins (Last 7 Days)</h4>
            <div class="chart-placeholder">
              <div class="bar-chart">
                <div class="bar" style="height: 40%"></div>
                <div class="bar" style="height: 60%"></div>
                <div class="bar" style="height: 80%"></div>
                <div class="bar" style="height: 50%"></div>
                <div class="bar" style="height: 70%"></div>
                <div class="bar" style="height: 90%"></div>
                <div class="bar" style="height: 100%"></div>
              </div>
            </div>
          </div>
          <div class="chart-card">
            <h4>Symptom Distribution</h4>
            <div class="chart-placeholder">
              <div class="pie-chart">
                <div class="pie-segment fever" style="--percentage: 45%"></div>
                <div class="pie-segment cough" style="--percentage: 30%"></div>
                <div class="pie-segment headache" style="--percentage: 15%"></div>
                <div class="pie-segment other" style="--percentage: 10%"></div>
              </div>
              <div class="chart-legend">
                <div class="legend-item">
                  <span class="legend-color fever"></span>
                  <span>Fever (45%)</span>
                </div>
                <div class="legend-item">
                  <span class="legend-color cough"></span>
                  <span>Cough (30%)</span>
                </div>
                <div class="legend-item">
                  <span class="legend-color headache"></span>
                  <span>Headache (15%)</span>
                </div>
                <div class="legend-item">
                  <span class="legend-color other"></span>
                  <span>Other (10%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.reports-page {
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

.filters-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  display: flex;
  gap: 24px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-group label {
  font-weight: 600;
  color: #374151;
  font-size: 14px;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  min-width: 150px;
}

.reports-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  margin-bottom: 24px;
}

.section-header h3 {
  margin: 0;
  font-size: 18px;
  color: #1f2937;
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

.reports-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.report-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  background: white;
  transition: all 0.3s;
}

.report-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.report-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.report-header h4 {
  margin: 0;
  font-size: 16px;
  color: #1f2937;
  flex: 1;
}

.report-type {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
}

.report-type.patients {
  background: #dbeafe;
  color: #1e40af;
}

.report-type.appointments {
  background: #fef3c7;
  color: #d97706;
}

.report-type.symptoms {
  background: #d1fae5;
  color: #065f46;
}

.report-content {
  margin-bottom: 16px;
}

.report-summary {
  margin: 0 0 12px 0;
  color: #6b7280;
  font-size: 14px;
}

.report-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.report-date {
  color: #9ca3af;
}

.report-status {
  font-weight: 600;
}

.report-status.generated {
  color: #059669;
}

.report-status.pending {
  color: #d97706;
}

.report-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.download-btn {
  background: #dbeafe;
  color: #1e40af;
}

.download-btn:hover {
  background: #bfdbfe;
}

.delete-btn {
  background: #fee2e2;
  color: #dc2626;
}

.delete-btn:hover {
  background: #fecaca;
}

.charts-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.charts-section h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
  color: #1f2937;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.chart-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
}

.chart-card h4 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #1f2937;
}

.chart-placeholder {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  border-radius: 8px;
}

.bar-chart {
  display: flex;
  align-items: end;
  gap: 8px;
  height: 150px;
  width: 100%;
}

.bar {
  flex: 1;
  background: linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%);
  border-radius: 4px 4px 0 0;
  min-height: 20px;
  transition: all 0.3s;
}

.bar:hover {
  opacity: 0.8;
}

.pie-chart {
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: conic-gradient(
    #1e3a8a 0% 45%,
    #2563eb 45% 75%,
    #3b82f6 75% 90%,
    #93c5fd 90% 100%
  );
  margin: 0 auto 16px;
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #6b7280;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.legend-color.fever {
  background: #1e3a8a;
}

.legend-color.cough {
  background: #2563eb;
}

.legend-color.headache {
  background: #3b82f6;
}

.legend-color.other {
  background: #93c5fd;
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
