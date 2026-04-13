import Button from "./Button";

/**
 * @type {import('@storybook/react').Meta<typeof Button>}
 */
export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Button content"
    },
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      description: "Visual style"
    },
    onClick: {
      action: "clicked",
      description: "Click event"
    }
  }
};

const Template = (args) => <Button {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  children: "Click me",
  variant: "primary"
};

/**
 * Secondary
 */
export const Secondary = Template.bind({});
Secondary.args = {
  children: "Secondary",
  variant: "secondary"
};

/**
 * Variants
 */
export const Variants = () => (
  <div style={{ display: "flex", gap: "10px" }}>
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
  </div>
);

/**
 * With click action
 */
export const ClickExample = () => (
  <Button onClick={() => alert("Clicked!")}>
    Click me
  </Button>
);

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  children: "Custom Button",
  variant: "primary"
};