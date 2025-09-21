import React, { useState } from 'react';
import { Calendar, Home, CheckSquare, BarChart3, Bot, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

// Sample task data
const sampleTasks = {
  25: [{ priority: 'high', title: 'Website Redesign Meeting' }],
  27: [{ priority: 'medium', title: 'Code Review' }],
  30: [{ priority: 'low', title: 'Documentation Update' }],
  2: [{ priority: 'high', title: 'Client Presentation' }],
  5: [{ priority: 'medium', title: 'Team Building Event' }],
  8: [{ priority: 'low', title: 'Office Cleanup' }],
  12: [{ priority: 'high', title: 'Product Launch' }],
  15: [{ priority: 'medium', title: 'Quarterly Review' }],
  18: [{ priority: 'low', title: 'Equipment Maintenance' }],
  22: [{ priority: 'high', title: 'Security Audit' }]
};

const taskTableData = [
  {
    name: 'Website Redesign',
    priority: 'high',
    status: 'pending',
    progress: 75,
    dueDate: 'Dec 28, 2024'
  },
  {
    name: 'Database Migration',
    priority: 'medium',
    status: 'completed',
    progress: 100,
    dueDate: 'Dec 15, 2024'
  },
  {
    name: 'Documentation Update',
    priority: 'low',
    status: 'overdue',
    progress: 30,
    dueDate: 'Dec 20, 2024'
  },
  {
    name: 'Security Audit',
    priority: 'high',
    status: 'pending',
    progress: 10,
    dueDate: 'Jan 5, 2025'
  }
];

const scheduleData = [
  { time: '9:00 AM', task: 'Team standup meeting - Discuss project progress' },
  { time: '11:30 AM', task: 'Review quarterly reports and prepare presentation' },
  { time: '2:00 PM', task: 'Client call - Project requirements discussion' },
  { time: '4:30 PM', task: 'Code review session with development team' }
];

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'tasks', icon: CheckSquare, label: 'Task Manager' },
    { id: 'calendar', icon: Calendar, label: 'Calendar View' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'ai-assistant', icon: Bot, label: 'AI Assistant' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <nav className="w-64 bg-white/95 backdrop-blur-sm border-r border-white/20 shadow-xl">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Claude AI Tasks
        </h1>
      </div>
      <ul className="px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

// Calendar Component
const CalendarComponent = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const generateCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Previous month's trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        isOtherMonth: true,
        tasks: []
      });
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isOtherMonth: false,
        tasks: sampleTasks[day] || []
      });
    }

    // Next month's leading days
    const totalCells = 42;
    const remainingCells = totalCells - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      days.push({
        day,
        isOtherMonth: true,
        tasks: []
      });
    }

    return days;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const monthYear = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const calendarDays = generateCalendar();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📅 Task Calendar</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => changeMonth(-1)}
            className="p-2 rounded-lg bg-blue-600 text-white hover:bg-purple-600 transition-all duration-300 transform hover:scale-110"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-xl font-semibold text-gray-700 min-w-[200px] text-center">
            {monthYear}
          </h3>
          <button
            onClick={() => changeMonth(1)}
            className="p-2 rounded-lg bg-blue-600 text-white hover:bg-purple-600 transition-all duration-300 transform hover:scale-110"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="bg-blue-600 text-white font-semibold p-3 text-center rounded-t-lg">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 rounded-lg overflow-hidden">
        {calendarDays.map((dayData, index) => (
          <div
            key={index}
            className={`min-h-[80px] p-2 text-center relative cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              dayData.isOtherMonth
                ? 'bg-gray-100 text-gray-400'
                : 'bg-white hover:bg-blue-50'
            }`}
          >
            <span className="text-sm font-medium">{dayData.day}</span>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1">
              {dayData.tasks.map((task, taskIndex) => (
                <div
                  key={taskIndex}
                  className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}
                  title={task.title}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm text-gray-600">High Priority</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span className="text-sm text-gray-600">Medium Priority</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm text-gray-600">Low Priority</span>
        </div>
      </div>
    </div>
  );
};

// Schedule Component
const Schedule = () => (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">⏰ Today's Schedule</h2>
    <div className="space-y-4">
      {scheduleData.map((item, index) => (
        <div
          key={index}
          className="flex items-center p-4 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-600 transition-all duration-300 hover:transform hover:translate-x-2 hover:shadow-lg"
        >
          <div className="font-bold text-blue-600 mr-4 min-w-[80px]">
            {item.time}
          </div>
          <div className="text-gray-700">{item.task}</div>
        </div>
      ))}
    </div>
  </div>
);

// Task Completion Table
const TaskCompletionTable = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500 text-white';
      case 'pending': return 'bg-yellow-500 text-white';
      case 'overdue': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Task Completion Overview</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <th className="p-4 text-left rounded-tl-xl">Task Name</th>
              <th className="p-4 text-left">Priority</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Progress</th>
              <th className="p-4 text-left rounded-tr-xl">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {taskTableData.map((task, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-blue-50 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <td className="p-4 font-medium text-gray-800">{task.name}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600 mt-1">{task.progress}%</span>
                </td>
                <td className="p-4 text-gray-700">{task.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Feature Card Component
const FeatureCard = ({ icon, title, description, buttonText, onClick }) => (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl transition-all duration-300 hover:transform hover:translateY-[-10px] hover:shadow-2xl">
    <div className="text-4xl mb-4 text-center">{icon}</div>
    <h3 className="text-xl font-bold text-blue-600 mb-3">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <button
      onClick={onClick}
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
    >
      {buttonText}
    </button>
  </div>
);

// Main Dashboard Component
const Dashboard = () => (
  <div className="space-y-8">
    {/* Welcome Section */}
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
        Hello! I'm Claude
      </h1>
      <p className="text-xl text-gray-600">
        Welcome to your intelligent task management system. I'm here to help you stay organized and productive!
      </p>
    </div>

    <CalendarComponent />
    <Schedule />
    <TaskCompletionTable />
  </div>
);

// Additional Pages Components
const TaskManager = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-8">📋 Advanced Task Manager</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <FeatureCard
        icon="✨"
        title="Smart Task Creation"
        description="Create tasks with natural language processing. Just describe what you need to do, and I'll organize it with proper priorities and deadlines."
        buttonText="Create New Task"
        onClick={() => alert('Smart task creation feature coming soon!')}
      />
      <FeatureCard
        icon="🔄"
        title="Automated Scheduling"
        description="Let AI automatically schedule your tasks based on priority, estimated time, and your availability patterns."
        buttonText="Auto-Schedule"
        onClick={() => alert('Automated scheduling feature coming soon!')}
      />
      <FeatureCard
        icon="📈"
        title="Progress Tracking"
        description="Advanced progress tracking with time estimates, completion predictions, and productivity insights."
        buttonText="View Progress"
        onClick={() => alert('Progress tracking feature coming soon!')}
      />
    </div>
  </div>
);

const CalendarView = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-8">📅 Full Calendar View</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FeatureCard
        icon="📆"
        title="Interactive Calendar"
        description="Drag and drop tasks, set recurring events, and get intelligent scheduling suggestions based on your patterns."
        buttonText="Open Calendar"
        onClick={() => alert('Interactive calendar feature coming soon!')}
      />
      <FeatureCard
        icon="⏰"
        title="Time Blocking"
        description="Automatically block time for important tasks and get notifications for optimal work periods."
        buttonText="Set Time Blocks"
        onClick={() => alert('Time blocking feature coming soon!')}
      />
    </div>
  </div>
);

const Analytics = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-8">📊 Productivity Analytics</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <FeatureCard
        icon="📈"
        title="Performance Metrics"
        description="Track your productivity trends, completion rates, and identify patterns in your work habits."
        buttonText="View Metrics"
        onClick={() => alert('Performance metrics feature coming soon!')}
      />
      <FeatureCard
        icon="🎯"
        title="Goal Tracking"
        description="Set and monitor long-term goals with milestone tracking and achievement celebrations."
        buttonText="Set Goals"
        onClick={() => alert('Goal tracking feature coming soon!')}
      />
      <FeatureCard
        icon="💡"
        title="AI Insights"
        description="Get personalized recommendations to improve your productivity based on your work patterns."
        buttonText="Get Insights"
        onClick={() => alert('AI insights feature coming soon!')}
      />
    </div>
  </div>
);

const AIAssistant = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-8">🤖 AI Assistant Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <FeatureCard
        icon="💬"
        title="Natural Language Interface"
        description="Communicate with your task manager using natural language. Ask questions, create tasks, and get updates conversationally."
        buttonText="Start Chat"
        onClick={() => alert('Natural language interface coming soon!')}
      />
      <FeatureCard
        icon="🔮"
        title="Predictive Planning"
        description="AI predicts task duration, suggests optimal scheduling, and warns about potential conflicts."
        buttonText="Enable Predictions"
        onClick={() => alert('Predictive planning feature coming soon!')}
      />
      <FeatureCard
        icon="🚨"
        title="Smart Notifications"
        description="Intelligent alerts that learn your preferences and notify you at the perfect moments."
        buttonText="Configure Alerts"
        onClick={() => alert('Smart notifications feature coming soon!')}
      />
    </div>
  </div>
);

const SettingsPage = () => (
  <div>
    <h2 className="text-3xl font-bold text-gray-800 mb-8">⚙️ Settings & Preferences</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <FeatureCard
        icon="🎨"
        title="Customize Interface"
        description="Personalize your dashboard with themes, layouts, and widget preferences."
        buttonText="Customize"
        onClick={() => alert('Interface customization coming soon!')}
      />
      <FeatureCard
        icon="🔄"
        title="Integration Settings"
        description="Connect with your favorite apps: Google Calendar, Slack, Trello, and more."
        buttonText="Manage Integrations"
        onClick={() => alert('Integration settings coming soon!')}
      />
      <FeatureCard
        icon="🔒"
        title="Privacy & Security"
        description="Manage your data privacy settings and security preferences."
        buttonText="Security Settings"
        onClick={() => alert('Privacy & security settings coming soon!')}
      />
    </div>
  </div>
);

// Main App Component
const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'tasks': return <TaskManager />;
      case 'calendar': return <CalendarView />;
      case 'analytics': return <Analytics />;
      case 'ai-assistant': return <AIAssistant />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="flex min-h-screen">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="animate-fadeIn">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;