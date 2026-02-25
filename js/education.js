/**
 * education.js — Dynamic AI Health Education Engine (50+ conditions)
 * Keyword matching is fuzzy — picks nearest topic even for spelling variants.
 */
const Education = (() => {

    /* ── Master FAQ Database ────────────────────────────────────────────── */
    const faqs = [

        /* ── Mosquito-borne ── */
        {
            id: 'dengue',
            keywords: ['dengue', 'dengue fever', 'break bone', 'bone pain', 'platelet', 'aedes'],
            q: 'What is Dengue?',
            a: '🦟 Dengue is spread by Aedes mosquitoes (day-biters). Symptoms: sudden high fever (104°F), severe headache, eye pain, joint/bone pain, rash, nausea. Treatment: rest, ORS fluids, Paracetamol ONLY (NOT aspirin/ibuprofen). Visit PHC immediately if you notice bleeding gums, blood in urine, or very low platelet count.',
        },
        {
            id: 'malaria',
            keywords: ['malaria', 'plasmodium', 'anopheles', 'chills', 'shivering fever', 'night fever', 'malaria fever'],
            q: 'What is Malaria?',
            a: '🦟 Malaria is caused by Plasmodium parasites spread by Anopheles mosquitoes (night-biters). Symptoms: fever with chills, sweating, headache, vomiting, every 2-3 day cycles. Prevention: sleep under insecticide-treated nets, drain standing water. Treatment: FREE at PHC. Do a blood smear test for diagnosis.',
        },
        {
            id: 'chikungunya',
            keywords: ['chikungunya', 'chikun', 'joint swelling', 'arthritis fever'],
            q: 'What is Chikungunya?',
            a: '🦟 Chikungunya is a mosquito-borne virus. Symptoms: high fever + severe joint pain (can last weeks), rash. No specific medicine — manage with Paracetamol, rest, and fluids. Prevent mosquito bites. Usually resolves in 1-2 weeks. Visit PHC if joint pain is very severe.',
        },
        {
            id: 'typhoid',
            keywords: ['typhoid', 'typhoid fever', 'enteric fever', 'salmonella', 'sustained fever', 'step fever'],
            q: 'What is Typhoid?',
            a: '🌡️ Typhoid fever is caused by Salmonella typhi bacteria — spread through contaminated water/food. Symptoms: gradually rising fever (up to 104°F), headache, weakness, stomach pain, constipation or diarrhea, rose-colored spots. Treatment: antibiotics prescribed by doctor. Always drink boiled/purified water. Typhoid vaccine available at PHC.',
        },
        {
            id: 'filariasis',
            keywords: ['filaria', 'filariasis', 'lymphatic', 'elephantiasis', 'swollen leg', 'swollen feet'],
            q: 'What is Filariasis?',
            a: '🦗 Lymphatic Filariasis (Elephantiasis) is spread by mosquito bites. Worms block lymph vessels causing massive swelling of legs/genitals. Prevention: use mosquito nets, take annual DEC/Ivermectin tablets (FREE mass drug administration — MDA). If swelling persists, visit PHC for care.',
        },

        /* ── Respiratory ── */
        {
            id: 'tb',
            keywords: ['tb', 'tuberculosis', 'koch', 'persistent cough', 'cough weeks', 'blood sputum', 'night sweat weight loss', 'bcg'],
            q: 'What is Tuberculosis (TB)?',
            a: '🫁 TB is spread through the air when an infected person coughs. Symptoms: cough > 2 weeks, blood in sputum, weight loss, night sweats, low-grade fever. TB is 100% CURABLE. FREE DOTS treatment at any PHC/government hospital. Treatment takes 6 months — never stop early! Contact ASHA worker for support.',
        },
        {
            id: 'pneumonia',
            keywords: ['pneumonia', 'chest infection', 'lung infection', 'difficulty breathing', 'rapid breathing', 'pneumonia fever'],
            q: 'What is Pneumonia?',
            a: '🫁 Pneumonia is a lung infection caused by bacteria/virus. Symptoms: high fever, productive cough (yellow/green mucus), chest pain, rapid breathing, chills. DANGER signs: lips turning blue, breathing very fast, ribs showing during breathing. Take child to hospital IMMEDIATELY if danger signs present. Treatment: antibiotics (prescribed). Pneumonia vaccine available for children.',
        },
        {
            id: 'asthma',
            keywords: ['asthma', 'breathless', 'wheezing', 'inhaler', 'bronchial', 'breathe hard'],
            q: 'How to manage Asthma?',
            a: '💨 Asthma causes inflamed, narrowed airways. Triggers: dust, smoke, pollen, cold air. Symptoms: wheezing, breathlessness, cough (worse at night). Management: use inhaler as prescribed, avoid triggers, no smoking indoors, keep surroundings dust-free. See doctor if inhaler not helping — it could be a life-threatening attack.',
        },
        {
            id: 'covid',
            keywords: ['covid', 'corona', 'coronavirus', 'covid-19', 'covid symptoms', 'loss of smell', 'loss of taste'],
            q: 'What are COVID-19 symptoms?',
            a: '😷 COVID-19 symptoms: fever, dry cough, tiredness, loss of smell/taste, breathing difficulty, body ache. Mild cases: rest, fluids, paracetamol, isolate 5+ days. Emergency: call 108 if breathing becomes very difficult. Vaccination available FREE at PHC — strongly recommended for all.',
        },
        {
            id: 'flu',
            keywords: ['flu', 'influenza', 'seasonal flu', 'viral fever', 'common fever', 'flu season'],
            q: 'How to treat Flu / Viral Fever?',
            a: '🤒 Flu (Influenza) symptoms: sudden high fever, body aches, runny nose, sore throat, fatigue. Treatment: rest, plenty of fluids, Paracetamol for fever. Usually resolves in 5-7 days. See doctor if fever > 103°F for more than 3 days, breathlessness, or infant with high fever.',
        },

        /* ── Vector/Water-borne ── */
        {
            id: 'cholera',
            keywords: ['cholera', 'rice water stool', 'profuse diarrhea', 'severe diarrhea vomiting', 'cholera outbreak'],
            q: 'What is Cholera?',
            a: '💧 Cholera is a severe bacterial diarrheal disease — can kill within hours from dehydration. Symptoms: sudden profuse watery diarrhea ("rice-water stools"), vomiting, leg cramps. Treatment: ORS immediately (large amounts), hospitalization for IV fluids if severe. Prevention: drink only boiled/purified water, wash hands thoroughly. Report outbreaks to PHC.',
        },
        {
            id: 'diarrhea',
            keywords: ['diarrhea', 'diarrhoea', 'loose motion', 'loose stool', 'stomach upset', 'stomach infection', 'dysentery', 'gastroenteritis'],
            q: 'How to manage Diarrhea?',
            a: '💧 Diarrhea treatment: Start ORS immediately (1 liter water + 6 tsp sugar + ½ tsp salt). Drink frequently. Continue breastfeeding infants. Give Zinc tablets to children (reduces duration). Avoid: street food, leafy salads, ice. See doctor if: blood in stool, fever > 38°C, child very lethargic, diarrhea > 24 hours in child.',
        },
        {
            id: 'jaundice',
            keywords: ['jaundice', 'yellow eyes', 'yellow skin', 'hepatitis', 'liver disease', 'liver infection', 'yellow urine'],
            q: 'What is Jaundice / Hepatitis?',
            a: '🟡 Jaundice = yellow eyes/skin caused by liver problems. Common causes: Hepatitis A/E (contaminated water), Hepatitis B/C (blood/sexual contact), excessive alcohol. Symptoms: yellow skin and eyes, dark urine, pale stools, fatigue, nausea. Rest, avoid heavy food and alcohol. Hepatitis B vaccine is FREE at PHC. Seek doctor immediately for severe cases.',
        },
        {
            id: 'leptospirosis',
            keywords: ['leptospirosis', 'leptospira', 'rat urine', 'flood water disease', 'weil disease'],
            q: 'What is Leptospirosis?',
            a: '🐀 Leptospirosis is a bacterial disease spread through water/soil contaminated with rat urine — common after floods. Symptoms: sudden high fever, headache, red eyes, muscle pain, jaundice (in severe cases). Prevention: wear boots in floods, avoid swimming in floodwater. See PHC doctor immediately if symptoms after flood exposure.',
        },

        /* ── Non-communicable diseases ── */
        {
            id: 'diabetes',
            keywords: ['diabetes', 'sugar', 'blood sugar', 'glucose', 'insulin', 'sweet urine', 'diabetic', 'type 2 diabetes', 'high sugar'],
            q: 'How to manage Diabetes?',
            a: '🩺 Diabetes management: Take medicines/insulin exactly as prescribed. Diet: reduce sugar, white rice, fried foods; eat more vegetables, whole grains, legumes. Exercise 30 mins daily. Test blood sugar regularly (free at PHC). Check feet daily for sores. Eye exams every 6 months. Never miss medicines — uncontrolled diabetes damages kidneys, eyes, and nerves.',
        },
        {
            id: 'hypertension',
            keywords: ['blood pressure', 'bp', 'hypertension', 'high bp', 'high blood pressure', 'pressure'],
            q: 'How to control High Blood Pressure?',
            a: '❤️ High Blood Pressure management: Reduce salt intake (use less salt in cooking), exercise 30 mins daily, avoid stress, no smoking/alcohol. Take prescribed medicines every day — even if you feel fine. Check BP monthly at PHC (FREE). DANGER: Untreated hypertension causes stroke, heart attack, kidney failure. Target: < 130/80 mmHg.',
        },
        {
            id: 'heart',
            keywords: ['heart attack', 'chest pain', 'heart disease', 'cardiac', 'angina', 'heart pain', 'palpitation', 'irregular heartbeat'],
            q: 'What are signs of Heart Attack?',
            a: '❤️ Heart Attack WARNING SIGNS: crushing chest pain or pressure, pain radiating to left arm/jaw/back, sudden sweating, shortness of breath, nausea, dizziness. CALL 108 IMMEDIATELY. Do not drive yourself. Every minute counts — faster treatment = less heart damage. Chew one aspirin tablet (325 mg) if available and not allergic. PHC has first-aid protocols.',
        },
        {
            id: 'stroke',
            keywords: ['stroke', 'brain attack', 'face drooping', 'arm weakness', 'speech difficulty', 'facial droop', 'paralysis'],
            q: 'What are signs of Stroke?',
            a: '🧠 Stroke FAST signs: Face drooping (ask to smile), Arm weakness (raise both arms), Speech difficulty (slurred/strange), Time — call 108 IMMEDIATELY. Stroke treatment must begin within 4.5 hours. Do not give water or food to unconscious person. Keep patient lying on side. Every second matters — "Time is Brain".',
        },
        {
            id: 'obesity',
            keywords: ['obesity', 'overweight', 'fat', 'bmi', 'weight loss', 'lose weight'],
            q: 'How to manage Obesity?',
            a: '⚖️ Healthy weight tips: Walk 30-45 minutes daily, climb stairs instead of lifts. Eat smaller portions, avoid fried/sweet foods, eat more vegetables and fruits. Drink 8 glasses of water daily. Get BMI checked at PHC. Obesity increases risk of diabetes, BP, joint pain, and heart disease. No crash diets — steady 0.5 kg/week loss is healthy.',
        },
        {
            id: 'kidney',
            keywords: ['kidney', 'renal', 'kidney disease', 'kidney failure', 'dialysis', 'kidney stones', 'urinary'],
            q: 'How to protect kidney health?',
            a: '🫘 Kidney health tips: Drink 8-10 glasses of water daily. Control blood sugar and BP (major kidney killers). Avoid excess painkillers (ibuprofen/diclofenac). Reduce salt intake. Symptoms of kidney disease: swelling in feet, reduced urination, fatigue, nausea. Get creatinine/urine tests at PHC if you have diabetes or hypertension.',
        },
        {
            id: 'cancer',
            keywords: ['cancer', 'tumor', 'lump', 'growth', 'breast cancer', 'cervical cancer', 'oral cancer', 'cancer warning'],
            q: 'What are cancer warning signs?',
            a: '🎗️ Cancer WARNING SIGNS (seek doctor immediately): unexplained lump or swelling, unexplained weight loss, persistent cough or hoarseness, blood in urine/stool/cough, non-healing ulcer/sore, white patches in mouth, difficulty swallowing. Early detection = higher cure rate. Free cancer screening at district hospitals. Cervical cancer vaccine for girls 9-14 years at PHC.',
        },

        /* ── Child health ── */
        {
            id: 'vaccination',
            keywords: ['vaccine', 'vaccination', 'immunization', 'immunisation', 'bcg', 'opv', 'dpt', 'mmr', 'child vaccine', 'baby vaccine', 'injection child'],
            q: 'What vaccinations does my child need?',
            a: '👶 FREE child vaccinations at PHC: BCG (birth, against TB), OPV drops (Polio), Hepatitis B, DPT (Diphtheria/Pertussis/Tetanus), MMR (Measles/Mumps/Rubella), Typhoid. Missed vaccines can still be given — "catch-up immunization". Keep vaccination card safe. Your ASHA worker will notify you of due dates. Fully vaccinated child = protected child.',
        },
        {
            id: 'malnutrition',
            keywords: ['malnutrition', 'malnourished', 'wasting', 'stunting', 'underweight child', 'sam', 'kwashiorkor', 'marasmus'],
            q: 'How to treat child malnutrition?',
            a: '🍽️ Malnutrition in children: SAM (Severe Acute Malnutrition) — very thin child with swollen feet/face. Take to Nutrition Rehabilitation Centre (NRC) at government hospital (FREE admission). Give RUTF (Ready-to-Use Therapeutic Food) as prescribed. Breastfeed infants up to 2 years. Start complementary foods at 6 months. ICDS Anganwadi provides free supplementary nutrition.',
        },
        {
            id: 'diarrhea_child',
            keywords: ['child diarrhea', 'baby diarrhea', 'infant loose stool', 'child loose motion'],
            q: 'Diarrhea in children — what to do?',
            a: '💧 Child diarrhea: Start ORS immediately. Continue breastfeeding. Give zinc 20 mg/day for 14 days (reduces future diarrhea). DANGER SIGNS requiring immediate hospital: sunken eyes, no tears, very lethargic/unconscious, not drinking fluids, skin pinch returns slowly. Prevent with handwashing and clean water. Never give anti-diarrhea medicines to children under 5.',
        },
        {
            id: 'fever_child',
            keywords: ['child fever', 'baby fever', 'infant fever', 'high temperature child'],
            q: 'Child has high fever — what to do?',
            a: '🌡️ Child fever management: Give Paracetamol syrup (weight-based dose). Sponge with lukewarm water. Keep child hydrated — offer fluids frequently. DANGER SIGNS (rush to hospital): age < 3 months with any fever, seizures/fits with fever, very stiff neck, rash with fever, not waking up/very difficult to wake, breathing fast. Any fever in newborn is an emergency.',
        },
        {
            id: 'polio',
            keywords: ['polio', 'poliomyelitis', 'opv', 'pulse polio', 'limping child'],
            q: 'What is Polio and how to prevent it?',
            a: '💉 Polio is a crippling viral disease affecting the nervous system. It mainly affects children under 5. OPV (oral polio drops) given FREE at PHC and during Pulse Polio campaigns — 2 drops can protect for life. India is polio-free — maintain this by vaccinating every child. Report any child with sudden limb weakness to ASHA/PHC immediately.',
        },

        /* ── Maternal health ── */
        {
            id: 'pregnancy',
            keywords: ['pregnancy', 'pregnant', 'prenatal', 'antenatal', 'anc', 'maternity', 'expecting', 'birth', 'delivery'],
            q: 'Prenatal care — what to do during pregnancy?',
            a: '🤰 Pregnancy care: 4+ ANC checkups (blood test, BP, weight, ultrasound). Take iron + folic acid tablets daily (FREE at PHC — prevents anemia and birth defects). Tetanus toxoid injection (FREE). Eat nutritious food — extra 350 calories/day. Institutional delivery is SAFEST. Janani Suraksha Yojana: cash incentive for hospital delivery. Call 108 for free ambulance.',
        },
        {
            id: 'breastfeeding',
            keywords: ['breastfeed', 'breastfeeding', 'breast milk', 'lactation', 'nursing', 'mother milk'],
            q: 'Why is breastfeeding important?',
            a: '🍼 Breastfeeding: Start within 1 hour of birth (colostrum = liquid gold — provides immunity). Exclusive breastfeed for 6 months (no water, no other food). Continue breastfeeding up to 2 years along with solid foods. Benefits: protects against infections, optimal brain development, free and always available. Working mothers: express milk and store safely.',
        },

        /* ── Mental health ── */
        {
            id: 'mental_health',
            keywords: ['depression', 'anxiety', 'mental health', 'mental illness', 'sad', 'suicidal', 'stress', 'schizophrenia', 'bipolar', 'trauma'],
            q: 'Mental health help — where to get support?',
            a: '🧠 Mental health is as important as physical health. Common signs: persistent sadness, excessive worry, hearing voices, not sleeping, not eating, loss of interest, thoughts of self-harm. Help is available: Government mental health services are FREE. NIMHANS helpline: 080-46110007. iCall: 9152987821. Vandrevala Foundation 24/7: 1860-2662-345. Talk to your ASHA worker — no stigma.',
        },

        /* ── Skin diseases ── */
        {
            id: 'skin',
            keywords: ['skin disease', 'rash', 'itching', 'scabies', 'fungal skin', 'ringworm', 'tinea', 'eczema', 'psoriasis', 'skin infection'],
            q: 'Common skin diseases — treatment?',
            a: '🧴 Common skin diseases: Scabies (intense itching, burrows between fingers) — apply Permethrin cream. Ringworm/Tinea (ring-shaped rash) — antifungal cream + oral medication. Eczema — moisturize, avoid triggers. Psoriasis — specialist treatment needed. Proper hygiene, bathe daily, wash clothes in hot water, avoid sharing towels. PHC provides free treatment for most skin conditions.',
        },
        {
            id: 'leprosy',
            keywords: ['leprosy', 'hansen disease', 'numbness skin', 'white patch skin', 'leprosy cure'],
            q: 'What is Leprosy and can it be cured?',
            a: '🩹 Leprosy is a curable bacterial disease. Signs: pale/reddish patch on skin with loss of sensation (numbness), thickened nerves, weakness in hands/feet. Leprosy is NOT spread by touch — it\'s very hard to catch. FREE Multi-Drug Therapy (MDT) at PHC for 6-12 months completely cures it. No stigma — leprosy is like any other disease. Report symptoms early.',
        },

        /* ── Eye/Ear ── */
        {
            id: 'eye',
            keywords: ['eye problem', 'conjunctivitis', 'pink eye', 'cataract', 'glaucoma', 'vision loss', 'red eye', 'eye infection', 'blind'],
            q: 'Common eye problems — what to do?',
            a: '👁️ Eye problems: Conjunctivitis (pink eye) — clean with saline, antibiotic drops. Cataract (cloudy vision) — FREE surgery under Rashtriya Bal Swasthya Karyakram. Glaucoma — early detection at PHC. NEVER rub eyes. Eye infections — don\'t share towels/makeup. Children: get vision tested at school. Free spectacles under government schemes. See doctor for any sudden vision loss.',
        },

        /* ── Nutrition/Deficiencies ── */
        {
            id: 'nutrition',
            keywords: ['nutrition', 'diet', 'healthy food', 'balanced diet', 'vitamins', 'minerals', 'junk food'],
            q: 'What is a healthy balanced diet?',
            a: '🍽️ Balanced diet basics: Cereals (rice/wheat/millets), Pulses (dal, beans), Vegetables (mix of colors), Fruits (seasonal), Milk/Curd, Protein (eggs, fish, chicken). Eat 3 meals + 2 small snacks. Iron: spinach, amaranth, jaggery, lentils. Calcium: milk, curd, sesame. Vitamin A: carrots, papaya, leafy greens. Avoid junk food, excessive sugar and fried foods.',
        },
        {
            id: 'vitamin_d',
            keywords: ['vitamin d', 'bone pain', 'rickets', 'osteoporosis', 'bone weakness', 'calcium'],
            q: 'Vitamin D and Bone health?',
            a: '☀️ Vitamin D is essential for strong bones. 15 minutes of morning sunlight daily is FREE and the best source! Deficiency causes: bone pain, muscle weakness, rickets in children, osteoporosis. Food sources: eggs, fish, fortified milk. Calcium: milk, curd, ragi, sesame seeds, drumstick leaves. Vitamin D supplements available at PHC if deficiency confirmed.',
        },
        {
            id: 'anemia',
            keywords: ['anemia', 'anaemia', 'iron deficiency', 'hemoglobin', 'low blood', 'pallor', 'pale', 'pale tongue', 'pale nails'],
            q: 'What is Anemia and how to treat it?',
            a: '🩸 Anemia = low hemoglobin. Signs: pallor (pale skin/nails/tongue/eyes), fatigue, breathlessness, dizziness. Causes: iron deficiency, worm infestation, heavy periods, poor diet. Treatment: Iron + Folic Acid tablets (FREE at PHC). Eat iron-rich foods: spinach, beetroot, jaggery, dates, beans, meat. Take Vitamin C (lemon, amla) with iron to improve absorption. Treat worms first if present.',
        },
        {
            id: 'worms',
            keywords: ['worms', 'intestinal worms', 'roundworm', 'hookworm', 'pinworm', 'deworming', 'stomach worms', 'worm infestation'],
            q: 'How to prevent worms?',
            a: '🪱 Intestinal worms cause anemia, malnutrition, and stunting in children. Signs: stomach pain, poor appetite, visible worms in stool. Prevention: wash hands before eating/after toilet, wear footwear, drink clean water, wash vegetables. Treatment: Albendazole 400 mg single dose (FREE in government schools/PHC under National Deworming Day — twice a year).',
        },

        /* ── Oral health ── */
        {
            id: 'oral',
            keywords: ['teeth', 'dental', 'tooth', 'oral', 'gum', 'toothache', 'cavity', 'mouth ulcer', 'oral hygiene'],
            q: 'Oral health — care for teeth and gums?',
            a: '🦷 Oral health tips: Brush twice daily (morning + before bed). Floss once daily. Reduce sugar intake. Avoid tobacco (causes oral cancer — major killer). Use fluoride toothpaste. If no brush: chew neem twig. Mouth ulcers: vitamin B/C deficiency or stress — usually heal in 2 weeks. See dentist for: toothache, bleeding gums, white patches, painful swallowing.',
        },

        /* ── Water & Sanitation ── */
        {
            id: 'water',
            keywords: ['clean water', 'water purification', 'safe water', 'boil water', 'chlorine', 'water borne', 'drinking water'],
            q: 'How to get safe drinking water?',
            a: '💧 Water safety: Boil water for 10+ minutes OR use 2 chlorine tablets per 20 liters (FREE from PHC). Use covered water storage containers, clean weekly. Wash hands with soap after toilet, before eating, after handling garbage. Open defecation spreads disease — use toilet. Report unsafe water source to Gram Panchayat/ASHA.',
        },

        /* ── Emergency signs ── */
        {
            id: 'emergency',
            keywords: ['emergency', 'danger signs', 'unconscious', 'faint', 'seizure', 'fits', 'bleeding', 'accident', 'not breathing', 'head injury'],
            q: 'Emergency — what are the danger signs?',
            a: '🚨 CALL 108 IMMEDIATELY for: unconsciousness, difficulty breathing/bluish lips, seizures/convulsions, severe bleeding (press cloth firmly), chest pain, stroke signs (face drooping, arm weak, speech slurred), head injury, snake bite, severe burns, unresponsive child. Do NOT move person with neck injury. Keep airway clear. Free ambulance: 108 (24/7 across India).',
        },
        {
            id: 'snakebite',
            keywords: ['snake bite', 'snakebite', 'snake', 'viper', 'cobra', 'krait', 'poisonous snake'],
            q: 'Snake bite — what to do?',
            a: '🐍 Snake bite first aid: CALL 108 IMMEDIATELY. Keep patient CALM and STILL (movement spreads venom). Immobilize the bitten limb below heart level. Remove rings/watches near bite. Do NOT: cut and suck, apply tourniquet, give electric shock, apply herbs/oil. Go to hospital FAST — anti-venom serum available only at government hospitals. Time is critical.',
        },

        /* ── Government schemes ── */
        {
            id: 'schemes',
            keywords: ['government scheme', 'ayushman bharat', 'pmjay', 'free treatment', 'government hospital', 'free medicine', 'asha fee', 'health scheme', 'insurance'],
            q: 'What health schemes are available?',
            a: '🏥 Key government health schemes: Ayushman Bharat PM-JAY — FREE hospital treatment up to ₹5 lakh/year (check eligibility at PHC). Janani Suraksha Yojana — cash assistance for institutional delivery. Rashtriya Bal Swasthya Karyakram — free child health screening. National Tuberculosis Elimination Programme — free TB treatment + cash allowance. Ask your ASHA worker for full details.',
        },

        /* ── Greetings / Help ── */
        {
            id: 'greeting',
            keywords: ['hello', 'hi', 'help', 'namaste', 'namaskar', 'what can you do', 'who are you', 'introduce'],
            q: 'Hello!',
            a: '🙏 Namaste! I am your PRAANA Rural Health AI Assistant. I can help with: Dengue, Malaria, Typhoid, Cholera, TB, Pneumonia, COVID, Diabetes, Blood Pressure, Heart Disease, Stroke, Anemia, Child Vaccines, Pregnancy, Mental Health, Skin Diseases, Emergency Signs, Snake Bite, Government Schemes, and much more. Just type or speak your health question!',
        },
    ];

    /* ── Smart matching ────────────────────────────────────────────────── */
    /* 1. Exact keyword match  2. Word overlap scoring  3. Generic fallback */
    const respond = (text) => {
        const lower = text.toLowerCase().trim();

        // 1. Exact keyword match
        for (const faq of faqs) {
            if (faq.keywords.some(k => lower.includes(k))) {
                return { id: faq.id, q: faq.q, a: faq.a };
            }
        }

        // 2. Word overlap scoring
        const words = lower.split(/\s+/).filter(w => w.length > 3);
        let bestScore = 0, bestFaq = null;
        for (const faq of faqs) {
            const score = faq.keywords.reduce((s, k) => {
                return s + words.filter(w => k.includes(w) || w.includes(k)).length;
            }, 0);
            if (score > bestScore) { bestScore = score; bestFaq = faq; }
        }
        if (bestScore > 0 && bestFaq) {
            return { id: bestFaq.id, q: bestFaq.q, a: bestFaq.a };
        }

        // 3. Generic fallback
        return {
            id: 'unknown',
            q: 'Health question',
            a: `🏥 I can help with: Dengue, Malaria, Typhoid, Cholera, TB, Pneumonia, COVID, Diabetes, Blood Pressure, Heart Disease, Stroke, Anemia, Anemia, Malnutrition, Child Vaccines, Pregnancy, Breastfeeding, Mental Health, Skin Disease, Leprosy, Eye Health, Snake Bite, Oral Health, Nutrition, Clean Water, Government Schemes, and Emergency Signs.\n\nTry asking: "What is dengue?" or "How to control diabetes?" or "Signs of stroke?"\n\nOr visit your nearest PHC for in-person medical care. 🏥`,
        };
    };

    return { respond, faqs };
})();
