import React, { useState } from 'react';
import Input, { Textarea, Select } from '../common/Input';
import Button from '../common/Button';
import { HelpCircle, BookOpen, Clock, Sparkles } from 'lucide-react';

export const StudyForm = ({ onExplain, onGenerateQuestions, onGeneratePlan, loading }) => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('intermediate');
  const [notes, setNotes] = useState('');
  const [availableHours, setAvailableHours] = useState(4);
  const [error, setError] = useState('');

  const validate = () => {
    if (!topic.trim()) {
      setError('Please provide a study topic.');
      return false;
    }
    setError('');
    return true;
  };

  const handleExplain = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onExplain({ topic: topic.trim(), level, notes: notes.trim() });
  };

  const handleQuestions = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onGenerateQuestions({ topic: topic.trim(), content: notes.trim() });
  };

  const handlePlan = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onGeneratePlan({ topic: topic.trim(), availableHours: Number(availableHours) });
  };

  return (
    <form className="p-6 bg-white rounded-xl border border-[#E5E7EB] space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <Input
            label="Study Topic"
            placeholder="e.g. Distributed Systems, Photosynthesis, React Hooks"
            required
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              if (error) setError('');
            }}
            error={error}
          />
        </div>

        <Select
          label="Target Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          options={[
            { label: 'Beginner', value: 'beginner' },
            { label: 'Intermediate', value: 'intermediate' },
            { label: 'Advanced', value: 'advanced' },
          ]}
        />
      </div>

      <Textarea
        label="Study Material or Rough Notes (Optional)"
        placeholder="Paste lecture excerpts, textbook notes, or bullet points to contextualize the AI..."
        rows={4}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-[#737373] whitespace-nowrap">Session Hours:</span>
          <input
            type="number"
            min="1"
            max="24"
            value={availableHours}
            onChange={(e) => setAvailableHours(e.target.value)}
            className="w-16 px-2 py-1 text-xs border border-[#E5E7EB] rounded-lg text-center font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
          <Button
            onClick={handleExplain}
            disabled={loading}
            variant="primary"
            icon={BookOpen}
            size="sm"
          >
            Explain Topic
          </Button>

          <Button
            onClick={handleQuestions}
            disabled={loading}
            variant="secondary"
            icon={HelpCircle}
            size="sm"
          >
            Revision Questions
          </Button>

          <Button
            onClick={handlePlan}
            disabled={loading}
            variant="outline"
            icon={Clock}
            size="sm"
          >
            Study Roadmap
          </Button>
        </div>
      </div>
    </form>
  );
};

export default StudyForm;
