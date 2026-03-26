// بيانات الأذكار مع روابط الصوت
const azkarData = {
  morning: [
    { text: "أصبحنا وأصبح الملك لله، والحمد لله...", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/255.mp3" },
    { text: "اللهم بك أصبحنا وبك أمسينا...", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3" }
  ],
  evening: [
    { text: "أمسينا وأمسى الملك لله...", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/113.mp3" },
    { text: "اللهم بك أمسينا وبك أصبحنا...", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/114.mp3" }
  ],
  sleep: [
    { text: "باسمك اللهم أحيا وأموت", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/255.mp3" }
  ],
  wake: [
    { text: "الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/55.mp3" }
  ],
  prayer: [
    { text: "أستغفر الله (3 مرات)، اللهم أنت السلام ومنك السلام...", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/64.mp3" },
    { text: "سبحان الله (33) الحمد لله (33) الله أكبر (34)", audio: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/87.mp3" }
  ]
};

let currentCategory = "morning";

function loadAzkar() {
  currentCategory = document.getElementById("category").value;
  changeBackground();
  nextZekr();
}

function nextZekr() {
  const azkarList = azkarData[currentCategory];
  const random = Math.floor(Math.random() * azkarList.length);
  document.getElementById("zekr-text").textContent = azkarList[random].text;
  document.getElementById("zekr-audio").src = azkarList[random].audio;
}

function playAudio() {
  const audio = document.getElementById("zekr-audio");
  if (audio.src) audio.play();
  else alert("لا يوجد صوت متاح لهذا الذكر 🎧");
}

// تغيير الخلفية حسب نوع الذكر
function changeBackground() {
  const body = document.body;
  if (currentCategory === "morning" || currentCategory === "wake") {
    body.style.background = getComputedStyle(document.documentElement).getPropertyValue("--morning-bg");
  } else if (currentCategory === "evening" || currentCategory === "sleep") {
    body.style.background = getComputedStyle(document.documentElement).getPropertyValue("--night-bg");
  } else {
    body.style.background = getComputedStyle(document.documentElement).getPropertyValue("--evening-bg");
  }
}

// إشعارات التذكير اليومي
let notificationsEnabled = false;

async function toggleNotifications() {
  if (!("Notification" in window)) {
    alert("المتصفح لا يدعم الإشعارات.");
    return;
  }

  if (Notification.permission !== "granted") {
    await Notification.requestPermission();
  }

  if (Notification.permission === "granted") {
    notificationsEnabled = !notificationsEnabled;
    if (notificationsEnabled) {
      alert("✅ تم تفعيل التذكير اليومي صباحًا ومساءً");
      scheduleNotifications();
    } else {
      alert("🚫 تم تعطيل التذكيرات اليومية");
    }
  }
}

function scheduleNotifications() {
  new Notification("🌅 تذكير الأذكار", {
    body: "لا تنسَ أذكار الصباح لتبدأ يومك بالبركة 🌞",
    icon: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png"
  });

  setTimeout(() => {
    new Notification("🌙 تذكير المساء", {
      body: "حان وقت أذكار المساء 🌙",
      icon: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png"
    });
  }, 1000 * 60 * 60 * 12);
}

loadAzkar();
