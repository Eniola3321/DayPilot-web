import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Sparkles,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import BusinessRecordList from '../components/business/BusinessRecordList';
import BusinessRecordForm from '../components/business/BusinessRecordForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { businessService } from '../services/businessService';
import { aiService } from '../services/aiService';
import { formatCurrency } from '../utils/formatCurrency';
import ReactMarkdown from 'react-markdown';

export const Business = () => {
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [typeFilter, setTypeFilter] = useState('all'); // all, sale, expense
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savingRecord, setSavingRecord] = useState(false);

  // AI Insights
  const [insightsModalOpen, setInsightsModalOpen] = useState(false);
  const [generatingInsights, setGeneratingInsights] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);

  const fetchBusinessData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const filters = {};
      if (typeFilter !== 'all') filters.type = typeFilter;
      if (categoryFilter !== 'all') filters.category = categoryFilter;

      const [recordsData, summaryData] = await Promise.all([
        businessService.getRecords(filters),
        businessService.getSummary(),
      ]);

      setRecords(recordsData || []);
      setSummary(summaryData);
    } catch (err) {
      setError(err.message || 'Failed to load business data.');
    } finally {
      setLoading(false);
    }
  }, [typeFilter, categoryFilter]);

  useEffect(() => {
    fetchBusinessData();
  }, [fetchBusinessData]);

  const handleCreateRecord = async (formData) => {
    try {
      setSavingRecord(true);
      await businessService.createRecord(formData);
      setIsModalOpen(false);
      fetchBusinessData();
    } catch (err) {
      setError(err.message || 'Failed to record transaction.');
    } finally {
      setSavingRecord(false);
    }
  };

  const handleDeleteRecord = async (id) => {
    if (!window.confirm('Delete this transaction record?')) return;
    try {
      setRecords((prev) => prev.filter((r) => r._id !== id));
      await businessService.deleteRecord(id);
      fetchBusinessData();
    } catch (err) {
      setError(err.message || 'Failed to delete record.');
      fetchBusinessData();
    }
  };

  const handleGenerateInsights = async () => {
    try {
      setGeneratingInsights(true);
      const data = await aiService.generateBusinessInsights();
      setAiInsights(data?.insights || 'No insights generated.');
      setInsightsModalOpen(true);
    } catch (err) {
      setError(err.message || 'Failed to generate financial insights.');
    } finally {
      setGeneratingInsights(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      {/* Header and Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <h1 className="text-2xl font-bold text-[#202123] tracking-tight">
            Business Assistant
          </h1>
          <p className="text-sm text-[#737373] mt-0.5">
            Log sales, manage operational expenses, and review AI profitability insights.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            onClick={handleGenerateInsights}
            loading={generatingInsights}
            variant="secondary"
            icon={Sparkles}
            className="text-[#16A36A] border-[#16A36A]/30 hover:bg-[#16A36A]/5"
          >
            AI Financial Insights
          </Button>

          <Button
            onClick={() => setIsModalOpen(true)}
            variant="primary"
            icon={Plus}
          >
            Record Transaction
          </Button>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchBusinessData} />}

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Sales */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs">
          <div className="flex items-center justify-between text-[#737373] mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Sales</span>
            <div className="p-1.5 rounded-lg bg-emerald-50 text-[#16A36A]">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#16A36A]">
            {summary ? formatCurrency(summary.totalSales) : '—'}
          </div>
          <span className="text-[11px] text-[#737373] mt-1 block">Gross Revenue</span>
        </div>

        {/* Total Expenses */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs">
          <div className="flex items-center justify-between text-[#737373] mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Expenses</span>
            <div className="p-1.5 rounded-lg bg-red-50 text-red-600">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#202123]">
            {summary ? formatCurrency(summary.totalExpenses) : '—'}
          </div>
          <span className="text-[11px] text-[#737373] mt-1 block">Operating Costs</span>
        </div>

        {/* Net Profit */}
        <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white shadow-2xs">
          <div className="flex items-center justify-between text-[#737373] mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Net Balance</span>
            <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div
            className={`text-2xl font-bold ${
              (summary?.netProfit || 0) >= 0 ? 'text-[#202123]' : 'text-red-600'
            }`}
          >
            {summary ? formatCurrency(summary.netProfit) : '—'}
          </div>
          <span className="text-[11px] text-[#737373] mt-1 block">Net Profitability</span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 p-3 bg-[#F7F7F8] rounded-xl border border-[#E5E7EB]">
        <span className="text-xs font-semibold text-[#737373] uppercase tracking-wider pl-1">
          Filter:
        </span>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-1.5 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none"
        >
          <option value="all">All Types</option>
          <option value="sale">Sales Only</option>
          <option value="expense">Expenses Only</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-1.5 text-xs bg-white border border-[#E5E7EB] rounded-lg text-[#202123] focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="general">General</option>
          <option value="services">Services</option>
          <option value="products">Products</option>
          <option value="software">Software</option>
          <option value="marketing">Marketing</option>
          <option value="utilities">Utilities</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Transactions List */}
      {loading ? (
        <Loader message="Loading business records..." />
      ) : (
        <BusinessRecordList
          records={records}
          onDelete={handleDeleteRecord}
          onAddNew={() => setIsModalOpen(true)}
        />
      )}

      {/* Record Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Transaction"
        description="Add a sale or expense item to your business log."
      >
        <BusinessRecordForm
          onSubmit={handleCreateRecord}
          onCancel={() => setIsModalOpen(false)}
          loading={savingRecord}
        />
      </Modal>

      {/* AI Financial Insights Modal */}
      <Modal
        isOpen={insightsModalOpen}
        onClose={() => setInsightsModalOpen(false)}
        title="AI Business Financial Insights"
        description="Generated by DayPilot AI based on your transaction ledger."
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="prose prose-sm max-w-none text-[#202123] bg-[#F7F7F8] p-4 rounded-xl leading-relaxed">
            <ReactMarkdown>{aiInsights || ''}</ReactMarkdown>
          </div>

          <div className="flex justify-end pt-3 border-t border-[#E5E7EB]">
            <Button onClick={() => setInsightsModalOpen(false)} variant="primary">
              Done
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Business;
