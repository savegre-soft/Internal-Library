import { useState } from "react";
import FileUpload from "./Fileupload";

/**
 * @type {import('@storybook/react').Meta<typeof FileUpload>}
 */
export default {
  title: "Components/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Input label"
    },
    accept: {
      control: "text",
      description: "Accepted file types"
    },
    multiple: {
      control: "boolean",
      description: "Allow multiple files"
    },
    onChange: {
      action: "filesSelected"
    }
  }
};

const Template = (args) => <FileUpload {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  label: "Subir archivo"
};

/**
 * Accept only images
 */
export const ImagesOnly = Template.bind({});
ImagesOnly.args = {
  label: "Subir imágenes",
  accept: "image/*"
};

/**
 * Multiple files
 */
export const MultipleFiles = Template.bind({});
MultipleFiles.args = {
  label: "Subir múltiples archivos",
  multiple: true
};

/**
 * PDF only (real business case)
 */
export const PDFOnly = Template.bind({});
PDFOnly.args = {
  label: "Subir documento (PDF)",
  accept: ".pdf"
};

/**
 * Interactive (controlled feedback)
 */
export const Interactive = () => {
  const [files, setFiles] = useState([]);

  return (
    <div>
      <FileUpload
        label="Subir archivos"
        multiple
        onChange={setFiles}
      />

      <div style={{ marginTop: "10px" }}>
        <strong>Archivos seleccionados:</strong>
        <ul>
          {files.map((file, i) => (
            <li key={i}>
              {file.name} ({Math.round(file.size / 1024)} KB)
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/**
 * Empty state
 */
export const Empty = Template.bind({});
Empty.args = {
  label: "Sin archivos seleccionados"
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  label: "Custom upload",
  accept: "",
  multiple: false
};