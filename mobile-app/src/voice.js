import { SpeechRecognition } from '@capacitor-community/speech-recognition';

const RETRY_ERRORS = ['No match', 'No speech input', "Didn't understand, please try again."];
const FALLBACK_ERRORS = ['Client side error', 'RecognitionService busy', 'Audio recording error'];
const LISTEN_TIMEOUT_MS = 20000;

const FRIENDLY = {
  'Missing permission': 'Microphone permission is missing.',
  'Insufficient permissions': 'Microphone permission is missing.',
  'Network error': 'Speech service needs internet or an offline language pack (Settings > Google > Speech).',
  'Network timeout': 'Speech service needs internet or an offline language pack (Settings > Google > Speech).',
  'error from server': 'Speech service error. Try again.',
  'Speech recognition service is not available.':
    'No speech service found. Install or enable the Google app (Speech Recognition & Synthesis).',
};
const friendly = (msg) => FRIENDLY[msg] ?? msg;

const withTimeout = (promise, ms) =>
  Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('No speech input')), ms))]);

// Returns 'granted' | 'prompt' | 'denied'
export async function micPermission() {
  try {
    return (await SpeechRecognition.checkPermissions()).speechRecognition;
  } catch {
    return 'prompt';
  }
}

// Shows the Android permission dialog when needed
export async function requestMic() {
  try {
    const current = await micPermission();
    if (current === 'granted') return 'granted';
    return (await SpeechRecognition.requestPermissions()).speechRecognition;
  } catch {
    return 'denied';
  }
}

// ui: { getLang, keepListening, onListening(bool), onHeard(text), onError(msg), onPermission(state) }
// onText(text) is awaited before listening restarts.
export function createVoice(ui, onText) {
  let active = false;
  let token = 0; // invalidates a cycle when the user stops it

  async function ensureReady() {
    const state = await requestMic();
    ui.onPermission(state);
    if (state !== 'granted') {
      throw new Error('Microphone permission denied. Allow it in Settings > Apps > ESP Car > Permissions.');
    }
    const { available } = await SpeechRecognition.available();
    if (!available) throw new Error('Speech recognition service is not available.');
  }

  const listenOnce = (popup) =>
    withTimeout(
      SpeechRecognition.start({ language: ui.getLang(), maxResults: 1, partialResults: false, popup }),
      LISTEN_TIMEOUT_MS,
    );

  async function listen() {
    try {
      return await listenOnce(false);
    } catch (e) {
      // Some devices fail with the silent recognizer; retry with the system dialog
      if (FALLBACK_ERRORS.includes(e?.message)) return listenOnce(true);
      throw e;
    }
  }

  async function cycle() {
    if (active) return;
    active = true;
    const me = ++token;
    let again = false;
    ui.onError('');
    try {
      await ensureReady();
      ui.onListening(true);
      const { matches } = await listen();
      if (me !== token) return;
      ui.onListening(false);
      const text = matches?.[0]?.trim();
      if (text) {
        ui.onHeard(text);
        await onText(text);
      } else {
        ui.onError("Didn't catch that, try again.");
      }
      again = true;
    } catch (e) {
      if (me !== token) return;
      const msg = e?.message ?? String(e);
      again = RETRY_ERRORS.includes(msg);
      ui.onError(again ? 'No speech heard, try again.' : friendly(msg));
      if (again) SpeechRecognition.stop().catch(() => {});
    }
    ui.onListening(false);
    active = false;
    if (again && me === token && ui.keepListening()) setTimeout(cycle, 300);
  }

  async function stop() {
    token++;
    active = false;
    ui.onListening(false);
    try { await SpeechRecognition.stop(); } catch { /* not listening */ }
  }

  return { toggle: () => (active ? stop() : cycle()), stop };
}
