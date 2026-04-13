import Card from "./Card";
import Button from "../Button/Button";

/**
 * @type {import('@storybook/react').Meta<typeof Card>}
 */
export default {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Card title"
    },
    children: {
      control: "text",
      description: "Card content"
    },
    footer: {
      control: false,
      description: "Footer content"
    },
    image: {
      control: "text",
      description: "Image URL"
    }
  }
};

const Template = (args) => <Card {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  title: "Card Title",
  children: "This is a simple card content."
};

/**
 * With image
 */
export const WithImage = Template.bind({});
WithImage.args = {
  title: "Card with Image",
  image: "https://picsum.photos/400/200",
  children: "This card includes an image at the top."
};

/**
 * With footer
 */
export const WithFooter = Template.bind({});
WithFooter.args = {
  title: "Card with Footer",
  children: "This card has actions in the footer.",
  footer: (
    <div style={{ display: "flex", gap: "8px" }}>
      <Button variant="primary">Accept</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  )
};

/**
 * Full example
 */
export const Complete = Template.bind({});
Complete.args = {
  title: "Complete Card",
  image: "https://picsum.photos/400/200",
  children:
    "This card includes image, content and footer actions.",
  footer: (
    <div style={{ display: "flex", gap: "8px" }}>
      <Button variant="primary">Save</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  )
};

/**
 * Minimal (no title)
 */
export const Minimal = Template.bind({});
Minimal.args = {
  children: "Card without title or image."
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  title: "Custom Card",
  children: "Editable content",
  image: "",
  footer: null
};