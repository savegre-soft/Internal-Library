/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: [
    "../src/componentes/**/*.stories.@(js|jsx)"
  ],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {}
  },
  docs: {
    autodocs: "tag"
  }
};

export default config;