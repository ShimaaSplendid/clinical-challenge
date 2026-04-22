export function getSessionQuestions(sessionId) {
  return Promise.resolve([
    {
      id: 1,
      sessionId,
      scenarioText:
        'A 55-year-old man presents with a 30-minute history of central, crushing chest pain. He has a history of hypertension and is an active smoker. ECG shows ST-segment elevation in leads V2–V4.',
      questionText: 'What is the most appropriate next step in management?',
      options: [
        { id: 'a', text: 'Start beta-blocker therapy only' },
        { id: 'b', text: 'Immediate referral for primary PCI' },
        { id: 'c', text: 'Observe in the emergency department for 24 hours' },
      ],
      explanation:
        'In a patient with clear anterior STEMI and ongoing chest pain, the priority is urgent reperfusion therapy with primary PCI as soon as possible, according to current ACS guidelines.',
      guidelineAlignmentOptionId: 'b',
    },
    {
      id: 2,
      sessionId,
      scenarioText:
        'A 68-year-old woman with known atrial fibrillation is on warfarin. Her current INR is 1.5. Her CHA2DS2-VASc score is 5.',
      questionText: 'What is the most appropriate decision regarding anticoagulation?',
      options: [
        { id: 'a', text: 'Permanently discontinue anticoagulation' },
        { id: 'b', text: 'Continue warfarin at the same dose' },
        { id: 'c', text: 'Adjust the warfarin dose to reach a therapeutic INR' },
      ],
      explanation:
        'This patient is at high risk of stroke (high CHA2DS2-VASc score), so anticoagulation should be optimised rather than stopped. The goal is to achieve and maintain a therapeutic INR range as recommended in AF guidelines.',
      guidelineAlignmentOptionId: 'c',
    },
    {
      id: 3,
      sessionId,
      scenarioText:
        'A 72-year-old man with long-standing atrial fibrillation and hypertension is on warfarin. His recent INRs over the last 3 months have been consistently between 3.5 and 4.0. He reports easy bruising but no major bleeding.',
      questionText: 'What is the most appropriate adjustment to his anticoagulation?',
      options: [
        { id: 'a', text: 'Increase the warfarin dose further' },
        { id: 'b', text: 'Reduce the warfarin dose and target a lower INR within the therapeutic range' },
        { id: 'c', text: 'Stop warfarin immediately and switch to aspirin alone' },
      ],
      explanation:
        'Consistently supratherapeutic INRs increase bleeding risk. The appropriate response is to reduce the warfarin dose to bring the INR back into the recommended therapeutic range rather than stopping anticoagulation completely.',
      guidelineAlignmentOptionId: 'b',
    },
    {
      id: 4,
      sessionId,
      scenarioText:
        'A 60-year-old woman presents with new-onset atrial fibrillation. She has diabetes and hypertension but no prior stroke or TIA. Her CHA2DS2-VASc score is 3. She is currently not on any anticoagulation.',
      questionText: 'What is the most appropriate next step regarding stroke prevention?',
      options: [
        { id: 'a', text: 'No antithrombotic therapy is needed' },
        { id: 'b', text: 'Start aspirin alone' },
        { id: 'c', text: 'Start oral anticoagulation' },
      ],
      explanation:
        'With a CHA2DS2-VASc score ≥2 in a woman, guidelines recommend oral anticoagulation for stroke prevention rather than aspirin or no therapy.',
      guidelineAlignmentOptionId: 'c',
    },
    {
      id: 5,
      sessionId,
      scenarioText:
        'A 58-year-old man with a history of STEMI treated with PCI and stent placement 2 weeks ago presents for follow-up. He is on dual antiplatelet therapy (aspirin and a P2Y12 inhibitor) and has no major bleeding risk.',
      questionText: 'What is the most appropriate antithrombotic strategy now?',
      options: [
        { id: 'a', text: 'Stop all antiplatelet therapy after 2 weeks' },
        { id: 'b', text: 'Continue dual antiplatelet therapy for at least 12 months' },
        { id: 'c', text: 'Continue aspirin alone and stop the P2Y12 inhibitor immediately' },
      ],
      explanation:
        'After recent PCI for STEMI, current ACS and PCI guidelines recommend continuing dual antiplatelet therapy for up to 12 months in patients without excessive bleeding risk.',
      guidelineAlignmentOptionId: 'b',
    },
  ])
}