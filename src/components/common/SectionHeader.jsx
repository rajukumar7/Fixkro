import React from 'react';
import { ArrowRight } from 'lucide-react';

export const SectionHeader = ({ title, actionText, onActionClick }) => (
  <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
    {actionText && (
      <button onClick={onActionClick} className="w-max border border-gray-300 dark:border-slate-700 rounded-md px-4 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-250 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
        {actionText} <span className="bg-[#fbbd06] rounded-full p-0.5"><ArrowRight className="w-3 h-3 text-white" /></span>
      </button>
    )}
  </div>
);

export default SectionHeader;
