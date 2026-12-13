const FormField = ({ label, id, type = 'text', autoComplete, placeholder, defaultValue, hint, error, registration }) => {
    return (
        <div className="field">
            <label htmlFor={id}>{label}</label>
            <input
                className={`input${error ? ' is-invalid' : ''}`}
                id={id}
                type={type}
                autoComplete={autoComplete}
                placeholder={placeholder}
                defaultValue={defaultValue}
                aria-invalid={error ? 'true' : undefined}
                {...registration}
            />
            {hint && <span className="hint">{hint}</span>}
            {error && <span className="field-error">{error}</span>}
        </div>
    )
}

export default FormField
