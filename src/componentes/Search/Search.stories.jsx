import { useState } from "react";
import Search from "./Search";

/**
 * @type {import('@storybook/react').Meta<typeof Search>}
 */
export default {
  title: "Components/Search",
  component: Search,
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "Input placeholder"
    },
    mode: {
      control: "select",
      options: ["manual", "dynamic"],
      description: "Search mode"
    },
    debounce: {
      control: "number",
      description: "Debounce time (ms)"
    },
    onSearch: {
      action: "searched"
    }
  }
};

const Template = (args) => <Search {...args} />;

/**
 * Manual search
 */
export const Manual = Template.bind({});
Manual.args = {
  placeholder: "Search...",
  mode: "manual"
};

/**
 * Dynamic search (debounce)
 */
export const Dynamic = Template.bind({});
Dynamic.args = {
  placeholder: "Type to search...",
  mode: "dynamic",
  debounce: 500
};

/**
 * Interactive (shows value)
 */
export const Interactive = () => {
  const [result, setResult] = useState("");

  return (
    <div>
      <Search
        mode="manual"
        onSearch={setResult}
      />

      <p style={{ marginTop: "10px" }}>
        Result: {result || "None"}
      </p>
    </div>
  );
};

/**
 * Simulated API search (🔥 importante)
 */
export const WithApiSimulation = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const fakeApi = (query) => {
    setLoading(true);

    setTimeout(() => {
      const data = [
        "Empleado Juan",
        "Empleado Ana",
        "Empleado Carlos",
        "Departamento TI",
        "Departamento RH"
      ];

      const filtered = data.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
      );

      setResults(filtered);
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{ width: "300px" }}>
      <Search
        mode="dynamic"
        debounce={400}
        onSearch={fakeApi}
      />

      <div style={{ marginTop: "10px" }}>
        {loading && <p>Loading...</p>}

        {!loading && results.length === 0 && (
          <p>No results</p>
        )}

        <ul>
          {results.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/**
 * Playground
 */
export const Playground = Template.bind({});
Playground.args = {
  placeholder: "Custom search",
  mode: "manual",
  debounce: 400
};