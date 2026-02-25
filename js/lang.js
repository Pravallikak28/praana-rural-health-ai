/**
 * lang.js — Global Language Manager for PRAANA Rural Health AI
 * Supports 8 Indian languages with voice codes, UI strings, and translations.
 */
const LangManager = (() => {
    const KEY = 'rh_lang';

    // Supported languages
    const LANGUAGES = [
        { code: 'te-IN', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
        { code: 'hi-IN', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
        { code: 'en-IN', name: 'English', native: 'English', flag: '🇬🇧' },
        { code: 'ta-IN', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
        { code: 'kn-IN', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
        { code: 'ml-IN', name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
        { code: 'mr-IN', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
        { code: 'bn-IN', name: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
    ];

    // UI string translations
    const UI = {
        'en-IN': {
            speak_symptoms: 'Click the mic and speak your symptoms',
            listening: 'Listening... speak now',
            analyzing: 'Analyzing...',
            analyze_btn: '🔍 Analyze Symptoms',
            clear_btn: 'Clear',
            result_label: 'AI Analysis Result',
            action_label: 'Recommended Action',
            play_audio: '🔊 Play Audio',
            type_here: 'Type symptoms or speak...',
            select_lang: 'Select Language',
            greeting: '🙏 Hello! I am your Rural Health Assistant. Ask me about Dengue, Malaria, TB, Anemia, Diabetes, Vaccines, Pregnancy, or any health topic!',
            voice_tip: '🎤 Voice input — speak in English or your native language',
            chat_placeholder: 'Ask a health question...',
            risk_prefix: 'risk',
            symptoms: ['Fever', 'Headache', 'Cough', 'Fatigue', 'Vomiting', 'Diarrhea', 'Rash', 'Joint Pain', 'Chest Pain', 'Weakness', 'Pale', 'Breathless'],
        },
        'te-IN': {
            speak_symptoms: 'మైక్ నొక్కి మీ లక్షణాలు చెప్పండి',
            listening: 'వింటున్నాను... ఇప్పుడు మాట్లాడండి',
            analyzing: 'విశ్లేషిస్తున్నాను...',
            analyze_btn: '🔍 లక్షణాలు విశ్లేషించు',
            clear_btn: 'క్లియర్',
            result_label: 'AI విశ్లేషణ ఫలితం',
            action_label: 'సూచించిన చర్య',
            play_audio: '🔊 ఆడియో వినండి',
            type_here: 'లక్షణాలు టైప్ చేయండి...',
            select_lang: 'భాష ఎంచుకోండి',
            greeting: '🙏 నమస్కారం! నేను మీ గ్రామీణ ఆరోగ్య సహాయకుడిని. డెంగ్యూ, మలేరియా, క్షయ, రక్తహీనత, మధుమేహం, టీకాలు, గర్భం గురించి అడగండి!',
            voice_tip: '🎤 Voice input — Telugu లో మాట్లాడండి',
            chat_placeholder: 'ఆరోగ్య ప్రశ్న అడగండి...',
            risk_prefix: 'ప్రమాదం',
            symptoms: ['జ్వరం', 'తలనొప్పి', 'దగ్గు', 'అలసట', 'వాంతి', 'విరేచనాలు', 'దద్దుర్లు', 'కీళ్ళ నొప్పి', 'ఛాతీ నొప్పి', 'బలహీనత', 'చేత పాలిపోవు', 'శ్వాస తీసుకోవడం కష్టంగా'],
        },
        'hi-IN': {
            speak_symptoms: 'माइक दबाएं और अपने लक्षण बताएं',
            listening: 'सुन रहा हूं... अभी बोलें',
            analyzing: 'विश्लेषण हो रहा है...',
            analyze_btn: '🔍 लक्षणों का विश्लेषण करें',
            clear_btn: 'साफ़ करें',
            result_label: 'AI विश्लेषण परिणाम',
            action_label: 'सुझाई गई कार्रवाई',
            play_audio: '🔊 ऑडियो चलाएं',
            type_here: 'लक्षण टाइप करें या बोलें...',
            select_lang: 'भाषा चुनें',
            greeting: '🙏 नमस्ते! मैं आपका ग्रामीण स्वास्थ्य सहायक हूं। डेंगू, मलेरिया, टीबी, एनीमिया, मधुमेह, टीके, गर्भावस्था के बारे में पूछें!',
            voice_tip: '🎤 Voice input — हिंदी में बोलें',
            chat_placeholder: 'स्वास्थ्य प्रश्न पूछें...',
            risk_prefix: 'जोखिम',
            symptoms: ['बुखार', 'सिरदर्द', 'खांसी', 'थकान', 'उल्टी', 'दस्त', 'चकत्ते', 'जोड़ों का दर्द', 'सीने में दर्द', 'कमज़ोरी', 'पीलापन', 'सांस लेने में तकलीफ'],
        },
        'ta-IN': {
            speak_symptoms: 'மைக்கை அழுத்தி உங்கள் அறிகுறிகளைச் சொல்லுங்கள்',
            listening: 'கேட்கிறேன்... இப்போது பேசுங்கள்',
            analyzing: 'பகுப்பாய்வு செய்கிறேன்...',
            analyze_btn: '🔍 அறிகுறிகளை பகுப்பாய்வு செய்',
            clear_btn: 'அழி',
            result_label: 'AI பகுப்பாய்வு முடிவு',
            action_label: 'பரிந்துரைக்கப்பட்ட நடவடிக்கை',
            play_audio: '🔊 ஆடியோ கேளுங்கள்',
            type_here: 'அறிகுறிகளை தட்டச்சு செய்யுங்கள்...',
            select_lang: 'மொழி தேர்வு செய்க',
            greeting: '🙏 வணக்கம்! நான் உங்கள் கிராம சுகாதார உதவியாளர். டெங்கு, மலேரியா, காசநோய், இரத்த சோகை, நீரிழிவு, தடுப்பூசிகள் பற்றி கேளுங்கள்!',
            voice_tip: '🎤 Voice input — தமிழில் பேசுங்கள்',
            chat_placeholder: 'சுகாதார கேள்வி கேளுங்கள்...',
            risk_prefix: 'ஆபத்து',
            symptoms: ['காய்ச்சல்', 'தலைவலி', 'இருமல்', 'சோர்வு', 'வாந்தி', 'வயிற்றுப்போக்கு', 'தடிப்பு', 'மூட்டு வலி', 'மார்பு வலி', 'பலவீனம்', 'வலுவிழப்பு', 'மூச்சு திணறல்'],
        },
        'kn-IN': {
            speak_symptoms: 'ಮೈಕ್ ಒತ್ತಿ ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಹೇಳಿ',
            listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ಈಗ ಮಾತನಾಡಿ',
            analyzing: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದ್ದೇನೆ...',
            analyze_btn: '🔍 ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
            clear_btn: 'ತೆರವುಗೊಳಿಸಿ',
            result_label: 'AI ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶ',
            action_label: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮ',
            play_audio: '🔊 ಆಡಿಯೋ ಕೇಳಿ',
            type_here: 'ರೋಗಲಕ್ಷಣಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ...',
            select_lang: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ',
            greeting: '🙏 ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಸಹಾಯಕ. ಡೆಂಗ್ಯೂ, ಮಲೇರಿಯಾ, ಕ್ಷಯ, ರಕ್ತಹೀನತೆ, ಮಧುಮೇಹ ಬಗ್ಗೆ ಕೇಳಿ!',
            voice_tip: '🎤 Voice input — ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ',
            chat_placeholder: 'ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ...',
            risk_prefix: 'ಅಪಾಯ',
            symptoms: ['ಜ್ವರ', 'ತಲೆನೋವು', 'ಕೆಮ್ಮು', 'ಆಯಾಸ', 'ವಾಂತಿ', 'ಭೇದಿ', 'ಚರ್ಮ ದದ್ದು', 'ಜಂಟಿ ನೋವು', 'ಎದೆ ನೋವು', 'ದೌರ್ಬಲ್ಯ', 'ಬಿಳಿಚಿ', 'ಉಸಿರಾಟ ತೊಂದರೆ'],
        },
        'ml-IN': {
            speak_symptoms: 'മൈക്ക് അമർത്തി നിങ്ങളുടെ ലക്ഷണങ്ങൾ പറയൂ',
            listening: 'കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കൂ',
            analyzing: 'വിശകലനം ചെയ്യുന്നു...',
            analyze_btn: '🔍 ലക്ഷണങ്ങൾ വിശകലനം ചെയ്യൂ',
            clear_btn: 'മായ്ക്കൂ',
            result_label: 'AI വിശകലന ഫലം',
            action_label: 'ശുപാർശ ചെയ്ത നടപടി',
            play_audio: '🔊 ഓഡിയോ കേൾക്കൂ',
            type_here: 'ലക്ഷണങ്ങൾ ടൈപ്പ് ചെയ്യൂ...',
            select_lang: 'ഭാഷ തിരഞ്ഞെടുക്കൂ',
            greeting: '🙏 നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ഗ്രാമീണ ആരോഗ്യ സഹായി. ഡെങ്കി, മലേറിയ, ക്ഷയം, രക്തക്കുറവ്, പ്രമേഹം ഇവയെ കുറിച്ച് ചോദിക്കൂ!',
            voice_tip: '🎤 Voice input — മലയാളത്തിൽ സംസാരിക്കൂ',
            chat_placeholder: 'ആരോഗ്യ ചോദ്യം ചോദിക്കൂ...',
            risk_prefix: 'അപകടം',
            symptoms: ['പനി', 'തലവേദന', 'ചുമ', 'ക്ഷീണം', 'ഛർദ്ദി', 'വയറിളക്കം', 'ചൊറിച്ചിൽ', 'സന്ധിവേദന', 'നെഞ്ചുവേദന', 'ബലഹീനത', 'വിളർച്ച', 'ശ്വാസ തടസ്സം'],
        },
        'mr-IN': {
            speak_symptoms: 'मायक्रोफोन दाबा आणि लक्षणे सांगा',
            listening: 'ऐकत आहे... आता बोला',
            analyzing: 'विश्लेषण करत आहे...',
            analyze_btn: '🔍 लक्षणे विश्लेषण करा',
            clear_btn: 'साफ करा',
            result_label: 'AI विश्लेषण निकाल',
            action_label: 'सुचवलेली कारवाई',
            play_audio: '🔊 ऑडिओ ऐका',
            type_here: 'लक्षणे टाइप करा किंवा बोला...',
            select_lang: 'भाषा निवडा',
            greeting: '🙏 नमस्कार! मी तुमचा ग्रामीण आरोग्य सहाय्यक आहे. डेंगू, मलेरिया, क्षयरोग, रक्तक्षय, मधुमेह यांबद्दल विचारा!',
            voice_tip: '🎤 Voice input — मराठीत बोला',
            chat_placeholder: 'आरोग्य प्रश्न विचारा...',
            risk_prefix: 'धोका',
            symptoms: ['ताप', 'डोकेदुखी', 'खोकला', 'थकवा', 'उलटी', 'जुलाब', 'पुरळ', 'सांधेदुखी', 'छातीत दुखणे', 'अशक्तपणा', 'फिकटपणा', 'श्वासोच्छ्वासास त्रास'],
        },
        'bn-IN': {
            speak_symptoms: 'মাইক চাপুন এবং আপনার লক্ষণ বলুন',
            listening: 'শুনছি... এখন বলুন',
            analyzing: 'বিশ্লেষণ করছি...',
            analyze_btn: '🔍 লক্ষণ বিশ্লেষণ করুন',
            clear_btn: 'পরিষ্কার করুন',
            result_label: 'AI বিশ্লেষণ ফলাফল',
            action_label: 'প্রস্তাবিত পদক্ষেপ',
            play_audio: '🔊 অডিও শুনুন',
            type_here: 'লক্ষণ টাইপ করুন বা বলুন...',
            select_lang: 'ভাষা নির্বাচন করুন',
            greeting: '🙏 নমস্কার! আমি আপনার গ্রামীণ স্বাস্থ্য সহায়ক। ডেঙ্গু, ম্যালেরিয়া, যক্ষ্মা, রক্তাল্পতা, ডায়াবেটিস সম্পর্কে জিজ্ঞেস করুন!',
            voice_tip: '🎤 Voice input — বাংলায় বলুন',
            chat_placeholder: 'স্বাস্থ্য প্রশ্ন জিজ্ঞেস করুন...',
            risk_prefix: 'ঝুঁকি',
            symptoms: ['জ্বর', 'মাথাব্যথা', 'কাশি', 'ক্লান্তি', 'বমি', 'ডায়রিয়া', 'ফুসকুড়ি', 'জয়েন্ট ব্যথা', 'বুকে ব্যথা', 'দুর্বলতা', 'ফ্যাকাশে', 'শ্বাসকষ্ট'],
        },
    };

    // Triage result translations (severity labels)
    const SEVERITY = {
        'en-IN': { critical: 'CRITICAL', medium: 'MODERATE', low: 'LOW RISK' },
        'te-IN': { critical: 'అత్యవసరం', medium: 'మధ్యస్థ', low: 'తక్కువ ప్రమాదం' },
        'hi-IN': { critical: 'अत्यावश्यक', medium: 'मध्यम', low: 'कम जोखिम' },
        'ta-IN': { critical: 'அவசரநிலை', medium: 'மிதமான', low: 'குறைந்த ஆபத்து' },
        'kn-IN': { critical: 'ತುರ್ತು', medium: 'ಮಧ್ಯಮ', low: 'ಕಡಿಮೆ ಅಪಾಯ' },
        'ml-IN': { critical: 'അടിയന്തര', medium: 'മിതമായ', low: 'കുറഞ്ഞ അപകടം' },
        'mr-IN': { critical: 'तातडी', medium: 'मध्यम', low: 'कमी धोका' },
        'bn-IN': { critical: 'জরুরী', medium: 'মাঝারি', low: 'কম ঝুঁকি' },
    };

    // Health education multilingual responses (key → { a_lang })
    const EDU_RESP = {
        'dengue': {
            'en-IN': '🦟 Dengue is spread by Aedes mosquitoes. Symptoms: high fever, rash, joint pain. Treatment: Rest, ORS fluids, Paracetamol. Go to PHC if bleeding or very high fever.',
            'te-IN': '🦟 డెంగ్యూ ఏడీస్ దోమలు వ్యాప్తి చేస్తాయి. లక్షణాలు: అధిక జ్వరం, దద్దుర్లు, కీళ్ళ నొప్పి. చికిత్స: విశ్రాంతి, ORS ద్రవాలు, పారాసెటమాల్. రక్తస్రావం ఉంటే PHC కి వెళ్ళండి.',
            'hi-IN': '🦟 डेंगू एडीज मच्छर से फैलता है। लक्षण: तेज बुखार, दाने, जोड़ों का दर्द। इलाज: आराम, ORS पियें, पैरासेटामोल। खून बहने पर PHC जाएं।',
            'ta-IN': '🦟 டெங்கு ஏடிஸ் கொசுவால் பரவுகிறது. அறிகுறிகள்: அதிக காய்ச்சல், தடிப்பு, மூட்டு வலி. சிகிச்சை: ஓய்வு, ORS திரவங்கள், பாராசிட்டமால். PHC செல்லுங்கள்.',
            'kn-IN': '🦟 ಡೆಂಗ್ಯೂ ಏಡಿಸ್ ಸೊಳ್ಳೆಗಳಿಂದ ಹರಡುತ್ತದೆ. ಲಕ್ಷಣಗಳು: ತೀವ್ರ ಜ್ವರ, ದದ್ದು, ಜಂಟಿ ನೋವು. ಚಿಕಿತ್ಸೆ: ವಿಶ್ರಾಂತಿ, ORS ದ್ರವಗಳು, ಪ್ಯಾರಸೆಟಮಾಲ್.',
            'ml-IN': '🦟 ഡെങ്കി ഏഡിസ് കൊതുകുകൾ പ്രചരിപ്പിക്കുന്നു. ലക്ഷണങ്ങൾ: ഉയർന്ന പനി, ചൊറിച്ചിൽ, സന്ധിവേദന. ചികിത്സ: വിശ്രമം, ORS ദ്രാവകങ്ങൾ, പാരസെറ്റമോൾ.',
            'mr-IN': '🦟 डेंगू एडीज डासांद्वारे पसरतो. लक्षणे: तेज ताप, पुरळ, सांधेदुखी. उपचार: आराम, ORS द्रव, पॅरासिटामोल.',
            'bn-IN': '🦟 ডেঙ্গু এডিস মশা দ্বারা ছড়ায়। লক্ষণ: উচ্চ জ্বর, ফুসকুড়ি, জয়েন্ট ব্যথা। চিকিৎসা: বিশ্রাম, ORS পানীয়, প্যারাসিটামল।',
        },
        'malaria': {
            'en-IN': '🦟 Malaria is caused by Plasmodium parasites via mosquito bites. Symptoms: fever with chills, sweating. Prevention: sleep under mosquito nets. Get blood smear test if fever persists.',
            'te-IN': '🦟 మలేరియా దోమ కాటు ద్వారా ప్లాస్మోడియం పరాన్నజీవుల వల్ల వస్తుంది. లక్షణాలు: చలి వణుకుతో జ్వరం, చెమట. నివారణ: దోమ వలల కింద నిద్రపోండి.',
            'hi-IN': '🦟 मलेरिया मच्छर के काटने से होता है। लक्षण: कंपकंपी के साथ बुखार, पसीना। बचाव: मच्छरदानी में सोएं। बुखार जारी रहने पर रक्त परीक्षण करवाएं।',
            'ta-IN': '🦟 மலேரியா கொசு கடியால் வருகிறது. அறிகுறிகள்: நடுங்கல் உடன் காய்ச்சல். தடுப்பு: கொசு வலையில் தூங்கவும்.',
            'kn-IN': '🦟 ಮಲೇರಿಯಾ ಸೊಳ್ಳೆ ಕಡಿತದಿಂದ ಬರುತ್ತದೆ. ಲಕ್ಷಣಗಳು: ನಡುಕ ಜ್ವರ. ತಡೆಗಟ್ಟುವಿಕೆ: ಸೊಳ್ಳೆ ಪರದೆಯಡಿ ಮಲಗಿ.',
            'ml-IN': '🦟 മലേറിയ കൊതുക് കടിയിൽ നിന്ന് വരുന്നു. ലക്ഷണങ്ങൾ: വിറകൊൾ ഉള്ള പനി. പ്രതിരോധ: കൊതുകിൽ ഉള്ള കീടനാശക വലയ്ക്ക് കീഴിൽ ഉറങ്ങൂ.',
            'mr-IN': '🦟 मलेरिया डासाच्या चाव्यामुळे होतो. लक्षणे: थंडी कापरे बुखार. प्रतिबंध: डासाच्या जाळ्याखाली झोपा।',
            'bn-IN': '🦟 ম্যালেরিয়া মশার কামড়ে হয়। লক্ষণ: কাঁপুনি সহ জ্বর। প্রতিরোধ: মশারির নিচে ঘুমান।',
        },
        'anemia': {
            'en-IN': '🩸 Anemia means low hemoglobin. Causes: poor nutrition, blood loss. Symptoms: fatigue, pale skin, dizziness. Treatment: iron-rich foods (leafy greens, dal), iron tablets from PHC.',
            'te-IN': '🩸 రక్తహీనత అంటే హిమోగ్లోబిన్ తక్కువగా ఉండటం. కారణాలు: తక్కువ పోషణ. లక్షణాలు: అలసట, తెల్లని చర్మం. చికిత్స: ఆకు కూరలు, పప్పులు, PHC లో ఇనుప మాత్రలు.',
            'hi-IN': '🩸 एनीमिया यानी खून की कमी। कारण: कुपोषण। लक्षण: थकान, चक्कर। उपचार: हरी सब्जियां, दाल खाएं और PHC से आयरन की गोलियां लें।',
            'ta-IN': '🩸 இரத்த சோகை என்பது ஹீமோகுளோபின் குறைவாக இருப்பது. சிகிச்சை: கீரை, பருப்பு சாப்பிடுங்கள், PHC இல் இரும்பு மாத்திரை பெறுங்கள்.',
            'kn-IN': '🩸 ರಕ್ತಹೀನತೆ ಎಂದರೆ ಹಿಮೋಗ್ಲೋಬಿನ್ ಕಡಿಮೆ. ಚಿಕಿತ್ಸೆ: ಹಸಿರು ಎಲೆ ತರಕಾರಿ, ಬೇಳೆ, PHC ನಲ್ಲಿ ಕಬ್ಬಿಣದ ಮಾತ್ರೆ.',
            'ml-IN': '🩸 രക്തക്കുറവ് എന്നത് ഹിമോഗ്ലോബിൻ കുറഞ്ഞ അവസ്ഥ. ചികിത്സ: ഇലവർഗ്ഗ പച്ചക്കറി, ദാൽ, PHC ൽ നിന്ന് ഇരുമ്പ് ഗുളിക.',
            'mr-IN': '🩸 अनीमिया म्हणजे रक्तातील हिमोग्लोबिन कमी होणे. उपचार: हिरव्या भाज्या, डाळ खा, PHC मधून लोहाच्या गोळ्या घ्या।',
            'bn-IN': '🩸 রক্তাল্পতা মানে হিমোগ্লোবিন কম। চিকিৎসা: পালং শাক, ডাল খান, PHC থেকে আয়রন ট্যাবলেট নিন।',
        },
        'tb': {
            'en-IN': '🫁 TB (Tuberculosis) spreads through air. Symptoms: cough > 2 weeks, blood in sputum, night sweats, weight loss. FREE test & treatment at PHC. TB is 100% curable!',
            'te-IN': '🫁 క్షయ రోగం గాలి ద్వారా వ్యాప్తి చెందుతుంది. లక్షణాలు: 2 వారాలకు మించి దగ్గు, రాత్రి చెమట. PHC లో ఉచిత పరీక్ష మరియు చికిత్స. క్షయ 100% నయమవుతుంది!',
            'hi-IN': '🫁 TB हवा से फैलता है। लक्षण: 2 हफ्ते से ज्यादा खांसी, रात को पसीना। PHC में मुफ्त जांच और इलाज। TB पूरी तरह ठीक हो सकता है!',
            'ta-IN': '🫁 TB காற்றில் பரவுகிறது. அறிகுறிகள்: 2 வாரங்களுக்கு மேல் இருமல்.PHC இல் இலவச சோதனை. TB 100% குணமாகும்!',
            'kn-IN': '🫁 TB ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ. ಲಕ್ಷಣ: 2 ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೆಮ್ಮು. PHC ನಲ್ಲಿ ಉಚಿತ ಪರೀಕ್ಷೆ. TB 100% ಗುಣವಾಗುತ್ತದೆ!',
            'ml-IN': '🫁 TB വായുവിലൂടെ പകരുന്നു. ലക്ഷണം: 2 ആഴ്ചയിൽ കൂടുതൽ ചുമ. PHC ൽ സൗജന്യ പരിശോധന. TB 100% ഭേദമാകും!',
            'mr-IN': '🫁 TB हवेतून पसरतो. लक्षण: 2 आठवड्यांपेक्षा जास्त खोकला. PHC मध्ये मोफत तपासणी. TB 100% बरा होतो!',
            'bn-IN': '🫁 TB বাতাসে ছড়ায়। লক্ষণ: ২ সপ্তাহের বেশি কাশি। PHC তে বিনামূল্যে পরীক্ষা। TB ১০০% নিরাময়যোগ্য!',
        },
    };

    // Default fallback for unknown questions
    const DEFAULT_RESP = {
        'en-IN': '🏥 For this health question, please visit your nearest PHC or call your ASHA worker. For emergencies call 108.',
        'te-IN': '🏥 ఈ ఆరోగ్య ప్రశ్నకు దయచేసి మీ సమీప PHC కి వెళ్ళండి లేదా ASHA వర్కర్ ను పిలవండి. అత్యవసరానికి 108 కి కాల్ చేయండి.',
        'hi-IN': '🏥 इस स्वास्थ्य प्रश्न के लिए निकटतम PHC जाएं या ASHA worker को बुलाएं। आपातकाल में 108 पर कॉल करें।',
        'ta-IN': '🏥 இந்த ஆரோக்கிய கேள்விக்கு அருகிலுள்ள PHC செல்லுங்கள் அல்லது ASHA தொழிலாளரை அழைக்கவும். அவசரகாலத்தில் 108 அழைக்கவும்.',
        'kn-IN': '🏥 ಈ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗೆ ಹತ್ತಿರದ PHC ಗೆ ಹೋಗಿ ಅಥವಾ ASHA ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಕರೆಯಿರಿ. ತುರ್ತಿಗೆ 108 ಕರೆ ಮಾಡಿ.',
        'ml-IN': '🏥 ഈ ആരോഗ്യ ചോദ്യത്തിന് അടുത്തുള്ള PHC ൽ പോകൂ അല്ലെങ്കിൽ ASHA പ്രവർത്തകരെ വിളിക്കൂ. അടിയന്തരകാര്യങ്ങൾക്ക് 108 വിളിക്കൂ.',
        'mr-IN': '🏥 या आरोग्य प्रश्नासाठी जवळच्या PHC ला जा किंवा ASHA वर्करला बोलवा. आणीबाणीसाठी 108 वर कॉल करा.',
        'bn-IN': '🏥 এই স্বাস্থ্য প্রশ্নের জন্য নিকটস্থ PHC তে যান বা ASHA কর্মীকে ডাকুন। জরুরি অবস্থায় 108 কল করুন।',
    };

    let current = localStorage.getItem(KEY) || 'te-IN'; // Default Telugu for AP

    const set = (code) => {
        current = code;
        localStorage.setItem(KEY, code);
    };

    const get = () => current;
    const getAll = () => LANGUAGES;
    const t = (key) => (UI[current] || UI['en-IN'])[key] || (UI['en-IN'])[key] || key;
    const severity = (level) => (SEVERITY[current] || SEVERITY['en-IN'])[level] || level;
    const eduResp = (topic) => {
        const key = topic.toLowerCase().replace(/[^a-z]/g, '');
        const r = EDU_RESP[key] || EDU_RESP[Object.keys(EDU_RESP).find(k => key.includes(k))];
        if (r) return r[current] || r['en-IN'];
        return null; // null = fall back to English from Education module
    };
    // Look up by exact disease id (returned by Education.respond)
    const eduRespById = (id) => {
        if (!id || id === 'unknown') return null;
        const r = EDU_RESP[id];
        if (r) return r[current] || r['en-IN'];
        return null;
    };
    const chips = () => t('symptoms');

    // Build the language selector HTML for embedding in pages
    const selectorHTML = (id = 'lang-select') => `
    <div class="lang-selector-wrap" id="${id}-wrap">
      <span class="lang-selector-icon">🌐</span>
      <select class="form-control lang-selector" id="${id}" onchange="LangManager.set(this.value); window.location.reload();"
              style="min-height:36px;font-size:0.85rem;width:auto;min-width:150px;">
        ${LANGUAGES.map(l => `
          <option value="${l.code}" ${current === l.code ? 'selected' : ''}>
            ${l.flag} ${l.native} (${l.name})
          </option>`).join('')}
      </select>
    </div>`;

    return { set, get, getAll, t, severity, eduResp, eduRespById, chips, selectorHTML, LANGUAGES };
})();
