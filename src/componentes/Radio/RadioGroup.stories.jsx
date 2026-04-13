import { useState } from "react";
import RadioGroup from "./RadioGroup";

/**
 * @type {import('@storybook/react').Meta<typeof RadioGroup>}
 */
export default {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  argTypes: {
    options: {
      control: "object",
      description: "List of radio options"
    },
    value: {
      control: "text",
      description: "Selected value"
    },
    name: {
      control: "text",
      description: "Group name"
    },
    onChange: {
      action: "changed"
    }
  }
};

const options = [
  { label: "Option A", value: "a" },
  { label: "Option B", value: "b" },
  { label: "Option C", value: "c" }
];

const Template = (args) => <RadioGroup {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  name: "group",
  options,
  value: "a"
};

/**
 * No selection
 */
export const NoSelection = Template.bind({});
NoSelection.args = {
  name: "group",
  options,
  value: null
};

/**
 * Interactive (controlled)
 */
export const Interactive = () => {
  const [value, setValue] = useState("a");

  return (
    <div>
      <RadioGroup
        name="group"
        options={options}
        value={value}
        onChange={setValue}
      />

      <p style={{ marginTop: "10px" }}>
        Selected: {value}
      </p>
    </div>
  );
};

/**
 * Real use case (RH)
 */
export const EmployeeType = () => {
  const [value, setValue] = useState("full");

  return (
    <RadioGroup
      name="employee-type"
      value={value}
      onChange={setValue}
      options={[
        { label: "Tiempo completo", value: "full" },
        { label: "Medio tiempo", value: "part" },
        { label: "Contrato", value: "contract" }
      ]}
    />
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  name: "custom-group",
  options,
  value: "b"
};