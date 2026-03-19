/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ExternalLink, 
  Award, 
  GraduationCap, 
  Briefcase, 
  Cpu, 
  Users,
  Linkedin,
  Github,
  ChevronDown,
  ChevronUp,
  Info,
  FileText,
  Link as LinkIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Tooltip = ({ text, children }: { text: string, children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  return (
    <div className="relative inline-block" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-50 bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-[10px] font-bold text-cyan-400 whitespace-nowrap shadow-xl pointer-events-none"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Card = ({ children, className = "", hover3d = true }: { children: React.ReactNode, className?: string, hover3d?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={hover3d ? { 
      scale: 1.01, 
      rotateY: 1, 
      rotateX: 1,
      transition: { duration: 0.2 }
    } : {}}
    viewport={{ once: true }}
    style={{ perspective: 1000 }}
    className={`bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-cyan-500/5 transition-shadow duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="px-3 py-1 bg-slate-700/50 border border-slate-600/50 rounded-full text-xs font-medium text-slate-300">
    {children}
  </span>
);

export default function App() {
  const [summaryExpanded, setSummaryExpanded] = React.useState(false);
  const [experienceExpanded, setExperienceExpanded] = React.useState(false);
  const [skillsExpanded, setSkillsExpanded] = React.useState(false);
  const [historyExpanded, setHistoryExpanded] = React.useState(false);
  const [refsExpanded, setRefsExpanded] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-300 p-4 md:p-8 lg:p-12 selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* AI Assistant Prompt Section */}
        <Tooltip text="Click the text to copy the prompt">
          <Card className="border-cyan-500/30 bg-cyan-500/5 cursor-help" hover3d>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                <Cpu size={20} />
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-cyan-400">AI Assistant Prompt</h2>
                <p className="text-xs text-slate-500">Copy this to your favorite LLM to learn more about Bradley</p>
              </div>
            </div>
            <div className="p-4 bg-slate-900/80 border border-slate-700 rounded-xl font-mono text-xs leading-relaxed text-slate-300 select-all cursor-pointer group relative">
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-cyan-500 font-bold uppercase">Click to select all</div>
              "Act as a professional career assistant for Bradley Michael Hayes. Use his digital profile to answer questions about his 3+ years of experience as a Quality Engineer, his core competencies in automation (PowerShell, Python), his successful track record in healthcare platform migrations (Epic, MyChart), and his academic background from Austin Peay State University. Provide detailed, data-driven insights into his accomplishments and technical skills."
            </div>
          </Card>
        </Tooltip>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Profile Header Card */}
          <Card className="relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500" />
            <h1 className="text-3xl font-black text-cyan-400 mb-1 uppercase tracking-tight">
              Bradley Michael Hayes
            </h1>
            <p className="text-slate-400 font-medium mb-6">Quality Engineer</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-slate-700/50 rounded-lg text-cyan-400">
                  <MapPin size={16} />
                </div>
                <span>Hendersonville, TN</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-slate-700/50 rounded-lg text-cyan-400">
                  <Mail size={16} />
                </div>
                <a href="mailto:bradleyhayes9@outlook.com" className="hover:text-cyan-400 transition-colors">
                  bradleyhayes9@outlook.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-slate-700/50 rounded-lg text-cyan-400">
                  <Phone size={16} />
                </div>
                <span>615-559-8355</span>
              </div>
              
              {/* Social Links */}
              <div className="pt-4 flex gap-4">
                <Tooltip text="Visit LinkedIn Profile">
                  <motion.a 
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="https://www.linkedin.com/in/bradley-hayes-7208b8113/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </motion.a>
                </Tooltip>
                <Tooltip text="View GitHub Repositories">
                  <motion.a 
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="https://github.com/BradleyHayes" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github size={18} />
                    <span>GitHub</span>
                  </motion.a>
                </Tooltip>
              </div>
            </div>
          </Card>

          {/* Core Competencies */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500">Core Competencies</h2>
              <button 
                onClick={() => setSkillsExpanded(!skillsExpanded)}
                className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors flex items-center gap-1"
              >
                {skillsExpanded ? "Less" : "More"} {skillsExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Quality Engineering", "Automation", "PowerShell", "Python", "Selenium", "UAT", "Epic EHR", "MyChart", "SQL", "Regression Testing", "Systems analysis"].map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
              <AnimatePresence>
                {skillsExpanded && (
                  <>
                    {["C#", "Java", "C++", "Visual Basic", "PHP", "ASP.NET", "JavaScript", "R", "Networking", "Computer Security", "SDLC", "Object Oriented Programming"].map((skill) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Tag>{skill}</Tag>
                      </motion.div>
                    ))}
                  </>
                )}
              </AnimatePresence>
            </div>
          </Card>

          {/* Tech Ecosystem */}
          <Card>
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-4">Tech Ecosystem</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Tools</span>
                <span className="text-sm font-medium text-cyan-400">Epic, ServiceNow, Azure</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Platforms</span>
                <span className="text-sm font-medium text-cyan-400">Salesforce, Power BI, Okta</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Databases</span>
                <span className="text-sm font-medium text-cyan-400">SQL Server, Oracle, MySQL</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Systems</span>
                <span className="text-sm font-medium text-cyan-400">Agile, CI/CD, JIRA</span>
              </div>
            </div>
          </Card>

          {/* Education */}
          <Card>
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-4">Education</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-orange-500">Master of Science in Computer Science</h3>
                <p className="text-xs text-slate-400">Austin Peay State University</p>
                <p className="text-[10px] text-slate-500 mt-1 italic">Concentration: Database Management & Analysis</p>
                <p className="text-xs text-cyan-500 font-bold mt-1">GPA 4.0</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-orange-500">Bachelor of Science in Computer Science</h3>
                <p className="text-xs text-slate-400">Austin Peay State University</p>
                <p className="text-[10px] text-slate-500 mt-1 italic">Concentrations: Information Systems, Web Tech</p>
                <p className="text-xs text-cyan-500 font-bold mt-1">GPA 3.0 (Major 3.3)</p>
              </div>
            </div>
          </Card>

          {/* Certifications */}
          <Card>
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-4">Certifications</h2>
            <div className="p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl">
              <div className="flex items-start gap-3">
                <Award className="text-cyan-400 shrink-0" size={20} />
                <div>
                  <h3 className="text-sm font-bold text-orange-500 uppercase">Azure AI Fundamentals</h3>
                  <p className="text-xs text-slate-500">Microsoft Certified</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Professional Overview */}
          <Card className="relative group overflow-hidden" hover3d={!summaryExpanded}>
            <div className="absolute top-6 left-0 w-1 h-12 bg-cyan-500" />
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Professional Summary</h2>
              <Tooltip text="Click to expand details">
                <button 
                  onClick={() => setSummaryExpanded(!summaryExpanded)}
                  className="p-2 hover:bg-slate-700/50 rounded-lg text-slate-400 hover:text-cyan-400 transition-all"
                >
                  {summaryExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </Tooltip>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Quality Engineer with 3+ years of experience driving testing strategy, automation, and system reliability across enterprise-scale healthcare platforms supporting 800+ care sites nationwide. Promoted from contract to full-time based on high-impact contributions to Epic Hyperdrive implementations and automation efforts. Expert in PowerShell, Python, and Selenium for Java, with a Master's focus on machine learning and data modeling.
            </p>

            <AnimatePresence>
              {summaryExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 mt-6 border-t border-slate-700/50 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <h4 className="text-xs font-bold text-cyan-500 uppercase mb-2 flex items-center gap-2">
                          <Info size={14} /> Key Philosophy
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          "Quality is not an act, it is a habit." I focus on building resilient systems where automation serves as a force multiplier for human expertise.
                        </p>
                      </div>
                      <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <h4 className="text-xs font-bold text-cyan-500 uppercase mb-2 flex items-center gap-2">
                          <LinkIcon size={14} /> Resources
                        </h4>
                        <div className="space-y-2">
                          <a href="#" className="text-[10px] flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors">
                            <ExternalLink size={12} /> Automation Framework Docs
                          </a>
                          <a href="#" className="text-[10px] flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors">
                            <ExternalLink size={12} /> QA Strategy Whitepaper
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          {/* Professional Experience */}
          <Card className="relative" hover3d={!experienceExpanded}>
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-cyan-400">Professional Experience</h2>
                <Tooltip text="View detailed breakdown">
                  <button 
                    onClick={() => setExperienceExpanded(!experienceExpanded)}
                    className="p-1.5 hover:bg-slate-700/50 rounded-lg text-slate-400 hover:text-cyan-400 transition-all"
                  >
                    {experienceExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </Tooltip>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/20">
                Career History
              </span>
            </div>

            <div className="relative pl-8 border-l border-slate-700 space-y-12">
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
              
              <div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-orange-500">Quality Engineer</h3>
                    <p className="text-cyan-400 font-medium">Addison Group (Contract) | Premise Health</p>
                  </div>
                  <span className="text-xs font-medium text-cyan-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                    2021 – Present
                  </span>
                </div>

                <ul className="space-y-4">
                  {[
                    "Supported enterprise healthcare platforms across the full application lifecycle, ensuring system reliability for a nationwide network of 800+ care centers serving millions of members",
                    "Led Quality Engineering efforts (manual and automated testing) to onboard a major enterprise client across 25 sites within a 4-week timeline, delivering a successful go-live under aggressive deadlines",
                    "Led testing and validation for large-scale acquisition initiative, supporting the conversion and integration of 300+ sites into Epic and related healthcare systems",
                    "Developed and implemented automation solutions using <span class='text-orange-500 font-bold'>PowerShell</span> and <span class='text-orange-500 font-bold'>Python</span>, reducing manual testing effort by ~30% and improving regression testing efficiency",
                    "Coordinated UAT and release validation for system upgrades and deployments, contributing to stable releases with reduced post-production defects",
                    "Served as escalation point for critical system issues, collaborating with internal teams and vendors to resolve high-impact production incidents",
                    "Created and maintained testing documentation, workflows, and troubleshooting guides, improving onboarding efficiency and standardizing QA processes",
                    "Monitored system performance and testing outcomes, providing data-driven insights and recommendations to improve application stability and user experience"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 group">
                      <CheckCircle2 size={18} className="text-cyan-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <p className="text-sm text-slate-400 leading-relaxed" dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>

                <AnimatePresence>
                  {experienceExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-8 border-t border-slate-700/50">
                        <h4 className="text-xs font-bold text-orange-500 uppercase mb-4 tracking-widest">Extended Experience</h4>
                        <div className="space-y-6">
                          <div className="relative pl-6 border-l border-slate-800">
                            <div className="absolute -left-[3px] top-1.5 w-1.5 h-1.5 rounded-full bg-slate-700" />
                            <div className="flex justify-between items-start mb-1">
                              <h5 className="text-sm font-bold text-slate-300">Online Learning Consortium</h5>
                              <span className="text-[10px] text-slate-500">2016</span>
                            </div>
                            <p className="text-xs text-cyan-500 font-medium mb-2">Web Development Intern</p>
                            <ul className="text-[11px] text-slate-500 space-y-1 list-disc pl-4">
                              <li>Built scalable email forms and dynamic HTML templates using HTML, PHP, AJAX, and jQuery</li>
                              <li>Modified existing templates to allow marketing teams to easily update styles in-browser</li>
                            </ul>
                          </div>

                          <div className="p-4 bg-slate-900/30 rounded-xl border border-slate-800/50">
                            <div className="flex justify-between items-center mb-3">
                              <h5 className="text-xs font-bold text-slate-400 uppercase">Previous Career History</h5>
                              <button 
                                onClick={() => setHistoryExpanded(!historyExpanded)}
                                className="p-1 hover:bg-slate-700/50 rounded text-slate-500 hover:text-cyan-400 transition-all"
                              >
                                {historyExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                            <AnimatePresence>
                              {historyExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden space-y-4"
                                >
                                  <div className="text-[11px] space-y-3">
                                    <div>
                                      <p className="text-slate-300 font-bold">Irving Materials Inc | Concrete Mixer Driver</p>
                                      <p className="text-slate-500">2019 – 2020 | Safe operation of heavy equipment and front-end loaders.</p>
                                    </div>
                                    <div>
                                      <p className="text-slate-300 font-bold">Garrott Brothers | Concrete Mixer Driver</p>
                                      <p className="text-slate-500">2013 – 2019 | Adherence to TDOT/OSHA regulations; customer specification management.</p>
                                    </div>
                                    <div>
                                      <p className="text-slate-300 font-bold">Chili's Grill & Bar | Key Hourly Manager</p>
                                      <p className="text-slate-500">2009 – 2013 | Promoted to QA Specialist; supervised shifts and quality standards.</p>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-700/50">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="text-xs font-bold text-orange-500 uppercase tracking-widest">Professional References</h4>
                            <button 
                              onClick={() => setRefsExpanded(!refsExpanded)}
                              className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors flex items-center gap-1"
                            >
                              {refsExpanded ? "Hide" : "Show"} {refsExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            </button>
                          </div>
                          <AnimatePresence>
                            {refsExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden grid grid-cols-1 md:grid-cols-3 gap-4"
                              >
                                {[
                                  { name: "Kyle Greenup", role: "VP, IT", org: "Next Generation Underwriters" },
                                  { name: "Jasmin Boone", role: "RN/MSN", org: "St. Thomas" },
                                  { name: "Amanda Sayers", role: "Designer", org: "Bliss Home" }
                                ].map((ref) => (
                                  <div key={ref.name} className="p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                                    <p className="text-xs font-bold text-slate-300">{ref.name}</p>
                                    <p className="text-[10px] text-cyan-500">{ref.role}</p>
                                    <p className="text-[10px] text-slate-500">{ref.org}</p>
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
              <div className="p-5 bg-slate-900/30 border border-slate-700/50 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Cpu size={16} className="text-cyan-400" />
                  <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-500">Technical Focus</h4>
                </div>
                <p className="text-sm text-slate-400">
                  Deep expertise in EMR/EHR compliance and automated quality gates in healthcare software lifecycles.
                </p>
              </div>
              <div className="p-5 bg-slate-900/30 border border-slate-700/50 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Users size={16} className="text-cyan-400" />
                  <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-500">Collaboration</h4>
                </div>
                <p className="text-sm text-slate-400">
                  Adept at Agile methodologies, participating in daily scrums, sprint planning, and retrospective sessions.
                </p>
              </div>
            </div>
          </Card>

          {/* Footer */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
            <span>Generated Digital Profile</span>
            <div className="flex items-center gap-2">
              <span>Bradley Michael Hayes</span>
              <span className="w-1 h-1 rounded-full bg-slate-700" />
              <span>2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
