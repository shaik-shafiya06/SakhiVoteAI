const SUPPORTED_LANGS = [
    { code: 'en-IN', name: 'English (India)' },
    { code: 'hi-IN', name: 'हिंदी (Hindi)' },
    { code: 'te-IN', name: 'తెలుగు (Telugu)' },
    { code: 'ta-IN', name: 'தமிழ் (Tamil)' }
];

const appState = {
    language: 'en-IN',
    mode: 'guided',
    currentScreen: 'lang-screen',
    inactivityTimer: null,
    isListening: false,
    recognition: null,
    currentAudio: null,
    voices: []
};

/* ---------------- I18N ---------------- */
const i18n = {
    en: {
        welcome: "Welcome to SakhiVote AI. Please select your language.",
        modeQ: "How would you like to use the assistant?",
        modeGuided: "Simple Guided Mode",
        modeQuick: "Quick Mode",
        mainMenu: "Main Menu",
        guide: "Voting Guide",
        timeline: "Election Timeline",
        story: "Audio Story Mode",
        simulator: "Voting Simulator",
        back: "Back to Menu",
        speakNow: "Listening... speak now.",
        didNotUnderstand: "I did not understand. Try asking about voting, registration, or your rights.",
        guideSpeech: "This is your complete guide to voting. Step 1: Register your name on the NVSP portal. Step 2: Download your e-EPIC card or check the voter list for your booth. Step 3: On election day, carry any valid photo ID like Aadhaar or PAN card. Step 4: Go to your assigned booth, verify your identity with the polling officer, get the ink on your finger, and press the button of your choice on the EVM. It's that simple!",
        timelineSpeech: "The election timeline starts with notifications, then the campaign period, voting day, and finally the results counting day.",
        storySpeech: "Once upon a time, a young voter wanted to make a difference in their village. They registered, got their voter ID, and went to the booth on voting day. They pressed the button on the machine and proudly showed their inked finger. They had exercised their power in the democracy!",
        simulatorSpeech: "Welcome to the Voting Simulator. This screen represents an Electronic Voting Machine. Choose a candidate and press the blue button next to their name.",
        votedMsg: "You have successfully voted! Thank you for participating in democracy!"
    },
    hi: {
        welcome: "SakhiVote AI में आपका स्वागत है। कृपया अपनी भाषा चुनें।",
        modeQ: "आप सहायक का उपयोग कैसे करना चाहेंगे?",
        modeGuided: "सरल मार्गदर्शित मोड",
        modeQuick: "त्वरित मोड",
        mainMenu: "मुख्य मेनू",
        guide: "मतदान मार्गदर्शिका",
        timeline: "चुनाव टाइमलाइन",
        story: "ऑडियो कहानी",
        simulator: "वोटिंग सिम्युलेटर",
        back: "वापस",
        speakNow: "सुन रहा हूँ... अब बोलें।",
        didNotUnderstand: "मुझे समझ नहीं आया। वोटिंग या पंजीकरण के बारे में पूछने का प्रयास करें।",
        guideSpeech: "यह मतदान के लिए आपकी पूरी मार्गदर्शिका है। चरण 1: अपना नाम NVSP पोर्टल पर पंजीकृत करें। चरण 2: अपना ई-ईपीआईसी कार्ड डाउनलोड करें या अपने बूथ के लिए मतदाता सूची जांचें। चरण 3: मतदान के दिन, आधार या पैन कार्ड जैसा कोई भी वैध फोटो आईडी साथ रखें। चरण 4: अपने बूथ पर जाएं, मतदान अधिकारी के साथ अपनी पहचान सत्यापित करें, अपनी उंगली पर स्याही लगवाएं, और अपनी पसंद का बटन दबाएं।",
        timelineSpeech: "चुनाव की समय सीमा अधिसूचना से शुरू होती है, फिर प्रचार, मतदान का दिन और अंत में मतगणना।",
        storySpeech: "एक समय की बात है, एक युवा मतदाता अपने गांव में बदलाव लाना चाहता था। उसने पंजीकरण कराया, मतदान के दिन बूथ पर गया, और अपनी पसंद का बटन दबाया। उसने लोकतंत्र में अपनी शक्ति का प्रयोग किया!",
        simulatorSpeech: "वोटिंग सिम्युलेटर में आपका स्वागत है। अपने उम्मीदवार को चुनें और उनके नाम के बगल वाला नीला बटन दबाएं।",
        votedMsg: "आपने सफलतापूर्वक वोट दे दिया है! लोकतंत्र में भाग लेने के लिए धन्यवाद!"
    },
    te: {
        welcome: "SakhiVote AI కి స్వాగతం. దయచేసి మీ భాషను ఎంచుకోండి.",
        modeQ: "మీరు అసిస్టెంట్‌ను ఎలా ఉపయోగించాలనుకుంటున్నారు?",
        modeGuided: "సులభమైన గైడెడ్ మోడ్",
        modeQuick: "క్విక్ మోడ్",
        mainMenu: "ప్రధాన మెనూ",
        guide: "ఓటింగ్ గైడ్",
        timeline: "ఎన్నికల టైమ్‌లైన్",
        story: "ఆడియో కథ",
        simulator: "ఓటింగ్ సిమ్యులేటర్",
        back: "వెనుకకు",
        speakNow: "వింటున్నాను... ఇప్పుడు మాట్లాడండి.",
        didNotUnderstand: "నాకు అర్థం కాలేదు. ఓటింగ్ లేదా రిజిస్ట్రేషన్ గురించి అడగండి.",
        guideSpeech: "ఇది ఓటింగ్ కోసం మీ పూర్తి గైడ్. దశ 1: మీ పేరును NVSP పోర్టల్‌లో నమోదు చేసుకోండి. దశ 2: మీ ఈ-ఈపిక్ (e-EPIC) కార్డ్‌ని డౌన్‌లోడ్ చేసుకోండి. దశ 3: ఓటింగ్ రోజున, ఆధార్ లేదా పాన్ కార్డ్ వంటి ఏదైనా ఐడిని తీసుకెళ్లండి. దశ 4: పోలింగ్ బూత్‌కు వెళ్లి బటన్ నొక్కండి.",
        timelineSpeech: "ఎన్నికల టైమ్‌లైన్ నోటిఫికేషన్‌తో మొదలవుతుంది, ప్రచారం, పోలింగ్ మరియు కౌంటింగ్.",
        storySpeech: "ఒక యువ ఓటరు తన గ్రామంలో మార్పు తేయాలనుకున్నాడు. అతను ఓటు వేసి సిరా గుర్తు చూపించాడు.",
        simulatorSpeech: "ఓటింగ్ సిమ్యులేటర్‌కు స్వాగతం. అభ్యర్థిని ఎంచుకుని బటన్ నొక్కండి.",
        votedMsg: "మీరు విజయవంతంగా ఓటు వేశారు! ధన్యవాదాలు!"
    },
    ta: {
        welcome: "SakhiVote AI க்கு வரவேற்கிறோம். உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்.",
        modeQ: "நீங்கள் உதவியாளரை எவ்வாறு பயன்படுத்த விரும்புகிறீர்கள்?",
        modeGuided: "எளிய வழிகாட்டல் முறை",
        modeQuick: "விரைவு முறை",
        mainMenu: "முதன்மை மெனு",
        guide: "வாக்களிப்பு வழிகாட்டி",
        timeline: "தேர்தல் காலவரிசை",
        story: "ஆடியோ கதை",
        simulator: "வாக்களிப்பு சிமுலேட்டர்",
        back: "திரும்பு",
        speakNow: "கேட்கிறேன்... இப்போது பேசுங்கள்.",
        didNotUnderstand: "எனக்கு புரியவில்லை. வாக்களிப்பு பற்றி கேட்கவும்.",
        guideSpeech: "இது வாக்களிப்பு பற்றிய படி-படி வழிகாட்டி. முதலில் பதிவு செய்யவும். சாவடிக்குச் சென்று பொத்தானை அழுத்தவும்.",
        timelineSpeech: "தேர்தல் காலவரிசை அறிவிப்புடன் தொடங்குகிறது.",
        storySpeech: "ஒரு இளம் வாக்காளர் ஒரு மாற்றத்தை உருவாக்க விரும்பினார்.",
        simulatorSpeech: "சிமுலேட்டருக்கு வரவேற்கிறோம். வேட்பாளரைத் தேர்ந்தெடுத்து பொத்தானை அழுத்தவும்.",
        votedMsg: "நீங்கள் வெற்றிகரமாக வாக்களித்துவிட்டீர்கள்! நன்றி!"
    }
};

// fallback fill
Object.keys(i18n).forEach(lang => {
    if (lang !== 'en') {
        Object.keys(i18n.en).forEach(key => {
            if (!i18n[lang][key]) i18n[lang][key] = i18n.en[key];
        });
    }
});

function getText(key) {
    const lang = appState.language.split('-')[0];
    return (i18n[lang] && i18n[lang][key]) || i18n.en[key] || key;
}

/* ---------------- ELEMENTS ---------------- */
const appContainer = document.getElementById('app-container');
const micBtn = document.getElementById('btn-mic');
const replayBtn = document.getElementById('btn-replay');
const chatOverlay = document.getElementById('chat-overlay');
const chatMessages = document.getElementById('chat-messages');

/* ---------------- ACCESSIBILITY ---------------- */
document.getElementById('btn-theme').onclick = () => document.body.classList.toggle('dark-mode');
document.getElementById('btn-text-size').onclick = () => document.body.classList.toggle('large-text');
document.getElementById('btn-contrast').onclick = () => document.body.classList.toggle('high-contrast');

/* ---------------- VOICE ENGINE ---------------- */

// Load voices safely
function loadVoices() {
    appState.voices = speechSynthesis.getVoices();
}
speechSynthesis.onvoiceschanged = loadVoices;

// Ensure voices ready
function waitForVoices() {
    return new Promise(resolve => {
        if (speechSynthesis.getVoices().length) {
            loadVoices();
            return resolve();
        }
        speechSynthesis.onvoiceschanged = () => {
            loadVoices();
            resolve();
        };
        setTimeout(resolve, 1000);
    });
}

// MAIN SPEAK FUNCTION (SUPER STABLE)
async function speak(text) {
    if (!text) return;

    const lang = appState.language;
    const baseLang = lang.split('-')[0];

    speechSynthesis.cancel();

    if (appState.currentAudio) {
        appState.currentAudio.pause();
        appState.currentAudio = null;
    }

    await waitForVoices();

    // 🎯 Try to find BEST voice
    let voice =
        appState.voices.find(v => v.lang === lang) ||
        appState.voices.find(v => v.lang.startsWith(baseLang));

    // ✅ STEP 1: Try device voice FIRST (important)
    if (voice) {
        const u = new SpeechSynthesisUtterance(text);
        u.voice = voice;
        u.lang = voice.lang;
        u.rate = 1;

        speechSynthesis.speak(u);

        // If Hindi voice exists → STOP here
        if (baseLang === 'hi') return;
    }

    // ✅ STEP 2: Google fallback (SAFE PLAY)
    try {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${baseLang}&client=tw-ob`;

        const audio = new Audio();
        audio.src = url;

        // 🔥 autoplay fix (important for mobile)
        await audio.play().catch(() => {
            document.body.addEventListener('click', () => audio.play(), { once: true });
        });

        appState.currentAudio = audio;
        return;

    } catch (e) {
        console.log("Google TTS failed", e);
    }

    // ✅ FINAL fallback (always works)
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    speechSynthesis.speak(u);
}

/* ---------------- RENDER ---------------- */

function renderLanguageScreen() {
    appState.currentScreen = 'lang-screen';
    replayBtn.classList.add('hidden');

    appContainer.innerHTML = `
        <h1 style="margin-bottom: 2rem;">SakhiVote AI</h1>
        <div class="screen">
            <i class="fas fa-globe" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
            <h2>${getText('welcome')}</h2>
            <select id="lang-select" class="big-select">
                ${SUPPORTED_LANGS.map(l => `<option value="${l.code}">${l.name}</option>`).join('')}
            </select>
            <br>
            <button class="big-btn" onclick="setLanguage()"><i class="fas fa-arrow-right"></i> Next</button>
        </div>
    `;

    speak(getText('welcome'));
}

window.setLanguage = function () {
    const sel = document.getElementById('lang-select');
    appState.language = sel.value;
    renderModeScreen();
};

function renderModeScreen() {
    appContainer.innerHTML = `
        <div class="screen">
            <i class="fas fa-sliders-h" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
            <h2>${getText('modeQ')}</h2>
            <div class="card-grid">
                <div class="card" onclick="setMode('guided')">
                    <i class="fas fa-hands-helping"></i>
                    <h3>${getText('modeGuided')}</h3>
                </div>
                <div class="card" onclick="setMode('quick')">
                    <i class="fas fa-bolt"></i>
                    <h3>${getText('modeQuick')}</h3>
                </div>
            </div>
        </div>
    `;
    speak(getText('modeQ'));
}

window.setMode = function (mode) {
    appState.mode = mode;
    renderMainMenu();
};

function renderMainMenu() {
    appContainer.innerHTML = `
        <div class="screen">
            <i class="fas fa-list" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
            <h2>${getText('mainMenu')}</h2>
            <div class="card-grid">
                <div class="card" onclick="renderGuide()">
                    <i class="fas fa-list-ol"></i>
                    <h3>${getText('guide')}</h3>
                </div>
                <div class="card" onclick="renderTimeline()">
                    <i class="fas fa-clock"></i>
                    <h3>${getText('timeline')}</h3>
                </div>
                <div class="card" onclick="renderStory()">
                    <i class="fas fa-book-open"></i>
                    <h3>${getText('story')}</h3>
                </div>
                <div class="card" onclick="renderSimulator()">
                    <i class="fas fa-person-booth"></i>
                    <h3>${getText('simulator')}</h3>
                </div>
            </div>
        </div>
    `;
}

/* ---------------- SCREENS ---------------- */

window.renderGuide = () => showScreen('guideSpeech');
window.renderTimeline = () => showScreen('timelineSpeech');
window.renderStory = () => showScreen('storySpeech');

function showScreen(key) {
    const text = getText(key);
    const icons = {
        'guideSpeech': 'fa-list-ol',
        'timelineSpeech': 'fa-clock',
        'storySpeech': 'fa-book-open'
    };
    const icon = icons[key] || 'fa-info-circle';

    appContainer.innerHTML = `
        <div class="screen">
            <i class="fas ${icon}" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
            <h2>${text}</h2>
            <p style="font-size: 1.2rem; margin: 2rem 0; line-height: 1.6;">${text}</p>
            <button class="big-btn back-btn" onclick="renderMainMenu()"><i class="fas fa-arrow-left"></i> ${getText('back')}</button>
        </div>
    `;

    speak(text);
}

/* ---------------- SIMULATOR ---------------- */

window.renderSimulator = function () {
    appContainer.innerHTML = `
        <div class="screen">
            <i class="fas fa-person-booth" style="font-size: 4rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
            <h2>${getText('simulator')}</h2>
            <div class="simulator-container">
                <div class="candidate-row">
                    <div class="candidate-info">
                        <span>🍎</span> Candidate A
                    </div>
                    <button class="evm-btn" onclick="vote()"></button>
                </div>
                <div class="candidate-row">
                    <div class="candidate-info">
                        <span>🚗</span> Candidate B
                    </div>
                    <button class="evm-btn" onclick="vote()"></button>
                </div>
                <div class="candidate-row">
                    <div class="candidate-info">
                        <span>⚽</span> Candidate C
                    </div>
                    <button class="evm-btn" onclick="vote()"></button>
                </div>
            </div>
            <button class="big-btn back-btn" onclick="renderMainMenu()"><i class="fas fa-arrow-left"></i> ${getText('back')}</button>
        </div>
    `;
    speak(getText('simulatorSpeech'));
};

window.vote = function () {
    speak(getText('votedMsg'));
};

/* ---------------- SPEECH RECOGNITION ---------------- */

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SR) {
    appState.recognition = new SR();

    micBtn.onclick = () => {
        appState.recognition.lang = appState.language;
        appState.recognition.start();
    };

    appState.recognition.onresult = e => {
        const text = e.results[0][0].transcript;
        showChatBubble(text, 'user');
        speak(text);
    };
}

/* ---------------- CHAT ---------------- */

function showChatBubble(text, sender) {
    chatOverlay.classList.remove('hidden');
    const div = document.createElement('div');
    div.innerText = text;
    chatMessages.appendChild(div);
}

/* ---------------- INIT ---------------- */

window.onload = () => {
    loadVoices();
    renderLanguageScreen();
};