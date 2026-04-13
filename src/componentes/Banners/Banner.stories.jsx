import { useState } from "react";
import Banner from "./Banner";

/**
 * @type {import('@storybook/react').Meta<typeof Banner>}
 */
export default {
  title: "Components/Banner",
  component: Banner,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Content inside the banner"
    },
    variant: {
      control: "select",
      options: ["info", "success", "warning", "danger"],
      description: "Visual style"
    },
    dismissible: {
      control: "boolean",
      description: "Whether the banner can be closed"
    }
  }
};

const Template = (args) => <Banner {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  children: "This is an informational banner",
  variant: "info"
};

/**
 * Variants
 */
export const Variants = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
    <Banner variant="info">Info message</Banner>
    <Banner variant="success">Success message</Banner>
    <Banner variant="warning">Warning message</Banner>
    <Banner variant="danger">Error message</Banner>
  </div>
);

/**
 * Dismissible (interactive)
 */
export const Dismissible = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return <p>Banner cerrado</p>;

  return (
    <Banner
      variant="warning"
      dismissible
      onClose={() => setVisible(false)}
    >
      Este banner se puede cerrar
    </Banner>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  children: "Custom banner message",
  variant: "success",
  dismissible: true
};