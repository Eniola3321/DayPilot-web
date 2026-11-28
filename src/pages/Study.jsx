import React, { useState, useEffect } from 'react';
import StudyForm from '../components/study/StudyForm';
import StudyResult from '../components/study/StudyResult';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { aiService } from '../services/aiService';
import { studyService } from '../services/studyService';
import { formatDate } from '../utils/formatDate';
import { GraduationCap, Trash2, BookOpen, Eye } from 'lucide-react';

export const Study = () => {
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingNotes, setLoadingNotes] = useState(true);
  const [savingNote, setSavingNote] = useState(false);
  const [error, setError] = useState(null);

  // Active AI Result
  const [activeResult, setActiveResult] = useState(null);

  // Saved Notes
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    try {
      setLoadingNotes(true);
      const data = await studyService.getNotes();
      setNotes(data || []);
    } catch (err) {
      console.warn('Failed to load notes:', err);
    } finally {
      setLoadingNotes(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleExplain = async ({ topic, level, notes: studyNotes }) => {
    try {
      setLoadingAi(true);
      setError(null);
      const data = await aiService.explainStudyTopic(topic, level, studyNotes);
      setActiveResult({
        topic,
        resultType: 'explanation',
        content: data?.explanation || 'No explanation generated.',
      });
    } catch (err) {
      setError(err.message || 'Failed to explain topic.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleQuestions = async ({ topic, content }) => {
    try {
      setLoadingAi(true);
      setError(null);
      const data = await aiService.generateRevisionQuestions(topic, content);
      setActiveResult({
        topic,
        resultType: 'questions',
        content: '',
        questions: data?.questions || [],
      });
    } catch (err) {
      setError(err.message || 'Failed to generate revision questions.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handlePlan = async ({ topic, availableHours }) => {
    try {
      setLoadingAi(true);
      setError(null);
      const data = await aiService.generateStudyPlan(topic, availableHours);
      setActiveResult({
        topic,
        resultType: 'plan',
        content: data?.plan || 'No roadmap generated.',
      });
    } catch (err) {
      setError(err.message || 'Failed to generate study roadmap.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSaveNote = async (notePayload) => {
    try {
      setSavingNote(true);
      await studyService.createNote(notePayload);
      fetchNotes();
      return true;
    } catch (err) {
      setError(err.message || 'Failed to save study note.');
      return false;
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm('Delete this study note?')) return;
    try {
      setNotes((prev) => prev.filter((n) => n._id !== id));
      if (selectedNote?._id === id) setSelectedNote(null);
      await studyService.deleteNote(id);
    } catch (err) {
      setError(err.message || 'Failed to delete note.');
      fetchNotes();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-2xl font-bold text-[#202123] tracking-tight">Study Assistant</h1>
        <p className="text-sm text-[#737373] mt-0.5">
          Break down challenging concepts, create revision quiz questions, and manage study materials.
        </p>
      </div>

      {error && <ErrorMessage message={error} />}

      {/* Main Study Query Form */}
      <StudyForm
        onExplain={handleExplain}
        onGenerateQuestions={handleQuestions}
        onGeneratePlan={handlePlan}
        loading={loadingAi}
      />

      {/* Loading AI State */}
      {loadingAi && <Loader message="DayPilot AI is generating your study material..." />}

      {/* Active AI Output Section */}
      {!loadingAi && activeResult && (
        <StudyResult
          topic={activeResult.topic}
          resultType={activeResult.resultType}
          content={activeResult.content}
          questions={activeResult.questions}
          onSaveNote={handleSaveNote}
          saving={savingNote}
        />
      )}

      {/* Saved Study Notes Section */}
      <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#202123]">Saved Study Notes</h2>
            <p className="text-xs text-[#737373]">
              Review your saved explanations and revision quiz sheets.
            </p>
          </div>
          <span className="text-xs font-medium text-[#737373]">
            {notes.length} {notes.length === 1 ? 'note' : 'notes'}
          </span>
        </div>

        {loadingNotes ? (
          <Loader message="Loading study notes..." />
        ) : notes.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="No study notes saved"
            description="Generate an explanation or quiz questions above and click 'Save as Note' to build your knowledge base."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.map((note) => (
              <div
                key={note._id}
                className="p-4 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#D1D5DB] transition-all shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-[#202123] line-clamp-1">
                      {note.title}
                    </h3>
                    <span className="text-[10px] text-[#737373] shrink-0">
                      {formatDate(note.createdAt)}
                    </span>
                  </div>

                  <p className="text-xs text-[#737373] line-clamp-3 mb-4 leading-relaxed">
                    {note.aiExplanation || note.content}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]/80 text-xs">
                  <span className="text-[11px] text-[#737373]">
                    {note.revisionQuestions?.length > 0
                      ? `${note.revisionQuestions.length} Questions`
                      : 'Explanation Note'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setSelectedNote(note)}
                      variant="ghost"
                      size="sm"
                      icon={Eye}
                    >
                      View
                    </Button>
                    <button
                      onClick={() => handleDeleteNote(note._id)}
                      className="p-1.5 rounded-lg text-[#737373] hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete note"
                      aria-label="Delete note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Note View Modal */}
      <Modal
        isOpen={!!selectedNote}
        onClose={() => setSelectedNote(null)}
        title={selectedNote?.title || 'Study Note'}
        description={`Saved on ${formatDate(selectedNote?.createdAt)}`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          {selectedNote?.aiExplanation && (
            <div className="p-4 bg-[#F7F7F8] rounded-xl text-xs space-y-2">
              <span className="font-semibold uppercase tracking-wider text-[#737373] block">
                AI Explanation
              </span>
              <p className="whitespace-pre-wrap leading-relaxed text-[#202123]">
                {selectedNote.aiExplanation}
              </p>
            </div>
          )}

          {selectedNote?.revisionQuestions?.length > 0 && (
            <div>
              <span className="font-semibold text-xs uppercase tracking-wider text-[#737373] block mb-2">
                Revision Questions
              </span>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[#202123]">
                {selectedNote.revisionQuestions.map((q, idx) => (
                  <li key={idx} className="font-medium">
                    {q}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex justify-end pt-3 border-t border-[#E5E7EB]">
            <Button onClick={() => setSelectedNote(null)} variant="primary">
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Study;
