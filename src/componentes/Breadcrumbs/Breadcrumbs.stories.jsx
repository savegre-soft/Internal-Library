import Breadcrumbs from "./Breadcrumbs";

/**
 * @type {import('@storybook/react').Meta<typeof Breadcrumbs>}
 */
export default {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description: "List of breadcrumb items"
    },
    separator: {
      control: "text",
      description: "Separator between items"
    }
  }
};

const Template = (args) => <Breadcrumbs {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  items: [
    { label: "Home", href: "#" },
    { label: "Dashboard", href: "#" },
    { label: "Settings", href: "#" }
  ],
  separator: "/"
};

/**
 * Custom separator
 */
export const CustomSeparator = Template.bind({});
CustomSeparator.args = {
  items: [
    { label: "Home", href: "#" },
    { label: "Users", href: "#" },
    { label: "Profile", href: "#" }
  ],
  separator: ">"
};

/**
 * Single item
 */
export const Single = Template.bind({});
Single.args = {
  items: [
    { label: "Home", href: "#" }
  ]
};

/**
 * Long breadcrumb
 */
export const LongPath = Template.bind({});
LongPath.args = {
  items: [
    { label: "Home", href: "#" },
    { label: "Category", href: "#" },
    { label: "Subcategory", href: "#" },
    { label: "Item", href: "#" },
    { label: "Details", href: "#" }
  ]
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  items: [
    { label: "Inicio", href: "#" },
    { label: "Módulo RH", href: "#" },
    { label: "Empleado", href: "#" }
  ],
  separator: "/"
};