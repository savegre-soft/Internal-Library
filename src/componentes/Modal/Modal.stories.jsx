import { useState } from "react";
import Modal from "./Modal";
import Button from "../Button/Button";

/**
 * @type {import('@storybook/react').Meta<typeof Modal>}
 */
export default {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    open: {
      control: "boolean",
      description: "Controls modal visibility"
    },
    title: {
      control: "text",
      description: "Modal title"
    },
    children: {
      control: "text",
      description: "Modal content"
    },
    footer: {
      control: false
    },
    onClose: {
      action: "closed"
    }
  }
};

const Template = (args) => <Modal {...args} />;

/**
 * Default
 */
export const Default = Template.bind({});
Default.args = {
  open: true,
  title: "Modal Title",
  children: "This is the modal content"
};

/**
 * With footer actions
 */
export const WithFooter = Template.bind({});
WithFooter.args = {
  open: true,
  title: "Confirm Action",
  children: "Are you sure you want to continue?",
  footer: (
    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
      <Button variant="secondary">Cancel</Button>
      <Button variant="primary">Confirm</Button>
    </div>
  )
};

/**
 * Interactive (open/close)
 */
export const Interactive = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Interactive Modal"
      >
        This modal can be opened and closed.
      </Modal>
    </>
  );
};

/**
 * Long content
 */
export const LongContent = Template.bind({});
LongContent.args = {
  open: true,
  title: "Long Content",
  children: (
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
      Pellentesque euismod, nisi eu consectetur consectetur, 
      nisl nunc fermentum nisi, euismod aliquam nisl nunc euismod.
      <br /><br />
      (Simula contenido largo para probar scroll)
    </p>
  )
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  open: true,
  title: "Custom Modal",
  children: "Editable content",
  footer: null
};