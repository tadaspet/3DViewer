import React from 'react';
import { FileUpload } from './FileUpload';

interface SidebarProps {
  onFileUpload: (file: File) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onFileUpload }) => {
  return (
    <aside className="flex flex-col p-4 bg-gray-800 border-r border-gray-700 relative select-none">
      {/* Page Title */}
      <div className="p-2 border-b border-gray-700">
        <h1 className="text-yellow-400 text-4xl font-bold text-center">3D Viewer</h1>
      </div>
      {/* User Info */}
      <div className="my-4 p-2 border-b border-gray-700">
        <div>
          <div>
            <div>user@email.com</div>
          </div>
        </div>
      </div>
      {/* File Upload */}
      <div className="my-4 p-2 border-b border-gray-700">
        <FileUpload onFileUpload={onFileUpload} />
      </div>
      {/* Uploaded File List */}
      <div className="my-4 p-2 border-b border-gray-700">
        <div>uploaded files</div>
        <ul>
          <li>example.glb</li>
        </ul>
      </div>
      {/* Collapsible Model Info Section */}
      <div className="my-4 p-2 border-b border-gray-700">
        <details>
          <summary>Active Model Info</summary>
          <div>
            <div>
              Drawcalls: <span>1</span>
            </div>
            <div>
              Geometries: <span>1</span>
            </div>
            <div>
              Textures: <span>3</span>
            </div>
            <div>
              Animations: <span>0</span>
            </div>
            <div>
              Materials: <span>1</span>
            </div>
            <div>
              Images: <span> 1</span>
            </div>
            <div>
              Vertices: <span>4150</span>
            </div>
            <div>
              Extensions: <span>None</span>
            </div>
          </div>
        </details>
      </div>
    </aside>
  );
};

export { Sidebar };
