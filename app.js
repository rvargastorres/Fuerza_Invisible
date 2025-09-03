// Global application state
const AppState = {
  currentTab: 'dashboard',
  currentLlave: 'coherencia', 
  currentDiary: 'sincronicidades',
  isBreathing: false,
  isActivating: false,
  currentStep: 1,
  currentFrequency: 'beta',
  breathingPhase: 'inhale',
  selectedEmotions: [],
  
  data: {
    diasConsecutivos: 0,
    sesionesCompletadas: 0,
    manifestaciones: 0,
    currentDay: 1,
    breathingHistory: [],
    visualizations: [],
    actions: [],
    synchronicities: [],
    manifestationsList: [],
    lastPracticeDate: null
  }
};

// Timers
let breathingTimer = null;
let activationTimer = null;
let frequencyCanvas = null;
let frequencyCtx = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Inicializando La Fuerza Invisible...');
  
  try {
    // Load stored data first
    loadStoredData();
    
    // Setup all event listeners
    setupNavigation();
    setupBreathingExercise();
    setupVisualization();
    setupActions();
    setupActivation();
    setupFrequencies();
    setupDiary();
    setupResources();
    
    // Initialize displays
    updateDashboard();
    updateAllSections();
    
    // Initialize frequency canvas
    initFrequencyCanvas();
    
    // Show welcome message
    showNotification('¡Bienvenido! Conecta con la fuerza invisible que dirige tu vida', 'success');
    
    console.log('✅ Aplicación inicializada correctamente');
  } catch (error) {
    console.error('❌ Error inicializando aplicación:', error);
    showNotification('Error al inicializar la aplicación', 'error');
  }
});

// Navigation Setup
function setupNavigation() {
  console.log('📱 Configurando navegación...');
  
  // Main navigation tabs
  const navTabs = document.querySelectorAll('.nav-tab[data-tab]');
  console.log('Tabs encontrados:', navTabs.length);
  
  navTabs.forEach((tab, index) => {
    const tabName = tab.getAttribute('data-tab');
    console.log(`Tab ${index}: ${tabName}`);
    
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      console.log(`🔄 Navegando a: ${tabName}`);
      switchMainTab(tabName);
    });
  });

  // Llave tabs
  const llaveTabs = document.querySelectorAll('.llave-tab[data-llave]');
  llaveTabs.forEach(tab => {
    const llaveName = tab.getAttribute('data-llave');
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      console.log(`🔑 Cambiando llave: ${llaveName}`);
      switchLlave(llaveName);
    });
  });

  // Diary tabs  
  const diaryTabs = document.querySelectorAll('.diary-tab[data-diary]');
  diaryTabs.forEach(tab => {
    const diaryName = tab.getAttribute('data-diary');
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      console.log(`📖 Cambiando diario: ${diaryName}`);
      switchDiary(diaryName);
    });
  });

  // Quick access buttons
  const quickBtns = document.querySelectorAll('.quick-btn[data-action]');
  quickBtns.forEach(btn => {
    const action = btn.getAttribute('data-action');
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log(`⚡ Acceso rápido: ${action}`);
      switchMainTab('llaves');
      setTimeout(() => switchLlave(action), 200);
    });
  });
  
  console.log('✅ Navegación configurada');
}

// Main tab switching
function switchMainTab(tabName) {
  console.log(`🔄 Switching to tab: ${tabName}`);
  
  if (!tabName) {
    console.error('❌ Tab name no proporcionado');
    return;
  }

  // Update navigation buttons
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const activeNavTab = document.querySelector(`.nav-tab[data-tab="${tabName}"]`);
  if (activeNavTab) {
    activeNavTab.classList.add('active');
    console.log(`✅ Tab button activado: ${tabName}`);
  } else {
    console.error(`❌ No se encontró tab button: ${tabName}`);
  }

  // Update content sections
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
    content.style.display = 'none';
  });
  
  const activeContent = document.getElementById(tabName);
  if (activeContent) {
    activeContent.classList.add('active');
    activeContent.style.display = 'block';
    console.log(`✅ Contenido activado: ${tabName}`);
  } else {
    console.error(`❌ No se encontró contenido para: ${tabName}`);
  }

  // Update state
  AppState.currentTab = tabName;

  // Tab-specific initialization
  if (tabName === 'frecuencias') {
    setTimeout(() => startFrequencyAnimation(), 100);
  } else if (tabName === 'diario') {
    setTimeout(() => initCharts(), 200);
  }

  showNotification(`Navegando a: ${getTabDisplayName(tabName)}`, 'info');
}

// Llave switching
function switchLlave(llaveName) {
  console.log(`🔑 Switching llave: ${llaveName}`);
  
  // Update llave tabs
  document.querySelectorAll('.llave-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const activeLlaveTab = document.querySelector(`.llave-tab[data-llave="${llaveName}"]`);
  if (activeLlaveTab) {
    activeLlaveTab.classList.add('active');
  }

  // Update llave content
  document.querySelectorAll('.llave-content').forEach(content => {
    content.classList.remove('active');
    content.style.display = 'none';
  });
  
  const activeLlaveContent = document.getElementById(llaveName);
  if (activeLlaveContent) {
    activeLlaveContent.classList.add('active');
    activeLlaveContent.style.display = 'block';
  }

  AppState.currentLlave = llaveName;
  showNotification(`Llave: ${getLlaveDisplayName(llaveName)}`, 'info');
}

// Diary switching
function switchDiary(diaryName) {
  console.log(`📖 Switching diary: ${diaryName}`);
  
  // Update diary tabs
  document.querySelectorAll('.diary-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  const activeDiaryTab = document.querySelector(`.diary-tab[data-diary="${diaryName}"]`);
  if (activeDiaryTab) {
    activeDiaryTab.classList.add('active');
  }

  // Update diary content
  document.querySelectorAll('.diary-content').forEach(content => {
    content.classList.remove('active');
    content.style.display = 'none';
  });
  
  const activeDiaryContent = document.getElementById(diaryName);
  if (activeDiaryContent) {
    activeDiaryContent.classList.add('active');
    activeDiaryContent.style.display = 'block';
  }

  AppState.currentDiary = diaryName;
  
  if (diaryName === 'patrones') {
    setTimeout(() => initCharts(), 100);
  }
}

// Display name functions
function getTabDisplayName(tabName) {
  const names = {
    dashboard: 'Dashboard',
    llaves: '3 Llaves Maestras',
    activacion: 'Activación Completa',
    frecuencias: 'Laboratorio de Frecuencias',
    diario: 'Diario de Manifestaciones',
    recursos: 'Recursos'
  };
  return names[tabName] || tabName;
}

function getLlaveDisplayName(llaveName) {
  const names = {
    coherencia: 'Coherencia Cardíaca',
    visualizacion: 'Visualización Cuántica',
    accion: 'Acción Alineada'
  };
  return names[llaveName] || llaveName;
}

// Dashboard Management
function updateDashboard() {
  console.log('📊 Actualizando dashboard...');
  
  const diasElem = document.getElementById('diasConsecutivos');
  const sesionesElem = document.getElementById('sesionesCompletadas');
  const manifestacionesElem = document.getElementById('manifestaciones');
  
  if (diasElem) diasElem.textContent = AppState.data.diasConsecutivos;
  if (sesionesElem) sesionesElem.textContent = AppState.data.sesionesCompletadas;
  if (manifestacionesElem) manifestacionesElem.textContent = AppState.data.manifestaciones;
  
  updateFrequencyDisplay();
}

function updateFrequencyDisplay() {
  const frequencyDisplay = document.getElementById('frequencyDisplay');
  const frequencyLevel = document.getElementById('frequencyLevel');
  
  if (frequencyDisplay && frequencyLevel) {
    const frequencies = {
      gamma: { name: 'Gamma', hz: '65Hz', level: 90 },
      beta: { name: 'Beta', hz: '20Hz', level: 65 },
      alpha: { name: 'Alpha', hz: '10Hz', level: 40 },
      theta: { name: 'Theta', hz: '6Hz', level: 25 }
    };
    
    const current = frequencies[AppState.currentFrequency];
    frequencyDisplay.textContent = `${current.name} - ${current.hz}`;
    frequencyLevel.style.width = `${current.level}%`;
  }
}

// Breathing Exercise Setup
function setupBreathingExercise() {
  console.log('🌬️ Configurando ejercicio de respiración...');
  
  const startBtn = document.getElementById('startBreathing');
  const stopBtn = document.getElementById('stopBreathing');
  
  if (startBtn) {
    startBtn.addEventListener('click', function(e) {
      e.preventDefault();
      startBreathing();
    });
  }
  
  if (stopBtn) {
    stopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      stopBreathing();
    });
  }
  
  console.log('✅ Respiración configurada');
}

function startBreathing() {
  console.log('🌬️ Iniciando respiración...');
  
  if (AppState.isBreathing) {
    showNotification('Ya hay una sesión activa', 'info');
    return;
  }
  
  AppState.isBreathing = true;
  
  const startBtn = document.getElementById('startBreathing');
  const stopBtn = document.getElementById('stopBreathing');
  const timerDisplay = document.getElementById('breathingTimer');
  const breathingCircle = document.getElementById('breathingCircle');
  const breathingText = document.getElementById('breathingText');
  
  if (startBtn) startBtn.disabled = true;
  if (stopBtn) stopBtn.disabled = false;
  if (breathingText) breathingText.textContent = 'Preparándote...';
  
  let timeLeft = 180; // 3 minutes
  let cycleTime = 0;
  
  breathingTimer = setInterval(() => {
    // Update timer
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // Breathing cycle (5s inhale, 5s exhale)
    const phaseTime = cycleTime % 10;
    
    if (phaseTime < 5) {
      // Inhale phase
      if (AppState.breathingPhase !== 'inhale') {
        AppState.breathingPhase = 'inhale';
        if (breathingCircle) {
          breathingCircle.classList.add('inhale');
          breathingCircle.classList.remove('exhale');
        }
        if (breathingText) {
          breathingText.textContent = 'Inhala profundamente... 💛';
        }
      }
    } else {
      // Exhale phase  
      if (AppState.breathingPhase !== 'exhale') {
        AppState.breathingPhase = 'exhale';
        if (breathingCircle) {
          breathingCircle.classList.add('exhale');
          breathingCircle.classList.remove('inhale');
        }
        if (breathingText) {
          breathingText.textContent = 'Exhala lentamente... 💛';
        }
      }
    }
    
    cycleTime++;
    timeLeft--;
    
    if (timeLeft <= 0) {
      completeBreathing();
    }
  }, 1000);
  
  showNotification('Iniciando práctica de coherencia cardíaca - Enfócate en tu corazón', 'success');
}

function stopBreathing() {
  if (!AppState.isBreathing) return;
  
  clearInterval(breathingTimer);
  AppState.isBreathing = false;
  
  const startBtn = document.getElementById('startBreathing');
  const stopBtn = document.getElementById('stopBreathing');
  const breathingText = document.getElementById('breathingText');
  const breathingCircle = document.getElementById('breathingCircle');
  
  if (startBtn) startBtn.disabled = false;
  if (stopBtn) stopBtn.disabled = true;
  if (breathingText) breathingText.textContent = 'Presiona Iniciar';
  if (breathingCircle) breathingCircle.classList.remove('inhale', 'exhale');
  
  const timerDisplay = document.getElementById('breathingTimer');
  if (timerDisplay) timerDisplay.textContent = '03:00';
  
  showNotification('Práctica interrumpida', 'info');
}

function completeBreathing() {
  stopBreathing();
  
  const gratitudeSelect = document.getElementById('gratitudeSelect');
  const gratitude = gratitudeSelect ? gratitudeSelect.value : 'No especificado';
  
  const session = {
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    gratitude: gratitude || 'Mi conexión con la fuerza invisible',
    completed: true
  };
  
  AppState.data.breathingHistory.push(session);
  AppState.data.sesionesCompletadas++;
  updateConsecutiveDays();
  
  saveData();
  updateDashboard();
  updateBreathingHistory();
  
  const breathingText = document.getElementById('breathingText');
  if (breathingText) breathingText.textContent = '¡Sesión completada! ✨';
  
  showNotification('¡Sesión de coherencia cardíaca completada! Tu campo electromagnético está expandido', 'success');
}

function updateBreathingHistory() {
  const historyContainer = document.getElementById('breathingHistory');
  if (!historyContainer) return;
  
  if (AppState.data.breathingHistory.length === 0) {
    historyContainer.innerHTML = '<p class="empty-state">Aún no has completado ninguna sesión</p>';
    return;
  }
  
  const recentSessions = AppState.data.breathingHistory.slice(-5).reverse();
  historyContainer.innerHTML = recentSessions.map(session => `
    <div style="margin-bottom: 12px; padding: 16px; background: var(--color-bg-3); border-radius: 8px; border-left: 4px solid var(--color-primary);">
      <div style="font-weight: 500; margin-bottom: 4px;">📅 ${session.date} - ${session.time}</div>
      <div style="font-size: 14px; color: var(--color-text-secondary);">💛 Gratitud: ${session.gratitude}</div>
    </div>
  `).join('');
}

// Visualization Setup
function setupVisualization() {
  console.log('✨ Configurando visualización...');
  
  // Emotion tags
  const emotionTags = document.querySelectorAll('.emotion-tag');
  emotionTags.forEach(tag => {
    tag.addEventListener('click', function(e) {
      e.preventDefault();
      toggleEmotion(this);
    });
  });
  
  // Save button
  const saveBtn = document.getElementById('saveVisualization');
  if (saveBtn) {
    saveBtn.addEventListener('click', function(e) {
      e.preventDefault();
      saveVisualization();
    });
  }
  
  console.log('✅ Visualización configurada');
}

function toggleEmotion(emotionTag) {
  const emotion = emotionTag.getAttribute('data-emotion');
  
  if (emotionTag.classList.contains('selected')) {
    emotionTag.classList.remove('selected');
    AppState.selectedEmotions = AppState.selectedEmotions.filter(e => e !== emotion);
  } else {
    emotionTag.classList.add('selected');
    AppState.selectedEmotions.push(emotion);
  }
  
  console.log('Emociones seleccionadas:', AppState.selectedEmotions);
}

function saveVisualization() {
  const descriptionElem = document.getElementById('objectiveDescription');
  const description = descriptionElem ? descriptionElem.value.trim() : '';
  
  if (!description) {
    showNotification('Describe tu visualización con todos los detalles', 'error');
    return;
  }
  
  if (AppState.selectedEmotions.length === 0) {
    showNotification('Selecciona al menos una emoción del logro', 'error');
    return;
  }
  
  const visualization = {
    day: AppState.data.currentDay,
    date: new Date().toLocaleDateString(),
    description: description,
    emotions: [...AppState.selectedEmotions],
    completed: true
  };
  
  AppState.data.visualizations.push(visualization);
  
  if (AppState.data.currentDay < 21) {
    AppState.data.currentDay++;
  }
  
  saveData();
  updateVisualizationProgress();
  updateVisualizationGallery();
  
  // Clear form
  if (descriptionElem) descriptionElem.value = '';
  AppState.selectedEmotions = [];
  document.querySelectorAll('.emotion-tag').forEach(tag => tag.classList.remove('selected'));
  
  showNotification(`¡Día ${visualization.day} completado! Tu cerebro ya está creando nuevas conexiones neuronales`, 'success');
}

function updateVisualizationProgress() {
  const progressBar = document.getElementById('visualizationProgress');
  const currentDayDisplay = document.getElementById('currentDay');
  
  if (progressBar && currentDayDisplay) {
    const progress = ((AppState.data.currentDay - 1) / 21) * 100;
    progressBar.style.width = `${Math.min(progress, 100)}%`;
    currentDayDisplay.textContent = Math.min(AppState.data.currentDay, 21);
  }
}

function updateVisualizationGallery() {
  const gallery = document.getElementById('visualizationGallery');
  if (!gallery) return;
  
  if (AppState.data.visualizations.length === 0) {
    gallery.innerHTML = '<p class="empty-state">Comienza tu programa de 21 días para reprogramar tu mente subconsciente</p>';
    return;
  }
  
  gallery.innerHTML = AppState.data.visualizations.map(vis => `
    <div style="background: var(--color-bg-5); border-radius: 8px; padding: 16px; border-left: 4px solid var(--color-primary);">
      <div style="font-weight: 600; margin-bottom: 8px; color: var(--color-primary);">✨ Día ${vis.day}</div>
      <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 8px;">📅 ${vis.date}</div>
      <div style="font-size: 12px; margin-bottom: 8px; color: var(--color-success);">💫 ${vis.emotions.join(', ')}</div>
      <div style="font-size: 14px; line-height: 1.4;">${vis.description.substring(0, 120)}${vis.description.length > 120 ? '...' : ''}</div>
    </div>
  `).join('');
}

// Actions Setup
function setupActions() {
  console.log('⚡ Configurando acciones...');
  
  const saveBtn = document.getElementById('saveAction');
  if (saveBtn) {
    saveBtn.addEventListener('click', function(e) {
      e.preventDefault();
      saveAction();
    });
  }
  
  console.log('✅ Acciones configuradas');
}

function saveAction() {
  const descriptionElem = document.getElementById('actionDescription');
  const description = descriptionElem ? descriptionElem.value.trim() : '';
  const actionTypeElem = document.querySelector('input[name="actionType"]:checked');
  
  if (!description) {
    showNotification('Describe la acción que surge desde tu intuición', 'error');
    return;
  }
  
  if (!actionTypeElem) {
    showNotification('Selecciona el tipo de acción', 'error');
    return;
  }
  
  const action = {
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    description: description,
    type: actionTypeElem.value,
    result: 'En manifestación...'
  };
  
  AppState.data.actions.push(action);
  saveData();
  updateActionResults();
  
  // Clear form
  if (descriptionElem) descriptionElem.value = '';
  document.querySelectorAll('input[name="actionType"]').forEach(radio => radio.checked = false);
  
  const typeMessage = actionTypeElem.value === 'intuitiva' ? 
    '¡Acción intuitiva registrada! Fluyes con el universo' : 
    'Acción registrada. Considera si puede fluir más naturalmente';
    
  showNotification(typeMessage, 'success');
}

function updateActionResults() {
  const resultsContainer = document.getElementById('actionResults');
  if (!resultsContainer) return;
  
  if (AppState.data.actions.length === 0) {
    resultsContainer.innerHTML = '<p class="empty-state">Las acciones inspiradas crean la manifestación física</p>';
    return;
  }
  
  const recentActions = AppState.data.actions.slice(-5).reverse();
  resultsContainer.innerHTML = recentActions.map(action => `
    <div style="background: var(--color-bg-6); border-radius: 8px; padding: 16px; margin-bottom: 16px; border-left: 4px solid ${action.type === 'intuitiva' ? 'var(--color-success)' : 'var(--color-warning)'};">
      <div style="font-weight: 500; margin-bottom: 4px;">⚡ ${action.date} - ${action.time}</div>
      <div style="font-size: 12px; margin-bottom: 8px; color: ${action.type === 'intuitiva' ? 'var(--color-success)' : 'var(--color-warning)'};">
        ${action.type === 'intuitiva' ? '🌊 Intuitiva' : '💪 Forzada'}
      </div>
      <div style="margin-bottom: 8px;">${action.description}</div>
      <div style="font-size: 12px; color: var(--color-text-secondary);">📊 ${action.result}</div>
    </div>
  `).join('');
}

// Activation Setup
function setupActivation() {
  console.log('🔮 Configurando activación...');
  
  const startBtn = document.getElementById('startActivation');
  const pauseBtn = document.getElementById('pauseActivation');
  const resetBtn = document.getElementById('resetActivation');
  
  if (startBtn) {
    startBtn.addEventListener('click', function(e) {
      e.preventDefault();
      startActivation();
    });
  }
  
  if (pauseBtn) {
    pauseBtn.addEventListener('click', function(e) {
      e.preventDefault();
      pauseActivation();
    });
  }
  
  if (resetBtn) {
    resetBtn.addEventListener('click', function(e) {
      e.preventDefault();
      resetActivation();
    });
  }
  
  console.log('✅ Activación configurada');
}

function startActivation() {
  if (AppState.isActivating) {
    showNotification('La práctica ya está en curso', 'info');
    return;
  }
  
  AppState.isActivating = true;
  AppState.currentStep = 1;
  
  const startBtn = document.getElementById('startActivation');
  const pauseBtn = document.getElementById('pauseActivation');
  const resetBtn = document.getElementById('resetActivation');
  
  if (startBtn) startBtn.disabled = true;
  if (pauseBtn) pauseBtn.disabled = false;
  if (resetBtn) resetBtn.disabled = false;
  
  runActivationStep();
  showNotification('🔮 Iniciando conexión con la fuerza invisible del universo', 'success');
}

function runActivationStep() {
  if (!AppState.isActivating) return;
  
  // Highlight current step
  document.querySelectorAll('.practice-step').forEach(step => step.classList.remove('active'));
  const currentStepElem = document.querySelector(`[data-step="${AppState.currentStep}"]`);
  if (currentStepElem) {
    currentStepElem.classList.add('active');
  }
  
  const stepTimes = [120, 180, 120, 120]; // 2, 3, 2, 2 minutes
  const stepNames = [
    'Activación Cardíaca - Mano en el corazón',
    'Conexión Cuántica - Hilo dorado al universo', 
    'Programación Consciente - Declaración de poder',
    'Anclaje Emocional - Gratitud profunda'
  ];
  
  let timeLeft = stepTimes[AppState.currentStep - 1];
  const timerElement = document.getElementById(`step${AppState.currentStep}Timer`);
  
  showNotification(`Paso ${AppState.currentStep}: ${stepNames[AppState.currentStep - 1]}`, 'info');
  
  activationTimer = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    if (timerElement) {
      timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    timeLeft--;
    
    if (timeLeft < 0) {
      clearInterval(activationTimer);
      
      if (AppState.currentStep < 4) {
        AppState.currentStep++;
        setTimeout(() => runActivationStep(), 1000);
      } else {
        completeActivation();
      }
    }
  }, 1000);
}

function pauseActivation() {
  clearInterval(activationTimer);
  AppState.isActivating = false;
  
  document.getElementById('startActivation').disabled = false;
  document.getElementById('pauseActivation').disabled = true;
  
  showNotification('Práctica pausada - La conexión permanece', 'info');
}

function resetActivation() {
  clearInterval(activationTimer);
  AppState.isActivating = false;
  AppState.currentStep = 1;
  
  // Reset buttons
  document.getElementById('startActivation').disabled = false;
  document.getElementById('pauseActivation').disabled = true;
  document.getElementById('resetActivation').disabled = true;
  
  // Reset timers
  const timers = ['02:00', '03:00', '02:00', '02:00'];
  for (let i = 1; i <= 4; i++) {
    const timerElem = document.getElementById(`step${i}Timer`);
    if (timerElem) timerElem.textContent = timers[i-1];
  }
  
  // Reset steps
  document.querySelectorAll('.practice-step').forEach(step => step.classList.remove('active'));
  const firstStep = document.querySelector('[data-step="1"]');
  if (firstStep) firstStep.classList.add('active');
  
  showNotification('Práctica reiniciada', 'info');
}

function completeActivation() {
  AppState.isActivating = false;
  AppState.data.sesionesCompletadas++;
  updateConsecutiveDays();
  
  saveData();
  updateDashboard();
  
  document.getElementById('startActivation').disabled = false;
  document.getElementById('pauseActivation').disabled = true;
  document.getElementById('resetActivation').disabled = true;
  
  showNotification('🌟 ¡Activación completa! Eres uno con la fuerza invisible del universo', 'success');
}

// Frequencies Setup
function setupFrequencies() {
  console.log('🧠 Configurando frecuencias...');
  
  const frequencyStates = document.querySelectorAll('.frequency-state[data-frequency]');
  frequencyStates.forEach(state => {
    const frequency = state.getAttribute('data-frequency');
    state.addEventListener('click', function(e) {
      e.preventDefault();
      setFrequency(frequency);
    });
  });
  
  const techniqueBtns = document.querySelectorAll('[data-technique]');
  techniqueBtns.forEach(btn => {
    const technique = btn.getAttribute('data-technique');
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      startTechnique(technique);
    });
  });
  
  console.log('✅ Frecuencias configuradas');
}

function setFrequency(frequency) {
  console.log(`🧠 Cambiando frecuencia a: ${frequency}`);
  
  document.querySelectorAll('.frequency-state').forEach(state => state.classList.remove('active'));
  const activeState = document.querySelector(`[data-frequency="${frequency}"]`);
  if (activeState) {
    activeState.classList.add('active');
  }
  
  AppState.currentFrequency = frequency;
  updateFrequencyDisplay();
  
  const frequencyNames = {
    gamma: 'Gamma - Superconciencia cuántica activa',
    beta: 'Beta - Estado consciente normal',
    alpha: 'Alpha - Relajación consciente',
    theta: 'Theta - Meditación profunda'
  };
  
  showNotification(`${frequencyNames[frequency]}`, 'info');
}

function startTechnique(technique) {
  const techniqueNames = {
    coherencia: 'Coherencia Corazón-Cerebro',
    gratitud: 'Gratitud Elevada',
    visualizacion: 'Visualización Cuántica'
  };
  
  showNotification(`🚀 Iniciando: ${techniqueNames[technique]}`, 'success');
  
  // Navigate to appropriate section
  switchMainTab('llaves');
  setTimeout(() => {
    if (technique === 'coherencia') {
      switchLlave('coherencia');
    } else if (technique === 'visualizacion') {
      switchLlave('visualizacion');  
    } else {
      switchLlave('accion');
    }
  }, 200);
}

function initFrequencyCanvas() {
  const canvas = document.getElementById('frequencyCanvas');
  if (!canvas) {
    console.log('Canvas no encontrado');
    return;
  }
  
  frequencyCanvas = canvas;
  frequencyCtx = canvas.getContext('2d');
  console.log('✅ Canvas de frecuencias inicializado');
}

function startFrequencyAnimation() {
  if (!frequencyCtx || !frequencyCanvas) {
    console.log('Canvas no disponible para animación');
    return;
  }
  
  let animationTime = 0;
  
  function animate() {
    if (AppState.currentTab !== 'frecuencias') {
      return;
    }
    
    frequencyCtx.clearRect(0, 0, frequencyCanvas.width, frequencyCanvas.height);
    frequencyCtx.strokeStyle = '#D4A857';
    frequencyCtx.lineWidth = 2;
    
    const frequencies = {
      gamma: { freq: 0.8, amp: 25 },
      beta: { freq: 0.4, amp: 35 },
      alpha: { freq: 0.25, amp: 45 },
      theta: { freq: 0.15, amp: 55 }
    };
    
    const current = frequencies[AppState.currentFrequency];
    
    frequencyCtx.beginPath();
    for (let x = 0; x < frequencyCanvas.width; x++) {
      const y = frequencyCanvas.height / 2 + Math.sin((x * current.freq) + animationTime) * current.amp;
      if (x === 0) {
        frequencyCtx.moveTo(x, y);
      } else {
        frequencyCtx.lineTo(x, y);
      }
    }
    frequencyCtx.stroke();
    
    animationTime += 0.1;
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Diary Setup
function setupDiary() {
  console.log('📖 Configurando diario...');
  
  const saveSyncBtn = document.getElementById('saveSynchronicity');
  const saveManBtn = document.getElementById('saveManifestation');
  
  if (saveSyncBtn) {
    saveSyncBtn.addEventListener('click', function(e) {
      e.preventDefault();
      saveSynchronicity();
    });
  }
  
  if (saveManBtn) {
    saveManBtn.addEventListener('click', function(e) {
      e.preventDefault();
      saveManifestation();
    });
  }
  
  console.log('✅ Diario configurado');
}

function saveSynchronicity() {
  const textElem = document.getElementById('synchronicityText');
  const text = textElem ? textElem.value.trim() : '';
  const impactElem = document.getElementById('impactLevel');
  const impact = impactElem ? impactElem.value : 5;
  
  if (!text) {
    showNotification('Describe la sincronicidad que experimentaste', 'error');
    return;
  }
  
  const synchronicity = {
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    text: text,
    impact: parseInt(impact)
  };
  
  AppState.data.synchronicities.push(synchronicity);
  saveData();
  updateSynchronicityList();
  
  // Clear form
  if (textElem) textElem.value = '';
  if (impactElem) impactElem.value = 5;
  
  showNotification('✨ ¡Sincronicidad registrada! El universo te está respondiendo', 'success');
}

function saveManifestation() {
  const textElem = document.getElementById('manifestationText');
  const text = textElem ? textElem.value.trim() : '';
  const timeElem = document.getElementById('manifestationTime');
  const time = timeElem ? timeElem.value : '';
  
  if (!text) {
    showNotification('Describe lo que se manifestó', 'error');
    return;
  }
  
  if (!time) {
    showNotification('Selecciona el tiempo de manifestación', 'error');
    return;
  }
  
  const manifestation = {
    date: new Date().toLocaleDateString(),
    text: text,
    time: time
  };
  
  AppState.data.manifestationsList.push(manifestation);
  AppState.data.manifestaciones++;
  
  saveData();
  updateDashboard();
  updateManifestationList();
  
  // Clear form
  if (textElem) textElem.value = '';
  if (timeElem) timeElem.value = '';
  
  showNotification('🎉 ¡Manifestación registrada! Eres un co-creador poderoso', 'success');
}

function updateSynchronicityList() {
  const listContainer = document.getElementById('synchronicityList');
  if (!listContainer) return;
  
  if (AppState.data.synchronicities.length === 0) {
    listContainer.innerHTML = '<h4>Sincronicidades Registradas</h4><p class="empty-state">Las sincronicidades son señales del universo</p>';
    return;
  }
  
  const recent = AppState.data.synchronicities.slice(-10).reverse();
  listContainer.innerHTML = `
    <h4>Sincronicidades Registradas</h4>
    ${recent.map(sync => `
      <div style="background: var(--color-bg-3); border-radius: 8px; padding: 16px; margin-bottom: 16px; border-left: 4px solid var(--color-primary);">
        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 8px;">📅 ${sync.date} - ${sync.time}</div>
        <div style="margin-bottom: 8px; line-height: 1.5;">✨ ${sync.text}</div>
        <div style="font-size: 12px; color: var(--color-text-secondary);">💫 Impacto: ${sync.impact}/10</div>
      </div>
    `).join('')}
  `;
}

function updateManifestationList() {
  const listContainer = document.getElementById('manifestationList');
  if (!listContainer) return;
  
  if (AppState.data.manifestationsList.length === 0) {
    listContainer.innerHTML = '<h4>Manifestaciones Exitosas</h4><p class="empty-state">Registra tus manifestaciones para celebrar tu poder</p>';
    return;
  }
  
  const recent = AppState.data.manifestationsList.slice(-10).reverse();
  listContainer.innerHTML = `
    <h4>Manifestaciones Exitosas</h4>
    ${recent.map(man => `
      <div style="background: var(--color-bg-3); border-radius: 8px; padding: 16px; margin-bottom: 16px; border-left: 4px solid var(--color-success);">
        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 8px;">📅 ${man.date}</div>
        <div style="margin-bottom: 8px; line-height: 1.5;">🎯 ${man.text}</div>
        <div style="font-size: 12px; color: var(--color-success);">⏱️ Tiempo: ${man.time}</div>
      </div>
    `).join('')}
  `;
}

// Resources Setup
function setupResources() {
  console.log('📚 Configurando recursos...');
  
  const generateBtn = document.getElementById('generateMantra');
  if (generateBtn) {
    generateBtn.addEventListener('click', function(e) {
      e.preventDefault();
      generateMantra();
    });
  }
  
  console.log('✅ Recursos configurados');
}

function generateMantra() {
  const goalElem = document.getElementById('manifestationGoal');
  const goal = goalElem ? goalElem.value.trim() : '';
  
  if (!goal) {
    showNotification('Especifica qué deseas manifestar', 'error');
    return;
  }
  
  const mantras = [
    `Soy un imán poderoso para ${goal}. ${goal} fluye hacia mí con facilidad divina y gracia perfecta.`,
    `Mi vibración cuántica atrae ${goal} effortlessly. Estoy en perfecta alineación con ${goal}.`,
    `Merezco y recibo ${goal} ahora mismo. El universo conspira activamente para manifestar ${goal} en mi realidad.`,
    `${goal} es mi derecho divino y mi destino inevitable. Abrazo ${goal} con gratitud infinita y amor incondicional.`,
    `Irradio la frecuencia exacta de ${goal}. ${goal} se materializa en mi experiencia física ahora y siempre.`,
    `Soy uno con la fuerza invisible que trae ${goal} a mi vida. ${goal} es mi realidad presente y futura.`
  ];
  
  const randomMantra = mantras[Math.floor(Math.random() * mantras.length)];
  const mantraElem = document.getElementById('generatedMantra');
  if (mantraElem) {
    mantraElem.textContent = randomMantra;
  }
  
  showNotification('🔮 ¡Mantra cuántico generado! Repítelo con total convicción', 'success');
}

// Charts Management
function initCharts() {
  if (typeof Chart === 'undefined') {
    console.log('Chart.js no disponible');
    return;
  }
  
  console.log('📊 Inicializando gráficos...');
  initPracticeChart();
  initManifestationChart();
}

function initPracticeChart() {
  const canvas = document.getElementById('practiceChart');
  if (!canvas) return;
  
  if (canvas.chart) canvas.chart.destroy();
  
  const ctx = canvas.getContext('2d');
  const practiceData = generatePracticeData();
  
  canvas.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: practiceData.labels,
      datasets: [{
        label: 'Sesiones por día',
        data: practiceData.data,
        backgroundColor: 'rgba(212, 168, 87, 0.2)',
        borderColor: '#D4A857',
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 5 } }
    }
  });
}

function initManifestationChart() {
  const canvas = document.getElementById('manifestationChart');
  if (!canvas) return;
  
  if (canvas.chart) canvas.chart.destroy();
  
  const ctx = canvas.getContext('2d');
  const manifestationTypes = getManifestationTypes();
  
  canvas.chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: manifestationTypes.labels,
      datasets: [{
        data: manifestationTypes.data,
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

function generatePracticeData() {
  const labels = [];
  const data = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString('es-ES', { weekday: 'short' }));
    data.push(Math.floor(Math.random() * 4) + (i < 2 ? 1 : 0));
  }
  
  return { labels, data };
}

function getManifestationTypes() {
  const types = ['Inmediato', '1 semana', '1 mes', '3 meses', 'Más de 3 meses'];
  const counts = [2, 3, 1, 1, 0]; // Sample data
  return { labels: types, data: counts };
}

// Data Management
function saveData() {
  try {
    Object.entries(AppState.data).forEach(([key, value]) => {
      localStorage.setItem(key, JSON.stringify(value));
    });
  } catch (error) {
    console.error('Error guardando datos:', error);
  }
}

function loadStoredData() {
  try {
    AppState.data.diasConsecutivos = parseInt(localStorage.getItem('diasConsecutivos')) || 0;
    AppState.data.sesionesCompletadas = parseInt(localStorage.getItem('sesionesCompletadas')) || 0;
    AppState.data.manifestaciones = parseInt(localStorage.getItem('manifestaciones')) || 0;
    AppState.data.currentDay = parseInt(localStorage.getItem('currentDay')) || 1;
    
    AppState.data.breathingHistory = JSON.parse(localStorage.getItem('breathingHistory') || '[]');
    AppState.data.visualizations = JSON.parse(localStorage.getItem('visualizations') || '[]');
    AppState.data.actions = JSON.parse(localStorage.getItem('actions') || '[]');
    AppState.data.synchronicities = JSON.parse(localStorage.getItem('synchronicities') || '[]');
    AppState.data.manifestationsList = JSON.parse(localStorage.getItem('manifestationsList') || '[]');
    AppState.data.lastPracticeDate = localStorage.getItem('lastPracticeDate');
    
    console.log('📊 Datos cargados correctamente');
  } catch (error) {
    console.error('❌ Error cargando datos:', error);
  }
}

function updateAllSections() {
  updateBreathingHistory();
  updateVisualizationProgress();
  updateVisualizationGallery();
  updateActionResults();
  updateSynchronicityList();
  updateManifestationList();
}

function updateConsecutiveDays() {
  const today = new Date().toDateString();
  
  if (AppState.data.lastPracticeDate === today) return;
  
  if (!AppState.data.lastPracticeDate) {
    AppState.data.diasConsecutivos = 1;
  } else {
    const lastDate = new Date(AppState.data.lastPracticeDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
    
    AppState.data.diasConsecutivos = daysDiff === 1 ? AppState.data.diasConsecutivos + 1 : 1;
  }
  
  AppState.data.lastPracticeDate = today;
}

// Notification System
function showNotification(message, type = 'info') {
  console.log(`📢 [${type.toUpperCase()}] ${message}`);
  
  const container = document.getElementById('notifications');
  if (!container) return;
  
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  
  const colors = {
    success: { border: '#33808d', bg: 'rgba(33, 128, 141, 0.1)' },
    error: { border: '#c0152f', bg: 'rgba(192, 21, 47, 0.1)' },
    info: { border: '#d4a857', bg: 'rgba(212, 168, 87, 0.1)' }
  };
  
  const color = colors[type] || colors.info;
  
  notification.style.cssText = `
    background: ${color.bg};
    border: 1px solid ${color.border};
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 8px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    max-width: 350px;
    font-size: 14px;
    line-height: 1.4;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    position: relative;
    z-index: 1000;
  `;
  
  container.appendChild(notification);
  
  setTimeout(() => notification.style.transform = 'translateX(0)', 100);
  
  setTimeout(() => {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => container.removeChild(notification), 300);
  }, 4000);
}