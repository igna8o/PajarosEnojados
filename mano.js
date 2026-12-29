import { FilesetResolver, HandLandmarker } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/vision_bundle.mjs';

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm';
const MODELO = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
let detector;


export function buscarMano(video) {
  const r = detector.detectForVideo(video, performance.now());
  if (!r.landmarks.length) return null;
  return { puntos: r.landmarks[0], mundo: r.worldLandmarks[0] };
}

export async function cargarMano() {
    const archivos = await FilesetResolver.forVisionTasks(WASM);
    detector = await HandLandmarker.createFromOptions(archivos, {
        baseOptions: {
            modelAssetPath: MODELO, delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numHands: 1
    });
}