import { MAX_STRING_LENGTH_FILE_NAME } from '../../types/Constants';
import { formatValue } from '../../utils/Helpers';

const UploadFileList: React.FC<{ uploadedFile?: File | null }> = ({ uploadedFile }) => {
  return (
    <div className="sidebar-section">
        <div className="sidebar-section-title">Active File:</div>
        <ul className="space-y-1">
          {uploadedFile ? (
            <span className="sidebar-active-element">
              {formatValue(uploadedFile.name, MAX_STRING_LENGTH_FILE_NAME) || 'Unknown File'}
            </span>
          ) : (
            <li className="sidebar-empty-message">No files uploaded</li>
          )}
        </ul>
    </div>
  );
}

export { UploadFileList };