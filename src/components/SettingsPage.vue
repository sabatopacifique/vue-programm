<script setup>
import { ref } from 'vue'

const settings = ref({
  clinic: {
    name: 'Health Care Clinic',
    address: 'Kigali, Rwanda',
    phone: '0793850704',
    email: 'info@healthcare.rw'
  },
  notifications: {
    emailAlerts: true,
    smsAlerts: false,
    appointmentReminders: true,
    systemUpdates: false
  },
  system: {
    language: 'English',
    timezone: 'Africa/Kigali',
    dateFormat: 'DD/MM/YYYY',
    theme: 'light'
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90
  }
})

const activeTab = ref('clinic')

const tabs = [
  { id: 'clinic', label: 'Clinic Info', icon: '🏥' },
  { id: 'notifications', label: 'Notifications', icon: '🔔' },
  { id: 'system', label: 'System', icon: '⚙️' },
  { id: 'security', label: 'Security', icon: '🔒' }
]

const saveSettings = () => {
  // In a real app, this would save to backend
  alert('Settings saved successfully!')
}

const resetSettings = () => {
  if (confirm('Are you sure you want to reset all settings to default?')) {
    // Reset logic would go here
    alert('Settings reset to default!')
  }
}
</script>

<template>
  <div class="settings-page">
    <header class="page-header">
      <h2>Settings</h2>
      <div class="header-actions">
        <button @click="resetSettings" class="btn btn-secondary">Reset to Default</button>
        <button @click="saveSettings" class="btn btn-primary">Save Changes</button>
      </div>
    </header>

    <main class="page-content">
      <div class="settings-container">
        <!-- Settings Tabs -->
        <div class="settings-sidebar">
          <nav class="settings-nav">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              :class="['nav-item', { active: activeTab === tab.id }]"
              @click="activeTab = tab.id"
            >
              <span class="nav-icon">{{ tab.icon }}</span>
              <span class="nav-label">{{ tab.label }}</span>
            </button>
          </nav>
        </div>

        <!-- Settings Content -->
        <div class="settings-content">
          <!-- Clinic Info Tab -->
          <div v-if="activeTab === 'clinic'" class="settings-section">
            <h3>Clinic Information</h3>
            <div class="form-grid">
              <div class="form-group">
                <label for="clinic-name">Clinic Name</label>
                <input
                  id="clinic-name"
                  v-model="settings.clinic.name"
                  type="text"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label for="clinic-address">Address</label>
                <input
                  id="clinic-address"
                  v-model="settings.clinic.address"
                  type="text"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label for="clinic-phone">Phone</label>
                <input
                  id="clinic-phone"
                  v-model="settings.clinic.phone"
                  type="tel"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label for="clinic-email">Email</label>
                <input
                  id="clinic-email"
                  v-model="settings.clinic.email"
                  type="email"
                  class="form-input"
                />
              </div>
            </div>
          </div>

          <!-- Notifications Tab -->
          <div v-if="activeTab === 'notifications'" class="settings-section">
            <h3>Notification Preferences</h3>
            <div class="settings-list">
              <div class="setting-item">
                <div class="setting-info">
                  <h4>Email Alerts</h4>
                  <p>Receive email notifications for important events</p>
                </div>
                <label class="toggle">
                  <input
                    v-model="settings.notifications.emailAlerts"
                    type="checkbox"
                  />
                  <span class="toggle-slider"></span>
                </label>
              </div>
              <div class="setting-item">
                <div class="setting-info">
                  <h4>SMS Alerts</h4>
                  <p>Receive SMS notifications for urgent matters</p>
                </div>
                <label class="toggle">
                  <input
                    v-model="settings.notifications.smsAlerts"
                    type="checkbox"
                  />
                  <span class="toggle-slider"></span>
                </label>
              </div>
              <div class="setting-item">
                <div class="setting-info">
                  <h4>Appointment Reminders</h4>
                  <p>Send reminders before scheduled appointments</p>
                </div>
                <label class="toggle">
                  <input
                    v-model="settings.notifications.appointmentReminders"
                    type="checkbox"
                  />
                  <span class="toggle-slider"></span>
                </label>
              </div>
              <div class="setting-item">
                <div class="setting-info">
                  <h4>System Updates</h4>
                  <p>Get notified about system maintenance and updates</p>
                </div>
                <label class="toggle">
                  <input
                    v-model="settings.notifications.systemUpdates"
                    type="checkbox"
                  />
                  <span class="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <!-- System Tab -->
          <div v-if="activeTab === 'system'" class="settings-section">
            <h3>System Preferences</h3>
            <div class="form-grid">
              <div class="form-group">
                <label for="language">Language</label>
                <select
                  id="language"
                  v-model="settings.system.language"
                  class="form-select"
                >
                  <option value="English">English</option>
                  <option value="French">French</option>
                  <option value="Kinyarwanda">Kinyarwanda</option>
                </select>
              </div>
              <div class="form-group">
                <label for="timezone">Timezone</label>
                <select
                  id="timezone"
                  v-model="settings.system.timezone"
                  class="form-select"
                >
                  <option value="Africa/Kigali">East Africa Time (EAT)</option>
                  <option value="UTC">UTC</option>
                  <option value="Africa/Nairobi">East Africa Time (EAT)</option>
                </select>
              </div>
              <div class="form-group">
                <label for="date-format">Date Format</label>
                <select
                  id="date-format"
                  v-model="settings.system.dateFormat"
                  class="form-select"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
              <div class="form-group">
                <label for="theme">Theme</label>
                <select
                  id="theme"
                  v-model="settings.system.theme"
                  class="form-select"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Security Tab -->
          <div v-if="activeTab === 'security'" class="settings-section">
            <h3>Security Settings</h3>
            <div class="settings-list">
              <div class="setting-item">
                <div class="setting-info">
                  <h4>Two-Factor Authentication</h4>
                  <p>Add an extra layer of security to your account</p>
                </div>
                <label class="toggle">
                  <input
                    v-model="settings.security.twoFactorAuth"
                    type="checkbox"
                  />
                  <span class="toggle-slider"></span>
                </label>
              </div>
              <div class="form-group">
                <label for="session-timeout">Session Timeout (minutes)</label>
                <input
                  id="session-timeout"
                  v-model.number="settings.security.sessionTimeout"
                  type="number"
                  min="5"
                  max="480"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label for="password-expiry">Password Expiry (days)</label>
                <input
                  id="password-expiry"
                  v-model.number="settings.security.passwordExpiry"
                  type="number"
                  min="30"
                  max="365"
                  class="form-input"
                />
              </div>
            </div>
            <div class="security-actions">
              <button class="btn btn-warning">Change Password</button>
              <button class="btn btn-danger">Delete Account</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.settings-page {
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

.settings-container {
  display: flex;
  gap: 24px;
  height: calc(100vh - 120px);
}

.settings-sidebar {
  width: 250px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.settings-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: left;
  font-size: 14px;
  color: #6b7280;
}

.nav-item:hover {
  background: #f3f4f6;
  color: #1f2937;
}

.nav-item.active {
  background: #dbeafe;
  color: #1e3a8a;
  font-weight: 600;
}

.nav-icon {
  font-size: 18px;
}

.settings-content {
  flex: 1;
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  overflow-y: auto;
}

.settings-section h3 {
  margin: 0 0 24px 0;
  font-size: 20px;
  color: #1f2937;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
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

.form-input, .form-select {
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-input:focus, .form-select:focus {
  outline: none;
  border-color: #1e3a8a;
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
}

.form-select {
  background: white;
}

.settings-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #e5e7eb;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  color: #1f2937;
}

.setting-info p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

.toggle {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 24px;
}

.toggle-slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

.toggle input:checked + .toggle-slider {
  background-color: #1e3a8a;
}

.toggle input:checked + .toggle-slider:before {
  transform: translateX(26px);
}

.security-actions {
  margin-top: 32px;
  display: flex;
  gap: 12px;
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

.btn-warning {
  background: #f59e0b;
  color: white;
}

.btn-warning:hover {
  background: #d97706;
}

.btn-danger {
  background: #dc2626;
  color: white;
}

.btn-danger:hover {
  background: #b91c1c;
}
</style>
