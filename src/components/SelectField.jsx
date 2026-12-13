// options: [{ value, label }]. Con placeholder se agrega una primera opcion vacia ("Elegí una categoría")
const SelectField = ({ label, id, name, options, placeholder, value, defaultValue, onChange, hint, error, registration }) => {
    return (
        <div className="field">
            <label htmlFor={id}>{label}</label>
            <select
                className={`select${error ? ' is-invalid' : ''}`}
                id={id}
                name={name}
                value={value}
                defaultValue={defaultValue}
                onChange={onChange}
                aria-invalid={error ? 'true' : undefined}
                {...registration}
            >
                {placeholder && <option value="">{placeholder}</option>}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            {hint && <span className="hint">{hint}</span>}
            {error && <span className="field-error">{error}</span>}
        </div>
    )
}

export default SelectField
