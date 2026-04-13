import Accordion from "./Accordion";

/**
 * @type {import('@storybook/react').Meta<typeof Accordion>}
 */
export default {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description: "List of accordion items"
    }
  }
};

/**
 * Template base
 */
const Template = (args) => <Accordion {...args} />;

/**
 * Default example
 */
export const Default = Template.bind({});
Default.args = {
  items: [
    {
      title: "¿Qué es React?",
      content: "React es una librería para construir interfaces."
    },
    {
      title: "¿Qué es un componente?",
      content: "Es una pieza reutilizable de UI."
    },
    {
      title: "¿Qué es state?",
      content: "Es información que cambia en el tiempo."
    }
  ]
};

/**
 * Single item
 */
export const SingleItem = Template.bind({});
SingleItem.args = {
  items: [
    {
      title: "Único item",
      content: "Contenido simple"
    }
  ]
};

/**
 * Empty state
 */
export const Empty = Template.bind({});
Empty.args = {
  items: []
};

/**
 * Long content
 */
export const LongContent = Template.bind({});
LongContent.args = {
  items: [
    {
      title: "Contenido largo",
      content:
        "Este es un contenido mucho más largo para probar cómo se comporta el accordion cuando hay bastante texto dentro del panel. Sirve para validar estilos y spacing."
    }
  ]
};