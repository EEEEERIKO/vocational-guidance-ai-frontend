import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { Brain, Target, TrendingUp, Sparkles, CheckCircle2, Users, Award, Shield, ChevronDown, User, LogOut } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { useRouter } from "next/navigation";
import { clearSession, getStoredSession } from "@/lib/auth/sessionAuth";
import Link from "next/link";

export function Landing() {
  const navigate = useNavigate();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayName, setDisplayName] = useState("Usuario");

  useEffect(() => {
    const session = getStoredSession();
    const user = session?.user;
    const name = user?.name || user?.firstName || user?.email || "Usuario";
    setDisplayName(name);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleProfile() {
    setIsMenuOpen(false);
    navigate("/dashboard");
  }

  function handleLogout() {
    clearSession();
    setIsMenuOpen(false);
    router.push("/login");
  }

  const userInitial = displayName.trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="min-h-screen">
      {/* Sticky Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-purple-500/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              OrientaAI
            </span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <Link className="text-slate-300 transition-all duration-300 hover:text-white" href="/">
              Home
            </Link>
            <Link className="text-slate-300 transition-all duration-300 hover:text-white" href="/how-it-works">
              How it Works
            </Link>
            <Link className="text-slate-300 transition-all duration-300 hover:text-white" href="/testimonials">
              Testimonials
            </Link>
          </div>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((current) => !current)}
              className="flex items-center gap-3 rounded-xl border border-purple-500/20 bg-slate-800/50 px-3 py-2 transition-colors hover:bg-slate-800/70"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-bold text-white">
                {userInitial}
              </div>
              <span className="max-w-[120px] truncate text-sm font-semibold text-white sm:max-w-none">
                {displayName}
              </span>
              <ChevronDown className={`h-4 w-4 text-purple-200 transition-transform ${isMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-2xl border border-purple-500/20 bg-slate-950/95 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <button
                  type="button"
                  onClick={handleProfile}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/5"
                >
                  <User className="h-4 w-4 text-purple-300" />
                  Perfil
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-200 transition-colors hover:bg-red-500/10 hover:text-red-100"
                >
                  <LogOut className="h-4 w-4 text-red-300" />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-purple-500/30 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-500/30 blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Impulsado por Inteligencia Artificial</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight"
            >
              Descubre qué estudiar con inteligencia artificial
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-purple-200/80 mb-10 leading-relaxed"
            >
              Una experiencia personalizada que te guía hacia la carrera perfecta
              y previene el abandono universitario con tecnología de última generación
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                onClick={() => navigate("/onboarding")}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/60 transition-all"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Comenzar evaluación
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center gap-8 mt-16 flex-wrap"
            >
              {[
                { number: "98%", label: "Precisión" },
                { number: "50k+", label: "Estudiantes" },
                { number: "200+", label: "Carreras" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-white">{stat.number}</div>
                  <div className="text-sm text-purple-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-20 relative"
          >
            <div className="relative max-w-5xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-3xl" />
              <Card className="relative bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-3xl overflow-hidden">
                {/* AI Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { icon: Brain, title: "Análisis IA", color: "from-purple-500 to-pink-500" },
                    { icon: Target, title: "Orientación", color: "from-blue-500 to-cyan-500" },
                    { icon: TrendingUp, title: "Predicción", color: "from-green-500 to-emerald-500" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 + index * 0.2 }}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                      <div className="relative bg-slate-800/50 p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "80%" }}
                            transition={{ delay: 1.5 + index * 0.2, duration: 1 }}
                            className={`h-full bg-gradient-to-r ${item.color}`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Cómo funciona
            </h2>
            <p className="text-xl text-purple-200/70">
              Un proceso simple e inteligente en 3 pasos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Cuestionario adaptativo",
                description: "Responde preguntas que se ajustan a tus respuestas. No es un formulario, es una conversación inteligente.",
                icon: Brain,
                color: "from-purple-500 to-pink-500",
              },
              {
                step: "02",
                title: "Análisis con IA",
                description: "Nuestra IA analiza tus respuestas, intereses y habilidades para crear tu perfil único.",
                icon: Sparkles,
                color: "from-blue-500 to-cyan-500",
              },
              {
                step: "03",
                title: "Recomendaciones personalizadas",
                description: "Recibe sugerencias de carreras, universidades y estrategias basadas en datos reales.",
                icon: Target,
                color: "from-green-500 to-emerald-500",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="relative bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-3xl hover:border-purple-500/40 transition-all group overflow-hidden">
                  <div className="absolute top-0 right-0 text-8xl font-bold text-purple-500/5 group-hover:text-purple-500/10 transition-all">
                    {item.step}
                  </div>
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-purple-200/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Por qué elegirnos
            </h2>
            <p className="text-xl text-purple-200/70">
              Tecnología que marca la diferencia
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Reduce el abandono universitario",
                description: "Identifica riesgos temprano y proporciona estrategias preventivas",
              },
              {
                icon: Target,
                title: "Decisiones mejor informadas",
                description: "Datos reales y análisis profundo para elegir la carrera correcta",
              },
              {
                icon: Brain,
                title: "IA adaptativa",
                description: "El sistema aprende de ti y ajusta las preguntas en tiempo real",
              },
              {
                icon: Users,
                title: "Probado por miles",
                description: "Más de 50,000 estudiantes han encontrado su camino con nosotros",
              },
              {
                icon: Award,
                title: "Alta precisión",
                description: "98% de precisión en nuestras predicciones y recomendaciones",
              },
              {
                icon: TrendingUp,
                title: "Seguimiento continuo",
                description: "Monitorea tu progreso y ajusta las recomendaciones según evoluciones",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-purple-200/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lo que dicen nuestros usuarios
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Estudiante de Ingeniería",
                role: "Estudiante de Ingeniería",
                content: "OrientaAI me ayudó a descubrir que mi pasión era la ingeniería de software. ¡Ahora estoy en mi segundo año y me encanta!",
                rating: 5,
              },
              {
                name: "Carlos Ramírez",
                role: "Bachiller",
                content: "No sabía qué estudiar después del colegio. La evaluación fue tan precisa que me dio confianza total en mi decisión.",
                rating: 5,
              },
              {
                name: "Ana López",
                role: "Estudiante universitaria",
                content: "El análisis de riesgo me alertó sobre mi motivación. Busqué apoyo y ahora voy mejor que nunca en mi carrera.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <CheckCircle2 key={i} className="w-5 h-5 text-purple-400 fill-purple-400/20" />
                    ))}
                  </div>
                  <p className="text-purple-200/80 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-purple-300/70">{testimonial.role}</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="relative bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-12 rounded-3xl text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 blur-3xl" />
              <div className="relative">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  ¿Listo para descubrir tu camino?
                </h2>
                <p className="text-xl text-purple-200/80 mb-8">
                  Comienza tu evaluación ahora y encuentra la carrera perfecta para ti
                </p>
                <Button
                  onClick={() => navigate("/onboarding")}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg shadow-purple-500/50"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Comenzar evaluación gratuita
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-purple-300/70">
          <p>© 2026 OrientaAI. Todos los derechos reservados.</p>
          <Link className="mt-3 inline-block text-sm text-purple-300 transition-colors hover:text-white" href="/audit">
            Ver auditoría reproducible del motor
          </Link>
        </div>
      </footer>
    </div>
  );
}
