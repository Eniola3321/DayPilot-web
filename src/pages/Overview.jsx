import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck2,
  GraduationCap,
  Briefcase,
  Bell,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { taskService } from '../services/taskService';
import { reminderService } from '../services/reminderService';
import { aiService } from '../services/aiService';
import { businessService } from '../services/businessService';
import { formatDate, getGreeting, formatRelativeTime } from '../utils/formatDate';
import { formatCurrency } from '../utils/formatCurrency';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import Button from '../components/common/Button';

export const Overview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [latestPlan, setLatestPlan] = useState(null);
  const [businessSummary, setBusinessSummary] = useState(null);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all real backend data in parallel
      const [fetchedTasks, fetchedReminders, fetchedPlans, fetchedBusiness] = await Promise.allSettled([
        taskService.getTasks(),
        reminderService.getReminders({ upcoming: true }),
        aiService.getPlans(),
        businessService.getSummary(),
      ]);

      if (fetchedTasks.status === 'fulfilled') {
        setTasks(fetchedTasks.value || []);
      }
      if (fetchedReminders.status === 'fulfilled') {
        setReminders(fetchedReminders.value || []);
      }
      if (fetchedPlans.status === 'fulfilled') {
        const plans = fetchedPlans.value || [];
        setLatestPlan(plans.length > 0 ? plans[0] : null);
      }
      if (fetchedBusiness.status === 'fulfilled') {
        setBusinessSummary(fetchedBusiness.value);
      }
    } catch (err) {
      setError(err.message || 'Failed to load overview data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const completedTasks = tasks.filter((t) => t.completed);
  const pendingTasks = tasks.filter((t) => !t.completed);

  if (loading) {
    return <Loader message="Loading your day overview..." />;
  }

  const todayStr = formatDate(new Date(), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Top Banner / Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#737373] block mb-1">
            {todayStr}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202123] tracking-tight">
            {getGreeting(user?.name ? user.name.split(' ')[0] : 'there')}
          </h1>
          <p className="text-sm text-[#737373] mt-1">
            Here is your daily snapshot and productivity summary.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => navigate('/chat')}
            variant="primary"
            icon={Sparkles}
            size="md"
          >
            Chat with DayPilot
          </Button>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={loadDashboardData} />}

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Completed Tasks */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs hover:border-[#D1D5DB] transition-all">
          <div className="flex items-center justify-between text-[#737373] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Completed Tasks</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-[#16A36A]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#202123]">{completedTasks.length}</div>
          <p className="text-xs text-[#737373] mt-1">Tasks finished</p>
        </div>

        {/* Pending Tasks */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs hover:border-[#D1D5DB] transition-all">
          <div className="flex items-center justify-between text-[#737373] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Remaining Tasks</span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#202123]">{pendingTasks.length}</div>
          <p className="text-xs text-[#737373] mt-1">Ready for action</p>
        </div>

        {/* Upcoming Reminders */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs hover:border-[#D1D5DB] transition-all">
          <div className="flex items-center justify-between text-[#737373] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Upcoming Reminders</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Bell className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#202123]">{reminders.length}</div>
          <p className="text-xs text-[#737373] mt-1">Scheduled alerts</p>
        </div>

        {/* Business Balance */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs hover:border-[#D1D5DB] transition-all">
          <div className="flex items-center justify-between text-[#737373] mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Business Net Balance</span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#202123]">
            {businessSummary ? formatCurrency(businessSummary.netProfit) : '—'}
          </div>
          <p className="text-xs text-[#737373] mt-1">
            {businessSummary ? `${businessSummary.transactionCount} transactions logged` : 'No transactions'}
          </p>
        </div>
      </div>

      {/* AI Daily Summary Section (if plan exists) */}
      {latestPlan && (
        <div className="p-6 rounded-2xl border border-[#16A36A]/20 bg-[#16A36A]/5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#16A36A] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>AI Daily Schedule & Focus</span>
          </div>
          <p className="text-sm text-[#202123] leading-relaxed mb-4">
            {latestPlan.aiSummary || 'Your schedule is optimized for maximum focus.'}
          </p>

          {latestPlan.tasks && latestPlan.tasks.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {latestPlan.tasks.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white rounded-xl border border-[#E5E7EB] text-xs space-y-1 shadow-2xs"
                >
                  <span className="font-semibold text-[#16A36A]">
                    {item.startTime} - {item.endTime}
                  </span>
                  <p className="font-medium text-[#202123] truncate">{item.title}</p>
                  {item.reason && <p className="text-[#737373] text-[11px] truncate">{item.reason}</p>}
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-[#16A36A]/10 flex justify-end">
            <button
              onClick={() => navigate('/planner')}
              className="text-xs font-semibold text-[#16A36A] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View full schedule in Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Tools Navigation Hub */}
      <div>
        <h2 className="text-base font-semibold text-[#202123] mb-4">Your Productivity Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Daily Planner */}
          <div
            onClick={() => navigate('/planner')}
            className="p-5 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#202123]/30 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F8] flex items-center justify-center text-[#202123] mb-4 group-hover:bg-[#202123] group-hover:text-white transition-colors">
                <CalendarCheck2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-[#202123] mb-1">Daily Planner</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Organize tasks with categories, priorities, due dates, and AI scheduling.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#737373] group-hover:text-[#202123]">
              <span>{pendingTasks.length} pending</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Study Assistant */}
          <div
            onClick={() => navigate('/study')}
            className="p-5 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#202123]/30 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F8] flex items-center justify-center text-[#202123] mb-4 group-hover:bg-[#202123] group-hover:text-white transition-colors">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-[#202123] mb-1">Study Assistant</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Break down complex topics, create revision quizzes, and save study notes.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#737373] group-hover:text-[#202123]">
              <span>Study Notes & AI Explainer</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Business Assistant */}
          <div
            onClick={() => navigate('/business')}
            className="p-5 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#202123]/30 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F8] flex items-center justify-center text-[#202123] mb-4 group-hover:bg-[#202123] group-hover:text-white transition-colors">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-[#202123] mb-1">Business Assistant</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Track sales, log expenses, monitor net profit, and generate AI insights.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#737373] group-hover:text-[#202123]">
              <span>Financial Ledger</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Smart Reminders */}
          <div
            onClick={() => navigate('/reminders')}
            className="p-5 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#202123]/30 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F8] flex items-center justify-center text-[#202123] mb-4 group-hover:bg-[#202123] group-hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-[#202123] mb-1">Smart Reminders</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Stay punctual with timely reminders for meetings, deadlines, and daily habits.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#737373] group-hover:text-[#202123]">
              <span>{reminders.length} scheduled</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Section: Immediate Tasks & Immediate Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Tasks Quick List */}
        <div className="p-6 rounded-xl border border-[#E5E7EB] bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#202123]">Tasks for Today</h3>
            <button
              onClick={() => navigate('/planner')}
              className="text-xs font-medium text-[#16A36A] hover:underline cursor-pointer"
            >
              View all ({tasks.length})
            </button>
          </div>

          {pendingTasks.length === 0 ? (
            <div className="text-center py-8 text-[#737373]">
              <p className="text-xs">No pending tasks remaining. Great job!</p>
              <button
                onClick={() => navigate('/planner')}
                className="mt-2 text-xs font-medium text-[#202123] underline"
              >
                Add new task
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingTasks.slice(0, 5).map((task) => (
                <div
                  key={task._id}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F7F7F8] hover:bg-[#F0F0F0] transition-colors"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <p className="text-xs font-medium text-[#202123] truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[#737373]">
                      <span className="capitalize">{task.category || 'personal'}</span>
                      <span>•</span>
                      <span
                        className={`capitalize font-medium ${
                          task.priority === 'high'
                            ? 'text-red-600'
                            : task.priority === 'medium'
                            ? 'text-amber-600'
                            : 'text-gray-500'
                        }`}
                      >
                        {task.priority || 'medium'}
                      </span>
                    </div>
                  </div>
                  {task.dueDate && (
                    <span className="text-[11px] text-[#737373] shrink-0">
                      {formatDate(task.dueDate)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Reminders Quick List */}
        <div className="p-6 rounded-xl border border-[#E5E7EB] bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#202123]">Upcoming Reminders</h3>
            <button
              onClick={() => navigate('/reminders')}
              className="text-xs font-medium text-[#16A36A] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          {reminders.length === 0 ? (
            <div className="text-center py-8 text-[#737373]">
              <p className="text-xs">No upcoming reminders set.</p>
              <button
                onClick={() => navigate('/reminders')}
                className="mt-2 text-xs font-medium text-[#202123] underline"
              >
                Set a reminder
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {reminders.slice(0, 5).map((rem) => (
                <div
                  key={rem._id}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F7F7F8] hover:bg-[#F0F0F0] transition-colors"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <p className="text-xs font-medium text-[#202123] truncate">{rem.title}</p>
                    {rem.description && (
                      <p className="text-[11px] text-[#737373] truncate">{rem.description}</p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[11px] font-semibold text-[#16A36A]">
                      {formatRelativeTime(rem.remindAt)}
                    </span>
                    <p className="text-[10px] text-[#737373]">
                      {formatDate(rem.remindAt, { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Overview;
