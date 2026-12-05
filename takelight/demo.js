const demo = document.querySelector('.demo');
const dawPicker = demo.querySelector('#demo-daw');
const transportControls = demo.querySelector('.transport-controls');
const arm = demo.querySelector('.arm-control');
const record = demo.querySelector('.record-control');
const stop = demo.querySelector('.stop-control');
const stateName = demo.querySelector('.state-name');
const stateMessage = demo.querySelector('.state-message');
const instruction = demo.querySelector('.demo-instruction');
const setup = demo.querySelector('.daw-verification');
const guideBase = './daw/';
const idleInstruction = 'Click Record to start a take, or arm Audio 1 to preview the ready signal.';
const daws = {
  logic: { guide: 'logic-pro.html', label: 'Verified Hue workflow · Logic Pro setup' },
  luna: { guide: 'luna.html', label: 'Verified Hue workflow · LUNA setup' },
  fender: { guide: 'fender-studio-pro.html', label: 'Hue hardware verification pending · Setup reference' }
};
const cues = {
  disarmed: ['Normal lighting', 'The studio keeps its previous lighting.'],
  armed: ['Ready to record', 'Blue by default while a track is armed.'],
  recording: ['Recording', 'Red by default while your DAW is recording.']
};

function showCue(state, nextAction) {
  demo.dataset.state = state;
  arm.setAttribute('aria-pressed', String(state !== 'disarmed'));
  record.setAttribute('aria-pressed', String(state === 'recording'));
  const [name, description] = cues[state];
  stateName.textContent = name;
  stateMessage.textContent = description;
  instruction.textContent = nextAction;
}

function selectDaw() {
  const daw = dawPicker.value;
  const profile = daws[daw];
  demo.dataset.daw = daw;
  delete demo.dataset.take;
  setup.href = guideBase + profile.guide;
  setup.textContent = profile.label;
  const dawPanel = transportControls.parentElement;
  if (daw === 'fender') {
    dawPanel.append(transportControls);
  } else {
    dawPanel.prepend(transportControls);
  }
  showCue('disarmed', idleInstruction);
}

dawPicker.addEventListener('change', selectDaw);
arm.addEventListener('click', () => {
  switch (demo.dataset.state) {
    case 'disarmed':
      showCue('armed', 'Click the red Record button in the transport.');
      break;
    case 'armed':
      showCue('disarmed', idleInstruction);
      break;
    case 'recording':
      instruction.textContent = 'Click Stop before disarming the track.';
      break;
  }
});
record.addEventListener('click', () => {
  if (demo.dataset.state !== 'recording') {
    demo.dataset.take = '';
    showCue('recording', 'Click the square Stop button to end the take.');
    demo.dispatchEvent(new CustomEvent('takelight:demo-record', { bubbles: true, detail: demo.dataset.daw }));
  }
});
stop.addEventListener('click', () => {
  if (demo.dataset.state === 'recording') {
    showCue('armed', 'Record another take or click Audio 1’s arm button to disarm.');
  }
});
selectDaw();
