import { DocumentArrowUpIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles.css';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'model/gltf-binary' || file.name.endsWith('.glb')) {
        onFileUpload(file);
        toast.success(`Uploaded successfully! ${file.name}`, {
          className: 'toast-success',
        });
      } else {
        toast.error('Wrong file format!', {
          className: 'toast-error',
        });
      }
    }
  };

  return (
    <>
      <label htmlFor="file-upload" className="file-upload-label hover:text-indigo-400 transition">
        <div className="flex flex-col items-center">
          <DocumentArrowUpIcon className="size-12" />
          <span className="mt-2">Upload / Drag & Drop *.glb file</span>
        </div>
        <input
          id="file-upload"
          name="file-upload"
          type="file"
          className="sr-only"
          tabIndex={-1}
          accept=".glb,model/gltf-binary"
          onChange={handleFileChange}
        />
      </label>
    </>
  );
};

export { FileUpload };
