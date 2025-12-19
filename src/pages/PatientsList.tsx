import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, User, Phone, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/Layout';
import { Loader } from '@/components/Loader';
import { getPatients, searchPatients } from '@/services/patientService';
import { PatientApi } from '@/types/patient';

export function PatientsList() {
  const [patients, setPatients] = useState<PatientApi[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<PatientApi[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch(searchQuery);
      } else {
        loadPatients();
      }
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPatients();
      setPatients(data);
      setFilteredPatients(data);
    } catch (err) {
      setError('Не вдалося завантажити пацієнтів');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      loadPatients();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const results = await searchPatients(query);
      setFilteredPatients(results);
    } catch (err) {
      setError('Не вдалося виконати пошук');
      console.error('Search error:', err);
      setFilteredPatients([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading && patients.length === 0) {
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
      <div className="container mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">База пацієнтів</h1>
          <p className="text-muted-foreground text-lg">Управління та моніторинг даних пацієнтів</p>
        </div>

        {/* Search and Add */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Пошук по ПІБ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Link to="/patients/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Додати пацієнта
            </Button>
          </Link>
        </div>

        {/* Error State */}
        {error && (
          <Card className="mb-6 border-destructive/50 shadow-sm">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Patients Grid */}
        {loading ? (
          <Loader className="min-h-[200px]" />
        ) : filteredPatients.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPatients.map((patient) => (
              <Link key={patient.id} to={`/patients/${patient.id}`}>
                <Card className="bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90 hover:shadow-lg transition-all duration-300 ease-in-out cursor-pointer h-full hover:-translate-y-[2px] border-white/10">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center transition-colors duration-200">
                          <User className="h-6 w-6 text-[#87BBA2]" />
                        </div>
                        <div>
                          <CardTitle className="text-lg font-semibold text-white">{patient.full_name || 'Без імені'}</CardTitle>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-white/90">
                      <Phone className="h-4 w-4 text-[#87BBA2]" />
                      <span>{patient.phone || 'Не вказано'}</span>
                    </div>
                    {patient.age && (
                      <div className="text-sm text-white/90">Вік: {patient.age}</div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-border/60 shadow-sm">
            <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-3">Пацієнтів не знайдено</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery
                ? 'Спробуйте змінити пошуковий запит'
                : 'Додайте нового пацієнта, щоб почати роботу'}
            </p>
            <Link to="/patients/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Додати пацієнта
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </Layout>
  );
}


