import React from 'react';
import { formatValue } from '../../utils/Helpers';

interface ModelInfoRowProps {
  label: string;
  value: string | number;
  maxLength?: number;
  showTooltip?: boolean;
  link?: boolean;
  onLinkClick?: () => void;
}

const ModelInfoRow: React.FC<ModelInfoRowProps> = ({
  label,
  value,
  showTooltip = true,
  link = false,
  onLinkClick,
}) => {
  const handleClick = () => {
    if (link && onLinkClick) {
      onLinkClick();
    }
  };

  return (
    <div className="flex justify-between">
      <span className="text-indigo-100">{label}:</span>
      {link ? (
        <button
          className="text-indigo-300 hover:text-indigo-100 underline cursor-pointer"
          title={showTooltip ? String(value) : undefined}
          onClick={handleClick}
          data-tooltip-content={showTooltip ? String(value) : undefined}
        >
          {formatValue(value)}
        </button>
      ) : (
        <span
          className="text-indigo-300"
          title={showTooltip ? String(value) : undefined}
          data-tooltip-content={showTooltip ? String(value) : undefined}
        >
          {formatValue(value)}
        </span>
      )}
    </div>
  );
};

export { ModelInfoRow };
