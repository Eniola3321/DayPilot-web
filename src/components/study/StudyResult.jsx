import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Bookmark, Check, Copy, Sparkles, BookOpen } from 'lucide-react';
import Button from '../common/Button';

export const StudyResult = ({
  topic,
  resultType, // 'explanation' | 'questions' | 'plan'
  content,
  questions = [],
  onSaveNote,
  saving,
}) => {
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleCopy = () => {
    let textToCopy = '';
    if (resultType === 'questions' && questions.length > 0) {
      textToCopy = questions.map((q, i) => `${i + 1}. ${q}`).join('\n\n');
    } else {
      textToCopy = typeof content === 'string' ? content : JSON.stringify(content);
    }
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async () => {
    const success = await onSaveNote({
      title: `${topic} (${resultType})`,
      content: typeof content === 'string' ? content : topic,
      aiExplanation: resultType === 'explanation' ? content : '',
      revisionQuestions: questions,
    });
    if (success) {
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-4">
      {/* Result Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#202123] text-[#16A36A] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#202123]">
              {topic} — {resultType.toUpperCase()}
            </h3>
            <span className="text-[11px] text-[#737373]">Generated with Gemini AI</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleCopy}
            variant="ghost"
            size="sm"
            icon={copied ? Check : Copy}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>

          {onSaveNote && (
            <Button
              onClick={handleSave}
              loading={saving}
              variant="secondary"
              size="sm"
              icon={savedSuccess ? Check : Bookmark}
            >
              {savedSuccess ? 'Saved to Notes' : 'Save as Note'}
            </Button>
          )}
        </div>
      </div>

      {/* Render Markdown or Questions */}
      <div className="prose prose-sm max-w-none text-[#202123] leading-relaxed">
        {resultType === 'questions' && questions.length > 0 ? (
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              Revision Quiz Questions
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-[#202123]">
              {questions.map((q, idx) => (
                <li key={idx} className="font-medium">
                  {q}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <ReactMarkdown
            components={{
              h1: ({ ...props }) => <h1 className="text-base font-bold mt-4 mb-2 text-[#202123]" {...props} />,
              h2: ({ ...props }) => <h2 className="text-sm font-semibold mt-3 mb-1.5 text-[#202123]" {...props} />,
              h3: ({ ...props }) => <h3 className="text-xs font-semibold mt-2.5 mb-1 text-[#202123]" {...props} />,
              ul: ({ ...props }) => <ul className="list-disc pl-5 my-2 space-y-1 text-sm text-[#202123]" {...props} />,
              ol: ({ ...props }) => <ol className="list-decimal pl-5 my-2 space-y-1 text-sm text-[#202123]" {...props} />,
              p: ({ ...props }) => <p className="mb-2 text-sm text-[#202123] leading-relaxed" {...props} />,
            }}
          >
            {typeof content === 'string' ? content : ''}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
};

export default StudyResult;
