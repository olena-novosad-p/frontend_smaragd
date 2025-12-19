import { UseFormRegister, FieldValues, Path } from 'react-hook-form';
import { FieldConfig } from '@/schemas/patientSchema';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

interface PatientFormFieldProps<T extends FieldValues> {
  name: Path<T>;
  config: FieldConfig;
  register: UseFormRegister<T>;
  error?: string;
  value?: any;
  onChange?: (value: any) => void;
}

export function PatientFormField<T extends FieldValues>({
  name,
  config,
  register,
  error,
  value,
  onChange,
}: PatientFormFieldProps<T>) {
  const fieldId = `field-${String(name)}`;

  const renderInput = () => {
    switch (config.inputType) {
      case 'text':
        return (
          <Input
            id={fieldId}
            {...register(name)}
            placeholder={config.placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
          />
        );
      case 'number':
        return (
          <Input
            id={fieldId}
            type="number"
            {...register(name, { valueAsNumber: true })}
            placeholder={config.placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value ? Number(e.target.value) : '')}
            aria-invalid={error ? 'true' : 'false'}
          />
        );
      case 'select':
        return (
          <Select
            id={fieldId}
            {...register(name)}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
          >
            <option value="">Виберіть...</option>
            {config.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        );
      case 'switch':
      case 'checkbox':
        return (
          <div className="flex items-center gap-2">
            <label htmlFor={fieldId} className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                id={fieldId}
                {...register(name)}
                checked={value ?? false}
                onChange={(e) => {
                  onChange?.(e.target.checked);
                }}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
            </label>
            <span className="text-sm text-muted-foreground">
              {value ? 'Так' : 'Ні'}
            </span>
          </div>
        );
      default:
        return (
          <Input
            id={fieldId}
            {...register(name)}
            placeholder={config.placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
          />
        );
    }
  };

  return (
    <div className="space-y-2.5">
      <Label htmlFor={fieldId} className="text-sm font-medium">
        {config.label}
        {config.required && <span className="text-destructive ml-1">*</span>}
      </Label>
      {renderInput()}
      {error && (
        <p className="text-sm text-destructive mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

