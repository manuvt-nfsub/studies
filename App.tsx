import React, { useState, useMemo } from 'react';
import { 
  Search, 
  FileText, 
  Award, 
  Microscope, 
  Waves, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Download, 
  Image as ImageIcon,
  Loader2,
  AlertCircle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GoogleGenAI } from "@google/genai";
import { studentAssignments, submissionGuidelines, type StudentAssignment } from './data';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TOPIC_ICONS: Record<string, React.ReactNode> = {
  "Speaker Recognition": <Microscope className="w-4 h-4" />,
  "Speaker Profiling": <Search className="w-4 h-4" />,
  "Tools & Techniques": <Zap className="w-4 h-4" />,
  "Audio Authentication": <ShieldCheck className="w-4 h-4" />,
  "Audio Enhancement": <Waves className="w-4 h-4" />,
};

const TOPIC_COLORS: Record<string, string> = {
  "Speaker Recognition": "bg-blue-100 text-blue-700 border-blue-200",
  "Speaker Profiling": "bg-purple-100 text-purple-700 border-purple-200",
  "Tools & Techniques": "bg-amber-100 text-amber-700 border-amber-200",
  "Audio Authentication": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Audio Enhancement": "bg-rose-100 text-rose-700 border-rose-200",
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [imagePrompt, setImagePrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const topics = useMemo(() => {
    return Array.from(new Set(studentAssignments.map(a => a.topic)));
  }, []);

  const filteredAssignments = useMemo(() => {
    return studentAssignments.filter(a => {
      const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           a.scenario.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTopic = !selectedTopic || a.topic === selectedTopic;
      return matchesSearch && matchesTopic;
    });
  }, [searchTerm, selectedTopic]);

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: `A professional forensic audio visualization for an assignment. Context: ${imagePrompt}. Style: Clean, scientific, high-resolution digital display, spectrogram or waveform visualization, dark background with neon accents, professional forensic lab aesthetic.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: "1K"
          }
        }
      });

      const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      if (imagePart?.inlineData?.data) {
        setGeneratedImage(`data:image/png;base64,${imagePart.inlineData.data}`);
      } else {
        throw new Error("No image data received from the model.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to generate forensic visualization. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Audio Forensics</h1>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Assignment Portal 2026</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-4">
              <a href="#assignments" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Assignments</a>
              <a href="#guidelines" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Guidelines</a>
              <a href="#visualizer" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Visualizer</a>
            </nav>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 md:p-16 text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
                Spring Semester 2026
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Digital Audio Forensics <br />
                <span className="text-blue-400">Assignment Distribution</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Welcome to the core forensic audio analysis module. Each student has been assigned a unique, 
                real-world scenario covering critical topics from speaker recognition to audio enhancement.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-medium">25 Total Marks</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-medium">Formal Report Required</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Assignments Table Section */}
        <section id="assignments" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">Student Assignments</h3>
              <p className="text-slate-500">Search for your name or filter by topic category.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative flex-grow md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
                />
              </div>
              <select 
                value={selectedTopic || ''}
                onChange={(e) => setSelectedTopic(e.target.value || null)}
                className="px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
              >
                <option value="">All Topics</option>
                {topics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/4">Student Name</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/4">Topic Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Forensic Scenario</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <AnimatePresence mode='popLayout'>
                    {filteredAssignments.map((assignment, idx) => (
                      <motion.tr 
                        key={assignment.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: idx * 0.01 }}
                        className="hover:bg-slate-50/50 transition-colors group"
                      >
                        <td className="px-6 py-5">
                          <span className="font-semibold text-slate-900">{assignment.name}</span>
                        </td>
                        <td className="px-6 py-5">
                          <div className={cn(
                            "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border",
                            TOPIC_COLORS[assignment.topic]
                          )}>
                            {TOPIC_ICONS[assignment.topic]}
                            {assignment.topic}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors">
                            {assignment.scenario}
                          </p>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                  {filteredAssignments.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-12 text-center text-slate-500 italic">
                        No students found matching your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Guidelines Section */}
          <section id="guidelines" className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-amber-100 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Submission Guidelines</h3>
              </div>
              <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-strong:text-blue-600 prose-li:text-slate-600">
                <ReactMarkdown>{submissionGuidelines}</ReactMarkdown>
              </div>
            </div>
          </section>

          {/* Visualizer Section */}
          <section id="visualizer" className="space-y-8">
            <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <ImageIcon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Forensic Visualizer</h3>
              </div>
              
              <p className="text-slate-400 text-sm mb-6">
                Generate a scientific visualization for your report. Describe the audio artifact you want to illustrate.
              </p>

              <div className="space-y-4 flex-grow">
                <div className="relative">
                  <textarea 
                    placeholder="e.g. A spectrogram showing a 50Hz electrical hum with harmonic distortion..."
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[120px] resize-none"
                  />
                </div>

                <button 
                  onClick={handleGenerateImage}
                  disabled={isGenerating || !imagePrompt.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing Signal...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Generate Visualization
                    </>
                  )}
                </button>

                {error && (
                  <div className="flex items-center gap-2 text-rose-400 text-xs bg-rose-400/10 p-3 rounded-xl border border-rose-400/20">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </div>
                )}

                <div className="relative aspect-video bg-black/40 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center group">
                  {generatedImage ? (
                    <>
                      <img 
                        src={generatedImage} 
                        alt="Forensic Visualization" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = generatedImage;
                            link.download = 'forensic-viz.png';
                            link.click();
                          }}
                          className="bg-white text-slate-900 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2"
                        >
                          <Download className="w-3 h-3" />
                          Download Image
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-6 space-y-3">
                      <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                        <Waves className="w-6 h-6 text-slate-700" />
                      </div>
                      <p className="text-slate-600 text-xs font-medium">
                        Visualization will appear here
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-start gap-3 text-xs text-slate-500 italic">
                  <Info className="w-4 h-4 flex-shrink-0 text-blue-500/50" />
                  <p>
                    AI-generated visualizations are for illustrative purposes in your report. 
                    Always include a technical explanation of the artifacts shown.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Grading Rubric Section */}
        <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-8 md:p-12 border-b border-slate-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-emerald-100 p-2 rounded-lg">
                <Award className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Standard Grading Rubric</h3>
            </div>
            <p className="text-slate-500">Total Marks: 25. Assessment based on scientific accuracy and technical depth.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {[
              { title: "Scenario Analysis", marks: "5", desc: "Identification of core problems and correct forensic categorization." },
              { title: "Technical Methodology", marks: "10", desc: "Depth of tool knowledge and clarity of the step-by-step workflow." },
              { title: "Outcome & Justification", marks: "5", desc: "Scientific reliability and clarity of expected forensic results." },
              { title: "Critical Discussion", marks: "5", desc: "Understanding of legal admissibility and technical limitations." },
            ].map((item, i) => (
              <div key={i} className="p-8 space-y-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <span className="text-xs font-black bg-slate-100 px-2 py-1 rounded text-slate-600">{item.marks}M</span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-slate-200 p-2 rounded-lg">
              <Microscope className="w-5 h-5 text-slate-600" />
            </div>
            <p className="text-sm font-medium text-slate-500">
              © 2026 Forensic Science Department. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Contact Faculty</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Lab Resources</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
