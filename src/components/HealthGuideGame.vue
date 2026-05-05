<script setup>
import { computed, reactive, ref } from 'vue'

const gameSteps = reactive([
  { id: 1, label: 'Read the clinic map', success: true },
  { id: 2, label: 'Visit the nurse station', success: true },
  { id: 3, label: 'Confirm symptoms', success: false },
])

const healthTipScore = ref(0)
const lastEvent = ref('Welcome to the digital health guide!')
const questLog = ref([])

const npcMovements = reactive([
  { name: 'Guide', step: 0 },
  { name: 'Nurse', step: 0 },
  { name: 'Reception', step: 0 },
])

const moveNpcs = () => {
  npcMovements.forEach((npc) => {
    npc.step = (npc.step + 1) % 4
  })
  questLog.value.push('NPCs moved to their next checkpoint')
}

const playStep = (step) => {
  if (step.success) {
    healthTipScore.value += 10
    lastEvent.value = `${step.label} completed successfully.`
  } else {
    healthTipScore.value -= 5
    lastEvent.value = `${step.label} needs review before proceeding.`
  }
  questLog.value.push(lastEvent.value)
}

const resultMessage = computed(() => {
  return healthTipScore.value >= 10
    ? 'Success: You followed the digital guide correctly.'
    : 'Failure: Review the guide and try again.'
})
</script>

<template>
  <section class="guide-card">
    <h2>Clinic Health Guide</h2>
    <p class="small-note">Use the buttons below to move NPCs and check your progress.</p>

    <div class="guide-grid">
      <div class="guide-panel">
        <h3>NPC Movements</h3>
        <ul>
          <li v-for="npc in npcMovements" :key="npc.name">
            {{ npc.name }} is at checkpoint {{ npc.step + 1 }}
          </li>
        </ul>
        <button type="button" @click="moveNpcs">Move Characters</button>
      </div>

      <div class="guide-panel">
        <h3>Game Status</h3>
        <p>{{ lastEvent }}</p>
        <p><strong>Score:</strong> {{ healthTipScore }}</p>
        <p class="result" :class="healthTipScore >= 10 ? 'success' : 'failure'">{{ resultMessage }}</p>
      </div>
    </div>

    <div class="guide-actions">
      <button type="button" @click="playStep(gameSteps[0])">Complete Step 1</button>
      <button type="button" @click="playStep(gameSteps[1])">Complete Step 2</button>
      <button type="button" @click="playStep(gameSteps[2])">Complete Step 3</button>
    </div>

    <div class="quest-log">
      <h3>Guide Log</h3>
      <ul>
        <li v-for="(entry, index) in questLog" :key="index">{{ entry }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.guide-card {
  border: 1px solid #d1d5db;
  border-radius: 14px;
  padding: 18px;
  background: #f9fafb;
  margin-top: 24px;
}
.guide-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr 1fr;
}
.guide-panel {
  padding: 14px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}
.guide-panel h3 {
  margin-top: 0;
}
.guide-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 16px 0;
}
.guide-actions button {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
.result.success {
  color: #16a34a;
}
.result.failure {
  color: #b91c1c;
}
.quest-log {
  margin-top: 12px;
}
.small-note {
  margin-bottom: 12px;
  color: #4b5563;
}
</style>
