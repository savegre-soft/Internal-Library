import RadioButton from "./RadioButton";

export default function RadioGroup({
  options = [],
  value,
  name,
  onChange
}) {
  return (
    <div className="radio-group">
      {options.map((option, index) => (
        <RadioButton
          key={index}
          name={name}
          value={option.value}
          label={option.label}
          checked={value === option.value}
          onChange={onChange}
        />
      ))}
    </div>
  );
}