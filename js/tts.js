// Synthèse vocale japonaise (voix intégrée à l'appareil)
import { state } from './store.js';

let voice = null;
const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

function pickVoice() {
  if (!synth) return;
  const vs = synth.getVoices().filter((v) => /^ja/i.test(v.lang));
  voice = vs.find((v) => /Kyoko|O-ren|Otoya|Hattori|Google/i.test(v.name)) || vs[0] || null;
}
if (synth) {
  pickVoice();
  synth.addEventListener?.('voiceschanged', pickVoice);
}

export const ttsAvailable = () => !!synth;
export const voiceName = () => (voice ? voice.name : null);

export function speak(text, rate) {
  if (!synth || !text) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  if (voice) u.voice = voice;
  u.rate = rate ?? state.settings.rate;
  synth.speak(u);
}
