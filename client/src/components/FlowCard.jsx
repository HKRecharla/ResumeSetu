import { FilePlus, Wrench, ArrowUp, RefreshCw } from 'lucide-react';
import { FLOW_TYPES } from '../constants';

const ICON_MAP = {
  [FLOW_TYPES.NO_RESUME]: FilePlus,
  [FLOW_TYPES.FIX_RESUME]: Wrench,
  [FLOW_TYPES.IMPROVE_RESUME]: ArrowUp,
  [FLOW_TYPES.CONVERT_RESUME]: RefreshCw,
};

const FlowCard = ({ flowType, title, subtitle, onSelect, className = '' }) => {
  const IconComponent = ICON_MAP[flowType];

  return (
    <button
      onClick={() => onSelect(flowType)}
      className={`
        group relative w-full p-8
        bg-white border-2 border-gray-200 rounded-xl
        hover:border-blue-500 hover:shadow-lg hover:scale-105
        transition-all duration-200 ease-in-out
        focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500
        text-left
        ${className}
      `}
      aria-label={`Select ${title}`}
    >
      {/* Icon */}
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
          <IconComponent
            size={32}
            className="text-blue-600 group-hover:text-blue-700 transition-colors duration-200"
          />
        </div>
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-5 transition-opacity duration-200 rounded-xl" />
    </button>
  );
};

export default FlowCard;