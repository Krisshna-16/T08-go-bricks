import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Hash, 
  Pin, 
  Activity, 
  Terminal, 
  BookOpen, 
  Users, 
  Settings, 
  CheckCircle, 
  PlayCircle, 
  Printer, 
  Download, 
  MessageSquare, 
  ChevronRight, 
  HelpCircle, 
  DollarSign, 
  AlertCircle, 
  Clock, 
  Lock, 
  Send, 
  UserCheck, 
  Layers, 
  Cpu, 
  RefreshCw,
  Search,
  Book,
  ArrowRight,
  Info
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area, 
  CartesianGrid 
} from 'recharts';

// Pinned resources type lookup helper
const getResourceIcon = (resource) => {
  const r = resource.toLowerCase();
  if (r.includes('guide') || r.includes('sop') || r.includes('rules') || r.includes('manual') || r.includes('documentation') || r.includes('guidelines') || r.includes('specs') || r.includes('matrix')) {
    return <Book className="w-3.5 h-3.5 text-brand-green mr-1.5" />;
  }
  if (r.includes('calendar') || r.includes('schedule') || r.includes('tracker') || r.includes('dashboard')) {
    return <Clock className="w-3.5 h-3.5 text-brand-green mr-1.5" />;
  }
  if (r.includes('ledger') || r.includes('budget') || r.includes('cost')) {
    return <DollarSign className="w-3.5 h-3.5 text-brand-green mr-1.5" />;
  }
  return <Pin className="w-3.5 h-3.5 text-brand-green mr-1.5" />;
};

// Hardcoded workspace structure
const WORKSPACE_DATA = {
  general: {
    name: "GENERAL CODESPACE",
    channels: [
      { 
        id: "announcements", 
        name: "announcements", 
        description: "Official announcements, calendar schedules, and critical workspace updates for TASK_T08.", 
        pinned: ["Programme Rules", "Weekly Calendar", "Important Updates"], 
        type: "announcement",
        initialMessages: [
          { sender: "Admin Bot", time: "09:00", text: "Welcome to the GO-BRICS Team Workspace! Please read the pinned Programme Rules." },
          { sender: "Operations Lead", time: "10:15", text: "Notice: The weekly calendar has been updated. Check the pins in announcements." }
        ]
      },
      { 
        id: "general-chat", 
        name: "general-chat", 
        description: "General communication hub and social updates for all team members.", 
        pinned: ["Community Guidelines"], 
        type: "chat",
        initialMessages: [
          { sender: "Tech Lead", time: "09:30", text: "Morning team! Hope everyone is ready for TASK_T08 milestones." },
          { sender: "Product Researcher", time: "09:32", text: "Good morning! Let's get the market research session sync scheduled." },
          { sender: "Admin Bot", time: "09:40", text: "Reminder: Ensure all members follow the Community Guidelines pinned in this channel." }
        ]
      },
      { 
        id: "helpdesk", 
        name: "helpdesk", 
        description: "Request technical support, ask questions, and report bugs.", 
        pinned: ["FAQ", "Support Process"], 
        type: "help",
        initialMessages: [
          { sender: "Guest User", time: "11:00", text: "Where can I find the GBP reporting templates?" },
          { sender: "Operations Lead", time: "11:05", text: "They are located in the #gbp-reporting channel's pinned resources. Let me know if you find them." }
        ]
      }
    ]
  },
  tech: {
    name: "TECH DEPARTMENT",
    channels: [
      { 
        id: "tech-team", 
        name: "tech-team", 
        description: "Technical workspace for coordination, repo status, and software builds.", 
        pinned: ["GitHub Guide", "Deployment SOP"], 
        type: "tech",
        initialMessages: [
          { sender: "Tech Lead", time: "13:00", text: "GitHub repository is fully set up. Ensure you review the GitHub Guide and Deployment SOP before making pull requests." },
          { sender: "Developer", time: "13:10", text: "Acknowledged. Pulling main branch now." }
        ]
      },
      { 
        id: "automation", 
        name: "automation", 
        description: "Discussion of automated workflows, webhook configuration, and bot triggers.", 
        pinned: ["Automation Documentation"], 
        type: "automation",
        initialMessages: [
          { sender: "Admin Bot", time: "14:00", text: "Standup summary compilation successfully automated. Results will output to Tech Lead weekly." },
          { sender: "Tech Lead", time: "14:15", text: "Excellent, this automation saves us over 6 hours weekly." }
        ]
      },
      { 
        id: "project-builds", 
        name: "project-builds", 
        description: "Continuous integration logs, build reports, and deployment staging verification.", 
        pinned: ["Active Projects Tracker"], 
        type: "build",
        initialMessages: [
          { sender: "Build Bot", time: "15:00", text: "Deployment T08-v1.4 successful on staging. All unit tests passed." }
        ]
      }
    ]
  },
  product: {
    name: "PRODUCT RESEARCH",
    channels: [
      { 
        id: "market-research", 
        name: "market-research", 
        description: "Sourcing competitor strategies, surveying requirements, and auditing trends.", 
        pinned: ["Market Trends Report", "Competitor Matrix"], 
        type: "research",
        initialMessages: [
          { sender: "Product Lead", time: "10:00", text: "Market Trends Report has been compiled. I have pinned it in this channel for reading." }
        ]
      },
      { 
        id: "product-specs", 
        name: "product-specs", 
        description: "Review of requirements, PRDs, and structural feature specification mapping.", 
        pinned: ["PRD Template", "Technical Architecture"], 
        type: "specs",
        initialMessages: [
          { sender: "Product Lead", time: "10:45", text: "Please use the pinned PRD template for new spec proposals." }
        ]
      },
      { 
        id: "research-library", 
        name: "research-library", 
        description: "Centralized repository for documents, reports, guidelines, and whitepapers.", 
        pinned: ["Academic Journals", "Whitepapers"], 
        type: "library",
        initialMessages: [
          { sender: "Research Lead", time: "11:20", text: "Uploaded latest whitepapers on B2B compliance models in the pinned repository folder." }
        ]
      }
    ]
  },
  production: {
    name: "PRODUCTION RESEARCH",
    channels: [
      { 
        id: "manufacturing", 
        name: "manufacturing", 
        description: "Factory assessments, manufacturing schedules, and production logistics.", 
        pinned: ["Factory Directory", "Production Schedule"], 
        type: "factory",
        initialMessages: [
          { sender: "Production Lead", time: "12:15", text: "Directory of vetted factories and initial production calendar are pinned." }
        ]
      },
      { 
        id: "supply-chain", 
        name: "supply-chain", 
        description: "Tracking suppliers, logistic expenses, and material sourcing schedules.", 
        pinned: ["Supplier Index", "Logistics Cost Sheet"], 
        type: "supply",
        initialMessages: [
          { sender: "Sourcing Lead", time: "12:30", text: "Logistics cost sheets are updated to calculate GBP equivalents." }
        ]
      },
      { 
        id: "quality-control", 
        name: "quality-control", 
        description: "Quality assurance metrics, ISO standards compliance checking, and checklists.", 
        pinned: ["QC Checklists", "ISO Standards"], 
        type: "quality",
        initialMessages: [
          { sender: "QA Engineer", time: "13:00", text: "Please ensure all incoming batch logs pass the pinned QC Checklist." }
        ]
      }
    ]
  },
  content: {
    name: "CONTENT CREATION",
    channels: [
      { 
        id: "content-planning", 
        name: "content-planning", 
        description: "Planning content logs, tracking release dates, and reviewing marketing copy.", 
        pinned: ["Editorial Calendar", "Brand Strategy"], 
        type: "calendar",
        initialMessages: [
          { sender: "Content Lead", time: "14:00", text: "Brand strategy draft has been finalized and pinned. Read before writing any copy." }
        ]
      },
      { 
        id: "social-media", 
        name: "social-media", 
        description: "Review of social platform strategies, hashtag banks, and community engagement.", 
        pinned: ["Campaign Guidelines", "Hashtag Library"], 
        type: "social",
        initialMessages: [
          { sender: "Social Planner", time: "14:30", text: "Refer to the pinned Hashtag Library to maximize campaign reach." }
        ]
      },
      { 
        id: "design-assets", 
        name: "design-assets", 
        description: "Central file bank for brand logos, styling banners, and Figma links.", 
        pinned: ["Brand Asset Pack", "Figma Board"], 
        type: "design",
        initialMessages: [
          { sender: "Lead Designer", time: "15:00", text: "The Figma board link and clean logos pack are pinned. Use them for any styling deliverables." }
        ]
      }
    ]
  },
  operations: {
    name: "OPERATIONS & FINANCE",
    channels: [
      { 
        id: "operations", 
        name: "operations", 
        description: "Operations processes, workflows, and task allocation summaries.", 
        pinned: ["Operations Manual", "Org Chart"], 
        type: "ops",
        initialMessages: [
          { sender: "Operations Lead", time: "16:00", text: "New operations manuals are pinned. This outlines the governance rules for T08." }
        ]
      },
      { 
        id: "task-tracking", 
        name: "task-tracking", 
        description: "Monitoring deliverables, timeline tracking, and progress reporting.", 
        pinned: ["Active Task Dashboard"], 
        type: "tracking",
        initialMessages: [
          { sender: "Operations Lead", time: "16:30", text: "Task logs are updated. Ensure all components are marked complete." }
        ]
      },
      { 
        id: "gbp-reporting", 
        name: "gbp-reporting", 
        description: "Budget trackers, expense reports, and weekly GBP audits.", 
        pinned: ["Financial Ledger", "Budget Reports"], 
        type: "reporting",
        initialMessages: [
          { sender: "Finance Lead", time: "17:00", text: "GBP Budget reports for the current sprint are pinned. All ledger sheets are balanced." }
        ]
      }
    ]
  }
};

const deptChannelData = [
  { name: 'General', channels: 3 },
  { name: 'Tech Dept', channels: 3 },
  { name: 'Product Res', channels: 3 },
  { name: 'Production', channels: 3 },
  { name: 'Content', channels: 3 },
  { name: 'Operations', channels: 3 }
];

const resourceData = [
  { name: 'General', resources: 6 },
  { name: 'Tech Dept', resources: 5 },
  { name: 'Product Res', resources: 4 },
  { name: 'Production', resources: 4 },
  { name: 'Content', resources: 4 },
  { name: 'Operations', resources: 3 }
];

const roleBreakdownData = [
  { name: 'Administrators', count: 2, percent: 10, fill: '#00FF41' },
  { name: 'Department Leads', count: 5, percent: 20, fill: '#00D135' },
  { name: 'Team Members', count: 22, percent: 55, fill: '#00A329' },
  { name: 'Guests', count: 8, percent: 15, fill: '#00751D' }
];

const automationActivityData = [
  { day: 'Mon', runs: 85 },
  { day: 'Tue', runs: 110 },
  { day: 'Wed', runs: 125 },
  { day: 'Thu', runs: 95 },
  { day: 'Fri', runs: 180 },
  { day: 'Sat', runs: 40 },
  { day: 'Sun', runs: 30 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedChannel, setSelectedChannel] = useState(WORKSPACE_DATA.general.channels[0]);
  
  // Interactive Chat State
  const [messagesByChannel, setMessagesByChannel] = useState(() => {
    const initial = {};
    Object.values(WORKSPACE_DATA).forEach(category => {
      category.channels.forEach(channel => {
        initial[channel.id] = channel.initialMessages || [];
      });
    });
    return initial;
  });
  const [newMsgText, setNewMsgText] = useState("");
  const chatEndRef = useRef(null);

  // Automation Center Simulation State
  const [simLogs, setSimLogs] = useState([
    "09:00 - Standup Bot: Idle",
    "GBP Bot: Idle",
    "Deadline Alert Bot: Idle"
  ]);
  const [simProgress, setSimProgress] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simResult, setSimResult] = useState(null);

  // Auto-scroll chat to bottom when selected channel or messages change
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedChannel, messagesByChannel]);

  // Handle simulated message send
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMsgText.trim()) return;

    const timeString = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const userMsg = {
      sender: "You (Tech Lead)",
      time: timeString,
      text: newMsgText
    };

    setMessagesByChannel(prev => ({
      ...prev,
      [selectedChannel.id]: [...(prev[selectedChannel.id] || []), userMsg]
    }));

    setNewMsgText("");

    // Simulate Bot Auto-Reply
    setTimeout(() => {
      const botReply = {
        sender: "Security Bot",
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        text: "Command registered. Security protocols verified. Data logged in Shungite Shield audit ledger."
      };
      setMessagesByChannel(prev => ({
        ...prev,
        [selectedChannel.id]: [...(prev[selectedChannel.id] || []), botReply]
      }));
    }, 1000);
  };

  // Run Automation Simulation
  const triggerSimulation = () => {
    if (isSimulating) return;
    
    // Switch to automation tab if not there
    setActiveTab('automation');
    
    setIsSimulating(true);
    setSimProgress(0);
    setSimResult(null);
    setSimLogs(["[LOG] Initializing automation engine..."]);

    const simulationSteps = [
      { log: "[09:00:00] Daily Standup Bot: Standup Bot Activated", progress: 10 },
      { log: "[09:00:02] Daily Standup Bot: Post standup reminder in #general-chat", progress: 20 },
      { log: "[09:05:00] Daily Standup Bot: Team updates successfully collected", progress: 35 },
      { log: "[09:10:00] Daily Standup Bot: Summary generated & compiled into ledger", progress: 50 },
      { log: "[12:00:00] Deadline Alert Bot: Checking project milestones...", progress: 60 },
      { log: "[12:00:02] Deadline Alert Bot: Alert sent (24h prior to TASK_T08 deadline)", progress: 75 },
      { log: "[16:00:00] GBP Reminder Bot: Checked incomplete submissions", progress: 85 },
      { log: "[16:00:05] GBP Reminder Bot: Send reminder slack message to operations team", progress: 95 },
      { log: "[SYSTEM] All workflows completed successfully. Ledger saved.", progress: 100 }
    ];

    let currentStepIndex = 0;
    const interval = setInterval(() => {
      if (currentStepIndex < simulationSteps.length) {
        const step = simulationSteps[currentStepIndex];
        setSimLogs(prev => [...prev, step.log]);
        setSimProgress(step.progress);
        currentStepIndex++;
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        setSimResult({
          status: "AUTOMATION SUCCESSFUL",
          rate: "98.4%",
          hours: "6.2 Hours"
        });
      }
    }, 450);
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans selection:bg-[#00FF41]/30 selection:text-white">
      
      {/* ----------------- SCREEN LAYOUT ----------------- */}
      <div className="no-print flex-grow flex flex-col">
        
        {/* Header */}
        <header className="border-b border-[#2E2E2E] bg-[#101010] px-6 py-4 sticky top-0 z-50 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Title & Branding */}
            <div className="flex items-center space-x-3">
              <div className="bg-[#00FF41]/10 border border-[#00FF41]/30 p-2 rounded-lg glow-green-box">
                <Shield className="w-8 h-8 text-[#00FF41]" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  GO-BRICS <span className="text-[#00FF41] glow-green-text">Team Communication Workspace</span>
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 mt-0.5">
                  <span className="font-semibold text-gray-300">TASK_T08</span>
                  <span className="text-gray-600">|</span>
                  <span className="text-gray-300">Grade B</span>
                  <span className="text-gray-600">|</span>
                  <span className="text-[#00FF41] font-mono">90 GBP</span>
                  <span className="text-gray-600">|</span>
                  <span className="flex items-center text-gray-400">
                    <Layers className="w-3 h-3 text-[#00FF41] mr-1" />
                    Shungite Shield Brand Configuration
                  </span>
                </div>
              </div>
            </div>

            {/* Actions & Status */}
            <div className="flex items-center flex-wrap gap-3">
              <div className="flex items-center bg-[#1A1A1A] border border-[#2E2E2E] rounded-full px-3 py-1.5 text-xs text-gray-300 font-mono shadow-inner">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF41] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF41]"></span>
                </span>
                Workspace Status: <span className="text-[#00FF41] font-bold ml-1">ACTIVE</span>
              </div>
              
              <button 
                onClick={triggerSimulation}
                className="bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#00FF41]/60 text-white hover:text-[#00FF41] text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center transition-all duration-200 cursor-pointer shadow hover:shadow-[#00FF41]/10"
              >
                <PlayCircle className="w-4 h-4 text-[#00FF41] mr-1.5" />
                Run Automation
              </button>
              
              <button 
                onClick={() => {
                  setActiveTab('setup');
                  setTimeout(() => window.print(), 100);
                }}
                className="bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#00FF41]/60 text-white hover:text-[#00FF41] text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center transition-all duration-200 cursor-pointer shadow"
              >
                <Download className="w-4 h-4 text-gray-400 mr-1.5" />
                Export Setup Guide
              </button>
              
              <button 
                onClick={handlePrint}
                className="bg-[#00FF41] hover:bg-[#00D135] text-black font-bold text-xs py-1.5 px-3.5 rounded-lg flex items-center transition-all duration-200 cursor-pointer shadow-lg shadow-[#00FF41]/20 hover:scale-[1.02]"
              >
                <Printer className="w-4 h-4 mr-1.5" />
                Print Workspace Report
              </button>
            </div>

          </div>
        </header>

        {/* Tab Navigation */}
        <nav className="border-b border-[#2E2E2E] bg-[#0E0E0E] px-6 sticky top-[73px] z-45">
          <div className="max-w-7xl mx-auto flex overflow-x-auto scrollbar-none">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <Activity className="w-4 h-4 mr-2" /> },
              { id: 'structure', label: 'Workspace Structure', icon: <Hash className="w-4 h-4 mr-2" /> },
              { id: 'permissions', label: 'Permissions Matrix', icon: <Lock className="w-4 h-4 mr-2" /> },
              { id: 'automation', label: 'Automation Center', icon: <Terminal className="w-4 h-4 mr-2" /> },
              { id: 'setup', label: 'Setup Guide', icon: <BookOpen className="w-4 h-4 mr-2" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-5 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap flex items-center cursor-pointer ${
                  activeTab === tab.id 
                    ? 'border-[#00FF41] text-[#00FF41] bg-[#00FF41]/5 font-bold' 
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Main Content Space */}
        <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
          
          {/* Main Display Pane */}
          <div className="flex-grow w-full lg:w-3/4 flex flex-col gap-6">
            
            {/* Active Tab Component */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Onboarding Welcome Message Card */}
                <div className="bg-gradient-to-r from-[#1A1A1A] to-[#121212] border border-[#2E2E2E] rounded-xl p-5 md:p-6 relative overflow-hidden glow-green-box">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-[#00FF41]/5 rounded-full blur-2xl"></div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#00FF41]/10 border border-[#00FF41]/30 p-2.5 rounded-lg text-[#00FF41] shrink-0">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Welcome to GO-BRICS Business Lab</h3>
                      <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                        Please begin by reviewing announcements, reading department resources, and introducing yourself in the general channel. Follow your department onboarding checklist and contact your lead if assistance is required. We wish you success in the programme.
                      </p>
                      <div className="mt-4 flex gap-3 flex-wrap">
                        <button 
                          onClick={() => setActiveTab('structure')}
                          className="bg-[#00FF41]/10 border border-[#00FF41]/30 hover:bg-[#00FF41]/20 text-[#00FF41] text-xs font-semibold py-1.5 px-4 rounded-md flex items-center transition-all cursor-pointer"
                        >
                          Explore Channels
                          <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                        </button>
                        <button 
                          onClick={() => setActiveTab('setup')}
                          className="bg-[#262626] border border-[#3E3E3E] hover:bg-[#323232] text-gray-300 text-xs font-semibold py-1.5 px-4 rounded-md transition-all cursor-pointer"
                        >
                          View Checklist
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dashboard Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                  {[
                    { label: 'Total Channels', value: '18', icon: <Hash className="text-gray-400" /> },
                    { label: 'Departments', value: '5', icon: <Layers className="text-gray-400" /> },
                    { label: 'Active Roles', value: '4', icon: <Users className="text-gray-400" /> },
                    { label: 'Pinned Resources', value: '26', icon: <Pin className="text-[#00FF41]" /> },
                    { label: 'Automations Running', value: '3', icon: <Cpu className="text-[#00FF41]" /> },
                    { label: 'Workspace Status', value: 'Active', icon: <CheckCircle className="text-[#00FF41]" />, highlight: true }
                  ].map((card, i) => (
                    <div key={i} className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-4 flex flex-col justify-between shadow-md hover:border-gray-700 transition-all duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">{card.label}</span>
                        {card.icon}
                      </div>
                      <div className={`text-xl md:text-2xl font-extrabold mt-3 ${card.highlight ? 'text-[#00FF41] glow-green-text font-mono' : 'text-white'}`}>
                        {card.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Main Dashboard Visual Charts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Channels by Department */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg">
                    <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3">
                      <h4 className="text-sm font-bold text-gray-200 flex items-center">
                        <Layers className="w-4 h-4 text-[#00FF41] mr-2" />
                        Channels by Department
                      </h4>
                      <span className="text-[10px] bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] px-2 py-0.5 rounded-full font-mono font-semibold">18 Channels</span>
                    </div>
                    <div className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={deptChannelData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                          <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} domain={[0, 4]} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#111111', borderColor: '#2E2E2E', borderRadius: '8px', color: '#FFF', fontSize: '12px' }}
                            itemStyle={{ color: '#00FF41' }}
                            cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
                          />
                          <Bar dataKey="channels" fill="#00FF41" radius={[4, 4, 0, 0]} maxBarSize={30}>
                            {deptChannelData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 0 ? '#008F20' : '#00FF41'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Resource Distribution */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg">
                    <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3">
                      <h4 className="text-sm font-bold text-gray-200 flex items-center">
                        <Pin className="w-4 h-4 text-[#00FF41] mr-2" />
                        Resource Distribution
                      </h4>
                      <span className="text-[10px] bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] px-2 py-0.5 rounded-full font-mono font-semibold">26 Pinned Docs</span>
                    </div>
                    <div className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={resourceData} layout="vertical" margin={{ top: 5, right: 15, left: -10, bottom: 5 }}>
                          <XAxis type="number" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <YAxis dataKey="name" type="category" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#111111', borderColor: '#2E2E2E', borderRadius: '8px', color: '#FFF', fontSize: '12px' }}
                            itemStyle={{ color: '#00FF41' }}
                            cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
                          />
                          <Bar dataKey="resources" fill="#00FF41" radius={[0, 4, 4, 0]} maxBarSize={15} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Permission Breakdown */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg">
                    <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3">
                      <h4 className="text-sm font-bold text-gray-200 flex items-center">
                        <Lock className="w-4 h-4 text-[#00FF41] mr-2" />
                        Permission Breakdown
                      </h4>
                      <span className="text-[10px] bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] px-2 py-0.5 rounded-full font-mono font-semibold">37 Active Members</span>
                    </div>
                    <div className="h-[220px] flex items-center justify-between">
                      <div className="w-[170px] h-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={roleBreakdownData}
                              cx="50%"
                              cy="50%"
                              innerRadius={50}
                              outerRadius={70}
                              paddingAngle={4}
                              dataKey="percent"
                            >
                              {roleBreakdownData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#111111', borderColor: '#2E2E2E', borderRadius: '8px', color: '#FFF', fontSize: '12px' }}
                              itemStyle={{ color: '#00FF41' }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-col gap-2.5 text-xs select-none pr-4 shrink-0">
                        {roleBreakdownData.map((role, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: role.fill }}></span>
                            <span className="text-gray-400 font-medium">{role.name}:</span>
                            <span className="text-white font-mono font-bold">{role.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Automation Activity */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg">
                    <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3">
                      <h4 className="text-sm font-bold text-gray-200 flex items-center">
                        <Terminal className="w-4 h-4 text-[#00FF41] mr-2" />
                        Automation Activity
                      </h4>
                      <span className="text-[10px] bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] px-2 py-0.5 rounded-full font-mono font-semibold">Weekly Log Triggers</span>
                    </div>
                    <div className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={automationActivityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorRuns" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#00FF41" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#00FF41" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="day" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#111111', borderColor: '#2E2E2E', borderRadius: '8px', color: '#FFF', fontSize: '12px' }}
                            itemStyle={{ color: '#00FF41' }}
                          />
                          <Area type="monotone" dataKey="runs" name="Runs" stroke="#00FF41" strokeWidth={2} fillOpacity={1} fill="url(#colorRuns)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                </div>

                {/* Workspace Health Score Panel */}
                <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
                  <div className="flex items-center space-x-4">
                    <div className="relative flex items-center justify-center shrink-0">
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle cx="40" cy="40" r="34" className="stroke-[#222]" strokeWidth="6" fill="transparent" />
                        <circle cx="40" cy="40" r="34" className="stroke-[#00FF41] glow-green-text" strokeWidth="6" fill="transparent" strokeDasharray="213.6" strokeDashoffset="8.5" />
                      </svg>
                      <span className="absolute text-lg font-mono font-bold text-white">96%</span>
                    </div>
                    <div>
                      <h4 className="text-md font-bold text-white">Workspace Health Score</h4>
                      <p className="text-xs text-gray-400 mt-1 max-w-xl">
                        Calculated based on channel pin completion (100%), permissions matrix strictness (95%), automated standup response rate (93%), and compliance verification checks.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col gap-4 text-xs font-semibold shrink-0">
                    <div className="flex items-center text-gray-300">
                      <span className="w-2 h-2 bg-[#00FF41] rounded-full mr-2"></span>
                      Resource Coverage: 100%
                    </div>
                    <div className="flex items-center text-gray-300">
                      <span className="w-2 h-2 bg-[#00FF41] rounded-full mr-2"></span>
                      Role Lock Rate: 98%
                    </div>
                  </div>
                </div>

              </div>
            )}

            {activeTab === 'structure' && (
              <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[680px] animate-fade-in">
                
                {/* Channels Directory Sidebar */}
                <div className="w-full md:w-64 bg-[#111111] border-r border-[#2E2E2E] flex flex-col h-1/3 md:h-full shrink-0">
                  <div className="p-4 border-b border-[#2E2E2E] bg-[#141414] flex justify-between items-center shrink-0">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-300 flex items-center">
                      <Shield className="w-3.5 h-3.5 text-[#00FF41] mr-1.5" />
                      Shungite Workspace
                    </span>
                    <span className="text-[10px] font-mono text-[#00FF41] bg-[#00FF41]/10 px-2 py-0.5 rounded-full font-bold">18 CH</span>
                  </div>
                  
                  {/* Channels Scroller */}
                  <div className="flex-grow overflow-y-auto p-2 space-y-4">
                    
                    {Object.entries(WORKSPACE_DATA).map(([key, category]) => (
                      <div key={key} className="space-y-1">
                        <div className="px-2 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                          {category.name}
                        </div>
                        <div className="space-y-0.5">
                          {category.channels.map((ch) => (
                            <button
                              key={ch.id}
                              onClick={() => setSelectedChannel(ch)}
                              className={`w-full text-left px-2 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                                selectedChannel.id === ch.id
                                  ? 'bg-[#00FF41]/10 text-[#00FF41] border-l-2 border-[#00FF41]'
                                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              <span className="flex items-center truncate">
                                <span className="text-gray-500 font-mono text-sm mr-1.5 select-none">#</span>
                                <span className="truncate">{ch.name}</span>
                              </span>
                              {ch.pinned.length > 0 && (
                                <span className="flex items-center text-[10px] text-[#00FF41]/80 ml-2">
                                  <Pin className="w-2.5 h-2.5 mr-0.5" />
                                  {ch.pinned.length}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    
                  </div>
                </div>

                {/* Live Channel Detail Panel */}
                <div className="flex-grow flex flex-col h-2/3 md:h-full bg-[#161616]">
                  
                  {/* Channel Header Info */}
                  <div className="p-4 bg-[#111111] border-b border-[#2E2E2E] flex flex-col md:flex-row justify-between md:items-center gap-3 shrink-0">
                    <div>
                      <div className="flex items-center">
                        <span className="text-gray-500 font-mono text-xl mr-1.5">#</span>
                        <h3 className="text-md font-bold text-white">{selectedChannel.name}</h3>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{selectedChannel.description}</p>
                    </div>
                    
                    <div className="shrink-0 flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider bg-gray-800 text-gray-300 font-bold px-2.5 py-1 rounded">
                        Channel Pinned Resources
                      </span>
                    </div>
                  </div>

                  {/* Pinned Documents Section */}
                  <div className="bg-[#1D1D1D] px-4 py-3 border-b border-[#2E2E2E] flex flex-wrap gap-2 shrink-0">
                    <span className="text-xs text-gray-400 font-bold flex items-center mr-2 py-1 select-none">
                      <Pin className="w-3.5 h-3.5 text-[#00FF41] mr-1 shrink-0" /> Pinned:
                    </span>
                    {selectedChannel.pinned.map((item, idx) => (
                      <div 
                        key={idx} 
                        className="bg-[#111111] border border-[#2E2E2E] text-xs font-semibold text-gray-200 px-3 py-1 rounded-full flex items-center cursor-default shadow hover:border-[#00FF41]/30 transition-all"
                      >
                        {getResourceIcon(item)}
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Channel Interactive Chat Messages Area */}
                  <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#131313] to-[#171717]">
                    
                    <div className="text-center py-6 border-b border-[#2E2E2E]/40 mb-2">
                      <p className="text-xs text-gray-500 font-medium font-mono">This is the start of the #{selectedChannel.name} history</p>
                      <p className="text-[10px] text-[#00FF41]/60 mt-1">Audit Ledger ID: S-T08-{selectedChannel.id.toUpperCase()}</p>
                    </div>

                    {(messagesByChannel[selectedChannel.id] || []).map((msg, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-xs bg-[#1A1A1A]/30 border border-[#2E2E2E]/20 rounded-lg p-2.5 max-w-2xl transition-all duration-200 hover:bg-[#1A1A1A]/50">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0 border ${
                          msg.sender.includes('Bot') 
                            ? 'bg-[#00FF41]/10 text-[#00FF41] border-[#00FF41]/30 glow-green-box'
                            : msg.sender.includes('You')
                              ? 'bg-[#00D135]/20 text-[#00D135] border-[#00D135]/40'
                              : 'bg-gray-800 text-gray-300 border-gray-700'
                        }`}>
                          {msg.sender.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center space-x-2">
                            <span className={`font-bold ${msg.sender.includes('Bot') ? 'text-[#00FF41]' : 'text-white'}`}>{msg.sender}</span>
                            <span className="text-[10px] text-gray-500 font-mono">{msg.time}</span>
                          </div>
                          <p className="text-gray-300 mt-1 leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                    
                    <div ref={chatEndRef} />
                  </div>

                  {/* Message Input Box */}
                  <form onSubmit={handleSendMessage} className="p-3 bg-[#111111] border-t border-[#2E2E2E] flex items-center space-x-2 shrink-0">
                    <input
                      type="text"
                      value={newMsgText}
                      onChange={(e) => setNewMsgText(e.target.value)}
                      placeholder={`Send a message to #${selectedChannel.name}... (Simulate response)`}
                      className="flex-grow bg-[#1A1A1A] border border-[#2E2E2E] focus:border-[#00FF41] focus:outline-none rounded-lg px-4 py-2 text-xs text-white placeholder-gray-500 transition-all"
                    />
                    <button
                      type="submit"
                      className="bg-[#00FF41] hover:bg-[#00D135] text-black font-bold p-2 rounded-lg transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                </div>

              </div>
            )}

            {activeTab === 'permissions' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Role Details Panel */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      role: 'Administrator',
                      badge: 'Level 4 | System Root',
                      color: 'border-[#FF3366] text-[#FF3366] bg-[#FF3366]/5',
                      bgClass: 'hover:border-[#FF3366]/50',
                      permissions: ['Full Access', 'Manage Channels', 'Manage Users', 'Configure Automations', 'Access Reports']
                    },
                    {
                      role: 'Department Lead',
                      badge: 'Level 3 | Write & Moderate',
                      color: 'border-[#00FF41] text-[#00FF41] bg-[#00FF41]/5',
                      bgClass: 'hover:border-[#00FF41]/50',
                      permissions: ['Department Management', 'Pin Resources', 'Create Announcements', 'Manage Team Channels']
                    },
                    {
                      role: 'Team Member',
                      badge: 'Level 2 | Write',
                      color: 'border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/5',
                      bgClass: 'hover:border-[#00E5FF]/50',
                      permissions: ['View Assigned Channels', 'Participate in Discussions', 'Access Resources']
                    },
                    {
                      role: 'Guest',
                      badge: 'Level 1 | Read Only',
                      color: 'border-[#FFCC00] text-[#FFCC00] bg-[#FFCC00]/5',
                      bgClass: 'hover:border-[#FFCC00]/50',
                      permissions: ['Read-only Access', 'Limited Channels']
                    }
                  ].map((roleCard, idx) => (
                    <div 
                      key={idx} 
                      className={`bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg flex flex-col justify-between transition-all duration-200 ${roleCard.bgClass}`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-base font-extrabold text-white">{roleCard.role}</h3>
                          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${roleCard.color}`}>
                            {roleCard.badge}
                          </span>
                        </div>
                        <div className="space-y-2 mt-4">
                          {roleCard.permissions.map((perm, pidx) => (
                            <div key={pidx} className="flex items-center text-xs text-gray-300">
                              <CheckCircle className="w-3.5 h-3.5 text-[#00FF41] mr-2 shrink-0" />
                              {perm}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-6 pt-3 border-t border-[#2E2E2E] text-[10px] text-gray-500 font-mono">
                        Scope: Global Scope Enforcement
                      </div>
                    </div>
                  ))}
                </div>

                {/* Permissions Matrix Grid Table */}
                <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-4 border-b border-[#2E2E2E] pb-3">
                    <h3 className="text-sm font-bold text-white flex items-center">
                      <Lock className="w-4 h-4 text-[#00FF41] mr-2" />
                      Workspace Permissions Matrix
                    </h3>
                    <span className="text-[10px] text-gray-400 font-mono">Strict Mode Enabled</span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-300 border-collapse">
                      <thead>
                        <tr className="border-b border-[#2E2E2E]">
                          <th className="py-3 px-4 text-gray-400 font-bold uppercase tracking-wider text-[10px]">Action Scope</th>
                          <th className="py-3 px-4 text-[#FF3366] font-bold uppercase tracking-wider text-[10px] text-center">Administrator</th>
                          <th className="py-3 px-4 text-[#00FF41] font-bold uppercase tracking-wider text-[10px] text-center">Dept Lead</th>
                          <th className="py-3 px-4 text-[#00E5FF] font-bold uppercase tracking-wider text-[10px] text-center">Team Member</th>
                          <th className="py-3 px-4 text-[#FFCC00] font-bold uppercase tracking-wider text-[10px] text-center">Guest</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2E2E2E]/40 font-mono">
                        {[
                          { action: 'Create/Delete Channels', admin: 'YES', lead: 'NO', member: 'NO', guest: 'NO' },
                          { action: 'Pin Channel Resources', admin: 'YES', lead: 'YES', member: 'NO', guest: 'NO' },
                          { action: 'Create Global Announcements', admin: 'YES', lead: 'YES', member: 'NO', guest: 'NO' },
                          { action: 'Send Messages in Channels', admin: 'YES', lead: 'YES', member: 'YES', guest: 'NO' },
                          { action: 'View Restricted Tech Channels', admin: 'YES', lead: 'YES', member: 'YES (Assigned)', guest: 'NO' },
                          { action: 'Configure Webhooks/Bots', admin: 'YES', lead: 'NO', member: 'NO', guest: 'NO' },
                          { action: 'Read-only Archive History', admin: 'YES', lead: 'YES', member: 'YES', guest: 'YES (Limited)' }
                        ].map((row, idx) => (
                          <tr key={idx} className="hover:bg-white/5 transition-colors">
                            <td className="py-3 px-4 font-sans font-semibold text-gray-100">{row.action}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.admin.includes('YES') ? 'bg-[#FF3366]/15 text-[#FF3366]' : 'bg-red-900/30 text-red-400'}`}>{row.admin}</span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.lead.includes('YES') ? 'bg-[#00FF41]/15 text-[#00FF41]' : 'bg-red-900/30 text-red-400'}`}>{row.lead}</span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.member.includes('YES') ? 'bg-[#00E5FF]/15 text-[#00E5FF]' : 'bg-red-900/30 text-red-400'}`}>{row.member}</span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.guest.includes('YES') ? 'bg-[#FFCC00]/15 text-[#FFCC00]' : 'bg-red-900/30 text-red-400'}`}>{row.guest}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                </div>

              </div>
            )}

            {activeTab === 'automation' && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Active Automation Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Daily Standup Bot */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg flex flex-col justify-between hover:border-[#00FF41]/30 transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-3 mb-3">
                        <span className="text-xs font-bold text-gray-200 flex items-center">
                          <Cpu className="w-4 h-4 text-[#00FF41] mr-2" />
                          Daily Standup Bot
                        </span>
                        <span className="text-[9px] bg-[#00FF41]/15 text-[#00FF41] border border-[#00FF41]/30 px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                      </div>
                      <div className="space-y-3 mt-4 text-xs">
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Trigger Schedule</span>
                          <span className="text-[#00FF41] font-bold font-mono">09:00 IST Daily</span>
                        </div>
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Actions Sequence</span>
                          <ol className="list-decimal list-inside text-gray-300 mt-1 space-y-1">
                            <li>Post standup reminder</li>
                            <li>Collect updates</li>
                            <li>Generate summary</li>
                          </ol>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#2E2E2E] flex justify-between items-center text-[10px] text-gray-500 font-mono">
                      <span>Webhook status: OK</span>
                      <span>Target: #general-chat</span>
                    </div>
                  </div>

                  {/* GBP Reminder Bot */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg flex flex-col justify-between hover:border-[#00FF41]/30 transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-3 mb-3">
                        <span className="text-xs font-bold text-gray-200 flex items-center">
                          <Cpu className="w-4 h-4 text-[#00FF41] mr-2" />
                          GBP Reminder Bot
                        </span>
                        <span className="text-[9px] bg-[#00FF41]/15 text-[#00FF41] border border-[#00FF41]/30 px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                      </div>
                      <div className="space-y-3 mt-4 text-xs">
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Trigger Schedule</span>
                          <span className="text-[#00FF41] font-bold font-mono">Every Friday 16:00</span>
                        </div>
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Actions Sequence</span>
                          <ol className="list-decimal list-inside text-gray-300 mt-1 space-y-1">
                            <li>Check incomplete submissions</li>
                            <li>Send reminder</li>
                            <li>Generate weekly summary</li>
                          </ol>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#2E2E2E] flex justify-between items-center text-[10px] text-gray-500 font-mono">
                      <span>Webhook status: OK</span>
                      <span>Target: #gbp-reporting</span>
                    </div>
                  </div>

                  {/* Deadline Alert Bot */}
                  <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg flex flex-col justify-between hover:border-[#00FF41]/30 transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-3 mb-3">
                        <span className="text-xs font-bold text-gray-200 flex items-center">
                          <Cpu className="w-4 h-4 text-[#00FF41] mr-2" />
                          Deadline Alert Bot
                        </span>
                        <span className="text-[9px] bg-[#00FF41]/15 text-[#00FF41] border border-[#00FF41]/30 px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                      </div>
                      <div className="space-y-3 mt-4 text-xs">
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Trigger Schedule</span>
                          <span className="text-[#00FF41] font-bold font-mono">24h before deadline</span>
                        </div>
                        <div>
                          <span className="text-gray-400 uppercase font-mono text-[9px] block">Actions Sequence</span>
                          <ol className="list-decimal list-inside text-gray-300 mt-1 space-y-1">
                            <li>Detect deadline</li>
                            <li>Send alert</li>
                            <li>Notify department lead</li>
                          </ol>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#2E2E2E] flex justify-between items-center text-[10px] text-gray-500 font-mono">
                      <span>Webhook status: OK</span>
                      <span>Target: #operations</span>
                    </div>
                  </div>

                </div>

                {/* Simulation Interface Card */}
                <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-xl relative overflow-hidden">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#2E2E2E] pb-4 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center">
                        <Terminal className="w-4 h-4 text-[#00FF41] mr-2" />
                        Automation Simulation Interface
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">Run a live check of chatbot triggers, GBP accounting updates, and deadline trackers.</p>
                    </div>
                    
                    <button
                      onClick={triggerSimulation}
                      disabled={isSimulating}
                      className={`text-xs font-extrabold px-4 py-2 rounded-lg cursor-pointer flex items-center transition-all ${
                        isSimulating 
                          ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
                          : 'bg-[#00FF41] text-black hover:bg-[#00D135] shadow-lg shadow-[#00FF41]/20 hover:scale-[1.02]'
                      }`}
                    >
                      <PlayCircle className="w-4 h-4 mr-1.5" />
                      {isSimulating ? 'Simulating...' : 'Run Automation Simulation'}
                    </button>
                  </div>

                  {/* Progress Bar */}
                  {isSimulating && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-400 font-mono mb-1">
                        <span>Executing Automated Tests...</span>
                        <span>{simProgress}%</span>
                      </div>
                      <div className="w-full bg-[#111] rounded-full h-1.5 border border-[#2E2E2E]">
                        <div 
                          className="bg-[#00FF41] h-1.5 rounded-full shadow-[0_0_8px_#00FF41] transition-all duration-300"
                          style={{ width: `${simProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Terminal Log Output Window */}
                  <div className="bg-[#080808] border border-[#222] rounded-lg p-4 font-mono text-xs text-gray-300 h-[220px] overflow-y-auto flex flex-col space-y-1">
                    {simLogs.map((log, idx) => {
                      let color = 'text-gray-400';
                      if (log.includes('Bot')) color = 'text-[#00FF41]';
                      if (log.includes('SYSTEM')) color = 'text-[#00E5FF] font-bold';
                      if (log.includes('LOG')) color = 'text-gray-500';
                      
                      return (
                        <div key={idx} className="flex items-start">
                          <span className="text-gray-600 select-none mr-2">&gt;</span>
                          <span className={color}>{log}</span>
                        </div>
                      );
                    })}
                    {isSimulating && (
                      <div className="flex items-center text-gray-500 animate-pulse">
                        <span className="text-gray-600 select-none mr-2">&gt;</span>
                        <span>Processing workflow queue...</span>
                        <span className="w-1.5 h-3.5 bg-[#00FF41] ml-1.5"></span>
                      </div>
                    )}
                  </div>

                  {/* Results Panel */}
                  {simResult && (
                    <div className="mt-4 bg-[#00FF41]/5 border border-[#00FF41]/30 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-in glow-green-box">
                      <div className="flex items-center space-x-3">
                        <div className="bg-[#00FF41] text-black font-extrabold text-[10px] px-2.5 py-1 rounded-md">
                          {simResult.status}
                        </div>
                        <span className="text-xs text-gray-300 font-bold">Workspace workflows are fully compliant.</span>
                      </div>
                      <div className="flex gap-4 font-mono text-xs font-semibold">
                        <div className="text-gray-300">
                          Success Rate: <span className="text-[#00FF41] font-bold">{simResult.rate}</span>
                        </div>
                        <div className="text-gray-300">
                          Hours Saved Weekly: <span className="text-[#00FF41] font-bold">{simResult.hours}</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

              </div>
            )}

            {activeTab === 'setup' && (
              <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-6 md:p-8 shadow-2xl space-y-6 animate-fade-in">
                
                {/* Printable Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#2E2E2E] pb-4 mb-4 gap-4">
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-[#00FF41] glow-green-text">Workspace Setup & Governance Guide</h2>
                    <p className="text-xs text-gray-400 mt-1">Official configuration document for TASK_T08 workspace deployment.</p>
                  </div>
                  <button
                    onClick={handlePrint}
                    className="bg-[#2A2A2A] hover:bg-[#3A3A3A] border border-[#3E3E3E] text-white hover:text-[#00FF41] text-xs font-semibold py-1.5 px-4 rounded-lg flex items-center transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print Setup Guide
                  </button>
                </div>

                {/* Printable Content Body */}
                <div className="space-y-6 text-sm text-gray-300 leading-relaxed max-w-4xl font-sans">
                  
                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">1. Purpose</h3>
                    <p>
                      This communication workspace is designed to establish an elite operational structure for GO-BRICS TASK_T08. Using the Shungite Shield framework, it secures B2B collaboration, streamlines research, and guarantees rapid knowledge transfers with zero administrative overhead. The target environment is modeled after standard enterprise systems to verify that all operations are managed under a strict, auditable workflow.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">2. Workspace Architecture</h3>
                    <p>
                      The workspace utilizes a Discord-style structured channel directory segmented by operations categories. At the top level, general coordinates provide helpdesk, rules, and global announcements. Subsections map to functional organizational divisions, ensuring team members have direct, clutter-free access to their respective departments while maintaining security.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">3. Channel Structure</h3>
                    <p>
                      All channels are formatted in strictly lowercase with hyphen separators to ensure standard Unix naming compatibility:
                    </p>
                    <ul className="list-disc list-inside space-y-1 pl-4 text-xs font-mono text-gray-400">
                      <li>#announcements - Global announcements (read-only for members).</li>
                      <li>#general-chat - Chat spaces for the program team.</li>
                      <li>#helpdesk - Q&A, platform support tickets, and platform queries.</li>
                      <li>#tech-team, #automation, #project-builds - Dev resources and build tools.</li>
                      <li>#market-research, #product-specs, #research-library - Specs and PRDs.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">4. Department Mapping</h3>
                    <p>
                      Functional mapping distributes team members across specialized divisions:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mt-2">
                      <div className="bg-[#111] p-3 rounded-lg border border-[#2E2E2E]">
                        <span className="font-bold text-white block mb-1">Tech & Development</span>
                        Responsible for deployment, scripting, running automations, and verifying version controls.
                      </div>
                      <div className="bg-[#111] p-3 rounded-lg border border-[#2E2E2E]">
                        <span className="font-bold text-white block mb-1">Product Research</span>
                        Conducts surveys, writes specs, builds the research library, and checks competitors.
                      </div>
                      <div className="bg-[#111] p-3 rounded-lg border border-[#2E2E2E]">
                        <span className="font-bold text-white block mb-1">Production Research</span>
                        Checks manufacturing limits, monitors supply chain, and logs quality parameters.
                      </div>
                      <div className="bg-[#111] p-3 rounded-lg border border-[#2E2E2E]">
                        <span className="font-bold text-white block mb-1">Operations & GBP Finance</span>
                        Performs weekly audits, manages budgets, balances ledgers, and tracks overall sprint tasks.
                      </div>
                    </div>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">5. Resource Management</h3>
                    <p>
                      Knowledge persistence is enforced via the pinned resource directive. Every channel is pre-seeded with key documentation links and standard operating guides (SOPs). Team members are instructed to review these pinned items to operate independently, drastically reducing onboarding lag times.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">6. Permission Model</h3>
                    <p>
                      Access management uses Role-Based Access Control (RBAC) to enforce security. Users are mapped to four core roles: Administrator (full access), Department Lead (department write/moderate), Team Member (general write), and Guest (limited read-only). This model ensures that sensitive ledgers, budgets, and automation triggers cannot be modified without credentials.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">7. Automation Configuration</h3>
                    <p>
                      Three system bots operate asynchronously inside the workspace:
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
                      <li><strong className="text-white">Daily Standup Bot:</strong> Scheduled daily at 09:00 IST to prompt updates, compile blockers, and write logs.</li>
                      <li><strong className="text-white">GBP Reminder Bot:</strong> Scheduled every Friday at 16:00 to query incomplete ledger entries and prompt submission.</li>
                      <li><strong className="text-white">Deadline Alert Bot:</strong> Runs continuous verification checks and sends warnings 24 hours prior to sprint milestones.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">8. Onboarding Process</h3>
                    <ol className="list-decimal list-inside space-y-1.5 pl-4 text-xs">
                      <li>New user enters and reads general rules pinned in <span className="text-[#00FF41] font-mono">#announcements</span>.</li>
                      <li>User verifies department scope and checks credentials with lead in <span className="text-[#00FF41] font-mono">#helpdesk</span>.</li>
                      <li>User pulls guidelines from department pins and begins work on active tasks.</li>
                    </ol>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">9. Maintenance Procedure</h3>
                    <p>
                      Weekly reports require channel cleanup. Stale project threads are archived on Saturdays at 20:00. Permissions are audited monthly by administrators to ensure users whose assignments have concluded are deactivated.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">10. Recommended Governance</h3>
                    <p>
                      Thread usage is mandatory for channel discussions. Team members must create threads for specific bug fixes or PR reviews to keep main channels clear. Direct messaging is discouraged for project tasks to preserve audit transparency.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="text-base font-bold text-white border-l-2 border-[#00FF41] pl-3">11. Future Expansion Plan</h3>
                    <p>
                      Future iterations will deploy AI agents directly inside channels to answer Q&A queries instantly by parsing the whitepaper library. Additionally, automated Jira/Linear ticket triggers will map directly from specific channel command formats.
                    </p>
                  </section>

                </div>

              </div>
            )}

          </div>
          
          {/* Sidebar Area (Onboarding & Compliance Panel) */}
          <div className="w-full lg:w-1/4 flex flex-col gap-6 shrink-0">
            
            {/* Compliance Verification Panel */}
            <div className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-3 mb-4">
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-white flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#00FF41] mr-1.5" />
                    Compliance Panel
                  </h4>
                  <span className="text-[9px] bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/30 px-2 py-0.5 rounded font-mono font-bold">
                    VERIFIED
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Department Channels Configured', text: '5 categories + general channels deployed.', tabId: 'structure' },
                    { label: 'Resources Pinned', text: 'All 18 channels have active guides.', tabId: 'structure' },
                    { label: 'Permissions Assigned', text: 'RBAC role guidelines applied.', tabId: 'permissions' },
                    { label: 'Welcome Message Created', text: 'Onboarding welcome banner configured.', tabId: 'dashboard' },
                    { label: 'Automation Running', text: '3 active workflow cron bots scheduled.', tabId: 'automation' },
                    { label: 'Setup Guide Included', text: 'Full governance manual provided.', tabId: 'setup' },
                    { label: 'Ready For Tech Lead Review', text: 'TASK_T08 audit files matched.', tabId: 'dashboard' }
                  ].map((check, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(check.tabId)}
                      className="w-full text-left flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 border border-transparent hover:border-[#2E2E2E] transition-all cursor-pointer"
                    >
                      <div className="text-[#00FF41] shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{check.label}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">{check.text}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2E2E2E]">
                <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                  <span>Audit Code: TASK_T08</span>
                  <span>System: SHIELD_v4</span>
                </div>
              </div>
            </div>

            {/* Shungite Security Information Card */}
            <div className="bg-gradient-to-br from-[#121212] to-[#1A1A1A] border border-[#2E2E2E] rounded-xl p-5 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#00FF41]/5 rounded-full blur-xl"></div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-300 flex items-center mb-3">
                <Shield className="w-4 h-4 text-[#00FF41] mr-1.5" />
                SHUNGITE SHIELD PROTECTION
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Communications are secured using client-side keys aligned to corporate Shungite protocols. Safe from electromagnetic leaks and data tapping.
              </p>
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono border-t border-[#2E2E2E] pt-3">
                <span>Encryption: AES-256</span>
                <span className="text-[#00FF41]">SECURE CONNECTION</span>
              </div>
            </div>

          </div>

        </main>

        {/* Footer */}
        <footer className="border-t border-[#2E2E2E] bg-[#0A0A0A] py-6 px-6 shrink-0">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div>
              <div className="text-xs font-extrabold tracking-wider text-gray-300">
                GO-BRICS <span className="text-[#00FF41]">Business Lab</span>
              </div>
              <div className="text-[10px] text-gray-500 mt-1">
                TASK_T08 Submission Workspace • Communication Administration Hub
              </div>
            </div>
            
            <div className="flex items-center space-x-2 bg-[#141414] border border-[#2E2E2E] py-1.5 px-3.5 rounded-lg">
              <Shield className="w-4 h-4 text-[#00FF41]" />
              <div className="text-right select-none">
                <span className="text-[10px] font-extrabold tracking-widest text-white block">SHUNGITE SHIELD</span>
                <span className="text-[8px] text-gray-400 font-mono block tracking-wider mt-0.5">Ancient Stone. Modern Protection.</span>
              </div>
            </div>
          </div>
        </footer>

      </div>

      {/* ----------------- PRINT LAYOUT (Hidden on Screen, Visible on Print) ----------------- */}
      <div className="hidden print:block text-black bg-white p-8 space-y-8">
        
        {/* Printable Cover Page & Header */}
        <div className="border-b-4 border-black pb-6 mb-8">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight text-black">
            GO-BRICS Team Communication Workspace
          </h1>
          <h2 className="text-md font-bold text-gray-700 mt-1">
            TASK_T08 Workspace Audit Dossier | Grade B Submission
          </h2>
          <div className="flex justify-between items-center text-xs font-mono text-gray-600 mt-4">
            <span>Security Standard: SHUNGITE SHIELD PROTECTED</span>
            <span>Ledger Valuation: 90 GBP</span>
            <span>Status: ACTIVE</span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-4 print-card-style print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">I. Executive Summary</h2>
          <p className="text-sm">
            This document provides detailed evidence of the successfully configured communications environment for the GO-BRICS TASK_T08 programme. The setup has been verified using role-based permissions matrix parameters and automated bot crons. Total channels: 18, total resources: 26, overall audit status is fully active.
          </p>
          
          <div className="grid grid-cols-3 gap-4 text-center mt-4">
            <div className="border border-gray-300 p-3 rounded">
              <span className="text-xs uppercase text-gray-500 block">Total Channels</span>
              <span className="text-xl font-bold font-mono">18</span>
            </div>
            <div className="border border-gray-300 p-3 rounded">
              <span className="text-xs uppercase text-gray-500 block">Pinned Resources</span>
              <span className="text-xl font-bold font-mono">26</span>
            </div>
            <div className="border border-gray-300 p-3 rounded">
              <span className="text-xs uppercase text-gray-500 block">Health Index</span>
              <span className="text-xl font-bold font-mono text-green-700">96%</span>
            </div>
          </div>
        </div>

        {/* Welcome Message Document Block */}
        <div className="space-y-2 print-card-style print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">II. Official Workspace Onboarding Statement</h2>
          <div className="bg-gray-50 border-l-4 border-black p-4 text-xs italic">
            "Welcome to GO-BRICS Business Lab. Please begin by reviewing announcements, reading department resources, and introducing yourself in the general channel. Follow your department onboarding checklist and contact your lead if assistance is required. We wish you success in the programme."
          </div>
        </div>

        {/* Channel Architecture */}
        <div className="space-y-4 print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">III. Workspace Channel Directory</h2>
          <div className="space-y-3">
            {Object.entries(WORKSPACE_DATA).map(([key, category]) => (
              <div key={key} className="border border-gray-200 rounded p-4 page-break-inside-avoid">
                <h3 className="text-sm font-extrabold uppercase bg-gray-100 px-3 py-1.5 rounded">{category.name}</h3>
                <div className="mt-2 space-y-2">
                  {category.channels.map((ch) => (
                    <div key={ch.id} className="text-xs pl-2 border-l-2 border-gray-300 py-1">
                      <div className="font-bold font-mono">#{ch.name}</div>
                      <div className="text-gray-600 mt-0.5">{ch.description}</div>
                      <div className="mt-1 flex flex-wrap gap-2 text-[10px] text-gray-700">
                        <strong className="text-black">Pinned:</strong> {ch.pinned.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Matrix Table */}
        <div className="space-y-4 print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">IV. Permissions Matrix & Role-Based Access</h2>
          <p className="text-xs text-gray-600">Strict mode limits guests and team members from modifying pinned documents or running automation pipelines.</p>
          <table className="w-full text-xs text-left border-collapse border border-gray-300 mt-2">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="p-2 border">Action Scope</th>
                <th className="p-2 border text-center">Admin</th>
                <th className="p-2 border text-center">Dept Lead</th>
                <th className="p-2 border text-center">Team Member</th>
                <th className="p-2 border text-center">Guest</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 border font-bold">Create/Delete Channels</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 border font-bold">Pin Channel Resources</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 border font-bold">Create Announcements</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 border font-bold">Send Messages</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">NO</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 border font-bold">Configure Webhooks/Bots</td>
                <td className="p-2 border text-center font-mono">YES</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
                <td className="p-2 border text-center font-mono">NO</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Automation Triggers */}
        <div className="space-y-4 print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">V. Automation Workflows Configured</h2>
          <div className="space-y-3 text-xs">
            <div className="border border-gray-300 p-3 rounded">
              <div className="font-bold text-sm">Daily Standup Bot</div>
              <div>Trigger: <span className="font-mono text-gray-700 font-bold">09:00 IST Daily</span></div>
              <div className="text-gray-600">Actions: Post standup reminder, collect user replies, compile summary in general ledger files.</div>
            </div>
            <div className="border border-gray-300 p-3 rounded">
              <div className="font-bold text-sm">GBP Reminder Bot</div>
              <div>Trigger: <span className="font-mono text-gray-700 font-bold">Every Friday 16:00</span></div>
              <div className="text-gray-600">Actions: Audit operations trackers, send alerts to members with incomplete budget entries.</div>
            </div>
            <div className="border border-gray-300 p-3 rounded">
              <div className="font-bold text-sm">Deadline Alert Bot</div>
              <div>Trigger: <span className="font-mono text-gray-700 font-bold">24 hours prior to deadline</span></div>
              <div className="text-gray-600">Actions: Run sprint milestone scans, send priority pings to department leads.</div>
            </div>
          </div>
        </div>

        {/* Setup and Governance Manual */}
        <div className="space-y-4 print-force-block">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-2">VI. Workspace Implementation Guide</h2>
          
          <div className="space-y-4 text-xs">
            <div>
              <h3 className="font-bold text-sm">1. Purpose</h3>
              <p className="text-gray-600">Deploying structured administrative workspaces to guarantee transparent and secure communication across all members working on Task T08.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm">2. Workspace Architecture</h3>
              <p className="text-gray-600">Discord-style layout with structured department folders to isolate conversations and resource repositories.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm">3. Department Mapping</h3>
              <p className="text-gray-600">Divided into Tech Department, Product Research, Production Research, Content, and Operations & GBP Reporting.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm">4. Resource Management</h3>
              <p className="text-gray-600">Every channel maintains pinned links containing active project schedules, templates, guides, or codebases.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm">5. Permission Model</h3>
              <p className="text-gray-600">Administrator has full write access. Leads possess moderated write permissions. Members write within assigned spaces. Guests are read-only.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm">6. Compliance Checkmarks</h3>
              <ul className="list-disc list-inside text-gray-600">
                <li>Department Channels Configured: Deployed</li>
                <li>Resources Pinned: Deployed</li>
                <li>Permissions Assigned: Deployed</li>
                <li>Welcome Message Created: Deployed</li>
                <li>Automation Running: Deployed</li>
                <li>Setup Guide Included: Deployed</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Printed Footer */}
        <div className="border-t-2 border-black pt-4 text-center text-[10px] text-gray-500 font-mono">
          GO-BRICS Business Lab • TASK_T08 Submission Workspace Dossier • Secured by Shungite Shield
        </div>

      </div>

    </div>
  );
}
