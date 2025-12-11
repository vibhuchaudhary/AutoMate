import React, { useState, useEffect } from 'react';
import {
  Phone, MapPin, Calendar, Activity, ChevronLeft, ChevronRight, Home,
  Download, Star, CheckCircle, X, Car, Lock, Unlock, Thermometer,
  Zap, Wind, Clock, Map as MapIcon, Wrench, AlertTriangle, FileText, 
  ThumbsUp, ThumbsDown, User, ClipboardList, Clock as ClockIcon
} from 'lucide-react';

import './App.css';

// --- Mock Data ---
const vehicleData = {
  owner: "Anjali Chaturvedi",
  plate: "DL7C1234",
  model: "Mahindra Scorpio-N",
  variant: "Diesel Automatic",
  image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/40432/scorpio-n-exterior-right-front-three-quarter-75.jpeg?isig=0&q=80",
  healthScore: 75,
  range: 420,
  coolantTemp: 92,
  cabinTemp: 24,
  stats: { tireWear: 90, brakeFluid: 9, battery: 25 }
};

const issuesList = [
  { id: 1, title: "Low Tire Pressure", critical: true },
  { id: 2, title: "Refill Brake Fluid", critical: false },
  { id: 3, title: "Left Headlight Issue", critical: false }
];

const fullInspectionReport = {
  engine: [
    { item: "Engine Oil Level", status: "Good", color: "green" },
    { item: "Coolant Level", status: "Good", color: "green" },
    { item: "Drive Belts", status: "Wear Detected", color: "orange" },
    { item: "Engine Noise/Vibration", status: "Normal", color: "green" }
  ],
  brakes: [
    { item: "Front Brake Pads", status: "8mm (Good)", color: "green" },
    { item: "Rear Brake Pads", status: "3mm (Replace)", color: "red" },
    { item: "Brake Fluid Moisture", status: ">3% (Flush Req)", color: "red" },
    { item: "Parking Brake", status: "Functional", color: "green" }
  ],
  suspension: [
    { item: "Shock Absorbers", status: "No Leaks", color: "green" },
    { item: "Tire Tread Depth", status: "Left Front Low", color: "orange" },
    { item: "Wheel Alignment", status: "Straight", color: "green" }
  ],
  electrical: [
    { item: "Battery Health", status: "Good (12.6V)", color: "green" },
    { item: "Alternator Output", status: "14.2V", color: "green" },
    { item: "Headlights", status: "LH Bulb Fuse", color: "red" }
  ]
};

// --- Helper Components ---
const CircularProgress = ({ value, color, size = 100, label, subLabel }) => {
  const radius = (size - 10) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="progress-container">
      <div className="progress-circle" style={{ width: size, height: size }}>
        <svg className="progress-svg" width={size} height={size}>
          <circle cx={size / 2} cy={size / 2} r={radius} stroke="#eee" strokeWidth="8" fill="transparent" />
          <circle
            className="progress-ring-anim"
            cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth="8"
            fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          />
        </svg>
        <div className="progress-text">
          <span className="score-val">{value}%</span>
          {subLabel && <span className="score-sub">{subLabel}</span>}
        </div>
      </div>
      {label && <span className="progress-label">{label}</span>}
    </div>
  );
};

const Modal = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content slide-up">
        <div className="modal-header-row">
           {title && <h3>{title}</h3>}
           <button className="modal-close" onClick={onClose}>
             <X size={20} />
           </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- Views ---

const DashboardView = ({ navigate }) => {
  const [downloading, setDownloading] = useState(false);
  const [locked, setLocked] = useState(true);
  const [temp, setTemp] = useState(vehicleData.coolantTemp);
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp(prev => (prev === 92 ? 93 : 92));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setReportOpen(true);
    }, 1500);
  };

  return (
    <div className="view-container fade-in">
      {/* Hero Card */}
      <div className="card hero-card">
        <div className="hero-header">
          <div>
            <h2 className="vehicle-name">{vehicleData.model}</h2>
            <div className="security-status">
              <div className={`status-dot ${locked ? 'green' : 'red'}`} />
              <span>{locked ? "Locked & Secure" : "Unlocked"}</span>
            </div>
          </div>
          <button
            className={`lock-btn ${locked ? 'is-locked' : 'is-unlocked'}`}
            onClick={() => setLocked(!locked)}
          >
            {locked ? <Lock size={20} /> : <Unlock size={20} />}
          </button>
        </div>

        <div className="hero-main">
          <img src={vehicleData.image} alt="Car" className="hero-car-img" />
          <div className="plate-container">
            <span className="plate-text">{vehicleData.plate}</span>
          </div>
        </div>

        <div className="telemetry-grid">
          <div className="tele-item">
            <div className="tele-icon blue"><Thermometer size={18} /></div>
            <div className="tele-text-group">
              <span className="t-label">Coolant</span>
              <span className="t-value">{temp}°C</span>
            </div>
          </div>
          <div className="tele-item">
            <div className="tele-icon green"><Zap size={18} /></div>
            <div className="tele-text-group">
              <span className="t-label">Range</span>
              <span className="t-value">{vehicleData.range} km</span>
            </div>
          </div>
          <div className="tele-item">
            <div className="tele-icon gray"><Wind size={18} /></div>
            <div className="tele-text-group">
              <span className="t-label">Cabin</span>
              <span className="t-value">{vehicleData.cabinTemp}°C</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats + Issues */}
      <div className="dashboard-grid">
        <div className="card stats-card hover-lift">
          <div className="card-header-simple">
            <h3>Health Monitor</h3>
            <button className="btn-text" onClick={handleDownload}>
              {downloading ? 'Gen...' : (
                <> <Download size={14} /> Report </>
              )}
            </button>
          </div>

          <div className="stats-row">
            <CircularProgress value={vehicleData.stats.tireWear} color="#10B981" label="Tires" size={80} />
            <CircularProgress value={vehicleData.stats.brakeFluid} color="#ef4444" label="Fluids" subLabel="Low" size={80} />
            <CircularProgress value={vehicleData.stats.battery} color="#F59E0B" label="Battery" size={80} />
          </div>
        </div>

        <div className="card issues-card hover-lift">
          <div className="card-header">
            <h3>Active Alerts</h3>
            <span className="badge-red">Attention Needed</span>
          </div>

          <div className="issues-list">
            {issuesList.map(issue => (
              <div key={issue.id} className="issue-item">
                <div className="issue-left">
                  <div className={`status-dot ${issue.critical ? 'red pulse' : 'gray'}`} />
                  <span className={issue.critical ? 'text-red' : ''}>{issue.title}</span>
                </div>
                <Activity size={16} color="#ccc" />
              </div>
            ))}
          </div>

          <button className="btn-primary full-width" onClick={() => navigate('schedule')}>
            Schedule Service
          </button>
        </div>
      </div>

      <Modal isOpen={reportOpen} onClose={() => setReportOpen(false)} title="Vehicle Health Report">
        <div className="report-container">
           <div className="report-meta">
              <span><strong>Generated:</strong> Just Now</span>
              <span><strong>Inspection ID:</strong> #CHK-9921</span>
           </div>

           {Object.entries(fullInspectionReport).map(([category, items]) => (
             <div key={category} className="report-section">
               <h4 className="report-cat-title">{category.toUpperCase()}</h4>
               <div className="report-table">
                 {items.map((item, idx) => (
                   <div key={idx} className="report-row">
                     <span>{item.item}</span>
                     <span className={`status-badge ${item.color}`}>
                       {item.status}
                     </span>
                   </div>
                 ))}
               </div>
             </div>
           ))}
           
           <button className="btn-primary full-width mt-4" onClick={() => setReportOpen(false)}>
             <Download size={16} style={{marginRight:8}}/> Save PDF
           </button>
        </div>
      </Modal>
    </div>
  );
};

// --- UPDATED: Fuller Service Tracker ---
const ServiceTracker = () => {
  const [stage, setStage] = useState(2);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [pickupRating, setPickupRating] = useState(0);
  const [aiAccuracy, setAiAccuracy] = useState(null);
  const [comments, setComments] = useState("");

  const steps = [
    { label: "Check-In", completed: stage >= 0 },
    { label: "Diagnosis", completed: stage >= 1 },
    { label: "Repairs", completed: stage >= 2 },
    { label: "Ready", completed: stage >= 3 }
  ];

  // Dummy Data for fuller look
  const serviceChecklist = [
    { task: "General Inspection", status: "Done" },
    { task: "Oil Filter Change", status: "Done" },
    { task: "Air Filter Cleaning", status: "In Progress" },
    { task: "Wheel Alignment", status: "Pending" },
    { task: "Brake Fluid Top-up", status: "Pending" }
  ];

  const liveLogs = [
    { time: "10:30 AM", msg: "Vehicle received at Bay A-04" },
    { time: "10:45 AM", msg: "Initial Inspection completed" },
    { time: "11:15 AM", msg: "Oil change started by Technician" },
    { time: "11:50 AM", msg: "Part requisition: Oil Filter" }
  ];

  const progress = [25, 50, 75, 100][stage];

  useEffect(() => {
    if (stage < 3) {
      const timer = setTimeout(() => setStage(3), 5000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <div className="view-container">
      <h2>Live Tracker</h2>

      <div className="tracker-dashboard-layout">
        
        {/* Left Column: Main Status & Timeline */}
        <div className="tracker-main-col">
          <div className="card tracker-card">
            <div className="tracker-header">
              <div className="tracker-car">
                <h3>{vehicleData.model}</h3>
                <p className="plate-pill">{vehicleData.plate}</p>
              </div>
              <div className="tracker-eta">
                <span>Estimated Completion</span>
                <strong>3:45 PM</strong>
              </div>
            </div>

            <div className="timeline-horizontal">
              {steps.map((step, idx) => (
                <div key={idx} className={`t-step ${step.completed ? 'done' : ''}`}>
                  <div className="t-dot">
                    {step.completed && <CheckCircle size={12} />}
                  </div>
                  <span>{step.label}</span>
                </div>
              ))}
              <div className="t-bar-bg">
                <div className="t-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Main Action Area */}
            {stage === 3 ? (
              <div className="action-area slide-up">
                <div className="success-banner">
                  <CheckCircle size={24} />
                  <span>Your Car is Ready!</span>
                </div>
                <button className="btn-primary full-width" onClick={() => setFeedbackOpen(true)}>
                  Confirm Pickup & Rate
                </button>
              </div>
            ) : (
              <div className="mechanic-card-row">
                 <div className="mechanic-info">
                   <div className="mech-avatar">
                     <User size={20} color="#555"/>
                   </div>
                   <div>
                     <p className="mech-name">Rakesh Gupta</p>
                     <span className="mech-role">Lead Technician</span>
                   </div>
                 </div>
                 <button className="btn-outline-sm">
                   <Phone size={14} /> Call Bay
                 </button>
              </div>
            )}
          </div>

          {/* New Section: Live Logs */}
          <div className="card log-card">
            <div className="card-header-simple mb-2">
              <h4><ClockIcon size={16} className="text-muted-icon"/> Live Activity Log</h4>
            </div>
            <div className="log-list">
              {liveLogs.map((log, i) => (
                <div key={i} className="log-item">
                  <span className="log-time">{log.time}</span>
                  <span className="log-msg">{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Service Details Checklist */}
        <div className="tracker-side-col">
          <div className="card checklist-card">
            <div className="card-header-simple mb-3">
              <h4><ClipboardList size={16} className="text-muted-icon"/> Service Details</h4>
            </div>
            <div className="service-tasks">
               {serviceChecklist.map((item, i) => (
                 <div key={i} className="task-row">
                    <span className="task-name">{item.task}</span>
                    <span className={`task-status ${item.status === 'Done' ? 'st-done' : item.status === 'In Progress' ? 'st-prog' : 'st-pend'}`}>
                      {item.status}
                    </span>
                 </div>
               ))}
            </div>
            <div className="checklist-footer">
               <span>Total Tasks: 5</span>
               <span>Completed: 2</span>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} title="Service Feedback">
        <div className="feedback-form">
          <p className="text-muted mb-4">Help us improve your experience</p>
          <div className="form-group">
            <label className="form-label">Overall Service Experience</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onClick={() => setRating(star)}>
                  <Star size={32} fill={star <= rating ? "#F59E0B" : "none"} color={star <= rating ? "#F59E0B" : "#ccc"} />
                </button>
              ))}
            </div>
          </div>
          <div className="divider"></div>
          <div className="form-group">
            <label className="form-label">How was the Pickup Service?</label>
            <div className="star-rating small">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onClick={() => setPickupRating(star)}>
                  <Star size={24} fill={star <= pickupRating ? "#10B981" : "none"} color={star <= pickupRating ? "#10B981" : "#ccc"} />
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Did the App's AI correctly predict the issue?</label>
            <div className="radio-group">
                <button className={`radio-btn ${aiAccuracy === 'yes' ? 'selected-yes' : ''}`} onClick={() => setAiAccuracy('yes')}>
                    <ThumbsUp size={16} /> Yes
                </button>
                <button className={`radio-btn ${aiAccuracy === 'no' ? 'selected-no' : ''}`} onClick={() => setAiAccuracy('no')}>
                    <ThumbsDown size={16} /> No
                </button>
            </div>
          </div>
          <div className="form-group">
              <label className="form-label">Additional Comments</label>
              <textarea className="feedback-input" rows="3" placeholder="Tell us more details..." value={comments} onChange={(e) => setComments(e.target.value)}/>
          </div>
          <button className="btn-primary full-width" onClick={() => { alert("Thank you! Feedback submitted."); setFeedbackOpen(false); }}>
            Submit Feedback
          </button>
        </div>
      </Modal>
    </div>
  );
};

const BookingView = () => {
  const [selectedDate, setSelectedDate] = useState(16);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [serviceType, setServiceType] = useState("general");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const timeSlots = [
    { id: "1", time: "09:00 AM", available: true },
    { id: "2", time: "10:30 AM", available: true },
    { id: "3", time: "12:00 PM", available: false },
    { id: "4", time: "02:30 PM", available: true },
    { id: "5", time: "04:00 PM", available: true }
  ];

  const serviceTypes = [
    { id: "general", label: "Periodic Service", price: "₹5,499" },
    { id: "ac", label: "AC Service", price: "₹2,199" },
    { id: "wash", label: "Deep Clean", price: "₹999" },
    { id: "repair", label: "Repairs", price: "On Quote" }
  ];

  return (
    <div className="view-container h-full pb-24">
      <div className="calendar-header-card">
        <div className="cal-top-row">
          <div>
            <span className="text-sub">Schedule Service</span>
            <h2 className="text-xl font-bold">November 2025</h2>
          </div>
          <div className="cal-nav">
            <button><ChevronLeft size={20} /></button>
            <button><ChevronRight size={20} /></button>
          </div>
        </div>

        <div className="week-header-mobile">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>

        <div className="days-grid-mobile">
          <span className="empty" /><span className="empty" /><span className="empty" />
          {Array.from({ length: 30 }, (_, i) => i + 1).map(day => (
            <button
              key={day}
              onClick={() => setSelectedDate(day)}
              className={`day-cell ${selectedDate === day ? "selected" : ""}`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="section-title">
        <ClockIcon size={16} className="text-red-500" /> Available Slots
      </div>

      <div className="slots-grid">
        {timeSlots.map(slot => (
          <button
            key={slot.id}
            disabled={!slot.available}
            onClick={() => setSelectedSlot(slot.id)}
            className={`slot-chip ${selectedSlot === slot.id ? "active" : ""} ${!slot.available ? "disabled" : ""}`}
          >
            {slot.time}
          </button>
        ))}
      </div>

      <div className="section-title mt-4">
        <Wrench size={16} className="text-red-500" /> Service Type
      </div>

      <div className="service-scroller">
        {serviceTypes.map(type => (
          <div
            key={type.id}
            onClick={() => setServiceType(type.id)}
            className={`service-card ${serviceType === type.id ? "active" : ""}`}
          >
            <span className="s-name">{type.label}</span>
            <span className="s-price">{type.price}</span>
            {serviceType === type.id && (
              <div className="s-check"><CheckCircle size={14} /></div>
            )}
          </div>
        ))}
      </div>

      <div className="floating-footer slide-up">
        <div className="footer-info">
          <span>Total Estimate</span>
          <strong>{serviceTypes.find(t => t.id === serviceType).price}</strong>
        </div>
        <button
          className="btn-primary"
          style={{ width: "auto", padding: "12px 24px" }}
          onClick={() => setConfirmOpen(true)}
        >
          Confirm Booking
        </button>
      </div>

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} title="">
          <div className="confirmation-content">
              <div className="success-icon-lg">
                  <CheckCircle size={48} color="#10B981" />
              </div>
              <h3>Booking Confirmed!</h3>
              <p className="conf-text">
                  Your appointment is set for <strong>Nov {selectedDate}, {timeSlots.find(s=>s.id === selectedSlot)?.time || '09:00 AM'}</strong>.
              </p>
              
              <div className="info-note">
                  <AlertTriangle size={16} />
                  <span>You will receive an <strong>SMS update</strong> shortly. You can track live progress in the <strong>Tracker</strong> tab.</span>
              </div>

              <button className="btn-primary full-width mt-4" onClick={() => setConfirmOpen(false)}>
                  Okay, Got it
              </button>
          </div>
      </Modal>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [isMobileMenuOpen, setOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Car size={28} color="#ef4444" />
          <span style={{ color: "#ef4444" }}>AutoMate</span>
        </div>
        
        {/* --- NEW: Call Service Center Button (Top Left Navbar area) --- */}
        <a href="tel:+919999999999" className="call-btn-sidebar">
           <Phone size={18} /> Call Service Center
        </a>

        <nav>
          <button onClick={() => setCurrentView("dashboard")} className={currentView === "dashboard" ? "active" : ""}>
            <Home size={20} /> Dashboard
          </button>
          <button onClick={() => setCurrentView("tracker")} className={currentView === "tracker" ? "active" : ""}>
            <Activity size={20} /> Tracker
          </button>
          <button onClick={() => setCurrentView("schedule")} className={currentView === "schedule" ? "active" : ""}>
            <Calendar size={20} /> Booking
          </button>
        </nav>
      </aside>

      <main className="main-content">
        <div className="mobile-header">
          <div className="brand"><Car size={24} color="#ef4444" /> AutoMate</div>
          <button onClick={() => setOpen(!isMobileMenuOpen)} className="hamburger">☰</button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu slide-down">
             {/* Mobile Call Button */}
            <a href="tel:+919999999999" className="mobile-call-btn">
              <Phone size={18} /> Call Center
            </a>
            <button onClick={() => { setCurrentView("dashboard"); setOpen(false); }}>Dashboard</button>
            <button onClick={() => { setCurrentView("tracker"); setOpen(false); }}>Tracker</button>
            <button onClick={() => { setCurrentView("schedule"); setOpen(false); }}>Booking</button>
          </div>
        )}

        <div className="content-scroll">
          {currentView === "dashboard" && <DashboardView navigate={setCurrentView} />}
          {currentView === "tracker" && <ServiceTracker />}
          {currentView === "schedule" && <BookingView />}
        </div>
      </main>
    </div>
  );
}