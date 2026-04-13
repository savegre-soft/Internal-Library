import { useState } from "react";
import Slider from "./Slider";

/**
 * @type {import('@storybook/react').Meta<typeof Slider>}
 */
export default {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {
    min: {
      control: "number",
      description: "Minimum value"
    },
    max: {
      control: "number",
      description: "Maximum value"
    },
    step: {
      control: "number",
      description: "Step increment"
    },
    value: {
      control: "number",
      description: "Controlled value"
    },
    showValue: {
      control: "boolean",
      description: "Show current value"
    },
    onChange: {
      action: "changed"
    }
  }
};

const Template = (args) => <Slider {...args} />;

/**
 * Default (uncontrolled)
 */
export const Default = Template.bind({});
Default.args = {
  min: 0,
  max: 100,
  step: 1
};

/**
 * With value (controlled)
 */
export const Controlled = () => {
  const [value, setValue] = useState(50);

  return (
    <div>
      <Slider
        min={0}
        max={100}
        value={value}
        onChange={setValue}
      />
      <p>Value: {value}</p>
    </div>
  );
};

/**
 * Custom range
 */
export const CustomRange = Template.bind({});
CustomRange.args = {
  min: 10,
  max: 50,
  step: 5,
  value: 20
};

/**
 * Without value display
 */
export const NoValue = Template.bind({});
NoValue.args = {
  showValue: false
};

/**
 * Fine control (small step)
 */
export const FineStep = Template.bind({});
FineStep.args = {
  min: 0,
  max: 1,
  step: 0.01,
  value: 0.5
};

/**
 * Real use case (salary filter)
 */
export const SalaryRange = () => {
  const [value, setValue] = useState(500);

  return (
    <div style={{ width: "300px" }}>
      <Slider
        min={0}
        max={1000}
        step={50}
        value={value}
        onChange={setValue}
      />

      <p>Salario: ${value}</p>
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  min: 0,
  max: 100,
  step: 1,
  value: 30,
  showValue: true
};