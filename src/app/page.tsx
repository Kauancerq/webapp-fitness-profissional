"use client";

import { useState } from "react";
import { ArrowRight, Dumbbell, Trophy, Star, CheckCircle2, Zap, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);

  if (showQuiz) {
    return <QuizFlow onComplete={() => setShowQuiz(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-gray-300">Plataforma de Treino Inteligente</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent animate-fade-in-up">
            Transforme Seu Corpo
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in-up delay-200">
            Treinos personalizados com inteligência artificial. Do iniciante ao atleta de alto rendimento.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => setShowQuiz(true)}
            size="lg"
            className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-6 text-lg rounded-2xl shadow-2xl shadow-cyan-500/20 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40 animate-fade-in-up delay-300"
          >
            Comece Agora - É Grátis
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-8 mt-12 text-sm text-gray-500 animate-fade-in-up delay-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Sem cartão de crédito</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Resultados em 30 dias</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modes Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Escolha Seu Caminho
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Dois modos projetados para diferentes objetivos. Qual é o seu?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Modo Fitness */}
            <Card className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border-white/10 p-8 rounded-3xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Dumbbell className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">Modo Fitness</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Para quem busca transformação física, saúde e bem-estar. Treinos personalizados para todos os níveis.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Treinos personalizados",
                    "Biblioteca de exercícios em vídeo",
                    "Planilhas semanais e mensais",
                    "Avaliações físicas em casa",
                    "Progressão automática"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => setShowQuiz(true)}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl py-6 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all"
                >
                  Começar Modo Fitness
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </Card>

            {/* Modo Alto Rendimento */}
            <Card className="group relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border-white/10 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-xs font-bold text-white">
                PREMIUM
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Trophy className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">Alto Rendimento</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Para atletas e competidores. Periodização completa, controle de carga e performance máxima.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    "Periodização anual completa",
                    "Controle de carga e fadiga",
                    "Avaliações de performance",
                    "Monitoramento de overtraining",
                    "Relatórios automáticos avançados"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => setShowQuiz(true)}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white rounded-xl py-6 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all"
                >
                  Começar Alto Rendimento
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-transparent to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Resultados Reais
            </h2>
            <p className="text-xl text-gray-400">
              Milhares de pessoas já transformaram seus corpos
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Target, value: "50k+", label: "Treinos Gerados" },
              { icon: TrendingUp, value: "94%", label: "Taxa de Sucesso" },
              { icon: Star, value: "4.9/5", label: "Avaliação Média" }
            ].map((stat, i) => (
              <Card key={i} className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border-white/10 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-300">
                <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                role: "Perdeu 15kg em 3 meses",
                text: "Nunca imaginei que conseguiria. O app me guiou em cada passo, adaptando os treinos conforme eu evoluía.",
                rating: 5
              },
              {
                name: "Ana Rodrigues",
                role: "Atleta de CrossFit",
                text: "O modo Alto Rendimento é incrível. A periodização me ajudou a bater meu recorde pessoal sem overtraining.",
                rating: 5
              },
              {
                name: "Pedro Costa",
                role: "Ganhou 8kg de massa",
                text: "Treino em casa e os resultados são impressionantes. As planilhas são perfeitas e os vídeos ensinam tudo.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <Card key={i} className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border-white/10 p-8 rounded-3xl hover:border-cyan-500/30 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Pronto Para Começar?
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Responda nosso quiz personalizado e receba seu plano de treino em minutos
          </p>
          <Button
            onClick={() => setShowQuiz(true)}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-12 py-8 text-xl rounded-2xl shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-all duration-300"
          >
            Fazer Quiz Gratuito
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </section>
    </div>
  );
}

// Quiz Flow Component
function QuizFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const questions = [
    {
      id: "goal",
      title: "Qual é o seu principal objetivo?",
      subtitle: "Escolha o que mais se aproxima do que você busca",
      type: "choice",
      options: [
        { value: "hypertrophy", label: "Ganhar Massa Muscular", icon: Dumbbell },
        { value: "weight_loss", label: "Perder Peso", icon: TrendingUp },
        { value: "conditioning", label: "Melhorar Condicionamento", icon: Zap },
        { value: "athlete", label: "Performance Atlética", icon: Trophy }
      ]
    },
    {
      id: "experience",
      title: "Qual seu nível de experiência?",
      subtitle: "Seja honesto para recebermos o melhor plano",
      type: "choice",
      options: [
        { value: "beginner", label: "Iniciante", desc: "Pouca ou nenhuma experiência" },
        { value: "intermediate", label: "Intermediário", desc: "Treino há 6+ meses" },
        { value: "advanced", label: "Avançado", desc: "Treino há 2+ anos" },
        { value: "athlete", label: "Atleta", desc: "Competidor ou profissional" }
      ]
    },
    {
      id: "physical_data",
      title: "Dados Físicos",
      subtitle: "Precisamos conhecer você melhor",
      type: "form",
      fields: [
        { name: "age", label: "Idade", type: "number", placeholder: "Ex: 25" },
        { name: "weight", label: "Peso (kg)", type: "number", placeholder: "Ex: 75" },
        { name: "height", label: "Altura (cm)", type: "number", placeholder: "Ex: 175" },
        { name: "gender", label: "Sexo", type: "select", options: ["Masculino", "Feminino", "Outro"] }
      ]
    },
    {
      id: "limitations",
      title: "Você tem alguma lesão ou limitação?",
      subtitle: "Vamos adaptar seu treino para sua segurança",
      type: "textarea",
      placeholder: "Ex: Dor no joelho direito, problema na lombar..."
    },
    {
      id: "discipline",
      title: "Como você avalia sua disciplina?",
      subtitle: "Seja sincero - isso nos ajuda a criar o plano ideal",
      type: "scale",
      min: 1,
      max: 10,
      labels: ["Preciso de muita motivação", "Sou extremamente disciplinado"]
    },
    {
      id: "challenges",
      title: "Qual sua maior dificuldade?",
      subtitle: "Vamos trabalhar juntos para superar isso",
      type: "choice",
      options: [
        { value: "motivation", label: "Falta de Motivação" },
        { value: "routine", label: "Manter a Rotina" },
        { value: "insecurity", label: "Insegurança" },
        { value: "laziness", label: "Preguiça" },
        { value: "time", label: "Falta de Tempo" }
      ]
    },
    {
      id: "emotions",
      title: "Como você se sente em relação ao seu corpo?",
      subtitle: "Suas emoções importam para nós",
      type: "choice",
      multiple: true,
      options: [
        { value: "dissatisfied", label: "Insatisfeito" },
        { value: "ashamed", label: "Com vergonha" },
        { value: "proud", label: "Orgulhoso" },
        { value: "motivated", label: "Motivado" },
        { value: "frustrated", label: "Frustrado" }
      ]
    }
  ];

  const currentQuestion = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Quiz completed - redirect to dashboard
      window.location.href = "/dashboard";
    }
  };

  const handleAnswer = (value: any) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Pergunta {step + 1} de {questions.length}</span>
            <span className="text-sm text-cyan-400 font-medium">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 md:p-12 rounded-3xl">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              {currentQuestion.title}
            </h2>
            <p className="text-gray-400 text-lg">{currentQuestion.subtitle}</p>
          </div>

          {/* Question Content */}
          <div className="mb-8">
            {currentQuestion.type === "choice" && (
              <div className="grid gap-4">
                {currentQuestion.options?.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      handleAnswer(option.value);
                      setTimeout(handleNext, 300);
                    }}
                    className="group text-left p-6 rounded-2xl bg-slate-800/50 border border-white/10 hover:border-cyan-500/50 hover:bg-slate-800 transition-all duration-300 hover:scale-102"
                  >
                    <div className="flex items-center gap-4">
                      {option.icon && <option.icon className="w-6 h-6 text-cyan-400" />}
                      <div className="flex-1">
                        <div className="font-semibold text-white mb-1">{option.label}</div>
                        {option.desc && <div className="text-sm text-gray-500">{option.desc}</div>}
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {currentQuestion.type === "form" && (
              <div className="grid gap-6">
                {currentQuestion.fields?.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      {field.label}
                    </label>
                    {field.type === "select" ? (
                      <select
                        onChange={(e) => handleAnswer({ ...answers[currentQuestion.id], [field.name]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                      >
                        <option value="">Selecione...</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        onChange={(e) => handleAnswer({ ...answers[currentQuestion.id], [field.name]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white placeholder:text-gray-600 focus:border-cyan-500 focus:outline-none transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {currentQuestion.type === "textarea" && (
              <textarea
                placeholder={currentQuestion.placeholder}
                onChange={(e) => handleAnswer(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white placeholder:text-gray-600 focus:border-cyan-500 focus:outline-none transition-colors resize-none"
              />
            )}

            {currentQuestion.type === "scale" && (
              <div className="space-y-6">
                <input
                  type="range"
                  min={currentQuestion.min}
                  max={currentQuestion.max}
                  defaultValue={5}
                  onChange={(e) => handleAnswer(e.target.value)}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{currentQuestion.labels?.[0]}</span>
                  <span>{currentQuestion.labels?.[1]}</span>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            {step > 0 && (
              <Button
                onClick={() => setStep(step - 1)}
                variant="outline"
                className="flex-1 border-white/10 hover:bg-slate-800 text-white rounded-xl py-6"
              >
                Voltar
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl py-6"
            >
              {step === questions.length - 1 ? "Finalizar" : "Próxima"}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
