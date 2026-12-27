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
  const [activeSlide, setActiveSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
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

  // Update URL query params for step-by-step & result tracking (preserving UTMs)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.delete("paso");
    url.searchParams.delete("resultado");

    if (stage === "quiz") {
      url.searchParams.set("paso", `pregunta-${currentStep + 1}`);
    } else if (stage === "lead") {
      url.searchParams.set("paso", "datos");
    } else if (stage === "loading") {
      url.searchParams.set("paso", "analizando");
    } else if (stage === "result") {
      const slugMap = {
        sobrecarga: "sobrecarga-mental",
        autosabotaje: "autosabotaje-invisible",
        miedo: "paralisis-por-miedo",
      };
      url.searchParams.set("resultado", slugMap[highestProfile] || highestProfile);
    }

    window.history.replaceState({}, "", url.toString());
  }, [stage, currentStep, highestProfile]);

  // Automatic 2-card slider in result stage
  useEffect(() => {
    if (stage === "result") {
      const sliderInterval = setInterval(() => {
        setActiveSlide((prev) => (prev === 0 ? 1 : 0));
      }, 4500);
      return () => clearInterval(sliderInterval);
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
              <div className={`result-container ${fadeClass}`} style={{ maxWidth: "540px", margin: "0 auto", paddingBottom: "40px" }}>
                {/* 1. Encabezado */}
                <div style={{ textAlign: "center", marginBottom: "40px" }}>
                  <span style={{
                    display: "inline-block",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    letterSpacing: "1.8px",
                    textTransform: "uppercase",
                    color: "#f6d365",
                    background: "rgba(246, 211, 101, 0.1)",
                    border: "1px solid rgba(246, 211, 101, 0.35)",
                    padding: "5px 14px",
                    borderRadius: "50px",
                    marginBottom: "12px"
                  }}>
                    TU RESULTADO
                  </span>
                  <h2 className="result-title" style={{ color: activeProfile.accentColor === "#ffffff" ? "#f6d365" : activeProfile.accentColor, fontSize: "2.1rem", fontWeight: "900", margin: "0 0 6px 0", lineHeight: "1.15" }}>
                    {activeProfile.title}
                  </h2>
                  <p className="onboarding-result-subtitle" style={{ fontSize: "1.02rem", color: "rgba(255,255,255,0.88)", margin: 0, lineHeight: "1.5" }}>
                    {activeProfile.frasePrincipal}
                  </p>
                </div>

                {/* 2 & 3. Slider automático y deslizable de 2 tarjetas */}
                <div
                  style={{ marginBottom: "28px", touchAction: "pan-y" }}
                  onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                  onTouchEnd={(e) => {
                    if (touchStartX === null) return;
                    const diff = touchStartX - e.changedTouches[0].clientX;
                    if (Math.abs(diff) > 40) {
                      setActiveSlide((prev) => (prev === 0 ? 1 : 0));
                    }
                    setTouchStartX(null);
                  }}
                >
                  <div style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "16px",
                    padding: "24px 22px",
                    boxShadow: "0 14px 35px rgba(0, 0, 0, 0.3)",
                    textAlign: "left",
                    minHeight: "230px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    transition: "opacity 0.35s ease"
                  }}>
                    {activeSlide === 0 ? (
                      <div>
                        <div className="onboarding-quote-box" style={{ fontSize: "0.82rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.2px", color: "rgba(255,255,255,0.75)", marginBottom: "14px", textAlign: "center" }}>
                          ¿TE RECONOCES EN ESTO?
                        </div>
                        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                          {activeProfile.senales.map((senal, idx) => (
                            <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.96rem", color: "#ffffff", lineHeight: "1.45" }}>
                              <span style={{ color: activeProfile.accentColor === "#ffffff" ? "#f6d365" : activeProfile.accentColor, fontWeight: "900", fontSize: "1.05rem", lineHeight: "1.3" }}>✓</span>
                              <span>{senal}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="onboarding-quote-box" style={{
                          background: "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          borderLeft: `4px solid ${activeProfile.accentColor === "#ffffff" ? "#f6d365" : activeProfile.accentColor}`,
                          borderRadius: "10px",
                          padding: "14px 16px",
                          fontSize: "0.93rem",
                          lineHeight: "1.5",
                          color: "rgba(255,255,255,0.92)"
                        }}>
                          {activeProfile.fraseRecuadro}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div style={{ fontSize: "0.9rem", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1.2px", color: "#ffffff", marginBottom: "8px", textAlign: "center" }}>
                          ESTO ES LO QUE TRABAJAREMOS EN LA <span style={{ color: "#f6d365" }}>MENTORÍA</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "18px" }}>
                          <span style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, transparent, rgba(246, 211, 101, 0.7))" }} />
                          <span style={{ color: "#f6d365", fontSize: "0.85rem" }}>✦</span>
                          <span style={{ height: "1px", width: "50px", background: "linear-gradient(90deg, rgba(246, 211, 101, 0.7), transparent)" }} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                          {activeProfile.tarjetas.map((t, idx) => (
                            <div key={idx} className="onboarding-slider-item" style={{
                              background: "rgba(255, 255, 255, 0.05)",
                              border: "1px solid rgba(246, 211, 101, 0.28)",
                              borderRadius: "12px",
                              padding: "16px 18px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "14px",
                              boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
                            }}>
                              <div className="onboarding-quote-box" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                <span className="onboarding-slider-badge" style={{
                                  background: "linear-gradient(135deg, #f6d365 0%, #c99b3b 100%)",
                                  color: "#0a1f44",
                                  fontWeight: "900",
                                  fontSize: "0.8rem",
                                  padding: "8px 14px",
                                  borderRadius: "8px",
                                  whiteSpace: "nowrap",
                                  textTransform: "uppercase",
                                  boxShadow: "0 4px 12px rgba(246, 211, 101, 0.25)"
                                }}>
                                  {t.dia}
                                </span>
                                <span className="onboarding-slider-badge" style={{ fontWeight: "700", fontSize: "0.98rem", lineHeight: "1.35", color: "#ffffff" }}>
                                  {t.texto}
                                </span>
                              </div>
                              <span style={{ color: "#f6d365", fontSize: "1rem", opacity: 0.85 }}>✦</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Indicadores del slider */}
                  <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "12px" }}>
                    {[0, 1].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Ver tarjeta ${idx + 1}`}
                        style={{
                          width: activeSlide === idx ? "24px" : "8px",
                          height: "8px",
                          borderRadius: "50px",
                          border: "none",
                          background: activeSlide === idx ? "#f6d365" : "rgba(255,255,255,0.28)",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                          padding: 0
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* 4. Video de Duly */}
                <div className="video-wrapper" style={{ marginBottom: "28px", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(255, 255, 255, 0.18)" }}>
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
                      borderRadius: "16px"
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

                {/* 5. Ticket estilo entrada de cine (Oferta) */}
                <div style={{
                  position: "relative",
                  background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)",
                  border: "1px solid rgba(246, 211, 101, 0.4)",
                  borderRadius: "18px",
                  textAlign: "center",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
                  marginBottom: "22px",
                  overflow: "hidden"
                }}>
                  {/* Parte superior del ticket */}
                  <div className="onboarding-ticket-body" style={{ padding: "24px 22px 20px 22px" }}>
                    <span className="onboarding-ticket-pill" style={{
                      display: "inline-block",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      color: "#f6d365",
                      background: "rgba(246, 211, 101, 0.12)",
                      border: "1px solid rgba(246, 211, 101, 0.35)",
                      padding: "5px 14px",
                      borderRadius: "50px",
                      marginBottom: "14px"
                    }}>
                      ✦ ACCESO EXCLUSIVO · SOLO 20 CUPOS
                    </span>

                    <div style={{ fontSize: "1.2rem", fontWeight: "800", color: "#ffffff", marginBottom: "8px" }}>
                      Grupo de enero · Solo 20 cupos
                    </div>
                    <div style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", marginBottom: "4px" }}>
                      📅 Inicia el lunes 25 de enero · 5 días · 1 hora diaria
                    </div>
                    <div style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", marginBottom: "18px" }}>
                      💬 Acompañamiento VIP por WhatsApp
                    </div>

                    <div style={{ fontSize: "2.15rem", fontWeight: "900", color: "#ffffff", lineHeight: "1.1", marginBottom: "4px" }}>
                      $158.000 COP
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.65)", marginBottom: "16px" }}>
                      $44,83 USD · pago único
                    </div>

                    <div style={{ fontSize: "0.88rem", fontWeight: "600", color: "rgba(255,255,255,0.9)", marginBottom: "4px" }}>
                      Garantía de 21 días: si no te sirve, te devolvemos el 100%.
                    </div>
                    <div style={{ fontSize: "0.88rem", color: "#f6d365", fontWeight: "700" }}>
                      Inscripciones hasta el 24 de enero
                    </div>
                  </div>

                  {/* Línea de corte punteada con muescas laterales de ticket de cine */}
                  <div style={{ position: "relative", height: "2px", borderTop: "2px dashed rgba(246, 211, 101, 0.4)", margin: "0 14px" }}>
                    <div style={{
                      position: "absolute",
                      left: "-26px",
                      top: "-13px",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: "#0a1428",
                      borderRight: "1px solid rgba(246, 211, 101, 0.4)"
                    }} />
                    <div style={{
                      position: "absolute",
                      right: "-26px",
                      top: "-13px",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: "#0a1428",
                      borderLeft: "1px solid rgba(246, 211, 101, 0.4)"
                    }} />
                  </div>

                  {/* Talón inferior del ticket */}
                  <div className="onboarding-ticket-stub" style={{ padding: "18px 22px 20px 22px", background: "rgba(0,0,0,0.18)", borderBottomLeftRadius: "18px", borderBottomRightRadius: "18px" }}>
                    <a 
                      href="/mentoria"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="onboarding-btn-primary"
                    >
                      Quiero entrenar mi mente
                    </a>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "14px",
                      fontSize: "0.72rem",
                      letterSpacing: "1.5px",
                      color: "rgba(246, 211, 101, 0.7)",
                      fontWeight: "700"
                    }}>
                      <span>ADMIT ONE · MENTORÍA</span>
                      <span>ENE 25 · 2027</span>
                    </div>
                  </div>
                </div>

                {/* 7. Botón secundario WhatsApp */}
                <div style={{ textAlign: "center" }}>
                  <a 
                    href={`https://wa.me/573171646811?text=${encodeURIComponent(`Hola Duly, soy ${leadData.name}. Hice el diagnóstico. Mi resultado fue ${activeProfile.title}. Respondí: ${answers[answers.length - 1]?.answer || ""}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="onboarding-btn-whatsapp"
                  >
                    <span>💬</span>
                    <span>Tengo dudas, escríbeme por WhatsApp</span>
                  </a>
                  <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", marginTop: "10px" }}>
                    Acceso seguro · Cupos limitados
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
