import Badge from "./Badge";

/**
 * @type {import('@storybook/react').Meta<typeof Badge>}
 */
export default {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Content inside the badge"
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger"],
      description: "Visual style"
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Badge size"
    }
  }
};

const Template = (args) => <Badge {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  children: "Badge",
  variant: "primary",
  size: "md"
};

/**
 * Variants
 */
export const Variants = () => (
  <div style={{ display: "flex", gap: "8px" }}>
    <Badge variant="primary">Primary</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="success">Success</Badge>
    <Badge variant="warning">Warning</Badge>
    <Badge variant="danger">Danger</Badge>
  </div>
);

/**
 * Sizes
 */
export const Sizes = () => (
  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
    <Badge size="sm">Small</Badge>
    <Badge size="md">Medium</Badge>
    <Badge size="lg">Large</Badge>
  </div>
);

/**
 * Combined variants + sizes
 */
export const Playground = Template.bind({});
Playground.args = {
  children: "Custom Badge",
  variant: "success",
  size: "lg"
};