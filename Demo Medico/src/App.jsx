import React from 'react';
import './App.css';
import { 
  LayoutDashboard, Calendar, MessageSquare, Pill, FlaskConical, Bed, LifeBuoy, Settings,
  Users, BookOpen, Stethoscope, CalendarDays, MoreHorizontal, Search,
  Baby, HeartPulse, Activity, Ear, Brain, Heart, Bone, ShieldAlert, ChevronDown, MoveRight, MoveLeft
} from 'lucide-react';

function App() {
  return (
    <div className="glass-panel app-container">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"></div>
          <span>Hourglass</span>
        </div>
        
        <nav className="nav-menu">
          <a href="#" className="nav-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <Calendar size={20} />
            <span>Appointments</span>
          </a>
          <a href="#" className="nav-item">
            <MessageSquare size={20} />
            <span>Messages</span>
          </a>
          <a href="#" className="nav-item">
            <Pill size={20} />
            <span>Pharmacy</span>
          </a>
          <a href="#" className="nav-item">
            <FlaskConical size={20} />
            <span>Laboratory</span>
          </a>
          <a href="#" className="nav-item">
            <Bed size={20} />
            <span>Inpatient</span>
          </a>
          <a href="#" className="nav-item nav-item-bottom">
            <LifeBuoy size={20} />
            <span>Support</span>
          </a>
          <a href="#" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1>Welcome</h1>
        
        {/* Large Appointment Card */}
        <section className="appointment-card glass-card">
          <div className="appointment-info">
            <h3>Your Appointment</h3>
            <h2>Dr. Haylie Philips</h2>
            <div className="appointment-meta">
              <div className="appointment-meta-item">
                <CalendarDays size={16} />
                <span>Monday, 06 Oct 2025 • 07.45</span>
              </div>
              <div className="appointment-meta-item">
                <span>A-03 • HP-061025-003</span>
              </div>
            </div>
          </div>
          {/* Using a placeholder for the doctor's photo */}
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300" alt="Dr. Haylie Philips" className="doctor-image" />
        </section>

        {/* Action Circles */}
        <section className="action-buttons">
          <div className="action-item">
            <div className="circle-btn"><Pill size={24} /></div>
            <span>Pharmacy</span>
          </div>
          <div className="action-item">
            <div className="circle-btn"><Users size={24} /></div>
            <span>My Queue</span>
          </div>
          <div className="action-item">
            <div className="circle-btn"><BookOpen size={24} /></div>
            <span>Book</span>
          </div>
          <div className="action-item">
            <div className="circle-btn"><Stethoscope size={24} /></div>
            <span>Doctors</span>
          </div>
          <div className="action-item">
            <div className="circle-btn"><CalendarDays size={24} /></div>
            <span>Schedule</span>
          </div>
          <div className="action-item">
            <div className="circle-btn"><MoreHorizontal size={24} /></div>
            <span>More</span>
          </div>
        </section>

        {/* Bottom Columns */}
        <section className="content-columns">
          {/* Health Tips */}
          <div>
            <h2>Health Tips</h2>
            <div className="health-tips-list glass-card" style={{padding: '1.5rem', background: 'rgba(255,255,255,0.3)'}}>
              <div className="tip-card">
                <img src="https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=150&h=150" alt="Stay Hydrated" className="tip-image"/>
                <div className="tip-content">
                  <h4>Stay Hydrated</h4>
                  <p>Drink enough water to support energy and focus.</p>
                </div>
              </div>
              <div className="tip-card">
                <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=150&h=150" alt="Move" className="tip-image"/>
                <div className="tip-content">
                  <h4>Move Every Hour</h4>
                  <p>Stand up and stretch briefly to keep your body active.</p>
                </div>
              </div>
              <div className="tip-card">
                <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=150&h=150" alt="Greens" className="tip-image"/>
                <div className="tip-content">
                  <h4>Eat More Greens</h4>
                  <p>Add vegetables to every meal for better nutrition.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Result & History */}
          <div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h2>Result & History</h2>
              <div style={{display: 'flex', gap: '0.5rem'}}>
                <MoveLeft size={16} /> <MoveRight size={16} />
              </div>
            </div>
            
            <div className="glass-card" style={{padding: '1.5rem', background: 'rgba(255,255,255,0.3)'}}>
              <div className="history-list">
                <div className="history-item active">
                  <div className="history-header">
                    <span className="history-title">Diagnosis Terakhir</span>
                    <span className="history-date">12 Okt 2025</span>
                  </div>
                  <div className="history-desc">Flu Ringan</div>
                </div>
                
                <div className="history-item active">
                  <div className="history-header">
                    <span className="history-title">Obat</span>
                  </div>
                  <div className="history-desc">Paracetamol 500mg (5 hari)</div>
                </div>

                <div className="history-item">
                  <div className="history-header">
                    <span className="history-title">Hasil Lab</span>
                    <span className="history-date">06 Sep 2025</span>
                  </div>
                  <div className="history-desc">CBC — Normal</div>
                </div>

                <div className="history-item">
                  <div className="history-header">
                    <span className="history-title">Kunjungan Terakhir</span>
                    <span className="history-date">02 Agu 2025</span>
                  </div>
                  <div className="history-desc">Poli Umum</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Right Panel */}
      <aside className="right-panel">
        <h2 style={{marginBottom: '1rem'}}>Find a doctor</h2>
        <div className="search-container">
          <input type="text" className="glass-input" placeholder="Cari di sini..." />
          <Search className="search-icon" size={20} />
        </div>

        <div className="specialties-grid">
          <button className="specialty-btn">
            <Stethoscope size={24} strokeWidth={1.5} />
            <span>General</span>
          </button>
          <button className="specialty-btn">
            <Baby size={24} strokeWidth={1.5} />
            <span>Pediatrics</span>
          </button>
          <button className="specialty-btn">
            <HeartPulse size={24} strokeWidth={1.5} />
            <span>Obstetrics &<br/>Gynecology</span>
          </button>
          <button className="specialty-btn">
            <Activity size={24} strokeWidth={1.5} />
            <span>Internal<br/>Medicine</span>
          </button>
          <button className="specialty-btn">
            <Ear size={24} strokeWidth={1.5} />
            <span>Dermatology</span>
          </button>
          <button className="specialty-btn">
            <Brain size={24} strokeWidth={1.5} />
            <span>Mental Health</span>
          </button>
          <button className="specialty-btn">
            <Heart size={24} strokeWidth={1.5} />
            <span>Cardiology</span>
          </button>
          <button className="specialty-btn">
            <Bone size={24} strokeWidth={1.5} />
            <span>Orthopedics</span>
          </button>
          <button className="specialty-btn">
            <ShieldAlert size={24} strokeWidth={1.5} />
            <span>Infectious<br/>Disease</span>
          </button>
        </div>

        <div className="queue-section glass-card queue-card">
          <h3 style={{marginBottom: '1rem'}}>Appointment queue</h3>
          
          <div className="queue-header">
            <div className="queue-doctor-info">
              <span className="queue-dept">Kardiologi</span>
              <span className="queue-name">Dr. James Carter</span>
            </div>
            <ChevronDown size={20} />
          </div>

          <div className="queue-stats">
            <div className="stat-pill">
              <span className="stat-label">Queue</span>
              <span className="stat-value">C15</span>
            </div>
            <div className="stat-pill">
              <span className="stat-label">Urutan</span>
              <span className="stat-value">4 dari 18</span>
            </div>
            <div className="stat-pill">
              <span className="stat-label">ETA</span>
              <span className="stat-value">16:10</span>
            </div>
          </div>
        </div>
      </aside>

    </div>
  );
}

export default App;
