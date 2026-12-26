"use client";

import { useState, useEffect, useRef } from "react";
import "./onboarding.css";

const questions = [
  { 
    question: "¿Sientes que muchas veces sabes lo que deberías hacer… pero aun así terminas frenándote o postergándolo?", 
    options: [
      { text: "Constantemente", profile: "autosabotaje" },
      { text: "A veces", profile: "miedo" },
      { text: "Muy pocas veces", profile: null }
    ]
  },
  { 
    question: "¿Cómo te has sentido emocionalmente últimamente?", 
    options: [
      { text: "Mentalmente agotado/a", profile: "sobrecarga" },
      { text: "Desconectado/a de mí", profile: "sobrecarga" },
      { text: "Estancado/a", profile: "autosabotaje" },
      { text: "Con miedo de avanzar", profile: "miedo" }
    ]
  },
  { 
    question: "¿Qué sientes que más está afectando hoy tu vida?", 
    options: [
      { text: "El cansancio mental", profile: "sobrecarga" },
      { text: "La postergación", profile: "autosabotaje" },
      { text: "El miedo a actuar", profile: "miedo" },
      { text: "La falta de claridad", profile: "sobrecarga" }
    ]
  },
  { 
    question: "Si siguieras igual durante los próximos meses… ¿qué sería lo que más te preocuparía?", 
    options: [
      { text: "Sentirme cada vez más agotado/a", profile: "sobrecarga" },
      { text: "Seguir postergando mi vida", profile: "autosabotaje" },
      { text: "Nunca atreverme a cambiar", profile: "miedo" }
    ]
  },
  { 
    question: "¿Cuál de estas situaciones sientes que más se repite en tu vida?", 
    options: [
      { text: "Empiezo cosas y no las sostengo", profile: "autosabotaje" },
      { text: "Pienso demasiado antes de actuar", profile: "miedo" },
      { text: "Me siento emocionalmente agotado/a", profile: "sobrecarga" },
      { text: "Siento que me desconecté de mí", profile: "sobrecarga" }
    ]
  },
  { 
    question: "¿Qué tan dispuesto/a estás a confrontar lo que hoy está frenando tu vida?", 
    options: [
      { text: "Estoy listo/a para cambiar", profile: "general" },
      { text: "Sé que necesito hacerlo", profile: "general" },
      { text: "Ya no quiero seguir igual", profile: "general" }
    ]
  }
];

const profilesData = {
  sobrecarga: {
    title: "SOBRECARGA MENTAL",
    cssClass: "profile-sobrecarga",
    accentColor: "#ffffff",
    frasePrincipal: "Tu mente lleva demasiado tiempo sobreviviendo en automático.",
    senales: [
      "Descansas, pero sigues cansado/a.",
      "Tu cabeza no se apaga ni de noche.",
      "Sientes que te desconectaste de ti."
    ],
    fraseRecuadro: "No es debilidad. Es una mente cargando todo lo que llevas tiempo postergando. Y eso se entrena.",
    tarjetas: [
      { dia: "Día 2", texto: "Activa tu Observador Consciente" },
      { dia: "Día 3", texto: "Entrena tu mente para que trabaje a tu favor" }
    ]
  },
  autosabotaje: {
    title: "AUTOSABOTAJE INVISIBLE",
    cssClass: "profile-autosabotaje",
    accentColor: "#e91e63",
    frasePrincipal: "Sabes lo que tienes que hacer. Algo dentro de ti te sigue frenando.",
    senales: [
      "Dices “luego lo hago” más de lo que quisieras.",
      "Empiezas con fuerza y lo dejas a la mitad.",
      "Dudas aunque tengas clara la decisión."
    ],
    fraseRecuadro: "Postergar no es pereza. Casi siempre es miedo escondido. Y ese patrón se puede romper.",
    tarjetas: [
      { dia: "Día 1", texto: "El miedo no te bloquea, tú le estás dando el poder" },
      { dia: "Día 3", texto: "Entrena tu mente para que trabaje a tu favor" }
    ]
  },
  miedo: {
    title: "PARÁLISIS POR MIEDO",
    cssClass: "profile-miedo",
    accentColor: "#ff9800",
    frasePrincipal: "Quieres cambiar cosas importantes, pero el miedo decide antes que tú.",
    senales: [
      "Piensas tanto cada paso que no lo das.",
      "Esperas sentirte seguro/a para actuar.",
      "El miedo a equivocarte te deja quieto/a."
    ],
    fraseRecuadro: "El miedo no se va antes de actuar. Se hace pequeño cuando actúas. Y eso se entrena.",
    tarjetas: [
      { dia: "Día 1", texto: "El miedo no te bloquea, tú le estás dando el poder" },
      { dia: "Día 4", texto: "Tu miedo no es el enemigo, es el mensajero" }
    ]
  }
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({
    sobrecarga: 0,
    autosabotaje: 0,
    miedo: 0
  });
  
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [fadeClass, setFadeClass] = useState("fadeIn");
  const [stage, setStage] = useState("quiz"); // quiz, lead, loading, result
  const [highestProfile, setHighestProfile] = useState("sobrecarga");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [leadData, setLeadData] = useState({ name: "", email: "", whatsapp: "" });
  const [hotmartUrl, setHotmartUrl] = useState("https://go.hotmart.com/C100717660P?dp=1");
  const [utms, setUtms] = useState({ utm_source: "", utm_campaign: "", utm_content: "" });
  const videoRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get("utm_source") || "";
      const utmCampaign = params.get("utm_campaign") || "";
      const utmContent = params.get("utm_content") || "";
      setUtms({ utm_source: utmSource, utm_campaign: utmCampaign, utm_content: utmContent });

      const url = new URL("https://go.hotmart.com/C100717660P?dp=1");
      if (utmSource) url.searchParams.set("utm_source", utmSource);
      if (utmCampaign) url.searchParams.set("utm_campaign", utmCampaign);
      if (utmContent) url.searchParams.set("utm_content", utmContent);
      setHotmartUrl(url.toString());
    }
  }, []);

  const progress = (currentStep / questions.length) * 100;

  // Calculate highest profile based on scores
  const getHighestProfileKey = () => {
    let maxProfile = "sobrecarga";
    let maxScore = scores.sobrecarga;
    
    if (scores.autosabotaje > maxScore) {
      maxScore = scores.autosabotaje;
      maxProfile = "autosabotaje";
    }
    
    if (scores.miedo > maxScore) {
      maxScore = scores.miedo;
      maxProfile = "miedo";
    }
    
    return maxProfile;
  };

  const handleNext = (optionIndex) => {
    if (selectedOptionIdx !== null) return;
    
    setSelectedOptionIdx(optionIndex);

    const currentQuestion = questions[currentStep];
    const selectedOption = currentQuestion.options[optionIndex];
    setAnswers(prev => [...prev, { question: currentQuestion.question, answer: selectedOption.text }]);
    
    if (selectedOption.profile && selectedOption.profile !== "general") {
      setScores(prev => ({
        ...prev,
        [selectedOption.profile]: prev[selectedOption.profile] + 1
      }));
    }

    setTimeout(() => {
      setFadeClass("fadeOut");
      
      setTimeout(() => {
        const nextStep = currentStep + 1;
        if (nextStep < questions.length) {
          setCurrentStep(nextStep);
          setSelectedOptionIdx(null);
          setFadeClass("fadeIn");
        } else {
          setStage("lead");
          setFadeClass("fadeIn");
        }
      }, 800);
    }, 600);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadData.name.trim() || !leadData.email.trim() || !leadData.whatsapp.trim()) return;

    const resultProfile = getHighestProfileKey();
    setHighestProfile(resultProfile);

    if (typeof window !== "undefined") {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      }
      try {
        const record = {
          ...leadData,
          answers,
          profile: profilesData[resultProfile].title,
          date: new Date().toISOString(),
          ...utms
        };
        const existing = JSON.parse(localStorage.getItem("imparable_leads") || "[]");
        existing.push(record);
        localStorage.setItem("imparable_leads", JSON.stringify(existing));
      } catch {}
    }

    setStage("loading");
    setFadeClass("fadeIn");
  };

  // Handle Loading transitions
  useEffect(() => {
    if (stage === "loading") {
      const timer = setTimeout(() => {
        setFadeClass("fadeOut");
        
        setTimeout(() => {
          // Calculate the results
          const resultProfile = getHighestProfileKey();
          setHighestProfile(resultProfile);
          setStage("result");
          setFadeClass("fadeIn");
        }, 800);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [stage]);

  // Determine the cinematic background style dynamically based on the active state
  let backgroundStyle = {};
  if (stage === "result") {
    if (highestProfile === "autosabotaje") {
      backgroundStyle = { background: "radial-gradient(circle at 50% 30%, #290a1d 0%, #0d0d0d 80%)" };
    } else if (highestProfile === "miedo") {
      backgroundStyle = { background: "radial-gradient(circle at 50% 30%, #291a0a 0%, #0d0d0d 80%)" };
    } else {
      backgroundStyle = { background: "radial-gradient(circle at 50% 30%, #0a1f44 0%, #0d0d0d 80%)" };
    }
  }

  const activeProfile = profilesData[highestProfile];

  return (
    <div 
      id="imparable-onboarding-root" 
      className={stage === "result" ? activeProfile.cssClass : ""}
    >
      <div className="cinematic-bg" style={backgroundStyle}></div>
      <div id="onboarding-container" className="onboarding-wrapper">
        <header className="minimal-header">
          <span className="logo-text">IMPARABLE MENTALIDAD</span>
        </header>
        <div id="card" className="onboarding-card">
          {stage === "quiz" && (
            <>
              <div id="progress-area" className="progress-container">
                <div 
                  id="progress-bar" 
                  className="progress-bar" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div id="quiz-content">
                <div className={`question-container ${fadeClass}`}>
                  <h2>{questions[currentStep].question}</h2>
                  <div className="options-list">
                    {questions[currentStep].options.map((opt, idx) => (
                      <button 
                        key={idx}
                        className={`option-btn ${selectedOptionIdx === idx ? "selected" : ""}`}
                        id={`opt-${idx}`}
                        onClick={() => handleNext(idx)}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {stage === "lead" && (
            <div id="quiz-content">
              <div className={`question-container ${fadeClass}`} style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "18px",
                padding: "38px 32px",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
                maxWidth: "560px",
                width: "100%",
                margin: "0 auto"
              }}>
                <span style={{
                  display: "inline-block",
                  background: "rgba(233, 30, 99, 0.18)",
                  color: "#e91e63",
                  fontSize: "0.8rem",
                  fontWeight: "700",
                  padding: "6px 14px",
                  borderRadius: "50px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  marginBottom: "14px"
                }}>
                  Último paso
                </span>
                <h2 style={{ marginBottom: "10px", fontSize: "1.75rem" }}>Tu diagnóstico está casi listo</h2>
                <p style={{ opacity: 0.85, marginBottom: "28px", fontSize: "0.98rem", lineHeight: "1.5" }}>
                  Ingresa tus datos para desbloquear tu resultado personalizado y recibir tu guía por WhatsApp.
                </p>
                <form onSubmit={handleLeadSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px", textAlign: "left" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "600", marginBottom: "8px", color: "#ffffff" }}>Nombre completo</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. María Gómez"
                      value={leadData.name}
                      onChange={(e) => setLeadData(prev => ({ ...prev, name: e.target.value }))}
                      style={{ width: "100%", height: "52px", padding: "14px 16px", borderRadius: "10px", border: "2px solid rgba(255,255,255,0.25)", background: "#ffffff", color: "#0a1f44", fontSize: "1.05rem", fontWeight: "500", outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "600", marginBottom: "8px", color: "#ffffff" }}>Correo electrónico</label>
                    <input
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      value={leadData.email}
                      onChange={(e) => setLeadData(prev => ({ ...prev, email: e.target.value }))}
                      style={{ width: "100%", height: "52px", padding: "14px 16px", borderRadius: "10px", border: "2px solid rgba(255,255,255,0.25)", background: "#ffffff", color: "#0a1f44", fontSize: "1.05rem", fontWeight: "500", outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "600", marginBottom: "8px", color: "#ffffff" }}>WhatsApp (con indicativo de país)</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej. +57 300 123 4567"
                      value={leadData.whatsapp}
                      onChange={(e) => setLeadData(prev => ({ ...prev, whatsapp: e.target.value }))}
                      style={{ width: "100%", height: "52px", padding: "14px 16px", borderRadius: "10px", border: "2px solid rgba(255,255,255,0.25)", background: "#ffffff", color: "#0a1f44", fontSize: "1.05rem", fontWeight: "500", outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                  <button type="submit" className="cta-final-btn" style={{ marginTop: "10px", width: "100%", cursor: "pointer", border: "none", padding: "16px", fontSize: "1.05rem" }}>
                    VER MI RESULTADO
                  </button>
                  <p style={{ fontSize: "0.78rem", opacity: 0.7, textAlign: "center", margin: "4px 0 0 0" }}>
                    Este diagnóstico es una guía práctica y no constituye una etiqueta ni diagnóstico psicológico clínico.
                  </p>
                </form>
              </div>
            </div>
          )}

          {stage === "loading" && (
            <div id="quiz-content">
              <div className={`loading-container ${fadeClass}`}>
                <div className="loading-text">Analizando patrones...</div>
              </div>
            </div>
          )}

          {stage === "result" && (
            <div id="quiz-content">
              <div className={`result-container ${fadeClass}`} style={{ maxWidth: "560px", margin: "0 auto" }}>
                {/* 1. Encabezado */}
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div style={{ fontSize: "0.8rem", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>
                    TU RESULTADO
                  </div>
                  <h2 className="result-title" style={{ color: activeProfile.accentColor, fontSize: "2.1rem", fontWeight: "900", margin: "0 0 10px 0", lineHeight: "1.15" }}>
                    {activeProfile.title}
                  </h2>
                  <p style={{ fontSize: "1.05rem", color: "#ffffff", opacity: 0.92, margin: 0, lineHeight: "1.45" }}>
                    {activeProfile.frasePrincipal}
                  </p>
                </div>

                {/* 2. Te reconoces si... */}
                <div style={{ textAlign: "left", marginBottom: "20px" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "rgba(255,255,255,0.75)", marginBottom: "10px" }}>
                    Te reconoces si…
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    {activeProfile.senales.map((senal, idx) => (
                      <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.98rem", color: "#ffffff", lineHeight: "1.45" }}>
                        <span style={{ color: activeProfile.accentColor, fontWeight: "900", fontSize: "1.1rem", lineHeight: "1.3" }}>✓</span>
                        <span>{senal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Frase en recuadro */}
                <div style={{
                  textAlign: "left",
                  background: "rgba(255,255,255,0.06)",
                  borderLeft: `4px solid ${activeProfile.accentColor}`,
                  borderRadius: "8px",
                  padding: "16px 18px",
                  marginBottom: "24px",
                  fontSize: "0.96rem",
                  lineHeight: "1.5",
                  color: "#ffffff"
                }}>
                  {activeProfile.fraseRecuadro}
                </div>

                {/* 4. Días de la mentoría */}
                <div style={{ marginBottom: "24px", textAlign: "left" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.8px", color: "rgba(255,255,255,0.85)", marginBottom: "12px", textAlign: "center" }}>
                    Lo trabajas en la mentoría Del Miedo a la Acción
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {activeProfile.tarjetas.map((t, idx) => (
                      <div key={idx} className="onboarding-day-card">
                        <span
                          className="onboarding-day-badge"
                          style={{
                            background: activeProfile.accentColor === "#ffffff" ? "#0a1f44" : activeProfile.accentColor
                          }}
                        >
                          {t.dia}
                        </span>
                        <span style={{ fontWeight: "700", fontSize: "0.98rem", lineHeight: "1.35" }}>
                          {t.texto}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Video de Duly (DESPUÉS de las tarjetas) */}
                <div className="video-wrapper" style={{ marginBottom: "24px" }}>
                  <video
                    ref={videoRef}
                    src="/video-onboarding.mp4"
                    poster="/miniatura-duly.jpeg"
                    controls={isVideoPlaying}
                    playsInline
                    preload="metadata"
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      objectFit: "cover",
                      borderRadius: "12px"
                    }}
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                  />
                  {!isVideoPlaying && (
                    <div 
                      className="video-thumbnail-container" 
                      onClick={() => {
                        setIsVideoPlaying(true);
                        if (videoRef.current) {
                          videoRef.current.play();
                        }
                      }}
                    >
                      <img 
                        src="/miniatura-duly.jpeg" 
                        alt="Miniatura de video" 
                        className="video-thumbnail-img"
                      />
                      <div className="video-play-btn">
                        <div className="video-play-icon"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. Oferta (tarjeta blanca, igual para los 3 perfiles) */}
                <div className="onboarding-offer-card">
                  <div style={{ fontSize: "1.15rem", fontWeight: "800", marginBottom: "8px", color: "#0a1f44" }}>
                    Grupo de enero · Solo 20 cupos
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#444", marginBottom: "16px", lineHeight: "1.5" }}>
                    Inicia el lunes 25 de enero · 5 días · 1 hora diaria · Acompañamiento por WhatsApp
                  </div>
                  <div style={{ fontSize: "1.9rem", fontWeight: "900", color: "#0a1f44", lineHeight: "1.15" }}>
                    $158.000 COP
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "#666", marginBottom: "16px" }}>
                    USD 44,83 · pago único
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: "700", color: "#0a1f44", marginBottom: "6px" }}>
                    Garantía de 21 días: si no te sirve, te devolvemos el 100 %.
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "#e91e63", fontWeight: "700", marginBottom: "20px" }}>
                    Inscripciones hasta el domingo 24, 11:59 p. m.
                  </div>

                  {/* 7. Botones */}
                  <a 
                    href="/mentoria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="onboarding-btn-primary"
                  >
                    Quiero entrenar mi mente
                  </a>
                </div>

                <div style={{ marginTop: "14px", textAlign: "center" }}>
                  <a 
                    href={`https://wa.me/573171646811?text=${encodeURIComponent(`Hola Duly, soy ${leadData.name}. Hice el diagnóstico. Mi resultado fue ${activeProfile.title}. Respondí: ${answers[answers.length - 1]?.answer || ""}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="onboarding-btn-whatsapp"
                  >
                    <span>💬</span>
                    <span>Tengo dudas, escríbeme por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
