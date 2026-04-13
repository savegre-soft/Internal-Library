import { useState } from "react";
import Dropdown from "./Dropdown";

/**
 * @type {import('@storybook/react').Meta<typeof Dropdown>}
 */
export default {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  argTypes: {
    options: {
      control: "object",
      description: "Dropdown options"
    },
    placeholder: {
      control: "text",
      description: "Placeholder text"
    },
    onChange: {
      action: "selected"
    }
  }
};

const options = [
  { label: "Option 1", value: 1 },
  { label: "Option 2", value: 2 },
  { label: "Option 3", value: 3 }
];

const Template = (args) => <Dropdown {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  options,
  placeholder: "Select option"
};

/**
 * With preselected (simulated)
 */
export const WithSelection = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <Dropdown
        options={options}
        onChange={setSelected}
      />
      <p style={{ marginTop: "10px" }}>
        Selected: {selected ? selected.label : "None"}
      </p>
    </div>
  );
};

/**
 * Many options
 */
export const ManyOptions = Template.bind({});
ManyOptions.args = {
  options: Array.from({ length: 10 }, (_, i) => ({
    label: `Option ${i + 1}`,
    value: i + 1
  }))
};

/**
 * Empty
 */
export const Empty = Template.bind({});
Empty.args = {
  options: [],
  placeholder: "No options"
};

/**
 * Interactive (real use case)
 */
export const Interactive = () => {
  const [value, setValue] = useState(null);

  return (
    <div style={{ width: "200px" }}>
      <Dropdown
        options={[
          { label: "Empleado", value: "emp" },
          { label: "Departamento", value: "dept" },
          { label: "Planilla", value: "payroll" }
        ]}
        placeholder="Seleccionar módulo"
        onChange={setValue}
      />

      <p style={{ marginTop: "10px" }}>
        Valor: {value ? value.value : "Ninguno"}
      </p>
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  options,
  placeholder: "Custom dropdown"
};