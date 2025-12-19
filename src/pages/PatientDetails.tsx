import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, AlertCircle, Edit, Trash2, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Layout } from '@/components/Layout';
import { Loader } from '@/components/Loader';
import { getPatient, deletePatient } from '@/services/patientService';
import { predictHosp, predictComp, explainHosp, explainComp, PredictionResponse, ExplainResponse } from '@/services/mlService';
import { PatientApi, patientApiToForm } from '@/types/patient';
import { patientFieldSchema, getFieldsBySection } from '@/schemas/patientSchema';
import { PatientFormValues } from '@/types/patient';
import { isPatientValidForPrediction } from '@/utils/patientValidation';

export function PatientDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<PatientApi | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [predicting, setPredicting] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [predictionError, setPredictionError] = useState<string | null>(null);
  const [explainError, setExplainError] = useState<string | null>(null);
  const [hospPrediction, setHospPrediction] = useState<PredictionResponse | null>(null);
  const [compPrediction, setCompPrediction] = useState<PredictionResponse | null>(null);
  const [hospExplanation, setHospExplanation] = useState<ExplainResponse | null>(null);
  const [compExplanation, setCompExplanation] = useState<ExplainResponse | null>(null);
  const [deleting, setDeleting] = useState(false);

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
      setPatient(data);
    } catch (err: any) {
      setError(err.response?.status === 404 ? 'Пацієнта не знайдено' : 'Не вдалося завантажити пацієнта');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!patient?.id || !window.confirm('Ви впевнені, що хочете видалити цього пацієнта?')) {
      return;
    }

    try {
      setDeleting(true);
      await deletePatient(patient.id);
      navigate('/patients');
    } catch (err) {
      setError('Не вдалося видалити пацієнта');
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const handlePredict = async () => {
    if (!patient || !isPatientValidForPrediction(patient)) return;

    setPredicting(true);
    setPredictionError(null);
    setHospPrediction(null);
    setCompPrediction(null);
    setHospExplanation(null);
    setCompExplanation(null);

    try {
      // Call both prediction endpoints in parallel
      const [hospResult, compResult] = await Promise.all([
        predictHosp(patient),
        predictComp(patient),
      ]);

      setHospPrediction(hospResult);
      setCompPrediction(compResult);
    } catch (err: any) {
      setPredictionError(err.response?.data?.detail || 'Не вдалося отримати прогноз');
      console.error('Prediction error:', err);
    } finally {
      setPredicting(false);
    }
  };

  const isFormValid = isPatientValidForPrediction(patient);

  const handleExplain = async () => {
    if (!patient) return;

    setExplaining(true);
    setExplainError(null);
    setHospExplanation(null);
    setCompExplanation(null);

    try {
      // Call both explanation endpoints in parallel
      const [hospExplain, compExplain] = await Promise.all([
        explainHosp(patient),
        explainComp(patient),
      ]);

      setHospExplanation(hospExplain);
      setCompExplanation(compExplain);
    } catch (err: any) {
      setExplainError(err.response?.data?.detail || 'Не вдалося отримати пояснення');
      console.error('Explanation error:', err);
    } finally {
      setExplaining(false);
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

  if (error && !patient) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Card className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Помилка</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Link to="/patients">
              <Button>Повернутися до списку</Button>
            </Link>
          </Card>
        </div>
      </Layout>
    );
  }

  if (!patient) {
    return null;
  }

  const formValues = patientApiToForm(patient);
  const fieldsBySection = getFieldsBySection();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link to="/patients">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Назад до списку
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-3">{patient.full_name || 'Без імені'}</h1>
            <p className="text-muted-foreground text-lg">Картка пацієнта №{patient.id}</p>
          </div>
          <div className="flex gap-2">
            <Link to={`/patients/${patient.id}/edit`}>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Редагувати
              </Button>
            </Link>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
              <Trash2 className="mr-2 h-4 w-4" />
              {deleting ? 'Видалення...' : 'Видалити'}
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Patient Details by Section */}
        {Object.entries(fieldsBySection).map(([section, fields]) => (
          <Card key={section} className="mb-6 border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle>{section}</CardTitle>
              <CardDescription>Детальна інформація про пацієнта</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {fields.map((fieldKey) => {
                  const config = patientFieldSchema[fieldKey];
                  const value = formValues[fieldKey];

                  if (!config) return null;

                  let displayValue: string;
                  if (config.inputType === 'switch' || config.inputType === 'checkbox') {
                    displayValue = value ? 'Так' : 'Ні';
                  } else if (typeof value === 'number' && value !== '') {
                    displayValue = String(value);
                  } else if (value === '' || value === null || value === undefined) {
                    displayValue = 'Не вказано';
                  } else {
                    displayValue = String(value);
                  }

                  return (
                    <div key={String(fieldKey)} className="space-y-1">
                      <div className="text-sm font-medium text-muted-foreground">{config.label}</div>
                      <div className="text-sm text-foreground">{displayValue}</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* ML Predictions Section */}
        <Card className="mb-6 border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-info" />
              ML Прогнозування
            </CardTitle>
            <CardDescription>Отримайте прогноз ризиків на основі даних пацієнта</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Predict Button */}
            <div className="flex gap-4">
              <Button 
                onClick={handlePredict} 
                disabled={predicting || !patient || !isFormValid} 
                className="flex-1"
              >
                <Zap className="mr-2 h-4 w-4" />
                {predicting ? 'Прогнозування...' : 'Передбачити'}
              </Button>
            </div>
            {!isFormValid && patient && (
              <p className="text-sm text-muted-foreground">
                Заповніть всі обов'язкові поля для отримання прогнозу
              </p>
            )}

            {/* Prediction Error */}
            {predictionError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{predictionError}</AlertDescription>
              </Alert>
            )}

            {/* Prediction Results */}
            {(hospPrediction || compPrediction) && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Результати прогнозування</h3>
                
                {/* Hospitalization Prediction */}
                {hospPrediction && (
                  <Card className="border-2 border-border/60 bg-info-soft/30">
                    <CardHeader>
                      <CardTitle className="text-base">Ризик подовженої госпіталізації</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{hospPrediction.message}</span>
                        <span
                          className={`text-lg font-bold ${
                            hospPrediction.prediction === 1 ? 'text-destructive' : 'text-success'
                          }`}
                        >
                          {(hospPrediction.probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            hospPrediction.prediction === 1 ? 'bg-destructive' : 'bg-success'
                          }`}
                          style={{ width: `${hospPrediction.probability * 100}%` }}
                        />
                      </div>
                      {hospPrediction.prediction === 1 && (
                        <Alert variant="destructive" className="mt-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            Високий ризик! Рекомендується додаткове обстеження та профілактичні заходи.
                          </AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Complications Prediction */}
                {compPrediction && (
                  <Card className="border-2 border-border/60 bg-info-soft/30">
                    <CardHeader>
                      <CardTitle className="text-base">Ризик легеневих ускладнень</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{compPrediction.message}</span>
                        <span
                          className={`text-lg font-bold ${
                            compPrediction.prediction === 1 ? 'text-destructive' : 'text-success'
                          }`}
                        >
                          {(compPrediction.probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            compPrediction.prediction === 1 ? 'bg-destructive' : 'bg-success'
                          }`}
                          style={{ width: `${compPrediction.probability * 100}%` }}
                        />
                      </div>
                      {compPrediction.prediction === 1 && (
                        <Alert variant="destructive" className="mt-2">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            Високий ризик! Рекомендується додаткове обстеження та профілактичні заходи.
                          </AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Explain Button - Only show after successful prediction */}
                <div className="flex gap-4 pt-2">
                  <Button onClick={handleExplain} disabled={explaining || !hospPrediction || !compPrediction} className="flex-1">
                    <Brain className="mr-2 h-4 w-4" />
                    {explaining ? 'Генерація пояснень...' : 'Пояснити'}
                  </Button>
                </div>

                {/* Explanation Error */}
                {explainError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{explainError}</AlertDescription>
                  </Alert>
                )}

                {/* Explanations */}
                {(hospExplanation || compExplanation) && (
                  <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-semibold text-foreground">Пояснення прогнозів</h3>
                    
                    {/* Hospitalization Explanation */}
                    {hospExplanation && (
                      <Card className="border-border/60 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-base">Пояснення: Ризик подовженої госпіталізації</CardTitle>
                          <CardDescription>Внесок кожного фактора в прогноз</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm border-collapse">
                                <thead>
                                  <tr className="border-b border-border/60">
                                    <th className="text-left p-3 font-semibold">Фактор</th>
                                    <th className="text-right p-3 font-semibold">Внесок</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {hospExplanation.contributions
                                    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
                                    .slice(0, 5)
                                    .map((contrib, idx) => (
                                      <tr key={idx} className="border-b border-border/40 hover:bg-muted/30 transition-colors duration-150">
                                        <td className="p-3">{contrib.feature}</td>
                                        <td className={`text-right p-3 font-medium ${
                                          contrib.value > 0 ? 'text-destructive' : 'text-success'
                                        }`}>
                                          {contrib.value > 0 ? '+' : ''}{contrib.value.toFixed(4)}
                                        </td>
                                      </tr>
                                    ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Complications Explanation */}
                    {compExplanation && (
                      <Card className="border-border/60 shadow-sm">
                        <CardHeader>
                          <CardTitle className="text-base">Пояснення: Ризик легеневих ускладнень</CardTitle>
                          <CardDescription>Внесок кожного фактора в прогноз</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm border-collapse">
                                <thead>
                                  <tr className="border-b border-border/60">
                                    <th className="text-left p-3 font-semibold">Фактор</th>
                                    <th className="text-right p-3 font-semibold">Внесок</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {compExplanation.contributions
                                    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
                                    .slice(0, 5)
                                    .map((contrib, idx) => (
                                      <tr key={idx} className="border-b border-border/40 hover:bg-muted/30 transition-colors duration-150">
                                        <td className="p-3">{contrib.feature}</td>
                                        <td className={`text-right p-3 font-medium ${
                                          contrib.value > 0 ? 'text-destructive' : 'text-success'
                                        }`}>
                                          {contrib.value > 0 ? '+' : ''}{contrib.value.toFixed(4)}
                                        </td>
                                      </tr>
                                    ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}


