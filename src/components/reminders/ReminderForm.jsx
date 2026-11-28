import React, { useState, useEffect } from 'react';
import Input, { Textarea } from '../common/Input';
import Button from '../common/Button';

export const ReminderForm = ({ initialData, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    remindAt: '',
    completed: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      let formattedDate = '';
      if (initialData.remindAt) {
        const d = new Date(initialData.remindAt);
        // Format for datetime-local input: YYYY-MM-DDTHH:mm
        const offset = d.getTimezoneOffset() * 60000;
        formattedDate = new Date(d.getTime() - offset).toISOString().slice(0, 16);
      }
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        remindAt: formattedDate,
        completed: !!initialData.completed,
      });
    } else {
      // Default to 1 hour from now
      const inOneHour = new Date(Date.now() + 60 * 60 * 1000);
      const offset = inOneHour.getTimezoneOffset() * 60000;
      setFormData((prev) => ({
        ...prev,
        remindAt: new Date(inOneHour.getTime() - offset).toISOString().slice(0, 16),
      }));
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Reminder title is required';
    if (!formData.remindAt) errs.remindAt = 'Reminder date and time are required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      remindAt: new Date(formData.remindAt).toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Reminder Title"
        placeholder="e.g. Call client about project kickoff"
        required
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        error={errors.title}
      />

      <Input
        label="Date and Time"
        type="datetime-local"
        required
        value={formData.remindAt}
        onChange={(e) => setFormData({ ...formData, remindAt: e.target.value })}
        error={errors.remindAt}
      />

      <Textarea
        label="Description (Optional)"
        placeholder="Additional context or checklist items..."
        rows={3}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      {initialData && (
        <label className="flex items-center gap-2 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={formData.completed}
            onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
            className="w-4 h-4 rounded text-[#16A36A] focus:ring-[#16A36A] border-[#E5E7EB]"
          />
          <span className="text-xs font-medium text-[#202123]">Mark as Completed</span>
        </label>
      )}

      <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E5E7EB]">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          {initialData ? 'Update Reminder' : 'Set Reminder'}
        </Button>
      </div>
    </form>
  );
};

export default ReminderForm;
