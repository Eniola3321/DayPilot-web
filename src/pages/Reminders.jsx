import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Bell, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import ReminderList from '../components/reminders/ReminderList';
import ReminderForm from '../components/reminders/ReminderForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { reminderService } from '../services/reminderService';

export const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter tab: 'all' | 'upcoming' | 'overdue' | 'completed'
  const [activeTab, setActiveTab] = useState('upcoming');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [savingReminder, setSavingReminder] = useState(false);

  const fetchReminders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const filters = {};
      if (activeTab === 'upcoming') filters.upcoming = true;
      else if (activeTab === 'overdue') filters.overdue = true;
      else if (activeTab === 'completed') filters.completed = true;

      const data = await reminderService.getReminders(filters);
      setReminders(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load reminders.');
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setSavingReminder(true);
      if (editingReminder) {
        await reminderService.updateReminder(editingReminder._id, formData);
      } else {
        await reminderService.createReminder(formData);
      }
      setIsModalOpen(false);
      setEditingReminder(null);
      fetchReminders();
    } catch (err) {
      setError(err.message || 'Failed to save reminder.');
    } finally {
      setSavingReminder(false);
    }
  };

  const handleToggleComplete = async (rem) => {
    try {
      const updated = !rem.completed;
      // Optimistic update
      setReminders((prev) =>
        prev.map((r) => (r._id === rem._id ? { ...r, completed: updated } : r))
      );
      await reminderService.updateReminder(rem._id, { completed: updated });
    } catch (err) {
      setError(err.message || 'Failed to update reminder.');
      fetchReminders();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this reminder?')) return;
    try {
      setReminders((prev) => prev.filter((r) => r._id !== id));
      await reminderService.deleteReminder(id);
    } catch (err) {
      setError(err.message || 'Failed to delete reminder.');
      fetchReminders();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <h1 className="text-2xl font-bold text-[#202123] tracking-tight">Smart Reminders</h1>
          <p className="text-sm text-[#737373] mt-0.5">
            Set timely alerts for essential deadlines, calls, and daily commitments.
          </p>
        </div>

        <Button
          onClick={() => {
            setEditingReminder(null);
            setIsModalOpen(true);
          }}
          variant="primary"
          icon={Plus}
        >
          Set Reminder
        </Button>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchReminders} />}

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#F7F7F8] rounded-xl border border-[#E5E7EB] w-fit">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'upcoming'
              ? 'bg-white text-[#202123] shadow-2xs font-semibold'
              : 'text-[#737373] hover:text-[#202123]'
          }`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setActiveTab('overdue')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'overdue'
              ? 'bg-white text-red-600 shadow-2xs font-semibold'
              : 'text-[#737373] hover:text-[#202123]'
          }`}
        >
          Overdue
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'completed'
              ? 'bg-white text-[#16A36A] shadow-2xs font-semibold'
              : 'text-[#737373] hover:text-[#202123]'
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'all'
              ? 'bg-white text-[#202123] shadow-2xs font-semibold'
              : 'text-[#737373] hover:text-[#202123]'
          }`}
        >
          All
        </button>
      </div>

      {/* Reminders List */}
      {loading ? (
        <Loader message="Loading reminders..." />
      ) : (
        <ReminderList
          reminders={reminders}
          onToggleComplete={handleToggleComplete}
          onEdit={(rem) => {
            setEditingReminder(rem);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
          onAddNew={() => {
            setEditingReminder(null);
            setIsModalOpen(true);
          }}
        />
      )}

      {/* Reminder Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingReminder(null);
        }}
        title={editingReminder ? 'Edit Reminder' : 'Set New Reminder'}
        description="Choose a date and time to be alerted."
      >
        <ReminderForm
          initialData={editingReminder}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingReminder(null);
          }}
          loading={savingReminder}
        />
      </Modal>
    </div>
  );
};

export default Reminders;
