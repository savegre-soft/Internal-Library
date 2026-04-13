import Avatar from "./Avatar";

/**
 * @type {import('@storybook/react').Meta<typeof Avatar>}
 */
export default {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    src: {
      control: "text",
      description: "Image source URL"
    },
    alt: {
      control: "text",
      description: "Alt text"
    },
    name: {
      control: "text",
      description: "Name used for initials"
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Avatar size"
    }
  }
};

const Template = (args) => <Avatar {...args} />;

/**
 * Default (with image)
 */
export const Default = Template.bind({});
Default.args = {
  src: "https://i.pravatar.cc/150?img=3",
  name: "John Doe",
  size: "md"
};

/**
 * Initials fallback
 */
export const Initials = Template.bind({});
Initials.args = {
  name: "Steven Gazo",
  size: "md"
};

/**
 * Small size
 */
export const Small = Template.bind({});
Small.args = {
  name: "SG",
  size: "sm"
};

/**
 * Large size
 */
export const Large = Template.bind({});
Large.args = {
  name: "Steven Gazo",
  size: "lg"
};

/**
 * No data (fallback "?")
 */
export const Empty = Template.bind({});
Empty.args = {
  name: "",
  src: ""
};