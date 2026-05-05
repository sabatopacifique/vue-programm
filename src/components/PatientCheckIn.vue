<script setup>
import { reactive, ref, computed } from 'vue'
import { useClinicStore } from '../stores/clinicStore'

const clinicStore = useClinicStore()

const form = reactive({
  name: '',
  nationalID: '',
  symptoms: [],
  email: '',
  phone: '',
})

const availableSymptoms = [
  { id: 1, label: 'Fever' },
  { id: 2, label: 'Cough' },
  { id: 3, label: 'Headache' },
  { id: 4, label: 'Body Pain' },
  { id: 5, label: 'Sore Throat' },
]

const errors = reactive({
  name: '',
  nationalID: '',
  symptoms: '',
})

const isFormValid = computed(() => {
  return form.name.trim() && form.nationalID.trim() && form.symptoms.length > 0
})

const validateForm = () => {
  errors.name = ''
  errors.nationalID = ''
  errors.symptoms = ''

  if (!form.name.trim()) {
    errors.name = 'Patient name is required'
  }

  if (!form.nationalID.trim()) {
    errors.nationalID = 'National ID is required'
  } else if (!/^\d{8,16}$/.test(form.nationalID.trim())) {
    errors.nationalID = 'National ID must be 8-16 digits'
  }

  if (form.symptoms.length === 0) {
    errors.symptoms = 'Select at least one symptom'
  }

  return !errors.name && !errors.nationalID && !errors.symptoms
}

const submitCheckIn = () => {
  if (!validateForm()) {
    return
  }

  const patientData = {
    name: form.name,
    nationalID: form.nationalID,
    symptoms: form.symptoms,
    email: form.email,
    phone: form.phone,
  }

  clinicStore.submitCheckIn(patientData)
}

const cancelRegistration = () => {
  form.name = ''
  form.nationalID = ''
  form.symptoms = []
  form.email = ''
  form.phone = ''
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
}

const toggleSymptom = (symptomId) => {
  const index = form.symptoms.indexOf(symptomId)
  if (index > -1) {
    form.symptoms.splice(index, 1)
  } else {
    form.symptoms.push(symptomId)
  }
}
</script>

<template>
  <div class="check-in-container">
    <h3>Patient Check-In Form</h3>

    <form @submit.prevent="submitCheckIn" class="check-in-form">
      <!-- Name Field -->
      <div class="form-group">
        <label for="name">Patient Name *</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          placeholder="Enter patient name"
          class="form-input"
          :class="{ 'input-error': errors.name }"
        />
        <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
      </div>

      <!-- National ID Field -->
      <div class="form-group">
        <label for="nationalID">National ID *</label>
        <input
          id="nationalID"
          v-model="form.nationalID"
          type="text"
          placeholder="Enter National ID (8-16 digits)"
          class="form-input"
          :class="{ 'input-error': errors.nationalID }"
        />
        <span v-if="errors.nationalID" class="error-message">{{ errors.nationalID }}</span>
      </div>

      <!-- Email Field -->
      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="Enter email (optional)"
          class="form-input"
        />
      </div>

      <!-- Phone Field -->
      <div class="form-group">
        <label for="phone">Phone</label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          placeholder="Enter phone (optional)"
          class="form-input"
        />
      </div>

      <!-- Symptoms Checkboxes -->
      <div class="form-group">
        <label>Select Symptoms *</label>
        <div class="symptoms-grid">
          <div
            v-for="symptom in availableSymptoms"
            :key="symptom.id"
            class="symptom-checkbox"
          >
            <input
              :id="`symptom-${symptom.id}`"
              :checked="form.symptoms.includes(symptom.id)"
              type="checkbox"
              @change="toggleSymptom(symptom.id)"
            />
            <label :for="`symptom-${symptom.id}`">{{ symptom.label }}</label>
          </div>
        </div>
        <span v-if="errors.symptoms" class="error-message">{{ errors.symptoms }}</span>
      </div>

      <!-- Buttons -->
      <div class="form-buttons">
        <button
          type="submit"
          class="btn btn-primary"
          :disabled="!isFormValid"
        >
          Submit Check-In
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          @click="cancelRegistration"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.check-in-container {
  max-width: 600px;
}

.check-in-container h3 {
  margin-top: 0;
  margin-bottom: 24px;
  color: #1f2937;
  font-size: 18px;
}

.check-in-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 14px;
}

.form-input {
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #1e3a8a;
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
}

.form-input.input-error {
  border-color: #dc2626;
  background: #fef2f2;
}

.error-message {
  color: #dc2626;
  font-size: 12px;
  margin-top: 4px;
}

.symptoms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin-top: 8px;
}

.symptom-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
}

.symptom-checkbox input[type='checkbox'] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #1e3a8a;
}

.symptom-checkbox label {
  margin: 0;
  font-weight: 400;
  cursor: pointer;
  font-size: 14px;
}

.form-buttons {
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
  flex: 1;
}

.btn-primary:hover:not(:disabled) {
  background: #1e40af;
}

.btn-primary:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
}

.btn-secondary:hover {
  background: #d1d5db;
}
</style>
