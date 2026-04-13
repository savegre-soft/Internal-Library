import { useState } from "react";
import Checkbox from "./Checkbox";

/**
 * @type {import('@storybook/react').Meta<typeof Checkbox>}
 */
export default {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Checkbox label"
    },
    checked: {
      control: "boolean",
      description: "Checked state"
    },
    disabled: {
      control: "boolean",
      description: "Disabled state"
    },
    onChange: {
      action: "changed"
    }
  }
};

const Template = (args) => <Checkbox {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  label: "Accept terms",
  checked: false
};

/**
 * Checked
 */
export const Checked = Template.bind({});
Checked.args = {
  label: "Checked option",
  checked: true
};

/**
 * Disabled
 */
export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled checkbox",
  disabled: true
};

/**
 * Interactive (controlled)
 */
export const Interactive = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      label="Toggle me"
      checked={checked}
      onChange={setChecked}
    />
  );
};

/**
 * Multiple checkboxes
 */
export const Group = () => {
  const [values, setValues] = useState({
    a: false,
    b: true,
    c: false
  });

  const handleChange = (key) => (val) => {
    setValues({ ...values, [key]: val });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <Checkbox label="Option A" checked={values.a} onChange={handleChange("a")} />
      <Checkbox label="Option B" checked={values.b} onChange={handleChange("b")} />
      <Checkbox label="Option C" checked={values.c} onChange={handleChange("c")} />
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  label: "Custom checkbox",
  checked: false,
  disabled: false
};