/**
 * triage.js — Rule-based symptom triage engine
 */
const Triage = (() => {
    const symptomMap = {
        // Critical
        'chest pain': { score: 90, disease: 'Cardiac event or severe condition', next: 'Go to emergency immediately. Call 108.' },
        'difficulty breathing': { score: 85, disease: 'Respiratory distress', next: 'Seek emergency care. Call 108.' },
        'unconscious': { score: 95, disease: 'Emergency — loss of consciousness', next: 'Call 108 immediately.' },
        'severe bleeding': { score: 90, disease: 'Hemorrhage', next: 'Apply pressure. Call 108 immediately.' },
        'convulsion': { score: 88, disease: 'Seizure or febrile convulsion', next: 'Keep safe. Call 108 immediately.' },
        'stroke': { score: 92, disease: 'Possible stroke', next: 'Call 108. Do not give water or food.' },
        'high fever': { score: 70, disease: 'Possible dengue / malaria / typhoid', next: 'Visit PHC within 24 hours. Get blood test.' },
        'breathless': { score: 80, disease: 'Respiratory or cardiac concern', next: 'Visit PHC immediately.' },
        // Medium
        'fever': { score: 50, disease: 'Possible dengue, malaria, typhoid, or viral', next: 'Take paracetamol. Visit PHC if fever > 3 days.' },
        'cough': { score: 40, disease: 'Respiratory infection / TB risk', next: 'If cough > 2 weeks, get TB test at PHC.' },
        'headache': { score: 35, disease: 'Tension headache or viral', next: 'Rest and hydrate. Paracetamol if needed.' },
        'vomiting': { score: 45, disease: 'Gastroenteritis or food poisoning', next: 'Drink ORS. Visit PHC if no improvement in 24h.' },
        'diarrhea': { score: 50, disease: 'Possible cholera, food poisoning', next: 'Drink ORS immediately. Avoid unboiled water.' },
        'rash': { score: 55, disease: 'Possible dengue or allergic reaction', next: 'Visit PHC for examination. Avoid scratching.' },
        'joint pain': { score: 45, disease: 'Possible chikungunya or dengue', next: 'Rest. Pain relief. Visit PHC if worsening.' },
        'pale': { score: 50, disease: 'Possible anemia', next: 'Get hemoglobin test at PHC. Take iron-rich food.' },
        'fatigue': { score: 40, disease: 'Anemia or general weakness', next: 'Eat iron-rich food. Rest. Consider blood test.' },
        'weakness': { score: 40, disease: 'Possible malnutrition or illness', next: 'Eat balanced diet. Visit PHC if persists > 1 week.' },
        'anemia': { score: 55, disease: 'Anemia confirmed risk', next: 'Take iron tablets. Eat leafy greens. Regular checkup.' },
        // Low
        'cold': { score: 20, disease: 'Common cold', next: 'Rest and drink fluids. No antibiotics needed.' },
        'body ache': { score: 25, disease: 'Viral fever or overexertion', next: 'Rest. Warm water. Paracetamol if needed.' },
        'eye pain': { score: 30, disease: 'Conjunctivitis or eye strain', next: 'Avoid touching eyes. Visit PHC if severe.' },
        'stomach ache': { score: 35, disease: 'Acidity or digestive issue', next: 'Eat light food. Take antacid. Visit PHC if sharp pain.' },
        'back pain': { score: 25, disease: 'Muscle strain', next: 'Rest. Warm compress. Visit PHC if > 1 week.' },
        'skin': { score: 20, disease: 'Possible skin infection', next: 'Keep area clean. Visit PHC for ointment.' },
    };

    const analyze = (text) => {
        const lower = text.toLowerCase();
        let maxScore = 0;
        let matchedDiseases = [];
        let actions = [];

        for (const [symptom, data] of Object.entries(symptomMap)) {
            if (lower.includes(symptom)) {
                if (data.score > maxScore) maxScore = data.score;
                matchedDiseases.push(data.disease);
                actions.push(data.next);
            }
        }

        if (maxScore === 0) {
            // Generic
            return { severity: 'low', score: 10, diseases: ['General discomfort'], action: 'Monitor symptoms. Rest and drink water. Visit PHC if symptoms worsen or persist beyond 3 days.' };
        }

        const severity = maxScore >= 80 ? 'critical' : maxScore >= 45 ? 'medium' : 'low';
        const unique = arr => [...new Set(arr)];
        return {
            severity,
            score: maxScore,
            diseases: unique(matchedDiseases).slice(0, 3),
            action: unique(actions)[0] || 'Visit your nearest PHC.',
        };
    };

    const getSeverityLabel = (s) => ({ critical: 'CRITICAL', medium: 'MODERATE', low: 'LOW' }[s] || 'LOW');
    const getSeverityEmoji = (s) => ({ critical: '🚨', medium: '⚠️', low: '✅' }[s] || '✅');
    const getSeverityColor = (s) => ({ critical: '#e74c3c', medium: '#f39c12', low: '#27ae60' }[s] || '#27ae60');

    return { analyze, getSeverityLabel, getSeverityEmoji, getSeverityColor };
})();
