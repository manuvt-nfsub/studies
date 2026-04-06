export interface StudentAssignment {
  name: string;
  topic: string;
  scenario: string;
}

export const studentAssignments: StudentAssignment[] = [
  { name: "Aarju", topic: "Speaker Recognition", scenario: "A ransom call is received. You have a 10-second sample of a suspect. Explain the process of Speaker Verification to prove the suspect is the caller." },
  { name: "Aditi", topic: "Speaker Recognition", scenario: "A company is defrauded via a \"vishing\" call mimicking the CEO. How can you use voice biometrics to prove the voice was a synthetic impostor?" },
  { name: "Ankita", topic: "Speaker Recognition", scenario: "A suspect intentionally lowered their pitch and spoke slowly during a crime. Compare how Text-Dependent vs. Text-Independent recognition applies here." },
  { name: "Ashish Kumar", topic: "Speaker Recognition", scenario: "You have a 3-second clip from a crowded street. Discuss the technical challenges of achieving a \"positive match\" with limited data." },
  { name: "Avani", topic: "Speaker Recognition", scenario: "A defense lawyer argues your software has a high False Acceptance Rate (FAR). Explain this concept and how you justify the accuracy of your result." },
  { name: "Bhumika", topic: "Speaker Recognition", scenario: "An employee claims their voice-activated security lock was bypassed. How do you analyze the logs to detect a replay attack (using a recording)?" },
  { name: "CHUMKI", topic: "Speaker Recognition", scenario: "You are given two recordings of the same person from different years. Explain the effect of intra-speaker variability on recognition accuracy." },
  { name: "Chandra Prakash", topic: "Speaker Profiling", scenario: "An anonymous tip is left on a voicemail. Use speaker profiling to determine the suspect's geographic origin based on dialect and accent." },
  { name: "Dakshita", topic: "Speaker Profiling", scenario: "A recording of a kidnapper is captured. Explain which acoustic features (formants, pitch) you would analyze to estimate the speaker's age." },
  { name: "Eva", topic: "Speaker Profiling", scenario: "You notice a distinct breathy quality and a tremor in a recording. What physical or medical conditions could this suggest about the speaker?" },
  { name: "Harshita", topic: "Speaker Profiling", scenario: "A recording sounds gender-ambiguous. Explain how analyzing the Fundamental Frequency (F0) helps in gender profiling." },
  { name: "Ishan", topic: "Speaker Profiling", scenario: "A witness recording shows extreme stress and panic. How does Emotional Profiling differ from Speaker Identification in a forensic context?" },
  { name: "Jiyah", topic: "Speaker Profiling", scenario: "An analyst notices specific professional jargon and sociolects in a recording. How does this help build a behavioral profile of the suspect?" },
  { name: "Keerthana", topic: "Speaker Profiling", scenario: "A suspect claims they were not the speaker because they have a speech impediment. How can you use profiling to confirm or deny this?" },
  { name: "Khushi B", topic: "Speaker Profiling", scenario: "You are analyzing a recording of a suspect who is trying to mask their identity. Explain the limitations of voice disguise against expert profiling." },
  { name: "Khushi J", topic: "Tools & Techniques", scenario: "You are presenting evidence in court. Why is a Spectrogram more scientifically valid than a Waveform for proving a specific word was said?" },
  { name: "Laxmi", topic: "Tools & Techniques", scenario: "You notice a sudden \"gap\" in the frequency spectrum of a recording. What does this indicate regarding the recording hardware used?" },
  { name: "MADHUR", topic: "Tools & Techniques", scenario: "Compare the use of a Digital Audio Workstation (DAW) versus a dedicated Forensic Audio Tool for a high-profile criminal case." },
  { name: "Meena", topic: "Tools & Techniques", scenario: "You detect a consistent 50Hz hum in a recording. Explain the technique used to identify the source of electrical interference." },
  { name: "Megha", topic: "Tools & Techniques", scenario: "A recording contains a loud bang that causes digital clipping. How does this distortion affect the analysis of the surrounding speech?" },
  { name: "Neelesh", topic: "Tools & Techniques", scenario: "You receive a file recorded at 8kHz (telephony). Explain why this limits the frequency range compared to a 44.1kHz studio recording." },
  { name: "Nidhi", topic: "Tools & Techniques", scenario: "You are analyzing a stereo recording. Explain how Phase Analysis can help you determine the physical position of the speaker in the room." },
  { name: "Nishtha", topic: "Tools & Techniques", scenario: "Discuss the role of Fast Fourier Transform (FFT) in converting a time-domain signal to a frequency-domain signal for forensic examination." },
  { name: "Pavithra", topic: "Audio Authentication", scenario: "A politician claims a recording was edited. How do you check for discontinuities in ambient background noise to prove a splice?" },
  { name: "Ranjana", topic: "Audio Authentication", scenario: "A voice recording sounds like a celebrity but the phrasing is unnatural. What AI artifacts would you look for to identify a Deepfake?" },
  { name: "Riya", topic: "Audio Authentication", scenario: "You have a digital recording of a phone call. Explain how Electric Network Frequency (ENF) analysis can verify the exact date/time." },
  { name: "Sakshi", topic: "Audio Authentication", scenario: "A suspect provides an .MP3 file but claims it was originally a .WAV. How can compression analysis prove the file was converted?" },
  { name: "Shivali", topic: "Audio Authentication", scenario: "An interrogation recording has several \"silent\" gaps. How do you distinguish between a natural pause and a digital deletion?" },
  { name: "Shivani", topic: "Audio Authentication", scenario: "A recording is claimed to be from an iPhone, but the codec doesn't match. What does this imply about the authenticity of the evidence?" },
  { name: "Shreeji", topic: "Audio Authentication", scenario: "You are asked to verify if a digital audio file has been watermarked. Explain the process of detecting a hidden forensic watermark." },
  { name: "Sneha", topic: "Audio Authentication", scenario: "Examine a file where the Metadata (date created) contradicts the actual audio content. Explain how to determine which one is the \"truth.\"" },
  { name: "Soumya", topic: "Audio Enhancement", scenario: "A witness recording was made during a storm. Which filter (High-pass/Low-pass) would you use to remove low-frequency wind rumble?" },
  { name: "Subhechha", topic: "Audio Enhancement", scenario: "A recording captures a conversation from across a room, sounding \"hollow.\" Which enhancement technique improves speech intelligibility?" },
  { name: "Vijaya", topic: "Audio Enhancement", scenario: "A recording has a persistent AC hum. Explain the process of using a Noise Profile (Spectral Subtraction) to remove it." },
  { name: "lekshmon", topic: "Audio Enhancement", scenario: "Speech recorded through a wall has lost high-frequency consonants. Can Equalization (EQ) restore this? Explain the technical limitation." },
  { name: "tanisha", topic: "Audio Enhancement", scenario: "Two people are speaking simultaneously. Describe the challenges and the potential techniques used for Source Separation." },
];

export const submissionGuidelines = `
### 📝 Assignment Submission Guidelines

**Total Marks: 25**

Your submission must be a formal forensic report consisting of the following sections:

1.  **Scenario Analysis (5 Marks):** 
    *   Identify the core problem in your assigned scenario.
    *   State which area of Audio Forensics (Recognition, Profiling, etc.) this falls under.
2.  **Technical Methodology (10 Marks):** 
    *   Describe the specific tools (e.g., Praat, Audacity, Adobe Audition) and techniques (e.g., Spectrogram analysis, ENF, High-pass filtering) you would use.
    *   Provide a step-by-step workflow of how you would process the audio.
3.  **Expected Outcome & Justification (5 Marks):** 
    *   Explain what the result would look like if the evidence is positive (e.g., "A spike at 50Hz would indicate...").
    *   Justify why this method is scientifically reliable.
4.  **Critical Discussion (5 Marks):** 
    *   Discuss one potential challenge (e.g., low signal-to-noise ratio) and how it might affect the admissibility of your findings in a court of law.

**Submission Format:** PDF Document. Diagrams, flowcharts, or screenshots of audio software are highly encouraged for higher marks.
`;
