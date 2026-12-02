// ===================================================================
// НАСТРОЙКА FIREBASE — уже готово
// ===================================================================
// Проект kviz-otdela-2026 создан, Realtime Database включена, правила
// доступа настроены (открыт только путь /sessions — без логина, чего
// достаточно для разовой игры). Конфиг ниже — настоящий, ничего
// менять не нужно.
//
// Проект в консоли: https://console.firebase.google.com/project/kviz-otdela-2026/overview
// (доступен из вашего Google-аккаунта, под которым он создавался)
// ===================================================================

const firebaseConfig = {
  apiKey: "AIzaSyD2X_YDlxhvAYs_hN87Yw67kTgU5tz31fE",
  authDomain: "kviz-otdela-2026.firebaseapp.com",
  databaseURL: "https://kviz-otdela-2026-default-rtdb.firebaseio.com",
  projectId: "kviz-otdela-2026",
  storageBucket: "kviz-otdela-2026.firebasestorage.app",
  messagingSenderId: "824333863558",
  appId: "1:824333863558:web:70fb99ea95d67a3a975f07"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
