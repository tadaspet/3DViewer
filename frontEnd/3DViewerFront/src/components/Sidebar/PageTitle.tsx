import React from 'react';

const PageTitle: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="sidebar-section pb-2">
      <h1 className="text-yellow-400 text-4xl font-bold text-center">{title}</h1>
    </div>
  );
};
export { PageTitle };