import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import ErrorMessage from '../components/common/ErrorMessage';
import { aiService } from '../services/aiService';
import { useAuth } from '../hooks/useAuth';

export const Chat = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const initialWelcome = {
    sender: 'ai',
    text: `Hello ${user?.name ? user.name.split(' ')[0] : 'there'}! I am **DayPilot AI**, your productivity and learning assistant.\n\nHere is how I can assist you right now:\n* 🗓️ **Generate a Daily Schedule** tailored to your pending tasks\n* 📚 **Explain Complex Topics** or study notes clearly\n* ❓ **Create Revision Questions** to test your knowledge\n* ⏱️ **Build Study Roadmaps** customized for your available hours\n* 💼 **Analyze Business Finances** with sales & expense insights\n\nAsk me anything or pick a quick prompt to begin!`,
  };

  const [messages, setMessages] = useState(() => {
    const saved = sessionStorage.getItem('daypilot_chat_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [initialWelcome];
      }
    }
    return [initialWelcome];
  });

  useEffect(() => {
    sessionStorage.setItem('daypilot_chat_messages', JSON.stringify(messages));
  }, [messages]);

  // Handle ?new=true query parameter to start a fresh chat
  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setMessages([initialWelcome]);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleSendMessage = useCallback(
    async (textToSend, explicitMode = null) => {
      const userText = textToSend || input;
      if (!userText.trim() || loading) return;

      const newMessages = [...messages, { sender: 'user', text: userText }];
      setMessages(newMessages);
      setInput('');
      setLoading(true);
      setError(null);

      try {
        const lower = userText.toLowerCase();
        let aiReplyText = '';
        let action = null;

        // Intent detection mapped to real backend AI services
        if (
          explicitMode === 'plan' ||
          lower.includes('plan my day') ||
          lower.includes('generate plan') ||
          lower.includes('daily schedule') ||
          (lower.includes('schedule') && lower.includes('today'))
        ) {
          const plan = await aiService.generateDailyPlan();
          let scheduleText = '';
          if (plan?.tasks && plan.tasks.length > 0) {
            scheduleText = plan.tasks
              .map(
                (t) =>
                  `* **${t.startTime} - ${t.endTime}**: ${t.title}${
                    t.reason ? ` _(${t.reason})_` : ''
                  }`
              )
              .join('\n');
          } else {
            scheduleText =
              '_No active tasks found in your Daily Planner. Add some tasks in the Planner to generate an optimized time-blocked schedule._';
          }

          aiReplyText = `### 🗓️ Your AI Daily Plan for Today\n\n${
            plan?.aiSummary || 'Here is your schedule for maximum focus and flow:'
          }\n\n${scheduleText}`;
          action = { type: 'plan' };
        } else if (
          explicitMode === 'business_insights' ||
          lower.includes('business insight') ||
          lower.includes('financial insight') ||
          lower.includes('analyze my business') ||
          lower.includes('analyze business')
        ) {
          const result = await aiService.generateBusinessInsights();
          const summary = result?.summary;
          const insights = result?.insights;

          let summaryBox = '';
          if (summary) {
            summaryBox = `**Financial Summary:**\n- Total Sales: ${summary.totalSales || 0}\n- Total Expenses: ${summary.totalExpenses || 0}\n- Net Balance: ${summary.netProfit || 0}\n- Total Records: ${summary.transactionCount || 0}\n\n`;
          }

          aiReplyText = `### 💼 Business Intelligence Report\n\n${summaryBox}${insights || 'No financial records available yet to generate insights. Add some sales and expenses in the Business Assistant to get automated insights.'}`;
          action = { type: 'business' };
        } else if (
          explicitMode === 'questions' ||
          lower.startsWith('question') ||
          lower.includes('revision question') ||
          lower.includes('quiz me on') ||
          lower.includes('test my memory on')
        ) {
          const cleanTopic = userText
            .replace(/create \d+ revision questions on/i, '')
            .replace(/generate revision questions on/i, '')
            .replace(/quiz me on/i, '')
            .trim();

          const result = await aiService.generateRevisionQuestions(cleanTopic || userText, '');
          const questions = result?.questions || [];

          const questionsList = questions.map((q, idx) => `${idx + 1}. **${q}**`).join('\n\n');
          aiReplyText = `### ❓ Revision Questions: ${result?.topic || cleanTopic}\n\n${questionsList}\n\n_Tip: You can save these questions with study notes in the Study Assistant!_`;
          action = { type: 'study' };
        } else if (
          explicitMode === 'study_plan' ||
          lower.includes('study plan') ||
          lower.includes('study roadmap')
        ) {
          const cleanTopic = userText.replace(/generate a study plan for/i, '').replace(/create a study plan for/i, '').trim();
          const result = await aiService.generateStudyPlan(cleanTopic || userText, 4);

          aiReplyText = `### 📚 Study Session Roadmap\n\n${result?.plan || 'Study plan generated successfully.'}`;
          action = { type: 'study' };
        } else {
          // Default: Explain topic using Gemini Study Explainer endpoint
          const cleanTopic = userText
            .replace(/explain the difference between/i, 'Difference between')
            .replace(/explain/i, '')
            .replace(/what is/i, '')
            .trim();

          const result = await aiService.explainStudyTopic(cleanTopic || userText, 'intermediate', '');
          aiReplyText = result?.explanation || result?.data?.explanation || `### ${userText}\n\nHere is what DayPilot AI found for you:\n${JSON.stringify(result)}`;
          action = { type: 'study' };
        }

        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: aiReplyText,
            action,
          },
        ]);
      } catch (err) {
        setError(err.message || 'Failed to get AI response. Please check your network or try again.');
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `⚠️ **Unable to complete request:** ${err.message || 'The AI service encountered an issue. Please try again or check your backend connection.'}`,
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading, messages]
  );

  const handleSelectPrompt = (item) => {
    handleSendMessage(item.prompt, item.mode);
  };

  return (
    <div className="h-full flex flex-col justify-between bg-white relative">
      {error && (
        <div className="p-3 bg-red-50 border-b border-red-200">
          <div className="max-w-3xl mx-auto">
            <ErrorMessage message={error} onRetry={() => handleSendMessage(input)} />
          </div>
        </div>
      )}

      {/* Main Conversation Stream */}
      <ChatWindow
        messages={messages}
        loading={loading}
        onSelectPrompt={handleSelectPrompt}
      />

      {/* Fixed Chat Input Area at bottom */}
      <div className="py-4 bg-gradient-to-t from-white via-white to-white/90 border-t border-[#E5E7EB]/60">
        <ChatInput
          input={input}
          setInput={setInput}
          onSubmit={() => handleSendMessage(input)}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Chat;
