import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Sparkles,
  Search,
  Filter,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import TaskList from '../components/planner/TaskList';
import TaskForm from '../components/planner/TaskForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { taskService } from '../services/taskService';
import { aiService } from '../services/aiService';

export const Planner = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, pending, completed
  const [categoryFilter, setCategoryFilter] = useState('all'); // all, personal, study, business
  const [priorityFilter, setPriorityFilter] = useState('all'); // all, high, medium, low

  // Task Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [savingTask, setSavingTask] = useState(false);

  // AI Plan state
  const [aiPlanModalOpen, setAiPlanModalOpen] = useState(false);
  const [generatingPlan, setGeneratingPlan] = useState(false);
  const [aiPlan, setAiPlan] = useState(null);
  const [planError, setPlanError] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const filters = {};
      if (search.trim()) filters.search = search.trim();
      if (statusFilter === 'pending') filters.completed = 'false';
      if (statusFilter === 'completed') filters.completed = 'true';
      if (categoryFilter !== 'all') filters.category = categoryFilter;
      if (priorityFilter !== 'all') filters.priority = priorityFilter;

      const data = await taskService.getTasks(filters);
      setTasks(data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks.');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, categoryFilter, priorityFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setSavingTask(true);
      if (editingTask) {
        await taskService.updateTask(editingTask._id, formData);
      } else {
        await taskService.createTask(formData);
      }
      setIsModalOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setError(err.message || 'Failed to save task.');
    } finally {
      setSavingTask(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updated = !task.completed;
      // Optimistic update
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? { ...t, completed: updated } : t))
      );
      await taskService.updateTask(task._id, { completed: updated });
    } catch (err) {
      setError(err.message || 'Failed to update task status.');
      fetchTasks();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      setTasks((prev) => prev.filter((t) => t._id !== id));
      await taskService.deleteTask(id);
    } catch (err) {
      setError(err.message || 'Failed to delete task.');
      fetchTasks();
    }
  };

  const handleGenerateAiPlan = async () => {
    try {
      setGeneratingPlan(true);
      setPlanError(null);
      const plan = await aiService.generateDailyPlan();
      setAiPlan(plan);
      setAiPlanModalOpen(true);
    } catch (err) {
      setPlanError(err.message || 'Failed to generate AI plan. Please ensure you have active tasks.');
      setAiPlanModalOpen(true);
    } finally {
      setGeneratingPlan(false);
    }
  };

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      {/* Header and Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <h1 className="text-2xl font-bold text-[#202123] tracking-tight">Daily Planner</h1>
          <p className="text-sm text-[#737373] mt-0.5">
            Organize tasks, prioritize focus blocks, and generate AI schedules.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            onClick={handleGenerateAiPlan}
            loading={generatingPlan}
            variant="secondary"
            icon={Sparkles}
            className="text-[#16A36A] border-[#16A36A]/30 hover:bg-[#16A36A]/5"
          >
            Generate AI Plan
          </Button>

          <Button
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
            }}
            variant="primary"
            icon={Plus}
          >
            Add Task
          </Button>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchTasks} />}

      {/* Filter & Search Bar */}
      <div className="p-4 bg-[#F7F7F8] rounded-xl border border-[#E5E7EB] space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none focus:border-[#202123]"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="personal">Personal</option>
            <option value="study">Study</option>
            <option value="business">Business</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Task List or Loader */}
      {loading ? (
        <Loader message="Loading tasks..." />
      ) : (
        <TaskList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onEdit={(task) => {
            setEditingTask(task);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
          onAddNew={() => {
            setEditingTask(null);
            setIsModalOpen(true);
          }}
        />
      )}

      {/* Task Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        description={
          editingTask
            ? 'Update task details and deadlines.'
            : 'Add a new action item to your planner.'
        }
      >
        <TaskForm
          initialData={editingTask}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
          loading={savingTask}
        />
      </Modal>

      {/* AI Daily Plan Result Modal */}
      <Modal
        isOpen={aiPlanModalOpen}
        onClose={() => setAiPlanModalOpen(false)}
        title="AI-Generated Daily Schedule"
        description="DayPilot AI analyzed your pending tasks and structured an optimal focus schedule."
        maxWidth="max-w-2xl"
      >
        {planError ? (
          <div className="space-y-4">
            <ErrorMessage message={planError} />
            <p className="text-xs text-[#737373]">
              Tip: Make sure you have created at least one active, uncompleted task before requesting an AI daily plan.
            </p>
          </div>
        ) : aiPlan ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#16A36A]/10 border border-[#16A36A]/20">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#16A36A] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Coach Focus Note</span>
              </div>
              <p className="text-xs text-[#202123] leading-relaxed">{aiPlan.aiSummary}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737373] mb-2.5">
                Time-Blocked Schedule
              </h4>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {aiPlan.tasks?.map((slot, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#F7F7F8] rounded-lg border border-[#E5E7EB] flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#16A36A]">
                        {slot.startTime} – {slot.endTime}
                      </span>
                      <p className="font-medium text-[#202123] mt-0.5">{slot.title}</p>
                      {slot.reason && (
                        <p className="text-[11px] text-[#737373] mt-0.5">{slot.reason}</p>
                      )}
                    </div>
                    <Clock className="w-4 h-4 text-[#737373] shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[#E5E7EB]">
              <Button onClick={() => setAiPlanModalOpen(false)} variant="primary">
                Done
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
};

export default Planner;
