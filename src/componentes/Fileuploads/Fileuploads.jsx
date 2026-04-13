import { useState } from "react";
import "./Fileuploads.css";

/**
 * FileUpload component for selecting and displaying uploaded files.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.label="Subir archivo"] - Label displayed for the input
 * @param {string} [props.accept] - Accepted file types (e.g., ".pdf,image/*")
 * @param {boolean} [props.multiple=false] - Whether multiple files can be selected
 * @param {(files: File[]) => void} [props.onChange] - Callback triggered when files are selected
 *
 * @returns {JSX.Element}
 */
export default function FileUpload({
  label = "Subir archivo",
  accept,
  multiple = false,
  onChange
}) {
  const [files, setFiles] = useState([]);

  /**
   * Handles file selection
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);

    if (onChange) {
      onChange(selectedFiles);
    }
  };

  return (
    <div className="fileupload">
      <label className="fileupload-label">
        {label}

        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
        />
      </label>

      {files.length > 0 && (
        <ul className="fileupload-list">
          {files.map((file, index) => (
            <li key={index}>{file.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}