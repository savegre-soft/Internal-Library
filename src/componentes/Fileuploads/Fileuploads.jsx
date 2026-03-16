import { useState } from "react";
import "./Fileuploads.css";

export default function FileUpload({
  label = "Subir archivo",
  accept,
  multiple = false,
  onChange
}) {
  const [files, setFiles] = useState([]);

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