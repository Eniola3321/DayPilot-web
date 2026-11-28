import React, { useState } from 'react';
import Input, { Textarea, Select } from '../common/Input';
import Button from '../common/Button';

export const BusinessRecordForm = ({ onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    type: 'sale',
    title: '',
    amount: '',
    currency: 'NGN',
    category: 'general',
    description: '',
    transactionDate: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) < 0) {
      errs.amount = 'Valid positive amount is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
      transactionDate: new Date(formData.transactionDate).toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Type Toggle: Sale vs Expense */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#737373]">
          Transaction Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'sale' })}
            className={`py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              formData.type === 'sale'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                : 'bg-white text-[#737373] border-[#E5E7EB] hover:bg-[#F7F7F8]'
            }`}
          >
            + Sale (Income)
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'expense' })}
            className={`py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              formData.type === 'expense'
                ? 'bg-red-50 text-red-700 border-red-300 font-semibold'
                : 'bg-white text-[#737373] border-[#E5E7EB] hover:bg-[#F7F7F8]'
            }`}
          >
            - Expense (Outgoing)
          </button>
        </div>
      </div>

      <Input
        label="Transaction Title"
        name="title"
        placeholder="e.g. Client web design invoice, Office internet bill"
        required
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        error={errors.title}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Amount"
          name="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          required
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          error={errors.amount}
        />

        <Select
          label="Currency"
          name="currency"
          value={formData.currency}
          onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
          options={[
            { label: 'NGN (₦)', value: 'NGN' },
            { label: 'USD ($)', value: 'USD' },
            { label: 'EUR (€)', value: 'EUR' },
            { label: 'GBP (£)', value: 'GBP' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Category"
          name="category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          options={[
            { label: 'General', value: 'general' },
            { label: 'Consulting / Services', value: 'services' },
            { label: 'Product Sales', value: 'products' },
            { label: 'Software / Subscriptions', value: 'software' },
            { label: 'Equipment / Hardware', value: 'equipment' },
            { label: 'Marketing / Ads', value: 'marketing' },
            { label: 'Rent / Utilities', value: 'utilities' },
            { label: 'Other', value: 'other' },
          ]}
        />

        <Input
          label="Transaction Date"
          type="date"
          name="transactionDate"
          value={formData.transactionDate}
          onChange={(e) => setFormData({ ...formData, transactionDate: e.target.value })}
        />
      </div>

      <Textarea
        label="Description (Optional)"
        placeholder="Customer name, reference ID, or payment notes..."
        rows={2}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E5E7EB]">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          Record Transaction
        </Button>
      </div>
    </form>
  );
};

export default BusinessRecordForm;
