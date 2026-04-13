import { useState } from "react";
import RadioButton from "./RadioButton";

/**
 * @type {import('@storybook/react').Meta<typeof RadioButton>}
 */
export default {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Radio label"
    },
    value: {
      control: "text",
      description: "Radio value"
    },
    checked: {
      control: "boolean",
      description: "Checked state"
    },
    name: {
      control: "text",
      description: "Group name"
    },
    disabled: {
      control: "boolean"
    },
    onChange: {
      action: "changed"
    }
  }
};

const Template = (args) => <RadioButton {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  label: "Option",
  value: "option1",
  name: "group",
  checked: false
};

/**
 * Checked
 */
export const Checked = Template.bind({});
Checked.args = {
  label: "Selected option",
  value: "option1",
  name: "group",
  checked: true
};

/**
 * Disabled
 */
export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled option",
  value: "option1",
  name: "group",
  disabled: true
};

/**
 * Group (real use case)
 */
export const Group = () => {
  const [value, setValue] = useState("a");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <RadioButton
        label="Option A"
        value="a"
        name="group"
        checked={value === "a"}
        onChange={setValue}
      />
      <RadioButton
        label="Option B"
        value="b"
        name="group"
        checked={value === "b"}
        onChange={setValue}
      />
      <RadioButton
        label="Option C"
        value="c"
        name="group"
        checked={value === "c"}
        onChange={setValue}
      />
    </div>
  );
};

/**
 * Disabled group
 */
export const DisabledGroup = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <RadioButton label="A" value="a" name="group2" disabled />
      <RadioButton label="B" value="b" name="group2" disabled />
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  label: "Custom radio",
  value: "value",
  name: "group",
  checked: false,
  disabled: false
};