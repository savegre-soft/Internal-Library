import { useState } from "react";
import DatePicker from "./Datepicker";

/**
 * @type {import('@storybook/react').Meta<typeof DatePicker>}
 */
export default {
  title: "Components/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Input label"
    },
    value: {
      control: "text",
      description: "Date value (YYYY-MM-DD)"
    },
    min: {
      control: "text",
      description: "Minimum date"
    },
    max: {
      control: "text",
      description: "Maximum date"
    },
    disabled: {
      control: "boolean"
    },
    onChange: {
      action: "changed"
    }
  }
};

const Template = (args) => <DatePicker {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  label: "Select date",
  value: ""
};

/**
 * With value
 */
export const WithValue = Template.bind({});
WithValue.args = {
  label: "Date selected",
  value: "2026-04-12"
};

/**
 * With min/max
 */
export const WithLimits = Template.bind({});
WithLimits.args = {
  label: "Select within range",
  min: "2026-01-01",
  max: "2026-12-31",
  value: "2026-06-15"
};

/**
 * Disabled
 */
export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled date",
  value: "2026-04-12",
  disabled: true
};

/**
 * Interactive (controlled)
 */
export const Interactive = () => {
  const [date, setDate] = useState("");

  return (
    <DatePicker
      label="Pick a date"
      value={date}
      onChange={setDate}
    />
  );
};

/**
 * Real use case (RH - rango limitado)
 */
export const VacationExample = () => {
  const [date, setDate] = useState("");

  return (
    <DatePicker
      label="Fecha de vacaciones"
      value={date}
      onChange={setDate}
      min="2026-04-01"
      max="2026-12-31"
    />
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  label: "Custom DatePicker",
  value: "",
  min: "",
  max: "",
  disabled: false
};