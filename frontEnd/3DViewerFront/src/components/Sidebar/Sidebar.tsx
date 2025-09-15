import React from 'react';
import { FileUpload } from './FileUpload';
import './styles.css';
import { type ModelInfo } from '../../types/ModelInfo';
import { ActiveModelInfo } from './ActiveModelInfo';
import { UploadFileList } from './UploadFileList';
import { PageTitle } from './PageTitle';
import { PAGE_TITLE } from '../../types/Constants';

interface SidebarProps {
  onFileUpload: (file: File) => void;
  modelInfo: ModelInfo;
  uploadedFile?: File | null;
}

const Sidebar: React.FC<SidebarProps> = ({ onFileUpload, modelInfo, uploadedFile }) => {
  return (
    <aside className="flex flex-col p-4 bg-gray-800 border-r border-gray-700 relative select-none w-80">
      <PageTitle title={PAGE_TITLE} />
      
      {/* User Info */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">User</div>
        <div className="text-indigo-300">user@email.com</div>
      </div>
      
      <FileUpload onFileUpload={onFileUpload} />
      <UploadFileList uploadedFile={uploadedFile} />
      <ActiveModelInfo modelInfo={modelInfo} />
    </aside>
  );
};

export { Sidebar };
