import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useClinicStore = defineStore('clinic', () => {
  const patients = ref([])
  const queueNumber = ref(0)
  const isRegistered = ref(false)
  const currentPatient = ref(null)

  const saveState = () => {
    localStorage.setItem('clinic-patients', JSON.stringify(patients.value))
    localStorage.setItem('clinic-queue-number', String(queueNumber.value))
    localStorage.setItem('clinic-is-registered', String(isRegistered.value))
    localStorage.setItem('clinic-current-patient', JSON.stringify(currentPatient.value))
  }

  const initStore = () => {
    const storedPatients = JSON.parse(localStorage.getItem('clinic-patients') || '[]')
    const storedQueueNumber = Number(localStorage.getItem('clinic-queue-number') || '0')
    const storedIsRegistered = localStorage.getItem('clinic-is-registered') === 'true'
    const storedCurrentPatient = JSON.parse(localStorage.getItem('clinic-current-patient') || 'null')

    patients.value = Array.isArray(storedPatients) ? storedPatients : []
    queueNumber.value = Number.isFinite(storedQueueNumber) ? storedQueueNumber : patients.value.length
    isRegistered.value = storedIsRegistered
    currentPatient.value = storedCurrentPatient
  }

  const submitCheckIn = (patient) => {
    const nextQueue = patients.value.length + 1
    const patientCopy = {
      ...patient,
      queueNumber: nextQueue,
      registeredAt: new Date().toLocaleString(),
    }

    patients.value.push(patientCopy)
    queueNumber.value = nextQueue
    isRegistered.value = true
    currentPatient.value = patientCopy
    saveState()
  }

  const cancelRegistration = () => {
    isRegistered.value = false
    currentPatient.value = null
    saveState()
  }

  return {
    patients,
    queueNumber,
    isRegistered,
    currentPatient,
    saveState,
    initStore,
    submitCheckIn,
    cancelRegistration,
  }
})
