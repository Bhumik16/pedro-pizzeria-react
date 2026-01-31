// src/components/TimelineEvent.js
import React from 'react';

function TimelineEvent({ year, title, description, isLeft }) {
  return (
    <div className={`relative flex items-center justify-between mb-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className="w-5/12"></div>
      
      <div className="z-10 flex-shrink-0 w-8 h-8 bg-red-600 rounded-full border-4 border-white flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>
      
      <div className="w-5/12 bg-white p-4 rounded-lg shadow-md">
        <div className="font-bold text-red-600 text-sm mb-1">{year}</div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

export default TimelineEvent;