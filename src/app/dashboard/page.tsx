"use client";

import { useState } from "react";
import { 
  Dumbbell, 
  Trophy, 
  TrendingUp, 
  Calendar, 
  BarChart3, 
  Video, 
  FileText, 
  Settings,
  Lock,
  Crown,
  CheckCircle2,
  ArrowRight,
  Activity,
  Target,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Dashboard() {
  const [mode, setMode] = useState<"fitness" | "performance">("fitness");
  const [showPaywall, setShowPaywall] = useState(false);

  if (showPaywall) {
    return <PaywallModal onClose={() => setShowPaywall(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">FitPro</h1>
                <p className="text-xs text-gray-500">Seu Treino Personalizado</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                onClick={() => setShowPaywall(true)}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white rounded-xl"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Premium
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mode Selector */}
        <div className="mb-8">
          <div className="inline-flex p-1 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10">
            <button
              onClick={() => setMode("fitness")}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                mode === "fitness"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Dumbbell className="w-4 h-4 inline mr-2" />
              Modo Fitness
            </button>
            <button
              onClick={() => setMode("performance")}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                mode === "performance"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Trophy className="w-4 h-4 inline mr-2" />
              Alto Rendimento
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Activity, label: "Treinos Completos", value: "12", color: "cyan" },
            { icon: TrendingUp, label: "Progresso", value: "+8%", color: "green" },
            { icon: Target, label: "Meta Semanal", value: "4/5", color: "blue" },
            { icon: Zap, label: "Sequência", value: "7 dias", color: "yellow" }
          ].map((stat, i) => (
            <Card key={i} className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-xl border-white/10 p-6 rounded-2xl hover:scale-105 transition-transform duration-300">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
                <span className="text-2xl font-bold text-white">{stat.value}</span>
              </div>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="workouts" className="space-y-6">
          <TabsList className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-1 rounded-2xl">
            <TabsTrigger value="workouts" className="rounded-xl data-[state=active]:bg-slate-800">
              <Dumbbell className="w-4 h-4 mr-2" />
              Treinos
            </TabsTrigger>
            <TabsTrigger value="videos" className="rounded-xl data-[state=active]:bg-slate-800">
              <Video className="w-4 h-4 mr-2" />
              Vídeos
            </TabsTrigger>
            <TabsTrigger value="sheets" className="rounded-xl data-[state=active]:bg-slate-800">
              <FileText className="w-4 h-4 mr-2" />
              Planilhas
            </TabsTrigger>
            <TabsTrigger value="assessments" className="rounded-xl data-[state=active]:bg-slate-800">
              <BarChart3 className="w-4 h-4 mr-2" />
              Avaliações
            </TabsTrigger>
            {mode === "performance" && (
              <TabsTrigger value="periodization" className="rounded-xl data-[state=active]:bg-slate-800">
                <Calendar className="w-4 h-4 mr-2" />
                Periodização
              </TabsTrigger>
            )}
          </TabsList>

          {/* Workouts Tab */}
          <TabsContent value="workouts" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Today's Workout */}
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 rounded-3xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Treino de Hoje</h3>
                  <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium">
                    Dia A
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  {[
                    { exercise: "Supino Reto", sets: "4x10", rest: "90s" },
                    { exercise: "Supino Inclinado", sets: "3x12", rest: "60s" },
                    { exercise: "Crucifixo", sets: "3x15", rest: "45s" },
                    { exercise: "Tríceps Testa", sets: "3x12", rest: "60s" }
                  ].map((ex, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-white/5">
                      <div>
                        <div className="font-medium text-white">{ex.exercise}</div>
                        <div className="text-sm text-gray-500">{ex.sets} • Descanso: {ex.rest}</div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-gray-600" />
                    </div>
                  ))}
                </div>

                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl py-6">
                  Iniciar Treino
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Card>

              {/* Weekly Schedule */}
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 rounded-3xl">
                <h3 className="text-2xl font-bold text-white mb-6">Programação Semanal</h3>
                
                <div className="space-y-3">
                  {[
                    { day: "Segunda", workout: "Peito + Tríceps", status: "completed" },
                    { day: "Terça", workout: "Costas + Bíceps", status: "completed" },
                    { day: "Quarta", workout: "Pernas", status: "today" },
                    { day: "Quinta", workout: "Ombros", status: "pending" },
                    { day: "Sexta", workout: "Treino Funcional", status: "pending" },
                    { day: "Sábado", workout: "Cardio", status: "pending" },
                    { day: "Domingo", workout: "Descanso", status: "rest" }
                  ].map((day, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-xl border transition-all ${
                        day.status === "today"
                          ? "bg-cyan-500/10 border-cyan-500/50"
                          : day.status === "completed"
                          ? "bg-green-500/10 border-green-500/30"
                          : day.status === "rest"
                          ? "bg-slate-800/30 border-white/5"
                          : "bg-slate-800/50 border-white/5"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-white">{day.day}</div>
                          <div className="text-sm text-gray-400">{day.workout}</div>
                        </div>
                        {day.status === "completed" && (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        )}
                        {day.status === "today" && (
                          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Supino Reto - Técnica Correta", duration: "3:45", category: "Peito" },
                { title: "Agachamento Livre", duration: "5:20", category: "Pernas" },
                { title: "Remada Curvada", duration: "4:10", category: "Costas" },
                { title: "Desenvolvimento Militar", duration: "3:30", category: "Ombros" },
                { title: "Rosca Direta", duration: "2:55", category: "Bíceps" },
                { title: "Tríceps Pulley", duration: "3:15", category: "Tríceps" }
              ].map((video, i) => (
                <Card key={i} className="group bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative overflow-hidden">
                    <Video className="w-12 h-12 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-cyan-400 font-medium mb-1">{video.category}</div>
                    <h4 className="font-semibold text-white mb-2">{video.title}</h4>
                    <div className="text-sm text-gray-500">{video.duration}</div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Sheets Tab */}
          <TabsContent value="sheets" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 rounded-3xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Planilha Semanal</h3>
                  <Button variant="outline" size="sm" className="border-white/10 text-white hover:bg-slate-800">
                    Download PDF
                  </Button>
                </div>

                <div className="space-y-4">
                  {["Segunda", "Terça", "Quarta", "Quinta", "Sexta"].map((day, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-white/5">
                      <div className="font-medium text-white mb-2">{day}</div>
                      <div className="text-sm text-gray-400">4 exercícios • 45-60 min</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Lock className="w-5 h-5 text-yellow-500" />
                    <h3 className="text-2xl font-bold text-white">Planilha Mensal</h3>
                  </div>
                  
                  <p className="text-gray-400 mb-6">
                    Acesse planilhas mensais com progressão automática e ajustes personalizados.
                  </p>

                  <Button
                    onClick={() => setShowPaywall(true)}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white rounded-xl py-6"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Desbloquear Premium
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Assessments Tab */}
          <TabsContent value="assessments" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Teste de Mobilidade", score: "7.5/10", status: "good" },
                { name: "Teste de Resistência", score: "8.2/10", status: "excellent" },
                { name: "Teste de Força", score: "6.8/10", status: "average" },
                { name: "Teste de Core", score: "7.9/10", status: "good" },
                { name: "Teste de Velocidade", score: "6.5/10", status: "average" },
                { name: "Teste de Salto", score: "8.5/10", status: "excellent" }
              ].map((test, i) => (
                <Card key={i} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-6 rounded-2xl hover:scale-105 transition-transform duration-300">
                  <h4 className="font-semibold text-white mb-4">{test.name}</h4>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">{test.score}</div>
                  <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                    test.status === "excellent" ? "bg-green-500/20 text-green-400" :
                    test.status === "good" ? "bg-cyan-500/20 text-cyan-400" :
                    "bg-yellow-500/20 text-yellow-400"
                  }`}>
                    {test.status === "excellent" ? "Excelente" : test.status === "good" ? "Bom" : "Médio"}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Periodization Tab (Performance Mode Only) */}
          {mode === "performance" && (
            <TabsContent value="periodization" className="space-y-6">
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-white/10 p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
                <div className="relative z-10 text-center py-12">
                  <Lock className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-white mb-4">Periodização Completa</h3>
                  <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                    Acesse periodização anual, mensal e semanal com ciclos de Base, Específico, Competitivo e Regenerativo.
                    Controle de carga, monitoramento de fadiga e alertas de overtraining.
                  </p>
                  <Button
                    onClick={() => setShowPaywall(true)}
                    size="lg"
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white rounded-xl px-8 py-6"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Upgrade para Premium
                  </Button>
                </div>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}

// Paywall Modal Component
function PaywallModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-4xl w-full bg-gradient-to-br from-slate-900 to-slate-800 border-white/10 rounded-3xl overflow-hidden">
        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold mb-6">
              <Crown className="w-4 h-4" />
              OFERTA ESPECIAL
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Desbloqueie Seu Potencial
            </h2>
            <p className="text-xl text-gray-400">
              Escolha o plano ideal para seus objetivos
            </p>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Basic Plan */}
            <Card className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 border-white/10 p-8 rounded-2xl hover:scale-105 transition-transform duration-300">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Plano Básico</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">R$ 49</span>
                  <span className="text-gray-500">/mês</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  "Treinos personalizados",
                  "Biblioteca de vídeos completa",
                  "Planilhas semanais",
                  "Avaliações físicas",
                  "Suporte por email"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl py-6">
                Começar Agora
              </Button>
            </Card>

            {/* Premium Plan */}
            <Card className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-blue-500/50 p-8 rounded-2xl hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-xs font-bold text-white">
                MAIS POPULAR
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Plano Premium</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-white">R$ 99</span>
                  <span className="text-gray-500">/mês</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  "Tudo do Plano Básico",
                  "Periodização avançada",
                  "Controle de carga e fadiga",
                  "Treinos de alto rendimento",
                  "Relatórios automáticos",
                  "Ajuste mensal personalizado",
                  "Conteúdo exclusivo",
                  "Suporte prioritário 24/7"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white rounded-xl py-6">
                Começar Premium
              </Button>
            </Card>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Cancele quando quiser</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>7 dias de garantia</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="block mx-auto text-gray-500 hover:text-white transition-colors"
          >
            Continuar com plano gratuito
          </button>
        </div>
      </Card>
    </div>
  );
}
