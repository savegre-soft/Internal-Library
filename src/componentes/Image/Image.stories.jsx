import Image from "./Image";

/**
 * @type {import('@storybook/react').Meta<typeof Image>}
 */
export default {
  title: "Components/Image",
  component: Image,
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
    fallback: {
      control: "text",
      description: "Fallback image URL"
    },
    width: {
      control: "text",
      description: "Width"
    },
    height: {
      control: "text",
      description: "Height"
    },
    rounded: {
      control: "boolean",
      description: "Rounded style"
    }
  }
};

const Template = (args) => <Image {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  src: "https://picsum.photos/200",
  alt: "Random image"
};

/**
 * With fallback (error simulation)
 */
export const WithFallback = Template.bind({});
WithFallback.args = {
  src: "https://invalid-url.jpg",
  fallback: "https://picsum.photos/200",
  alt: "Fallback example"
};

/**
 * Rounded
 */
export const Rounded = Template.bind({});
Rounded.args = {
  src: "https://picsum.photos/200",
  rounded: true
};

/**
 * Fixed size
 */
export const FixedSize = Template.bind({});
FixedSize.args = {
  src: "https://picsum.photos/300",
  width: 150,
  height: 150
};

/**
 * Responsive
 */
export const Responsive = Template.bind({});
Responsive.args = {
  src: "https://picsum.photos/600",
  width: "100%"
};

/**
 * Gallery
 */
export const Gallery = () => (
  <div style={{ display: "flex", gap: "10px" }}>
    <Image src="https://picsum.photos/100" />
    <Image src="https://picsum.photos/101" />
    <Image src="https://picsum.photos/102" rounded />
  </div>
);

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  src: "https://picsum.photos/200",
  alt: "",
  fallback: "",
  width: "",
  height: "",
  rounded: false
};