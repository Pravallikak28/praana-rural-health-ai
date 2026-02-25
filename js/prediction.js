/**
 * prediction.js — Rule-based Disease Risk Prediction engine
 */
const Prediction = (() => {
    const rules = [
        {
            id: 'anemia',
            condition: ({ age, history, village }) =>
                history.includes('anemia') || history.includes('fatigue') ||
                ['Nandivada', 'Pedaganjam'].includes(village) ||
                (age >= 15 && age <= 45 && !history.includes('protein')),
            result: { disease: 'Anemia', level: 'high', icon: '🩸', desc: 'Low hemoglobin levels based on age, location, and history.', action: 'Get hemoglobin test at PHC. Take iron supplements and eat leafy vegetables.' },
        },
        {
            id: 'dengue',
            condition: ({ village }) => ['Pedana', 'Avanigadda', 'Bantumilli', 'Machilipatnam'].includes(village),
            result: { disease: 'Dengue Risk (Cluster)', level: 'high', icon: '🦟', desc: 'Your village is in a reported dengue active cluster.', action: 'Use mosquito repellent. Eliminate standing water. Visit PHC immediately if fever starts.' },
        },
        {
            id: 'malaria',
            condition: ({ village, history }) =>
                ['Nandivada', 'Bantumilli', 'Pedaganjam'].includes(village) || history.includes('malaria'),
            result: { disease: 'Malaria', level: 'medium', icon: '🦟', desc: 'Malaria risk based on location or previous history.', action: 'Sleep under bed net. Seek blood smear test if fever with chills.' },
        },
        {
            id: 'diabetes',
            condition: ({ age, history }) => age >= 40 || history.includes('diabetes') || history.includes('obesity'),
            result: { disease: 'Type 2 Diabetes', level: 'medium', icon: '🩺', desc: 'Age or history indicates elevated diabetes risk.', action: 'Annual blood sugar screening. Reduce sugar intake. Regular exercise.' },
        },
        {
            id: 'hypertension',
            condition: ({ age, history }) => age >= 45 || history.includes('hypertension') || history.includes('stress'),
            result: { disease: 'Hypertension', level: 'medium', icon: '❤️', desc: 'Age-related hypertension risk detected.', action: 'Check BP monthly. Reduce salt intake. Avoid smoking.' },
        },
        {
            id: 'malnutrition',
            condition: ({ age, village }) => age < 5 || ['Pedaganjam', 'Bantumilli', 'Pedana'].includes(village),
            result: { disease: 'Malnutrition Risk', level: 'high', icon: '🍽️', desc: 'Location or age indicates risk of malnutrition.', action: 'Enroll in Anganwadi program. Take government-provided nutrition supplements.' },
        },
        {
            id: 'tb',
            condition: ({ history, village }) => history.includes('tb') || history.includes('cough') || ['Bantumilli', 'Machilipatnam'].includes(village),
            result: { disease: 'Tuberculosis (TB)', level: 'medium', icon: '🫁', desc: 'Cough history or high-risk area detected.', action: 'If cough > 2 weeks, get free TB test at PHC. TB is curable with proper medication.' },
        },
        {
            id: 'cholera',
            condition: ({ village }) => ['Avanigadda', 'Pedana'].includes(village),
            result: { disease: 'Cholera / Water-borne Risk', level: 'medium', icon: '💧', desc: 'Village water source at risk for cholera contamination.', action: 'Always boil drinking water. Use ORS if diarrhea begins. Report to ASHA worker.' },
        },
    ];

    const predict = ({ age, history = [], village }) => {
        const age_int = parseInt(age, 10);
        const results = [];
        for (const rule of rules) {
            try {
                if (rule.condition({ age: age_int, history, village })) {
                    results.push(rule.result);
                }
            } catch (e) { /* skip */ }
        }
        // Ensure at least one result
        if (results.length === 0) {
            results.push({ disease: 'General Health', level: 'low', icon: '✅', desc: 'No significant risk factors detected based on provided information.', action: 'Continue healthy habits. Annual checkup recommended.' });
        }
        // Sort by level: high > medium > low
        const order = { high: 0, medium: 1, low: 2 };
        results.sort((a, b) => order[a.level] - order[b.level]);
        return results.slice(0, 5);
    };

    return { predict };
})();
