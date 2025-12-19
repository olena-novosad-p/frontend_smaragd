import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Layout } from '@/components/Layout';
import { PatientFormField } from '@/components/PatientFormField';
import { createPatient } from '@/services/patientService';
import { PatientFormValues } from '@/types/patient';
import { patientFieldSchema, getFieldsBySection, getDefaultPatientFormValues } from '@/schemas/patientSchema';

// Create Zod schema from field schema
const createZodSchema = () => {
  const schema: Record<string, any> = {};
  Object.entries(patientFieldSchema).forEach(([key, config]) => {
    if (key === 'id') {
      schema[key] = z.number().optional();
    } else if (config.inputType === 'number') {
      schema[key] = config.required
        ? z.union([z.number(), z.string()]).refine((val) => val !== '' && !isNaN(Number(val)), {
            message: 'Поле обов\'язкове',
          })
        : z.union([z.number(), z.string()]).optional();
    } else if (config.inputType === 'switch' || config.inputType === 'checkbox') {
      schema[key] = config.required ? z.boolean() : z.boolean().optional();
    } else {
      schema[key] = config.required ? z.string().min(1, 'Поле обов\'язкове') : z.string().optional();
    }
  });
  return z.object(schema);
};

const patientSchema = createZodSchema();

export function PatientCreate() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: getDefaultPatientFormValues(),
  });

  const [error, setError] = useState<string | null>(null);
  const fieldsBySection = getFieldsBySection();

  const onSubmit = async (data: PatientFormValues) => {
    try {
      setError(null);
      await createPatient(data);
      navigate('/patients');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Не вдалося створити пацієнта');
      console.error(err);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => navigate('/patients')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад до списку
        </Button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Додати нового пацієнта</h1>
          <p className="text-muted-foreground">Заповніть всі необхідні дані нового пацієнта</p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {Object.entries(fieldsBySection).map(([section, fields]) => (
            <Card key={section} className="mb-6 border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>{section}</CardTitle>
                <CardDescription>Заповніть інформацію про пацієнта</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {fields
                    .filter((fieldKey) => fieldKey !== 'id')
                    .map((fieldKey) => {
                      const config = patientFieldSchema[fieldKey];
                      if (!config) return null;

                      return (
                        <PatientFormField
                          key={String(fieldKey)}
                          name={fieldKey}
                          config={config}
                          register={register}
                          error={errors[fieldKey]?.message as string | undefined}
                          value={watch(fieldKey)}
                          onChange={(value) => setValue(fieldKey, value)}
                        />
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Form Actions */}
          <div className="flex gap-4 mt-8">
            <Button type="button" variant="outline" onClick={() => navigate('/patients')}>
              Скасувати
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Збереження...' : 'Зберегти пацієнта'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

