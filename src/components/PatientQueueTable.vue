<script setup>
import { computed } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const clinicStore = useClinicStore()

const filteredPatients = computed(() => {
  return clinicStore.patients.map((patient, index) => ({
    ...patient,
    rowNumber: index + 1,
  }))
})

const viewDetails = (patient) => {
  alert(`Queue: ${patient.queueNumber}\nName: ${patient.name}\nID: ${patient.nationalID}`)
}

const removePatient = (index) => {
  clinicStore.patients.splice(index, 1)
  clinicStore.saveState()
}

const startNewCheckIn = () => {
  clinicStore.cancelRegistration()
}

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
</script>

<template>
  <div class="queue-container">
    <div class="queue-header">
      <h3>Queue Status</h3>
      <p v-if="clinicStore.currentPatient">
        Your Queue Number: <strong class="queue-number">{{ clinicStore.queueNumber }}</strong>
      </p>
    </div>

    <div class="patient-list-section">
      <h4>Current Patient List</h4>
      <div v-if="filteredPatients.length === 0" class="no-patients">
        No patients in queue.
      </div>
      <table v-else class="patients-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>National ID</th>
            <th>Symptoms</th>
            <th>Registered At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(patient, index) in filteredPatients" :key="index">
            <td>{{ patient.queueNumber }}</td>
            <td>{{ patient.name }}</td>
            <td>{{ patient.nationalID }}</td>
            <td class="symptoms-cell">
              <span v-for="symptom in patient.symptoms" :key="symptom" class="symptom-tag">
                {{ getSymptomLabel(symptom) }}
              </span>
            </td>
            <td>{{ patient.registeredAt }}</td>
            <td class="actions-cell">
              <button class="action-btn view-btn" @click="viewDetails(patient)">View</button>
              <button class="action-btn delete-btn" @click="removePatient(index)">Remove</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="queue-actions">
      <button class="btn btn-primary" @click="startNewCheckIn">Check In New Patient</button>
    </div>
  </div>
</template>

<style scoped>
.queue-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.queue-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.queue-header h3 {
  margin: 0;
  color: #1f2937;
  font-size: 18px;
}

.queue-number {
  color: #1e3a8a;
  font-size: 20px;
}

.patient-list-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.patient-list-section h4 {
  margin: 0;
  color: #374151;
  font-size: 16px;
}

.no-patients {
  padding: 32px;
  text-align: center;
  color: #6b7280;
  background: #f9fafb;
  border-radius: 8px;
}

.patients-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.patients-table thead {
  background: #f3f4f6;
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

.actions-cell {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.view-btn {
  background: #dbeafe;
  color: #1e40af;
}

.view-btn:hover {
  background: #bfdbfe;
}

.delete-btn {
  background: #fee2e2;
  color: #dc2626;
}

.delete-btn:hover {
  background: #fecaca;
}

.queue-actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.btn {
  padding: 12px 24px;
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
</style>
