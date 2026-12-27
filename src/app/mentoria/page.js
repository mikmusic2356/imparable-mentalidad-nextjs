"use client";

import { useState, useEffect } from "react";
import "./mentoria.css";

export default function Mentoria() {
  // Timer removed - countdown replaced with urgency message

  // 2. Vimeo API Hook for seeking restriction
  useEffect(() => {
    if (typeof window !== "undefined") {
      const initVimeo = () => {
        const iframe = document.querySelector("#vsl-video");
        if (iframe && window.Vimeo) {
          const player = new window.Vimeo.Player(iframe);
          let lastTime = 0;
          let isSeeking = false;

          player.on("timeupdate", function (data) {
            if (!isSeeking) {
              if (Math.abs(data.seconds - lastTime) > 1.5) {
                isSeeking = true;
                player.setCurrentTime(lastTime).then(() => {
                  isSeeking = false;
                });
              } else {
                lastTime = data.seconds;
              }
            }
          });

          player.on("seeked", function () {
            isSeeking = true;
            player.setCurrentTime(lastTime).then(() => {
              isSeeking = false;
            });
          });
        }
      };

      if (!window.Vimeo) {
        const script = document.createElement("script");
        script.src = "https://player.vimeo.com/api/player.js";
        script.onload = initVimeo;
        document.head.appendChild(script);
      } else {
        initVimeo();
      }
    }
  }, []);

  // 3. FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState(null);
  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // 4. Privacy Notice Box state
  const [showPrivacy, setShowPrivacy] = useState(true);

  // 5. Lightbox Modal state for testimonial captures
  const [selectedImage, setSelectedImage] = useState(null);

  // 5b. Testimonials carousel state + auto-slide
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [testimonialTouchX, setTestimonialTouchX] = useState(null);

  useEffect(() => {
    const tInterval = setInterval(() => {
      setActiveTestimonial((prev) => (prev === 3 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(tInterval);
  }, []);

  // 6. Hotmart URL with UTM parameter preservation
  const [hotmartUrl, setHotmartUrl] = useState("https://go.hotmart.com/C100717660P?dp=1");

  // 7. Countdown timer to 24/01/2027 23:59 (America/Bogota, UTC-5)
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isClosed: false,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Preserve UTM parameters for Hotmart
      const params = new URLSearchParams(window.location.search);
      const utmKeys = ["utm_source", "utm_campaign", "utm_content", "utm_medium", "utm_term"];
      const hotmartBase = new URL("https://go.hotmart.com/C100717660P?dp=1");
      utmKeys.forEach((key) => {
        const val = params.get(key);
        if (val) hotmartBase.searchParams.set(key, val);
      });
      setHotmartUrl(hotmartBase.toString());

      // Meta Pixel ViewContent event
      if (typeof window.fbq === "function") {
        window.fbq("track", "ViewContent", {
          content_name: "Mentoría Del Miedo a la Acción",
          currency: "USD",
          value: 44.83,
        });
      }
    }

    const targetDate = new Date("2027-01-24T23:59:59-05:00").getTime();
    const updateTimer = () => {
      const now = Date.now();
      const diff = targetDate - now;
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isClosed: true });
        return;
      }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isClosed: false,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const renderCountdown = () => {
    if (countdown.isClosed) {
      return (
        <div style={{
          background: "rgba(233, 30, 99, 0.15)",
          border: "1px solid #E91E63",
          borderRadius: "8px",
          padding: "14px 20px",
          maxWidth: "600px",
          margin: "15px auto",
          color: "#fcf9f8",
          fontWeight: "700",
          fontSize: "1.05rem"
        }}>
          Inscripciones cerradas · Escríbenos por WhatsApp para el próximo grupo
        </div>
      );
    }
    const pad = (n) => String(n).padStart(2, "0");
    return (
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", margin: "20px auto", flexWrap: "wrap" }}>
        {[
          { label: "Días", value: pad(countdown.days) },
          { label: "Horas", value: pad(countdown.hours) },
          { label: "Min", value: pad(countdown.minutes) },
          { label: "Seg", value: pad(countdown.seconds) },
        ].map((item) => (
          <div key={item.label} style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "8px",
            padding: "10px 16px",
            minWidth: "72px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.8rem", fontWeight: "900", color: "#ffcc00", lineHeight: 1.1 }}>{item.value}</div>
            <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "#fcf9f8", marginTop: "4px" }}>{item.label}</div>
          </div>
        ))}
      </div>
    );
  };

  const renderGuaranteeSeal = (darkText = false) => (
    <p style={{
      fontSize: "0.9rem",
      color: darkText ? "#0a1f44" : "#fcf9f8",
      fontWeight: "600",
      margin: "10px auto 0 auto",
      opacity: 0.9,
      textAlign: "center"
    }}>
      🔒 Garantía de 21 días: si no te sirve, te devolvemos el 100 %.
    </p>
  );

  return (
    <div className="mentoria-page-container">
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="container">
          <h1 style={{ textTransform: "none", color: "#0a1f44", fontSize: "3.2rem" }}>
            ¿Sabes lo que tienes que hacer, pero sigues sin hacerlo?
          </h1>

          <p style={{
            fontSize: "1.2rem",
            lineHeight: "1.6",
            color: "#E91E63",
            maxWidth: "820px",
            margin: "16px auto 12px auto",
            fontWeight: "600"
          }}>
            Si vives mentalmente agotad@ y postergando lo que sabes que te haría bien, no es falta de fuerza de voluntad: es miedo funcionando en automático. Y se entrena.
          </p>
          
          <p style={{ 
            fontSize: "1.3rem", 
            lineHeight: "1.6", 
            color: "#0a1f44", 
            maxWidth: "850px", 
            margin: "12px auto 40px auto", 
            fontWeight: "500" 
          }}>
            En 5 días entrenas tu mente para reconocer lo que te frena y dar tu primer paso, con acompañamiento diario por WhatsApp
          </p>
          <p style={{
            fontSize: "1.1rem",
            lineHeight: "1.6",
            color: "#0a1f44",
            maxWidth: "850px",
            margin: "-20px auto 40px auto",
            fontWeight: "500",
            fontStyle: "italic"
          }}>
            La experiencia de entrada al Método Imparable®.
          </p>

          {/* VIMEO VIDEO CONTAINER */}
          <div className="video-container" style={{
            position: "relative",
            paddingBottom: "56.25%",
            height: 0,
            overflow: "hidden",
            borderRadius: "8px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
            background: "#0a1f44",
            maxWidth: "800px",
            margin: "0 auto 30px auto"
          }}>
            <iframe
              src="https://player.vimeo.com/video/1107914366?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              title="VÍDEO IMPARABLE MENTALIDAD"
              id="vsl-video"
            ></iframe>

            {/* BLOCKER CAP OVER THE PROGRESS BAR */}
            <div className="progress-blocker" style={{
              position: "absolute",
              bottom: 0,
              left: "10%",
              width: "65%",
              height: "50px",
              zIndex: 10,
              cursor: "default"
            }}></div>
          </div>

          <div style={{ marginTop: "20px", marginBottom: "30px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            <a href="#compra" className="cta-yellow-btn">
              Quiero unirme a la mentoría
            </a>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#0a1f44",
              color: "#fcf9f8",
              padding: "10px 22px",
              borderRadius: "50px",
              fontSize: "0.95rem",
              fontWeight: "700",
              border: "2px solid #ffcc00",
              boxShadow: "0 6px 18px rgba(10, 31, 68, 0.15)",
              letterSpacing: "0.3px"
            }}>
              <span>📅</span>
              <span>Grupo de enero · Inicia el lunes 25 de enero · Solo 20 cupos</span>
            </div>
          </div>
        </div>
      </section>

      {/* URGENCY SECTION / SECCIÓN DE IDENTIFICACIÓN */}
      <section className="urgency-section">
        <div className="container">
          <h2 className="alert-title" style={{ color: "#ffffff", textTransform: "none", fontSize: "2.3rem", marginBottom: "30px" }}>
            ¿Te identificas con alguna de estas situaciones?
          </h2>
          
          <div style={{ 
            background: "rgba(255, 255, 255, 0.05)", 
            padding: "30px 40px", 
            borderRadius: "8px", 
            maxWidth: "700px", 
            margin: "0 auto 30px auto", 
            textAlign: "left",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "15px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Vives cansad@ aunque duermas, porque tu mente nunca descansa.</li>
              <li style={{ marginBottom: "15px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Sobrepiensas constantemente.</li>
              <li style={{ marginBottom: "15px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Tomas decisiones desde el miedo.</li>
              <li style={{ marginBottom: "15px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Sabes qué hacer pero no logras actuar.</li>
              <li style={{ marginBottom: "15px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Vuelves una y otra vez al mismo lugar.</li>
              <li style={{ marginBottom: "0px", fontSize: "1.2rem", color: "#fcf9f8" }}>👉 Sientes que has intentado cambiar muchas veces sin lograrlo.</li>
            </ul>
          </div>

          <p style={{ 
            fontWeight: 700, 
            fontSize: "1.35rem", 
            color: "#E91E63", 
            maxWidth: "800px", 
            margin: "20px auto 45px auto",
            lineHeight: "1.4"
          }}>
            No te falta fuerza de voluntad. Lo que te ha faltado es un entrenamiento para gobernar tu mente.
          </p>

          <div className="social-proof">
            <h2 className="big-numbers" style={{ textTransform: "none", fontSize: "clamp(1.8rem, 6vw, 3.2rem)", margin: "20px auto", maxWidth: "90%", lineHeight: "1.15" }}>
              GRUPO DE ENERO
              <br />
              <span style={{ color: "#ffcc00" }}>SOLO 20 CUPOS</span>
            </h2>
            <p className="last-chance">Inicia el lunes 25 de enero. Inscripciones abiertas hasta el domingo 24 de enero a las 11:59 p. m. (hora Colombia).</p>
          </div>

          {renderCountdown()}

          <div style={{ marginTop: "20px" }}>
            <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="cta-yellow-btn">
              QUIERO PASAR DEL MIEDO A LA ACCIÓN
            </a>
            {renderGuaranteeSeal(false)}
          </div>

          <div className="payment-strip" style={{ marginBottom: "20px", background: "transparent", boxShadow: "none" }}>
            <img src="/wp-content/uploads/2026/04/METODOS-DE-PAGO-LP-1.webp" alt="Métodos de Pago" style={{ maxWidth: "100%", height: "auto" }} />
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src="/wp-content/uploads/2026/04/admin-ajax.webp" style={{ maxWidth: "250px", height: "auto" }} alt="Garantía de Satisfacción Imparable" />
          </div>
        </div>
      </section>

      {/* 5. PRESENTACIÓN DE LA MENTORÍA */}
      <section className="mentorship-header">
        <div className="container">
          <h2 className="section-title-white"><span className="target-icon">🎯</span> ¿Qué es Del Miedo a la Acción?</h2>
        </div>
      </section>

      <section className="urgency-section" style={{ padding: "60px 0", borderBottom: "5px solid #e91e63" }}>
        <div className="container" style={{ maxWidth: "800px", textAlign: "left" }}>
          <p style={{ fontSize: "1.25rem", lineHeight: "1.7", marginBottom: "20px", color: "#ffffff", textAlign: "center" }}>
            Es la experiencia de entrada al Método Imparable®, un sistema de entrenamiento mental diseñado para ayudarte a dejar de vivir en piloto automático y comenzar a gobernar tu mente con mayor conciencia.
          </p>
          <p style={{ fontSize: "1.15rem", lineHeight: "1.7", marginBottom: "40px", color: "#fcf9f8", textAlign: "center" }}>
            Durante cinco días vivirás una experiencia práctica que te permitirá reconocer los patrones que hoy dirigen tus decisiones y comenzar a reemplazarlos por respuestas más conscientes.
          </p>

          <div style={{ 
            background: "rgba(255, 255, 255, 0.05)", 
            padding: "30px 40px", 
            borderRadius: "8px",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}>
            <h3 style={{ color: "#E91E63", fontSize: "1.3rem", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
              🎁 La experiencia incluye:
            </h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "1.15rem", color: "#fcf9f8" }}>💬 Acompañamiento diario por WhatsApp.</li>
              <li style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "1.15rem", color: "#fcf9f8" }}>📝 Ejercicios prácticos.</li>
              <li style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "1.15rem", color: "#fcf9f8" }}>💡 Reflexiones guiadas.</li>
              <li style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "1.15rem", color: "#fcf9f8" }}>👥 Comunidad privada.</li>
              <li style={{ padding: "12px 0", fontSize: "1.15rem", color: "#fcf9f8" }}>✨ Encuentro final en vivo por Google Meet el viernes 29 de enero a las 8:00 p. m. (queda grabado para que lo veas cuando puedas).</li>
            </ul>
            <p style={{ marginTop: "18px", marginBottom: 0, fontSize: "1.05rem", fontWeight: "700", color: "#ffcc00", textAlign: "center" }}>
              5 días · 1 hora diaria · desde tu celular
            </p>
          </div>
        </div>
      </section>

      {/* NUEVA SECCIÓN: EL PROGRAMA DÍA POR DÍA */}
      <section style={{ padding: "70px 20px", background: "#fcf9f8", borderBottom: "1px solid #e2e8f0" }}>
        <div className="container" style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <h2 className="section-title" style={{ color: "#0a1f44", marginBottom: "12px", textAlign: "center" }}>
            Así son tus 5 días de entrenamiento
          </h2>
          <p style={{ textAlign: "center", color: "#555", fontSize: "1.1rem", maxWidth: "680px", margin: "0 auto 40px auto" }}>
            Un paso a paso práctico para transformar el miedo en acción consciente.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "35px"
          }}>
            {[
              {
                day: "Día 1",
                title: "El miedo no te bloquea... tú le estás dando el poder",
                text: "Descubres qué miedo te ha estado gobernando y qué decisiones has evitado por él."
              },
              {
                day: "Día 2",
                title: "Activa tu Observador Consciente",
                text: "Aprendes a mirar lo que piensas y sientes sin reaccionar en automático."
              },
              {
                day: "Día 3",
                title: "Entrena tu mente para que trabaje a tu favor",
                text: "Detectas tus pensamientos saboteadores y los reemplazas por unos que te impulsen."
              },
              {
                day: "Día 4",
                title: "Tu miedo no es el enemigo, es el mensajero",
                text: "Cambias tu relación con el miedo y escuchas lo que realmente te está diciendo."
              },
              {
                day: "Día 5",
                title: "El salto cuántico",
                text: "Construyes tu identidad futura y tomas 3 decisiones no negociables. Encuentro final en vivo."
              }
            ].map((item, idx) => (
              <div
                key={item.day}
                className="programa-dia-card"
                style={{
                  background: "#ffffff",
                  borderRadius: "14px",
                  padding: "26px 24px",
                  border: "1px solid #e2e8f0",
                  borderTop: `5px solid ${idx % 2 === 0 ? "#E91E63" : "#0a1f44"}`,
                  boxShadow: "0 10px 25px rgba(10, 31, 68, 0.06)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  textAlign: "left"
                }}
              >
                <span style={{
                  display: "inline-block",
                  alignSelf: "flex-start",
                  background: idx === 4 ? "#ffcc00" : "#0a1f44",
                  color: idx === 4 ? "#0a1f44" : "#fcf9f8",
                  fontWeight: "800",
                  fontSize: "0.82rem",
                  padding: "5px 14px",
                  borderRadius: "50px",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase"
                }}>
                  {item.day}
                </span>
                <h3 style={{
                  fontSize: "1.15rem",
                  fontWeight: "800",
                  color: "#0a1f44",
                  margin: "4px 0 0 0",
                  lineHeight: "1.35"
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontSize: "0.98rem",
                  color: "#444",
                  lineHeight: "1.55",
                  margin: 0
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            background: "#0a1f44",
            color: "#fcf9f8",
            padding: "24px 30px",
            borderRadius: "12px",
            textAlign: "center",
            maxWidth: "850px",
            margin: "0 auto",
            borderLeft: "5px solid #ffcc00",
            boxShadow: "0 12px 30px rgba(10, 31, 68, 0.12)"
          }}>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.6", margin: 0, fontWeight: "500" }}>
              Al terminar los 5 días sabrás qué miedo te está frenando, tendrás tu propio plan para reprogramar tus pensamientos y habrás dado la primera acción que venías postergando.
            </p>
          </div>
        </div>
      </section>

      {/* 6. BENEFICIOS */}
      <section className="benefits-immediate">
        <div className="container">
          <h2 className="section-title"><span className="target-icon">🎯</span> Lo que comenzarás a desarrollar durante la mentoría</h2>
          <div className="benefits-grid" style={{ justifyContent: "center", gap: "40px" }}>
            <div className="benefit-item">
              <div className="icon-circle">🔍</div>
              <p style={{ color: "#0a1f44", fontWeight: "700" }}>Reconocer tus patrones automáticos.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">🧩</div>
              <p style={{ color: "#0a1f44", fontWeight: "700" }}>Comprender por qué repites la misma historia.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">🧘</div>
              <p style={{ color: "#0a1f44", fontWeight: "700" }}>Responder con mayor conciencia antes de reaccionar por impulso.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">💡</div>
              <p style={{ color: "#0a1f44", fontWeight: "700" }}>Tomar decisiones con mayor claridad.</p>
            </div>
            <div className="benefit-item">
              <div className="icon-circle">🕊️</div>
              <p style={{ color: "#0a1f44", fontWeight: "700" }}>Empezar a construir una vida con mayor paz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BONOS LANZAMIENTO */}
      <section className="bonos-lanzamiento-exacto">
        <div className="container">
          <div className="top-alert">Bonos solo para quienes se inscriban al grupo de enero (hasta el 24 de enero)</div>
          <h1 className="main-bonos-title">BONOS DE LANZAMIENTO</h1>

          <div className="yellow-bar">
            🚀 <strong>Activa tu mentalidad imparable hoy:</strong> desbloquea los bonos de lanzamiento antes de que desaparezcan. No es suerte, es decisión.
          </div>

          <h2 className="why-me-title">¿POR QUÉ ELEGIRME?<br />PORQUE AQUÍ SÍ PASA ALGO DENTRO DE TI. 🚀</h2>

          <div className="green-bar">
            🎁 Esto es lo que recibirás al unirte a la mentoría
          </div>

          <div className="bonos-exact-list">
            <div className="bono-row">
              <div className="bono-img-col">
                <img src="/wp-content/uploads/2026/04/transparent-Photoroom.webp" alt="Ebook" />
              </div>
              <div className="bono-text-col">
                <h3><span className="blue-num">1</span> BONO #1: EBOOK EXCLUSIVO: "MENTALIDAD IMPARABLE"</h3>
                <p>Un manual práctico lleno de estrategias para romper bloqueos y entrenar tu mente. Es tu guía de bolsillo para mantenerte enfocad@ y con energía imparable.</p>
              </div>
            </div>

            <div className="bono-row">
              <div className="bono-img-col">
                <img src="/wp-content/uploads/2026/04/1-1.webp" alt="Ejercicios" />
              </div>
              <div className="bono-text-col">
                <h3><span className="blue-num">2</span> BONO #2: EJERCICIOS PRÁCTICOS PARA ENTRENAR NUEVOS PATRONES</h3>
                <p>Ejercicios prácticos para entrenar nuevos patrones de pensamiento y acción.</p>
              </div>
            </div>

            <div className="bono-row">
              <div className="bono-img-col">
                <img src="/wp-content/uploads/2026/04/3.webp" alt="Grupo" />
              </div>
              <div className="bono-text-col">
                <h3><span className="blue-num">3</span> BONO #3: ACCESO A GRUPO PRIVADO DE APOYO</h3>
                <p>Una comunidad exclusiva donde podrás compartir tus avances, resolver dudas y rodearte de personas que también están transformando su vida. No caminarás sol@.</p>
              </div>
            </div>

            <div className="bono-row">
              <div className="bono-img-col">
                <img src="/wp-content/uploads/2026/04/Diseno-sin-titulo-2.webp" alt="Sesion" />
              </div>
              <div className="bono-text-col">
                <h3><span className="blue-num">4</span> BONO #4: GUÍA DE SEGUIMIENTO DE 21 DÍAS</h3>
                <p>Un plan sencillo para ayudarte a mantener el entrenamiento mental una vez finalice la mentoría.</p>
              </div>
            </div>
          </div>

          <div className="cta-area-exact" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="cta-yellow-exact">
              ¡QUIERO MI MENTORÍA + BONOS! ✔️
            </a>
            {renderGuaranteeSeal(true)}
            <img src="/wp-content/uploads/2026/04/admin-ajax.webp" style={{ maxWidth: "280px", height: "auto", marginTop: "5px" }} alt="Garantía de Satisfacción" />
          </div>
        </div>
      </section>

      {/* NEUROSCIENCE SECTION */}
      <section className="neurociencia-exacta">
        <div className="container" style={{ maxWidth: "750px", textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "25px" }}>
            {/* 1. Imagen */}
            <div style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.18)", width: "100%", maxWidth: "600px" }}>
              <img src="/piloto-automatico.webp" alt="Entrenamiento mental" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>

            {/* 2. La buena noticia es */}
            <div style={{ maxWidth: "650px", margin: "10px auto 0 auto" }}>
              <h3 style={{ textTransform: "none", fontSize: "1.8rem", color: "#E91E63", marginBottom: "10px", fontWeight: "700" }}>
                La buena noticia es:
              </h3>

              <p style={{ fontSize: "1.3rem", fontWeight: "600", color: "#0a1f44", marginBottom: "15px", lineHeight: "1.4" }}>
                Quien gobierna su mente, gobierna su vida.
              </p>

              <p className="neuro-body" style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#444", marginBottom: "20px" }}>
                Así como aprendiste a reaccionar con miedo o duda, puedes reprogramar tu cerebro. Los patrones mentales aprendidos también pueden modificarse mediante entrenamiento consciente.
              </p>

              <div className="payment-area-small" style={{ marginBottom: "10px" }}>
                <img src="/wp-content/uploads/2026/04/METODOS-DE-PAGO-LP-1.webp" alt="Pagos" style={{ maxWidth: "300px", margin: "0 auto" }} />
              </div>
            </div>

            {/* 3. Botón */}
            <div style={{ width: "100%", maxWidth: "500px", textAlign: "center" }}>
              <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="cta-yellow-exact" style={{ maxWidth: "500px", width: "100%", textAlign: "center", display: "block" }}>
                QUIERO PASAR DEL MIEDO A LA ACCIÓN ✔️
              </a>
              {renderGuaranteeSeal(true)}
            </div>
          </div>
        </div>
      </section>

      {/* TENSION PRE-PRECIO */}
      <section className="tension-pre-precio">
        <div className="container">
          <h2 className="tension-headline">Si sigues esperando sentirte segur@, tu vida seguirá igual.</h2>
          <div className="tension-content">
            <p className="t-line-1">No porque no tengas talento.</p>
            <p className="t-line-2">Sino porque tu mente seguirá protegiéndote del cambio.</p>

            <div className="tension-bridge">
              <p>Las personas que transforman su vida no esperan dejar de sentir miedo.</p>
              <p>Aprenden a <span className="highlight-yellow">decidir a pesar de él.</span></p>
            </div>

            <p className="tension-final">Y eso es exactamente lo que vas a desarrollar en esta mentoría.</p>
          </div>
        </div>
      </section>

      {/* OFERTA IRRESISTIBLE */}
      <section className="oferta-irresistible-exacta" id="compra">
        <div className="container">
          <div className="oferta-grid">
            <div className="oferta-img-col">
              <img src="/wp-content/uploads/2026/04/transparent-Photoroom.webp" alt="Ebook 3D" className="ebook-3d" />
            </div>

            <div className="oferta-text-col" style={{ textAlign: "left" }}>
              <h2 className="launch-price-title" style={{ fontSize: "2.3rem", textTransform: "none", color: "#0a1f44", marginBottom: "10px" }}>
                Mentoría Del Miedo a la Acción®
              </h2>

              <p style={{ fontSize: "1.0rem", lineHeight: "1.6", color: "#555", maxWidth: "420px", margin: "15px 0 15px 0", fontStyle: "italic" }}>
                Hoy no estás comprando solamente una mentoría. Estás dando el primer paso dentro del Método Imparable®, un sistema de entrenamiento diseñado para ayudarte a gobernar tu mente y construir una vida dirigida por tus decisiones, no por tus automatismos.
              </p>

              <p style={{ fontSize: "0.95rem", fontWeight: "700", color: "#0a1f44", margin: "0 0 8px 0" }}>
                Grupo de enero · Inicia el lunes 25 de enero · Cierra el domingo 24
              </p>

              <div style={{ margin: "12px 0 8px 0" }}>
                <div style={{ fontSize: "1.15rem", fontWeight: "700", color: "#0a1f44", marginBottom: "2px" }}>
                  $158.000 COP
                </div>
                <div style={{ fontSize: "2.4rem", fontWeight: "900", color: "#E91E63", lineHeight: "1.15" }}>
                  Inversión: $44,83 USD
                </div>
              </div>
              <p style={{ fontSize: "1.2rem", fontWeight: "700", color: "#0a1f44", margin: "0 0 15px 0" }}>
                Grupos de 20 personas.
              </p>

              <div style={{ margin: "15px 0 20px 0" }}>
                <p style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0a1f44", marginBottom: "10px" }}>
                  Incluye:
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Acompañamiento diario en grupo por WhatsApp
                  </li>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Ejercicios prácticos
                  </li>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Comunidad privada
                  </li>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Encuentro final en vivo
                  </li>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Ebook &ldquo;Mentalidad Imparable&rdquo;
                  </li>
                  <li style={{ padding: "6px 0", fontSize: "1.05rem", color: "#333", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#E91E63", fontWeight: "bold" }}>✔</span> Guía de seguimiento de 21 días
                  </li>
                </ul>
              </div>

              <div className="final-cta-box" style={{ marginTop: "20px" }}>
                <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="btn-buy-final">
                  ¡QUIERO EMPEZAR MI ENTRENAMIENTO! ✔️
                </a>
                {renderGuaranteeSeal(true)}
                <p style={{ fontSize: "0.95rem", fontWeight: "700", color: "#E91E63", marginTop: "8px", marginBottom: 0, textAlign: "center" }}>
                  Solo 20 cupos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS (CARRUSEL) */}
      <section className="testimonios-section">
        <div className="container">
          <h2 className="testimonios-title">LO QUE DICEN QUIENES YA PASARON POR LA MENTORÍA</h2>

          {(() => {
            const testimoniosList = [
              {
                name: "Dignora",
                role: "Participante de la mentoría",
                quote: "“Segura porque poseo el conocimiento para trabajar en las cosas que antes no me atrevía. Tranquila porque sé cómo respirar y bloquear mentalmente esas emociones.”",
                img: "/testimonio_dignora.jpeg",
                alt: "Captura testimonio Dignora"
              },
              {
                name: "Zuly Rotavista",
                role: "Participante de la mentoría",
                quote: "“Gracias a esta mentoría pude tener autocontrol de mis miedos, ya no me limito. Sé que cuando aparezcan, respiraré profundo y seguiré adelante.”",
                img: "/testimonio_zuly.jpeg",
                alt: "Captura testimonio Zuly Rotavista"
              },
              {
                name: "Cristina",
                role: "Participante de la mentoría",
                quote: "“Reconocí ese pensamiento de ‘qué pensarán los demás’ y lo bloqueé automáticamente. Hoy no me dejé dominar por la mente, y para mí ya es un paso enorme.”",
                img: "/testimonio_cristina.jpeg",
                alt: "Captura testimonio Cristina"
              },
              {
                name: "Keila",
                role: "Participante de la mentoría",
                quote: "“Hoy reconfirmé que es mejor hacerlo con miedo que arrepentirme por el hubiera. El escenario mental versus el real no era como lo dibujaba el miedo.”",
                img: "/testimonio.jpeg",
                alt: "Captura testimonio Keila"
              }
            ];
            const current = testimoniosList[activeTestimonial];
            const prevSlide = () => setActiveTestimonial((prev) => (prev === 0 ? testimoniosList.length - 1 : prev - 1));
            const nextSlide = () => setActiveTestimonial((prev) => (prev === testimoniosList.length - 1 ? 0 : prev + 1));

            return (
              <div
                style={{ maxWidth: "620px", margin: "0 auto", position: "relative", touchAction: "pan-y" }}
                onTouchStart={(e) => setTestimonialTouchX(e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (testimonialTouchX === null) return;
                  const diff = testimonialTouchX - e.changedTouches[0].clientX;
                  if (diff > 40) nextSlide();
                  else if (diff < -40) prevSlide();
                  setTestimonialTouchX(null);
                }}
              >
                <div className="testimonio-card" style={{ margin: "0 auto" }}>
                  <div className="testimonio-header">
                    <h3 className="testimonio-name">{current.name}</h3>
                    <p className="testimonio-role">{current.role}</p>
                  </div>
                  <p className="testimonio-quote">{current.quote}</p>
                  <div className="testimonio-capture-container">
                    <div className="testimonio-capture-wrap" onClick={() => setSelectedImage(current.img)}>
                      <img src={current.img} alt={current.alt} className="testimonio-capture-img" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedImage(current.img)}
                      className="btn-ver-captura"
                    >
                      🔍 Ver captura ampliada
                    </button>
                  </div>
                </div>

                <div style={{ fontSize: "0.82rem", color: "#64748b", fontWeight: "600", marginTop: "14px", letterSpacing: "0.5px" }}>
                  ‹ Desliza hacia los lados para ver más testimonios ›
                </div>

                {/* Controles del carrusel */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "18px", marginTop: "20px" }}>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Testimonio anterior"
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      border: "2px solid #0a1f44",
                      background: "#ffffff",
                      color: "#0a1f44",
                      fontSize: "1.4rem",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: 1
                    }}
                  >
                    ‹
                  </button>

                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    {testimoniosList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveTestimonial(idx)}
                        aria-label={`Ver testimonio ${idx + 1}`}
                        style={{
                          width: activeTestimonial === idx ? "24px" : "10px",
                          height: "10px",
                          borderRadius: "50px",
                          border: "none",
                          background: activeTestimonial === idx ? "#E91E63" : "#cbd5e1",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                          padding: 0
                        }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Siguiente testimonio"
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      border: "2px solid #0a1f44",
                      background: "#ffffff",
                      color: "#0a1f44",
                      fontSize: "1.4rem",
                      fontWeight: "700",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: 1
                    }}
                  >
                    ›
                  </button>
                </div>
              </div>
            );
          })()}

          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="cta-yellow-btn">
              QUIERO PASAR DEL MIEDO A LA ACCIÓN
            </a>
            {renderGuaranteeSeal(true)}
          </div>
        </div>
      </section>

      {/* BIO AUTHOR */}
      <section className="bio-duly">
        <div className="container container-large flex-row-bio">
          <div className="bio-img-col">
            <img src="/wp-content/uploads/2026/04/WhatsApp-Image-2025-06-03-at-17.24.13.webp" alt="Duly Hernández" />
          </div>
          <div className="bio-text-col">
            <h2 className="bio-title">¿Quién es Duly Hernández?</h2>
            <div className="bio-underline"></div>
            <div className="bio-description" style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "30px" }}>
              <p style={{ margin: 0 }}>
                Soy Duly Hernández, psicóloga y entrenadora en autocontrol mental, creadora del Método Imparable®.
              </p>
              <p style={{ margin: 0 }}>
                Mi trabajo parte de una pregunta: ¿qué está haciendo tu mente cuando sabes lo que tienes que hacer, pero sigues sin hacerlo?
              </p>
              <p style={{ margin: 0 }}>
                Combino herramientas de psicología, inteligencia emocional y entrenamiento mental para ayudarte a reconocer tus patrones automáticos y practicar respuestas nuevas, hasta que decidir y actuar deje de costarte tanto.
              </p>
              <p style={{ margin: 0 }}>
                Personas como Keila pasaron de temerle a lo que iban a enfrentar a descubrir que el escenario real no era como lo dibujaba el miedo.
              </p>
              <p style={{ margin: 0 }}>
                Entender lo que te pasa es importante. Aprender a responder diferente es lo que empieza a cambiarlo.
              </p>
              <p style={{ margin: 0, fontWeight: "700", color: "#0a1f44" }}>
                En cinco días te acompaño a dar tu primer paso.
              </p>
            </div>
            <div style={{ marginTop: "30px", padding: "35px", background: "#0a1f44", borderRadius: "12px", color: "#fcf9f8", textAlign: "left", boxShadow: "0 15px 35px rgba(10, 31, 68, 0.15)" }}>
              <p style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "15px" }}>Hoy tienes dos opciones.</p>
              <p style={{ fontSize: "1.1rem", marginBottom: "15px", fontStyle: "italic", opacity: 0.9 }}>Seguir dejando que tus patrones decidan por ti...</p>
              <p style={{ fontSize: "1.1rem", marginBottom: "20px", opacity: 0.9 }}>o comenzar el entrenamiento que puede cambiar la forma en que diriges tu vida.</p>
              <p style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "5px" }}>Bienvenido al Método Imparable®.</p>
              <p style={{ fontSize: "1.1rem", fontStyle: "italic", marginBottom: "25px", color: "#E91E63", fontWeight: "600" }}>Quien gobierna su mente, gobierna su vida.</p>
              <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="cta-yellow-exact" style={{ display: "inline-block", width: "auto", padding: "12px 25px", fontSize: "1.1rem" }}>
                🔘 QUIERO EMPEZAR MI ENTRENAMIENTO
              </a>
              {renderGuaranteeSeal(false)}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIO DESTACADO KEILA */}
      <section className="testimonio-destacado-keila" style={{ padding: "60px 20px", background: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="container" style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{
            background: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 15px 35px rgba(10, 31, 68, 0.08)",
            border: "1px solid #e2e8f0",
            padding: "40px 30px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <div 
              onClick={() => setSelectedImage("/testimonio.jpeg")}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                overflow: "hidden",
                marginBottom: "12px",
                border: "4px solid #E91E63",
                boxShadow: "0 8px 20px rgba(233, 30, 99, 0.25)",
                cursor: "pointer",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
              title="Haz clic para ver captura completa"
            >
              <img
                src="/testimonio.jpeg"
                alt="Keila, participante de la mentoría"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedImage("/testimonio.jpeg")}
              className="btn-ver-captura"
              style={{ marginBottom: "20px" }}
            >
              🔍 Ver captura ampliada
            </button>
            
            <p style={{
              fontSize: "1.25rem",
              lineHeight: "1.7",
              color: "#0a1f44",
              fontStyle: "italic",
              fontWeight: "500",
              maxWidth: "680px",
              margin: "0 auto 20px auto"
            }}>
              &ldquo;Hoy reconfirmé que es mejor hacerlo con miedo que arrepentirme por el hubiera. El escenario mental versus el real no era como lo dibujaba el miedo.&rdquo;
            </p>
            
            <p style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#E91E63",
              margin: 0
            }}>
              — Keila, participante de la mentoría
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-exacta">
        <div className="container container-medium">
          <h2 className="faq-title">PREGUNTAS FRECUENTES – DEL MIEDO A LA ACCIÓN</h2>

          <div className="faq-accordion-box">
            {[
              {
                q: "¿Cuánto tiempo debo dedicarle diariamente?",
                a: "Recomiendo invertir 60 minutos diarios durante los 5 días para aprovechar al máximo la experiencia y participar activamente."
              },
              {
                q: "¿Cómo recibiré el contenido y el acompañamiento?",
                a: "Todo se entrega de forma digital: audios y guía diaria por WhatsApp, junto con acceso a la comunidad privada."
              },
              {
                q: "¿Necesito experiencia previa en desarrollo personal?",
                a: "No. Está diseñada para cualquier persona que quiera romper bloqueos y avanzar, sin importar si es su primera vez haciendo esto."
              },
              {
                q: "¿Qué pasa si no puedo asistir a las sesiones en vivo?",
                a: "Los audios y guías diarias los recibes por WhatsApp para hacerlos a tu ritmo. El encuentro final es en vivo el viernes 29 de enero y queda grabado."
              },
              {
                q: "¿Cuándo empiezo?",
                a: "El grupo de enero inicia el lunes 25 de enero de 2027. Las inscripciones cierran el domingo 24 a las 11:59 p. m. Al inscribirte recibes por WhatsApp la bienvenida y el acceso."
              },
              {
                q: "¿Y si no tengo tiempo?",
                a: "Es una hora al día durante 5 días, desde tu celular. Si ese día no puedes, lo recuperas con la grabación y los audios."
              },
              {
                q: "¿Tiene alguna garantía?",
                a: "Sí. Tienes 21 días de garantía oficial desde tu inscripción para solicitar el reembolso del 100% de tu dinero si sientes que la mentoría no es para ti."
              }
            ].map((faq, idx) => (
              <div key={idx} className={`faq-row-item ${activeFaq === idx ? "active" : ""}`}>
                <div className="faq-question-trigger" onClick={() => toggleFaq(idx)}>
                  <div className="blue-num">{idx + 1}</div>
                  <p>{faq.q}</p>
                  <div className="plus-icon">+</div>
                </div>
                <div className="faq-answer-content">
                  <div className="faq-answer-inner">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WHOM IT IS NOT */}
      <section className="no-es-para-ti-reloaded">
        <div className="no-banner-magenta">
          <h2>🚫 Esta mentoría NO es para ti si...</h2>
        </div>
        <div className="container container-large">
          <div className="no-content-grid">
            <div className="no-img-col">
              <img src="/wp-content/uploads/2026/04/Generated-Image-April-07-2026-6_24PM.png" alt="Advertencia Mente Cerrada" className="no-photo-main" />
            </div>
            <div className="no-info-col">
              <div className="no-item-box">
                <span className="bad-icon">❌</span>
                <p><strong>Buscas una solución mágica sin hacer cambios.</strong><br />Aquí no vendemos motivación pasajera. Entrenamos tu mente para que aprendas a actuar de forma diferente.</p>
              </div>
              <div className="no-item-box">
                <span className="bad-icon">❌</span>
                <p><strong>No estás dispuesto(a) a asumir responsabilidad por tu proceso.</strong><br />Nadie puede gobernar tu mente por ti. El cambio comienza cuando decides hacerte cargo de tu vida.</p>
              </div>
              <div className="no-item-box">
                <span className="bad-icon">❌</span>
                <p><strong>Prefieres seguir esperando el momento perfecto.</strong><br />Si esperas sentirte completamente seguro para actuar, probablemente seguirás en el mismo lugar. Aquí aprenderás a avanzar incluso cuando exista miedo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RISK FREE WARRANTY */}
      <section className="garantia-zona">
        <div className="garantia-banner-yellow">
          <h2>🛡️ GARANTÍA IMPARABLE</h2>
        </div>
        <div className="container container-medium">
          <div className="shield-icon-box">
            <div className="shield-circle">🛡️</div>
          </div>
          <p className="garantia-text">
            Quiero que tomes esta mentoría con total tranquilidad.
          </p>
          <p className="garantia-text">
            Si en los primeros <strong>21 días desde tu inscripción</strong> sientes que esta experiencia no era lo que esperabas, te devolveremos el <strong>100% de tu inversión</strong>.
          </p>
          <p className="garantia-text">Sin complicaciones. Sin preguntas innecesarias.</p>
          <p className="garantia-text">
            Mi propósito no es que compres una mentoría, sino que des tu primer paso con la seguridad de que, si no es para ti, no pierdes tu dinero.
          </p>
        </div>
      </section>

      {/* FINAL AREA AND CTA */}
      <section className="final-cta-area">
        <div className="container">
          <h2 className="final-headline" style={{ textTransform: "none", marginBottom: "10px" }}>Hoy tienes dos opciones</h2>
          
          <div className="comparison-box-container">
            {/* Opción A */}
            <div className="comparison-card muted-option">
              <span className="card-badge">❌ RUTINA AUTOMÁTICA</span>
              <div style={{ marginTop: "15px" }}>
                <h4 style={{ textTransform: "none", color: "#fff", fontWeight: "bold" }}>Opción A: Seguir igual</h4>
                <p style={{ margin: "10px 0" }}>Seguir dejando que tus patrones decidan por ti en tu día a día...</p>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "15px", fontSize: "0.9rem", color: "#888", fontWeight: "600" }}>
                Permaneces en el mismo lugar de siempre.
              </div>
            </div>

            {/* Opción B */}
            <div className="comparison-card highlight-option">
              <span className="card-badge">🔥 DECISIÓN IMPARABLE</span>
              <div style={{ marginTop: "15px" }}>
                <h4 style={{ textTransform: "none", color: "#E91E63", fontWeight: "bold" }}>Opción B: Entrenar tu mente</h4>
                <p style={{ margin: "10px 0" }}>Comenzar el entrenamiento que puede cambiar de raíz la forma en que decides y diriges tu vida.</p>
              </div>
              <div style={{ borderTop: "1px solid rgba(233,30,99,0.2)", paddingTop: "15px", fontSize: "0.9rem", color: "#E91E63", fontWeight: "700" }}>
                Tomas el control consciente de tu vida.
              </div>
            </div>
          </div>

          <p style={{ fontSize: "1.3rem", fontWeight: "700", color: "#fcf9f8", margin: "30px 0 5px 0" }}>Bienvenido al Método Imparable®.</p>
          <p style={{ fontSize: "1.2rem", color: "#E91E63", fontStyle: "italic", marginBottom: "20px" }}>Quien gobierna su mente, gobierna su vida.</p>

          {renderCountdown()}

          <div className="final-button-box">
            <a href={hotmartUrl} target="_blank" rel="noopener noreferrer" className="btn-yellow-huge">
              🔘 QUIERO EMPEZAR MI ENTRENAMIENTO
            </a>
            {renderGuaranteeSeal(false)}
          </div>

          <p className="final-last-warning">Cada día que postergas, tu mente fortalece el miedo. Hoy puedes cambiarlo.</p>

          {showPrivacy && (
            <div className="privacy-notice-box">
              <div className="privacy-header">
                <span>AL ENTRAR AL CURSO</span>
                <span className="close-x" onClick={() => setShowPrivacy(false)}>×</span>
              </div>
              <p>Al continuar, aceptas nuestra Política de Privacidad y te unes al pacto de transformación que guía cada paso en Imparable Mentalidad.</p>
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX MODAL PARA CAPTURAS */}
      {selectedImage && (
        <div className="lightbox-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Cerrar"
            >
              ✕
            </button>
            <img src={selectedImage} alt="Captura ampliada" className="lightbox-img" />
          </div>
        </div>
      )}

      <footer style={{ textAlign: "center", padding: "30px", background: "#0a1f44", color: "#fcf9f8" }}>
        <p>&copy; {new Date().getFullYear()} Imparable Mentalidad. Todos los derechos reservados.</p>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href="https://wa.me/?text=Hola%20Duly%2C%20tengo%20dudas%20sobre%20la%20mentor%C3%ADa%20Del%20Miedo%20a%20la%20Acci%C3%B3n."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9998,
          backgroundColor: "#25D366",
          color: "#ffffff",
          borderRadius: "50px",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontWeight: "700",
          fontSize: "0.95rem",
          boxShadow: "0 8px 24px rgba(37, 211, 102, 0.4)",
          textDecoration: "none",
        }}
      >
        <span>💬</span>
        <span>¿Dudas? Escríbenos</span>
      </a>
    </div>
  );
}
