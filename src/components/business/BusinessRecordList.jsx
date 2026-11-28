import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Trash2, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';
import { formatCurrency } from '../../utils/formatCurrency';
import EmptyState from '../common/EmptyState';
import { Briefcase } from 'lucide-react';

export const BusinessRecordList = ({ records, onDelete, onAddNew }) => {
  if (records.length === 0) {
    return (
      <EmptyState
        icon={Briefcase}
        title="No business transactions"
        description="Track your business revenue and expenses in one organized ledger."
        actionLabel="Record Transaction"
        onAction={onAddNew}
      />
    );
  }

  return (
    <div className="space-y-2">
      {records.map((rec) => {
        const isSale = rec.type === 'sale';
        return (
          <div
            key={rec._id}
            className="p-4 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#D1D5DB] transition-all flex items-center justify-between gap-4 group"
          >
            {/* Type Icon and Title */}
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isSale ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                }`}
              >
                {isSale ? (
                  <ArrowDownLeft className="w-5 h-5 stroke-[2]" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 stroke-[2]" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-[#202123] truncate">{rec.title}</h4>
                  <span className="text-[10px] font-medium uppercase px-2 py-0.5 rounded bg-gray-100 text-[#737373]">
                    {rec.category || 'general'}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[#737373]">
                  <span>{formatDate(rec.transactionDate || rec.createdAt)}</span>
                  {rec.description && (
                    <>
                      <span>•</span>
                      <span className="truncate max-w-xs">{rec.description}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Amount and Actions */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <span
                  className={`text-sm font-bold ${
                    isSale ? 'text-[#16A36A]' : 'text-[#202123]'
                  }`}
                >
                  {isSale ? '+' : '-'} {formatCurrency(rec.amount, rec.currency)}
                </span>
                <span className="block text-[10px] uppercase text-[#737373]">
                  {rec.type}
                </span>
              </div>

              <button
                onClick={() => onDelete(rec._id)}
                className="p-1.5 rounded-lg text-[#737373] hover:text-red-600 hover:bg-red-50 transition-colors opacity-80 sm:opacity-0 group-hover:opacity-100"
                title="Delete record"
                aria-label="Delete record"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BusinessRecordList;
