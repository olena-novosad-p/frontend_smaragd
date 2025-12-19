import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Layout } from '@/components/Layout';
import { Loader } from '@/components/Loader';
import { PatientFormField } from '@/components/PatientFormField';
import { getPatient, updatePatient } from '@/services/patientService';
import { PatientFormValues, patientApiToForm } from '@/types/patient';
import { patientFieldSchema, getFieldsBySection } from '@/schemas/patientSchema';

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

export function PatientEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
  });

  const fieldsBySection = getFieldsBySection();

  useEffect(() => {
    if (id) {
      loadPatient(Number(id));
    }
  }, [id]);

  const loadPatient = async (patientId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPatient(patientId);
      const formValues = patientApiToForm(data);
      reset(formValues);
    } catch (err: any) {
      setError(err.response?.status === 404 ? 'Пацієнта не знайдено' : 'Не вдалося завантажити пацієнта');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: PatientFormValues) => {
    if (!id) return;

    try {
      setError(null);
      await updatePatient(Number(id), data);
      navigate(`/patients/${id}`);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Не вдалося оновити пацієнта');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Loader className="min-h-[400px]" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад
        </Button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Редагувати пацієнта</h1>
          <p className="text-muted-foreground">Оновіть інформацію про пацієнта</p>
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
                <CardDescription>Оновіть інформацію про пацієнта</CardDescription>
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
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>
              Скасувати
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Збереження...' : 'Зберегти зміни'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}


