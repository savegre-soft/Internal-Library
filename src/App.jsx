import { useState } from "react";
import "./App.css";

// Importar todos los componentes
import { Button } from "./componentes/Button";
import { Card } from "./componentes/Card";
import { Accordion } from "./componentes/Accordion/Accordion";
import { Avatar } from "./componentes/Avatar";
import { Badge } from "./componentes/Badge";
import { Banners } from "./componentes/Banners";
import { Breadcrumbs } from "./componentes/Breadcrumbs";
import { Checkbox } from "./componentes/Checkbox";
import { Datepicker } from "./componentes/Datepicker";
import { Dropdown } from "./componentes/Dropdown";
import { Fileuploads } from "./componentes/Fileuploads";
import { Image } from "./componentes/Image";
import { List } from "./componentes/List";
import { Modal } from "./componentes/Modal";
import { RadioGroup } from "./componentes/Radio";
import { Search } from "./componentes/Search";
import { Slider } from "./componentes/Slider";
import { Switch } from "./componentes/Switch";
import Tabs from "./componentes/Tabs";
import Tab from "./componentes/Tabs/Tab";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [switchValue, setSwitchValue] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="app-container">
      <h1>Librería Savegre - Demo</h1>

      <section>
        <h2>Buttons</h2>
        <Button onClick={() => alert("Button clicked!")}>Click Me</Button>
      </section>

      <section>
        <h2>Cards</h2>
        <Card title="Card 1" content="Este es un ejemplo de card." />
      </section>

      <section>
        <h2>Accordion</h2>
        <Accordion title="Sección 1">Contenido de la sección 1</Accordion>
        <Accordion title="Sección 2">Contenido de la sección 2</Accordion>
      </section>

      <section>
        <h2>Avatar & Badge</h2>
        <Avatar src="/src/assets/react.svg" alt="React" />
        <Badge text="Nuevo" />
      </section>

      <section>
        <h2>Banners & Breadcrumbs</h2>
        <Banners message="Bienvenido a Savegre Library!" />
        <Breadcrumbs items={["Inicio", "Componentes", "Card"]} />
      </section>

      <section>
        <h2>Form Inputs</h2>
        <Checkbox label="Acepto términos" />
        <RadioGroup
          options={["Opción 1", "Opción 2"]}
          name="demo-radio"
          onChange={(v) => console.log(v)}
        />
        <Datepicker />
        <Dropdown options={["Item 1", "Item 2", "Item 3"]} />
        <Fileuploads />
        <Search
          mode="dynamic"
          onSearch={(val) => setSearchValue(val)}
        />
      </section>

      <section>
        <h2>Media</h2>
        <Image src="/src/assets/hero.png" alt="Hero" />
        <List items={["Elemento 1", "Elemento 2", "Elemento 3"]} />
      </section>

      <section>
        <h2>Modal</h2>
        <Button onClick={() => setModalOpen(true)}>Abrir Modal</Button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
          <h3>Modal de ejemplo</h3>
          <p>Este es el contenido del modal.</p>
        </Modal>
      </section>

      <section>
        <h2>Slider & Switch</h2>
        <Slider value={sliderValue} onChange={setSliderValue} />
        <p>Valor slider: {sliderValue}</p>

        <Switch
          label="Activo"
          checked={switchValue}
          onChange={setSwitchValue}
        />
      </section>

      <section>
        <h2>Tabs</h2>
        <Tabs defaultTab={0}>
          <Tab label="Tab 1">Contenido del Tab 1</Tab>
          <Tab label="Tab 2">Contenido del Tab 2</Tab>
          <Tab label="Tab 3">Contenido del Tab 3</Tab>
        </Tabs>
      </section>

      <section>
        <h2>Resultados de búsqueda</h2>
        <p>Search Value: {searchValue}</p>
      </section>
    </div>
  );
}

export default App;