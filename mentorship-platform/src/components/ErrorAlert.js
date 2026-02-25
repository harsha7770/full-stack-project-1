import React from 'react';

const ErrorAlert = ({ message, onDismiss, type = 'error' }) => {
  const getColors = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-400';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-400';
      case 'error':
      default:
        return 'bg-red-100 text-red-800 border-red-400';
    }
  };

  return (
    <div className={`border-l-4 p-4 mb-4 rounded ${getColors(type)}`} role="alert">
      <div className="flex justify-between items-center">
        <p className="font-semibold">{message}</p>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-lg font-bold cursor-pointer"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
