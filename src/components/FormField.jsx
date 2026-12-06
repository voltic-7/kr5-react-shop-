import { TextField } from '@mui/material';

/**
 * Переиспользуемое controlled-поле формы на базе Material UI TextField.
 */
function FormField({
  label,
  name,
  type = 'text',
  value,
  error = '',
  helperText = '',
  onChange,
  onBlur,
  placeholder = '',
  as = 'input',
  required = false,
  autoComplete,
  inputRef,
  select = false,
  children
}) {
  const fieldId = `field-${name}`;

  return (
    <TextField
      id={fieldId}
      label={label}
      name={name}
      type={select ? undefined : type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      required={required}
      autoComplete={autoComplete}
      inputRef={select ? undefined : inputRef}
      select={select}
      error={Boolean(error)}
      helperText={error || helperText || ' '}
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
      slotProps={type === 'date' ? { inputLabel: { shrink: true } } : undefined}
      fullWidth
    >
      {children}
    </TextField>
  );
}

export default FormField;
