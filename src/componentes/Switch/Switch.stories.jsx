import { useState } from "react";
import Switch from "./Switch";

/**
 * @type {import('@storybook/react').Meta<typeof Switch>}
 */
export default {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: "boolean",
      description: "Controlled state"
    },
    defaultChecked: {
      control: "boolean",
      description: "Initial uncontrolled value"
    },
    disabled: {
      control: "boolean"
    },
    label: {
      control: "text"
    },
    onChange: {
      action: "toggled"
    }
  }
};

const Template = (args) => <Switch {...args} />;

/**
 * Default (uncontrolled)
 */
export const Default = Template.bind({});
Default.args = {
  label: "Toggle option",
  defaultChecked: false
};

/**
 * Checked
 */
export const Checked = Template.bind({});
Checked.args = {
  label: "Enabled",
  defaultChecked: true
};

/**
 * Controlled
 */
export const Controlled = () => {
  const [value, setValue] = useState(true);

  return (
    <div>
      <Switch
        checked={value}
        onChange={setValue}
        label="Controlled switch"
      />
      <p>Value: {value ? "ON" : "OFF"}</p>
    </div>
  );
};

/**
 * Disabled
 */
export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled switch",
  defaultChecked: true,
  disabled: true
};

/**
 * Without label
 */
export const NoLabel = Template.bind({});
NoLabel.args = {
  defaultChecked: true
};

/**
 * Real use case (settings)
 */
export const SettingsExample = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <Switch
        label="Notificaciones"
        checked={notifications}
        onChange={setNotifications}
      />

      <Switch
        label="Modo oscuro"
        checked={darkMode}
        onChange={setDarkMode}
      />
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  label: "Custom switch",
  defaultChecked: false,
  disabled: false
};