import List from "./List";

/**
 * @type {import('@storybook/react').Meta<typeof List>}
 */
export default {
  title: "Components/List",
  component: List,
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description: "Array of items"
    },
    bordered: {
      control: "boolean",
      description: "Show borders between items"
    },
    renderItem: {
      control: false
    }
  }
};

const Template = (args) => <List {...args} />;

/**
 * Default (strings)
 */
export const Default = Template.bind({});
Default.args = {
  items: ["Item 1", "Item 2", "Item 3"]
};

/**
 * Bordered
 */
export const Bordered = Template.bind({});
Bordered.args = {
  items: ["Item 1", "Item 2", "Item 3"],
  bordered: true
};

/**
 * Custom render (objects)
 */
export const CustomRender = () => {
  const items = [
    { name: "Steven", role: "Admin" },
    { name: "Ana", role: "User" },
    { name: "Carlos", role: "Manager" }
  ];

  return (
    <List
      items={items}
      bordered
      renderItem={(item) => (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{item.name}</span>
          <strong>{item.role}</strong>
        </div>
      )}
    />
  );
};

/**
 * Complex content
 */
export const WithActions = () => {
  const items = [
    { name: "Documento 1" },
    { name: "Documento 2" },
    { name: "Documento 3" }
  ];

  return (
    <List
      items={items}
      bordered
      renderItem={(item) => (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{item.name}</span>
          <button>Ver</button>
        </div>
      )}
    />
  );
};

/**
 * Empty
 */
export const Empty = Template.bind({});
Empty.args = {
  items: []
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  items: ["A", "B", "C"],
  bordered: false
};