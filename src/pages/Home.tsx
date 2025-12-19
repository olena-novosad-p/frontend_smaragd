import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, Shield, Brain } from 'lucide-react';
import { Layout } from '@/components/Layout';

export function Home() {
  return (
    <Layout>
      {/* Section with background image */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: "url('/img1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* optional: subtle gradient for nicer look */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/70" />

        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6 backdrop-blur">
              <Shield className="h-4 w-4" />
              <span className="text-white/90">Інноваційна медична платформа</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
              Передбачення ризиків ускладнень для пацієнтів
            </h1>

            <p className="text-lg md:text-xl text-white/85 mb-8 text-pretty leading-relaxed">
            Смарагд Care використовує передові алгоритми для аналізу медичних даних пацієнтів та прогнозування потенційних
              ризиків ускладнень. Допомагаємо лікарям приймати обґрунтовані рішення та покращувати результати лікування.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/patients">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-info text-info-foreground hover:bg-info/90 transition"
                >
                  <Users className="mr-2 h-5 w-5" />
                  Переглянути пацієнтів
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-background-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Можливості системи</h2>
            <p className="text-lg text-muted-foreground">Комплексний підхід до аналізу медичних даних</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary hover:shadow-md transition-all duration-300 ease-in-out hover:-translate-y-[2px] border-border/60">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-info/10 flex items-center justify-center mb-4 transition-colors duration-200">
                  <Brain className="h-6 w-6 text-info" />
                </div>
                <CardTitle>Інтелектуальний аналіз</CardTitle>
                <CardDescription>
                  Алгоритми машинного навчання аналізують історію хвороби, симптоми та показники для точного
                  прогнозування
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-secondary hover:shadow-md transition-all duration-300 ease-in-out hover:-translate-y-[2px] border-border/60">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4 transition-colors duration-200">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Прогнозування ризиків</CardTitle>
                <CardDescription>
                  Оцінка ймовірності різних ускладнень з візуальним відображенням критичних та безпечних показників
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-success hover:shadow-md transition-all duration-300 ease-in-out hover:-translate-y-[2px] border-border/60">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-success-light/50 flex items-center justify-center mb-4 transition-colors duration-200">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Управління пацієнтами</CardTitle>
                <CardDescription>
                  Централізована база даних з можливістю швидкого пошуку, редагування та моніторингу стану пацієнтів
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Як це працює</h2>
            <p className="text-lg text-muted-foreground">Простий процес від даних до прогнозу</p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Додайте пацієнта</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Внесіть дані пацієнта: ім'я, прізвище, вік, симптоми, історію хвороби та основні медичні показники
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Редагуйте деталі</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Переглядайте та оновлюйте інформацію про пацієнта в зручному інтерфейсі на сторінці деталей
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-success text-success-foreground flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Отримайте прогноз</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Натисніть кнопку "Передбачити" та отримайте детальний звіт про ризики з кольоровими індикаторами для
                  швидкої оцінки та пояснення результатів
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 mb-16">
        <Card className="bg-info text-info-foreground border-0 shadow-lg">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Готові почати?</h2>
            <p className="text-lg mb-8 text-info-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
              Приєднуйтесь до лікарів, які вже використовують MedPredict для покращення діагностики та лікування
              пацієнтів
            </p>
            <Link to="/patients">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90 transition-colors duration-200">
                <Users className="mr-2 h-5 w-5" />
                Почати роботу
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </Layout>
  );
}


