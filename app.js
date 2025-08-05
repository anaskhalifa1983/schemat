// Optimized Application JavaScript with performance improvements

// Data management with lazy loading
const DataManager = {
    scheduleData: null,
    dayDescriptions: null,
    
    async loadScheduleData() {
        if (this.scheduleData) return this.scheduleData;
        
        // Simulate API call with caching
        const cached = sessionStorage.getItem('scheduleData');
        if (cached) {
            this.scheduleData = JSON.parse(cached);
            return this.scheduleData;
        }
        
        // Load data (in real app, this would be an API call)
        this.scheduleData = {
            monday: [
                { time: "05:30-06:30", activity: "🌅 Morgon Foundation", description: "Andlig reflektion, intention-setting för dagen" },
                { time: "06:30-07:30", activity: "📚 Deep Learning", description: "Focused study när mind är fresh" },
                { time: "07:30-09:00", activity: "👨‍👩‍👧‍👦 Familj & Prep", description: "Quality family time, breakfast" },
                { time: "09:00-12:00", activity: "🎯 High-Impact Work", description: "Most challenging tasks, peak cognitive hours" },
                { time: "12:00-13:00", activity: "🍽️ Mindful Lunch", description: "Nutritious meal, mental reset" },
                { time: "13:00-17:00", activity: "💼 Productive Flow", description: "Meetings, collaboration, admin" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Family Priority", description: "Full presence med family, dinner" },
                { time: "19:00-20:30", activity: "📖 Personal Development", description: "Reading, reflection, skill-building" },
                { time: "20:30-22:00", activity: "🌙 Evening Wind-Down", description: "Family time, preparation för tomorrow" }
            ],
            tuesday: [
                { time: "05:30-06:30", activity: "💪 Power Morning", description: "Intensive workout, peak performance prep" },
                { time: "06:30-07:30", activity: "🧠 Strategic Thinking", description: "High-level planning, problem-solving" },
                { time: "07:30-09:00", activity: "👨‍👩‍👧‍👦 Family Connection", description: "Engaged family time, supportive send-off" },
                { time: "09:00-12:00", activity: "🚀 Peak Performance Work", description: "Most demanding projects, complex decisions" },
                { time: "12:00-13:00", activity: "⚡ Energy Restoration", description: "Nutritious meal, power nap/meditation" },
                { time: "13:00-17:00", activity: "🎯 Focused Execution", description: "Implementation, productive meetings" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Family Excellence", description: "Quality time, engaging conversations" },
                { time: "19:00-20:30", activity: "📈 Skill Development", description: "Advanced learning, professional development" },
                { time: "20:30-22:00", activity: "🎯 Next-Day Prep", description: "Strategic planning för tomorrow" }
            ],
            wednesday: [
                { time: "05:30-06:30", activity: "⚖️ Balanced Morning", description: "Movement, meditation, balanced start" },
                { time: "06:30-07:30", activity: "🌱 Growth & Learning", description: "Sustainable learning approach" },
                { time: "07:30-09:00", activity: "👨‍👩‍👧‍👦 Nurturing Family Time", description: "Caring interactions, balanced attention" },
                { time: "09:00-12:00", activity: "🔄 Steady Progress", description: "Consistent productive work" },
                { time: "12:00-13:00", activity: "🧘 Mindful Break", description: "Reflective meal, mindfulness practice" },
                { time: "13:00-17:00", activity: "📊 Balanced Productivity", description: "Mix av focused work och collaboration" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Quality Family Connection", description: "Engaged family time, meaningful conversations" },
                { time: "19:00-20:30", activity: "💡 Wisdom Integration", description: "Reflection on lessons learned" },
                { time: "20:30-22:00", activity: "🌅 Tomorrow's Foundation", description: "Gentle preparation, intention setting" }
            ],
            thursday: [
                { time: "05:00-06:30", activity: "🕌 Extended Spiritual Practice", description: "Djupare andlig tid för connection, guidance" },
                { time: "06:30-07:30", activity: "📖 Wisdom Study", description: "Study för wisdom och leadership perspective" },
                { time: "07:30-09:00", activity: "👨‍👩‍👧‍👦 Leadership Family Time", description: "Model leadership genom caring presence" },
                { time: "09:00-12:00", activity: "🌍 Strategic Leadership Work", description: "Community impact work, visionary planning" },
                { time: "12:00-13:00", activity: "🤲 Gratitude & Reflection", description: "Mindful meal med gratitude practice" },
                { time: "13:00-17:00", activity: "💼 Impactful Work", description: "Work som creates positive impact" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Wisdom Family Time", description: "Share wisdom, model values" },
                { time: "19:00-20:30", activity: "📚 Community Learning", description: "Study för community service capacity" },
                { time: "20:30-22:00", activity: "🌟 Vision & Planning", description: "Long-term vision, strategic planning" }
            ],
            friday: [
                { time: "05:30-06:30", activity: "🎨 Creative Morning Flow", description: "Creative expression, innovative thinking" },
                { time: "06:30-07:30", activity: "✨ Inspiration Time", description: "Inspiring content, vision work" },
                { time: "07:30-09:00", activity: "👨‍👩‍👧‍👦 Joyful Family Time", description: "Playful, creative family interactions" },
                { time: "09:00-12:00", activity: "🚀 Creative Problem Solving", description: "Innovative work, creative solutions" },
                { time: "12:00-13:00", activity: "🎉 Celebration Break", description: "Acknowledge accomplishments, celebrate progress" },
                { time: "13:00-17:00", activity: "✅ Completion Focus", description: "Finish week's tasks med excellence" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Weekend Transition", description: "Begin weekend mood med family" },
                { time: "19:00-20:30", activity: "🎨 Personal Creative Expression", description: "Personal creative projects, artistic expression" },
                { time: "20:30-22:00", activity: "🌅 Weekend Preparation", description: "Mental transition, gratitude för week" }
            ],
            saturday: [
                { time: "07:00-08:00", activity: "🌅 Gentle Awakening", description: "Slower morning routine, peaceful transition" },
                { time: "08:00-10:00", activity: "👨‍👩‍👧‍👦 Family Breakfast", description: "Extended family breakfast, meaningful conversations" },
                { time: "10:00-12:00", activity: "🏡 Home & Personal Care", description: "Home maintenance, personal organization" },
                { time: "12:00-14:00", activity: "👨‍👩‍👧‍👦 Family Activity Time", description: "Fun family activities, outdoor time" },
                { time: "14:00-15:00", activity: "💆‍♂️ Personal Restoration", description: "Self-care activities, relaxation" },
                { time: "15:00-17:00", activity: "🌳 Nature & Recreation", description: "Outdoor activities, recreational pursuits" },
                { time: "17:00-19:00", activity: "👨‍👩‍👧‍👦 Family Dinner", description: "Special family dinner, sharing stories" },
                { time: "19:00-21:00", activity: "🎭 Entertainment & Joy", description: "Family entertainment, movies, games" },
                { time: "21:00-22:00", activity: "🌙 Peaceful Evening", description: "Gentle wind-down, gratitude reflection" }
            ],
            sunday: [
                { time: "07:00-08:30", activity: "🌅 Reflective Morning", description: "Peaceful morning routine, week reflection" },
                { time: "08:30-10:00", activity: "👨‍👩‍👧‍👦 Meaningful Family Time", description: "Deep family conversations, sharing highlights" },
                { time: "10:00-12:00", activity: "📝 Week Review", description: "Systematic review av accomplishments och lessons" },
                { time: "12:00-14:00", activity: "🍽️ Leisurely Family Lunch", description: "Extended family meal, relaxed conversations" },
                { time: "14:00-16:00", activity: "📅 Strategic Week Planning", description: "Thoughtful planning för upcoming week" },
                { time: "16:00-18:00", activity: "🌱 Personal Growth Integration", description: "Apply insights, set development goals" },
                { time: "18:00-19:30", activity: "👨‍👩‍👧‍👦 Family Vision Time", description: "Share dreams, align on family direction" },
                { time: "19:30-21:00", activity: "📚 Inspirational Learning", description: "Read inspiring material för excellent week" },
                { time: "21:00-22:00", activity: "⚡ Monday Anticipation", description: "Build excited anticipation för fresh start" }
            ]
        };
        
        sessionStorage.setItem('scheduleData', JSON.stringify(this.scheduleData));
        return this.scheduleData;
    },
    
    async loadDayDescriptions() {
        if (this.dayDescriptions) return this.dayDescriptions;
        
        this.dayDescriptions = {
            monday: { theme: "🌅 Foundation & Fresh Start", summary: "Sätt tonen för veckan med kraftfull morning routine." },
            tuesday: { theme: "💪 Power & Peak Performance", summary: "Maximera produktivitet med peak performance execution." },
            wednesday: { theme: "⚖️ Balance & Sustainable Growth", summary: "Perfect balance mellan action och restoration." },
            thursday: { theme: "🕌 Spiritual Depth & Leadership", summary: "Djupare andlig connection som foundation för leadership." },
            friday: { theme: "🎨 Creativity & Completion", summary: "Innovativ completion och celebration av progress." },
            saturday: { theme: "🏡 Family & Restoration", summary: "Quality family time och gentle self-care." },
            sunday: { theme: "📝 Reflection & Preparation", summary: "Extract wisdom och prepare för upcoming adventures." }
        };
        
        return this.dayDescriptions;
    }
};

// DOM utilities for better performance
const DOMUtils = {
    // Efficient DOM creation
    createElement(tag, className, innerHTML) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (innerHTML) element.innerHTML = innerHTML;
        return element;
    },
    
    // Efficient DOM updates using DocumentFragment
    updateElementContent(element, content) {
        if (typeof content === 'string') {
            element.innerHTML = content;
        } else if (content instanceof DocumentFragment) {
            element.innerHTML = '';
            element.appendChild(content);
        }
    },
    
    // Batch DOM operations
    batchDOMUpdates(updates) {
        const fragment = document.createDocumentFragment();
        updates.forEach(update => {
            const element = update.element;
            const content = update.content;
            if (typeof content === 'string') {
                element.innerHTML = content;
            } else {
                element.appendChild(content);
            }
        });
    }
};

// Main application class
class TransformationApp {
    constructor() {
        this.currentView = 'week-overview';
        this.loadedSchedules = new Set();
        this.timeUpdateInterval = null;
        this.init();
    }
    
    async init() {
        await this.loadInitialData();
        this.setupEventListeners();
        this.updateCurrentTime();
        this.generateWeekGrid();
        this.startTimeUpdates();
    }
    
    async loadInitialData() {
        // Load data in parallel
        await Promise.all([
            DataManager.loadScheduleData(),
            DataManager.loadDayDescriptions()
        ]);
    }
    
    setupEventListeners() {
        // Prevent zoom on double tap
        document.addEventListener('gesturestart', e => e.preventDefault());
        
        // Intersection Observer for lazy loading
        this.setupLazyLoading();
    }
    
    setupLazyLoading() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const day = entry.target.dataset.day;
                    if (day && !this.loadedSchedules.has(day)) {
                        this.loadDaySchedule(day);
                    }
                }
            });
        }, { threshold: 0.1 });
        
        // Observe day views
        document.querySelectorAll('[data-day]').forEach(el => {
            observer.observe(el);
        });
    }
    
    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
        const dateString = now.toLocaleDateString('sv-SE', { weekday: 'long', month: 'long', day: 'numeric' });
        
        const currentTimeEl = document.getElementById('currentTime');
        if (currentTimeEl) {
            currentTimeEl.innerHTML = `${timeString}<br><small>${dateString}</small>`;
        }
    }
    
    startTimeUpdates() {
        this.timeUpdateInterval = setInterval(() => {
            this.updateCurrentTime();
        }, 60000); // Update every minute
    }
    
    async generateWeekGrid() {
        const weekGrid = document.getElementById('weekGrid');
        if (!weekGrid) return;
        
        const dayDescriptions = await DataManager.loadDayDescriptions();
        const now = new Date();
        const currentDay = now.getDay();
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const dayNames = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];
        
        const fragment = document.createDocumentFragment();
        
        days.forEach((day, index) => {
            const isToday = (index + 1) % 7 === currentDay;
            const dayData = dayDescriptions[day];
            
            const dayCard = DOMUtils.createElement('div', `day-card ${day} ${isToday ? 'today' : ''}`);
            dayCard.onclick = () => this.showView(day);
            
            dayCard.innerHTML = `
                <div class="day-header ${day}">
                    ${dayNames[index]}
                    ${isToday ? '<div class="today-indicator">IDAG</div>' : ''}
                </div>
                <div class="day-content">
                    <div class="day-theme">${dayData.theme}</div>
                    <div class="day-description">${dayData.summary}</div>
                </div>
            `;
            
            fragment.appendChild(dayCard);
        });
        
        weekGrid.innerHTML = '';
        weekGrid.appendChild(fragment);
    }
    
    async loadDaySchedule(day) {
        if (this.loadedSchedules.has(day)) return;
        
        const scheduleEl = document.getElementById(`${day}Schedule`);
        if (!scheduleEl) return;
        
        const scheduleData = await DataManager.loadScheduleData();
        const schedule = scheduleData[day];
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        
        const fragment = document.createDocumentFragment();
        
        schedule.forEach((block) => {
            const [startTime] = block.time.split('-');
            const [hours, minutes] = startTime.split(':').map(Number);
            const blockTime = hours * 60 + minutes;
            
            const isCurrentBlock = Math.abs(currentTime - blockTime) < 60;
            
            const timeBlock = DOMUtils.createElement('div', `time-block ${isCurrentBlock ? 'current' : ''}`);
            timeBlock.innerHTML = `
                <div class="time">${block.time}</div>
                <div class="activity">${block.activity}</div>
                <div class="description">${block.description}</div>
            `;
            
            fragment.appendChild(timeBlock);
        });
        
        scheduleEl.innerHTML = '';
        scheduleEl.appendChild(fragment);
        this.loadedSchedules.add(day);
    }
    
    showView(viewId) {
        // Use requestAnimationFrame for smooth transitions
        requestAnimationFrame(() => {
            document.querySelectorAll('.view').forEach(view => {
                view.classList.remove('active');
            });
            
            const targetView = document.getElementById(viewId);
            if (targetView) {
                targetView.classList.add('active');
                this.currentView = viewId;
                
                if (viewId !== 'week-overview') {
                    this.loadDaySchedule(viewId);
                    document.body.className = `${viewId}-scheme`;
                } else {
                    document.body.className = '';
                }
            }
        });
    }
    
    goToToday() {
        const now = new Date();
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const currentDay = dayNames[now.getDay()];
        this.showView(currentDay);
    }
    
    showWeeklyReflection() {
        alert('Veckoreflektionsfunktion kommer snart! 📝');
    }
    
    resetWeek() {
        if (confirm('Starta om veckan?')) {
            alert('Veckan återställd! 🔄');
        }
    }
    
    destroy() {
        if (this.timeUpdateInterval) {
            clearInterval(this.timeUpdateInterval);
        }
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new TransformationApp();
});

// Export for global access
window.app = app;