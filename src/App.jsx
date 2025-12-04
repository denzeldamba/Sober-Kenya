// High-fidelity Sober Kenya SPA with tabs, 3D viz, stats, media, and help sections.
// This version uses a modern dark/glass aesthetic and integrates @react-three/fiber, Recharts, and lucide-react.

import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Icosahedron, Float, Sparkles } from "@react-three/drei";
import {
  Brain,
  Activity,
  Headphones,
  Video,
  Shield,
  Users,
  BarChart3,
  HelpCircle,
  AlertCircle,
  Play,
  Pause,
  SkipForward,
  Volume2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// 3D Chemical Visualisation
function NeuralCore() {
  return (
    <group>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.5}>
        <Icosahedron args={[1.2, 1]}>
          <meshStandardMaterial
            color="#f97373"
            emissive="#f97373"
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.1}
          />
        </Icosahedron>
      </Float>
      <Sparkles count={90} speed={1.5} opacity={0.7} size={2} color="#fca5a5" />
    </group>
  );
}

function ChaosParticles() {
  return (
    <Float speed={2.2} rotationIntensity={1.5} floatIntensity={2}>
      <Icosahedron args={[2.2, 0]}>
        <meshStandardMaterial
          color="#1f2937"
          emissive="#ef4444"
          emissiveIntensity={0.25}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
}

function ChemicalViz() {
  return (
    <div className="relative h-80 w-full overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900 via-slate-950 to-black shadow-2xl shadow-red-900/30 backdrop-blur-xl">
      {/* NOTE: Original brief used a 3D Canvas; we keep it for interaction and layer videos elsewhere. */}
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <color attach="background" args={["#020617"]} />
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#fb7185" />
        <pointLight position={[-5, -4, -5]} intensity={0.8} color="#22d3ee" />
        <Suspense fallback={null}>
          <NeuralCore />
          <ChaosParticles />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.9} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-xs uppercase tracking-[0.22em] text-slate-300/70">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
          Neural Risk Visualiser
        </span>
        <span className="text-slate-400/70">Sober Kenya • Prototype Lab</span>
      </div>
    </div>
  );
}

// Audio Player
const audioTracks = [
  {
    id: 1,
    title: "Story I – Campus Night Shift",
    src: "/audio/story1.mp3",
    mood: "Testimonial",
  },
  {
    id: 2,
    title: "Story II – Friend in the Shadows",
    src: "/audio/story2.mp3",
    mood: "Conversation",
  },
  {
    id: 3,
    title: "Story III – Choosing Recovery",
    src: "/audio/story3.mp3",
    mood: "Reflection",
  },
];

function AudioPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMap, setErrorMap] = useState({});
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentIndex]);

  const currentTrack = audioTracks[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % audioTracks.length);
    setIsPlaying(true);
  };

  const handleError = () => {
    setErrorMap((prev) => ({ ...prev, [currentTrack.id]: true }));
    setIsPlaying(false);
  };

  const anyError = Object.values(errorMap).some(Boolean);

  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/70 via-slate-950/80 to-black/90 p-5 shadow-xl shadow-red-900/30 backdrop-blur-2xl">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] items-stretch">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600/20 text-red-400 ring-1 ring-red-500/30">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                Immersive Audio
              </p>
              <h3 className="text-base font-semibold text-slate-50">
                Real Voices from Kenyan Campuses
              </h3>
              <p className="text-[11px] text-slate-400 max-w-md">
                Short, anonymised testimonies recorded with Kenyan university students.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/60 p-4 ring-1 ring-white/5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-red-400">
                  Track {currentIndex + 1} / {audioTracks.length}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-50">{currentTrack.title}</p>
                <p className="text-xs text-slate-400">{currentTrack.mood}</p>
              </div>
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg shadow-red-500/40 transition hover:bg-red-400"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Volume2 className="h-3.5 w-3.5" />
                <span>Headphones recommended</span>
              </div>
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-full bg-slate-800/80 px-3 py-1 text-[11px] font-medium text-slate-100 ring-1 ring-white/10 hover:bg-slate-700/90"
              >
                <SkipForward className="h-3 w-3" />
                Next story
              </button>
            </div>

            {anyError && (
              <div className="mt-2 flex items-center gap-2 rounded-xl bg-red-950/70 p-2 text-[11px] text-red-200 ring-1 ring-red-500/40">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>
                  Audio files not found. Please place <code>/audio/story1.mp3</code>,{" "}
                  <code>/audio/story2.mp3</code>, <code>/audio/story3.mp3</code> in the public
                  folder.
                </span>
              </div>
            )}

            <audio
              ref={audioRef}
              src={currentTrack.src}
              onEnded={handleNext}
              onError={handleError}
              className="mt-2 w-full"
              controls={false}
            />
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800/90">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-red-400 via-red-500 to-rose-500 shadow-[0_0_12px_rgba(248,113,113,0.85)]"
                style={{
                  width: `${((currentIndex + 1) / audioTracks.length) * 100}%`,
                  transition: "width 0.4s ease-out",
                }}
              />
            </div>
          </div>
        </div>

        {/* Visual panel – backed by your Nano Banana / campus image from the public folder */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-xl shadow-black/50">
          <img
            src="/images/students in Nairobi sharing stories in a safe space (1).png"
            alt="Students in Nairobi sharing stories in a safe space"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
      </div>
    </div>
  );
}

// Statistics (Recharts)
const substanceData = [
  { name: "Alcohol", value: 42 },
  { name: "Cannabis", value: 28 },
  { name: "Prescription", value: 11 },
  { name: "Shisha", value: 9 },
  { name: "Kuber/Miraa", value: 6 },
  { name: "Other", value: 4 },
];

function StatsSection() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-5 shadow-xl shadow-red-900/30 backdrop-blur-2xl">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-red-500/15 ring-1 ring-red-500/30">
                <BarChart3 className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Student Substance Data
                </p>
                <h3 className="text-sm font-semibold text-slate-50">
                  Reported prevalence in Kenyan campuses
                </h3>
              </div>
            </div>
            <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[10px] font-medium text-slate-300 ring-1 ring-white/10">
              Sample size: 1,000+ students
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={substanceData}
                margin={{ top: 20, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={{ stroke: "#4b5563" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={{ stroke: "#4b5563" }}
                  tickLine={false}
                  tickFormatter={(val) => `${val}%`}
                />
                <Tooltip
                  contentStyle={{
                    background: "#020617",
                    borderRadius: "0.9rem",
                    border: "1px solid rgba(248, 113, 113, 0.4)",
                    boxShadow: "0 18px 45px rgba(15,23,42,1)",
                    padding: "0.6rem 0.75rem",
                    fontSize: "0.75rem",
                  }}
                  labelStyle={{ color: "#e5e7eb", marginBottom: "0.15rem" }}
                  itemStyle={{ color: "#fecaca" }}
                  formatter={(value) => [`${value}%`, "Reported use"]}
                />
                <Bar
                  dataKey="value"
                  radius={[10, 10, 4, 4]}
                  fill="url(#substanceGradient)"
                  maxBarSize={40}
                />
                <defs>
                  <linearGradient id="substanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97373" />
                    <stop offset="60%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#7f1d1d" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-950/90 p-5 shadow-xl shadow-red-900/30 backdrop-blur-2xl">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-400" />
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              What the numbers suggest
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              Alcohol remains the most widely used substance among Kenyan university students, but
              cannabis and shisha are catching up, often framed as &quot;less serious&quot; or
              &quot;social only&quot;.
            </p>
            <p>
              Prescription misuse—including ADHD medication and painkillers—shows up as a quieter
              but significant risk, frequently hidden behind academic pressure and long study
              nights.
            </p>
            <p>
              Sober Kenya reframes these statistics into human stories, practical tools, and campus
              safe spaces rather than just fear-based messaging.
            </p>
          </div>
        </div>
      </div>

      <FeatureGrid />
    </div>
  );
}

// Feature Grid (for Nano Banana Pro images)
const featureCards = [
  {
    title: "Neural Impact Visuals",
    description: "",
    icon: Brain,
    tag: "Brain impact",
    image: "/images/Neural Impact Visuals.png",
  },
  {
    title: "Campus Micro-Stories",
    description: "",
    icon: Users,
    tag: "Student journeys",
    image: "/images/Campus Micro-Stories.png",
  },
  {
    title: "Harm Reduction Toolkit",
    description: "",
    icon: Shield,
    tag: "Practical tools",
    image: "/images/Harm Reduction Toolkit.png",
  },
  {
    title: "City Nightscape Timeline",
    description: "",
    icon: Video,
    tag: "Night drive sequence",
    video: "/videos/Nairobi_Nightscape_Euphoria_to_Healing.mp4",
  },
];

function FeatureGrid() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {featureCards.map((card) => (
        <div
          key={card.title}
          className="group relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 via-slate-950/80 to-black/90 p-4 shadow-lg shadow-black/40 backdrop-blur-2xl transition hover:-translate-y-1.5 hover:border-red-500/40 hover:shadow-red-900/40"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-red-500/15 ring-1 ring-red-500/40">
              <card.icon className="h-4.5 w-4.5 text-red-400" />
            </div>
            <span className="rounded-full bg-slate-900/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300 ring-1 ring-white/10">
              {card.tag}
            </span>
          </div>
          <h3 className="mt-4 text-sm font-semibold text-slate-50">{card.title}</h3>
          {card.description && (
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{card.description}</p>
          )}
          <div className="mt-3 overflow-hidden rounded-2xl border border-white/5 bg-black/60">
            {card.video ? (
              <video
                src={card.video}
                className="h-40 w-full object-cover md:h-48"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : card.image ? (
              <img
                src={card.image}
                alt={card.title}
                className="h-40 w-full object-cover md:h-48"
              />
            ) : null}
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen blur-3xl transition group-hover:opacity-100">
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-red-500/40" />
            <div className="absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-rose-500/30" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Layout & Navigation
const TABS = [
  { id: "home", label: "Home", icon: Brain },
  { id: "stats", label: "Stats", icon: BarChart3 },
  { id: "media", label: "Media Studio", icon: Video },
  { id: "help", label: "Help & Support", icon: HelpCircle },
];

function TabNavigation({ activeTab, onChange }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/70 p-1 text-xs text-slate-200 shadow-lg shadow-black/50 backdrop-blur-2xl">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
              isActive
                ? "bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.75)]"
                : "text-slate-300 hover:bg-slate-800/90"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="font-medium">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function HomeSection() {
  return (
    <div className="space-y-10">
      {/* Hero banner – full landing section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900/90 shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <div className="absolute inset-0">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero-nairobi.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/20" />
        </div>
        <div className="relative flex flex-col gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:py-14">
          <div className="flex-1 space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.26em] text-slate-200 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
              Sober Kenya • Awareness Initiative
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              For a{" "}
              <span className="bg-gradient-to-r from-red-400 via-red-500 to-rose-400 bg-clip-text text-transparent">
                campus generation
              </span>{" "}
              that chooses clarity over chaos.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Inspired by NACADA&apos;s national work, Sober Kenya localises the message for
              university life: late-night study sessions, hostel corridors, house parties, and the
              quiet moments after. It blends data, testimonies, and immersive media into one
              experience.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                className="rounded-full bg-red-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-red-500/40 hover:bg-red-400"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              >
                Start the journey
              </button>
              <div className="flex flex-wrap gap-3 text-[11px] text-slate-200">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 ring-1 ring-white/10">
                  <Activity className="h-3.5 w-3.5 text-red-400" />
                  Neuroscience-informed
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 ring-1 ring-white/10">
                  <Headphones className="h-3.5 w-3.5 text-emerald-400" />
                  Real student voices
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 ring-1 ring-white/10">
                  <BarChart3 className="h-3.5 w-3.5 text-sky-400" />
                  Data &amp; visualisation
                </span>
              </div>
            </div>
          </div>
          <div className="mt-6 flex-1 lg:mt-0">
            <ChemicalViz />
          </div>
        </div>
      </section>

      {/* Narrative + feature grid section */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            Reimagining campus life beyond alcohol and quick highs.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            Sober Kenya translates complex neuroscience, real campus stories, and local statistics
            into a cinematic, interactive experience. Instead of preaching, it invites students to
            visualise the brain, listen to their peers, and map out safer choices in Nairobi and
            beyond.
          </p>
          <ul className="mt-2 space-y-2 text-sm text-slate-300">
            <li>
              • Helps lecturers and facilitators walk students through the science of addiction
              using visuals instead of dense slides.
            </li>
            <li>
              • Gives student leaders and counsellors a narrative toolkit they can tailor to their
              own campuses.
            </li>
            <li>
              • Mirrors the clarity and structure of NACADA&apos;s national campaigns, but in the
              language and rhythm of campus life.
            </li>
          </ul>
        </div>
        <FeatureGrid />
      </div>
    </div>
  );
}

function MediaSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-5 shadow-xl shadow-red-900/30 backdrop-blur-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/15 ring-1 ring-red-500/40">
            <Video className="h-6 w-6 text-red-400" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
              Documentary Feature
            </p>
            <h3 className="text-sm font-semibold text-slate-50">Zombies of Nairobi</h3>
            <p className="text-xs text-slate-400">
              A raw look at addiction, nightlife, and vulnerability in the city.
            </p>
          </div>
        </div>

        <div className="relative mt-1 overflow-hidden rounded-2xl border border-red-500/30 bg-black/70 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.8),_transparent_60%)]" />
          <div className="relative aspect-video">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/Glgt72hmNyg"
              title="Zombies of Nairobi Documentary"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-white/5 bg-slate-950/90 px-4 py-2 text-[11px] text-slate-300">
            <span>Cinematic case study • Nairobi, Kenya</span>
            <span className="rounded-full bg-red-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.17em] text-red-300 ring-1 ring-red-500/40">
              Viewer discretion advised
            </span>
          </div>
        </div>
      </div>

      <AudioPlayer />
    </div>
  );
}

function HelpSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="space-y-4 rounded-3xl border border-white/5 bg-slate-950/90 p-5 shadow-xl shadow-red-900/30 backdrop-blur-2xl">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-amber-400" />
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
            If you&apos;re worried about yourself or a friend
          </p>
        </div>
        <p className="text-sm text-slate-200">
          Sober Kenya is not just a project; it&apos;s a prototype for a support ecosystem inside
          and outside campus. You never have to navigate this alone.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              On-campus support
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>• University counselling centre (confidential sessions)</li>
              <li>• Peer support clubs and sober societies</li>
              <li>• Resident mentors / student leaders</li>
            </ul>
          </div>
          <div className="space-y-2 rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              National hotlines
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>• NACADA helpline (Kenya)</li>
              <li>• Local hospital emergency lines</li>
              <li>• Trusted family / community leaders</li>
            </ul>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          If someone is unconscious, having trouble breathing, or not responding, treat it as a
          medical emergency and call for help immediately. Your action could save a life.
        </p>
      </div>

      <div className="space-y-4 rounded-3xl border border-dashed border-red-500/40 bg-red-950/40 p-5 text-sm text-red-50 shadow-xl shadow-red-900/50 backdrop-blur-2xl">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-red-300" />
          <p className="text-xs uppercase tracking-[0.28em] text-red-200">
            Educational disclaimer
          </p>
        </div>
        <p>
          This platform is a university multimedia project. It is designed for awareness and
          education, not as a replacement for professional diagnosis, counselling, or treatment.
        </p>
        <p>
          Always consult qualified health professionals for medical or psychological support. Data
          and visuals are indicative and should not be interpreted as official national statistics.
        </p>
      </div>
    </div>
  );
}

// Root App
export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  let content;
  if (activeTab === "home") content = <HomeSection />;
  else if (activeTab === "stats") content = <StatsSection />;
  else if (activeTab === "media") content = <MediaSection />;
  else content = <HelpSection />;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.13),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.95),_transparent_55%)]" />

      {/* Site header / navigation */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-500 shadow-lg shadow-red-500/40">
              <span className="text-base font-bold tracking-tight text-white">SK</span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-slate-300">
                Sober Kenya
              </p>
              <p className="text-[11px] text-slate-400">
                Awareness Initiative • Nairobi Universities
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <TabNavigation activeTab={activeTab} onChange={setActiveTab} />
          </div>

          {/* Right side can hold future CTAs (e.g., link to full report) – intentionally minimal for now */}
        </div>
      </header>

      <main className="relative mx-auto flex min-h-[calc(100vh-120px)] max-w-6xl flex-col gap-8 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        {/* Mobile tabs */}
        <div className="md:hidden">
          <TabNavigation activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {content}

        {/* Site footer */}
        <footer className="mt-12 border-t border-white/10 pt-6 text-[11px] text-slate-400">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">
                Sober Kenya Awareness Initiative
              </p>
              <p className="mt-2 text-xs text-slate-400">
                A university multimedia project combining 3D visualisation, real testimonies, and
                data storytelling to rethink how Kenyan campuses talk about substance use.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              How to use this site
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
              <li>• Open on a projector for class discussions or campus forums.</li>
              <li>• Pause on any card or chart as a visual aid while you speak.</li>
              <li>• Share the audio stories privately with students who relate.</li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Credits
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Student IDs: <span className="font-semibold text-slate-200">157481</span> &{" "}
                <span className="font-semibold text-slate-200">169168</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Built as part of the 2025 Multimedia Application Project.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}