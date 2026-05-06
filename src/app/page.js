"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const projectsData = [
  {
    id: 1,
    title: "Pronóstico de Demanda",
    description: "Análisis y modelo de predicción de demanda (Forecast) implementado para optimizar la cadena de suministro.",
    image: "/images/forecast.png"
  },
  {
    id: 2,
    title: "App MTO Planner",
    description: "Desarrollo de aplicación para planificación de producción Make-to-Order, integrando múltiples estaciones de trabajo.",
    image: "/images/appmto.png"
  },
  {
    id: 3,
    title: "Gestión de Almacenes",
    description: "Dashboard interactivo para el control y análisis de inventario en almacenes, mejorando la visibilidad del stock.",
    image: "/images/Warehouses.png"
  }
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className={styles.main}>
      {/* Navigation / Header */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <Image src="/images/logo.png" alt="Consulting D Tree Logo" width={40} height={40} className={styles.logoImage} />
          <span className={styles.brandText}>CONSULTING D TREE</span>
        </div>
        <nav className={styles.nav}>
          <a href="#about">Inicio</a>
          <a href="#process">Procesos</a>
          <a href="#skills">Habilidades</a>
          <a href="#projects">Proyectos</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="about" className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.name}>Carlos Ostos</h1>
          <h2 className={`${styles.title} text-metallic`}>Analista de Datos & Business Intelligence</h2>
          <p className={styles.subtitle}>
            Ingeniero de Datos especializado en la construcción de arquitecturas robustas,
            automatización de procesos y visualización de datos de alto impacto.
          </p>
          <div className={styles.heroButtons}>
            <a href="#projects" className={styles.primaryBtn}>Ver Proyectos</a>
            <a href="#contact" className={styles.secondaryBtn}>Contactar</a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={`${styles.logoContainer} animate-float`}>
            <Image
              src="/images/logo.png"
              alt="Consulting D Tree Main Logo"
              width={350}
              height={350}
              className={styles.mainLogo}
            />
          </div>
        </div>
      </section>

      {/* Process Diagram Section */}
      <section id="process" className={styles.section}>
        <h3 className={styles.sectionTitle}>Flujo de Trabajo <span className="text-metallic">Típico</span></h3>
        <p className={styles.sectionDesc}>Ejemplo de arquitectura de datos y automatización desde el origen hasta el dashboard.</p>

        <div className={styles.diagramContainer}>
          <div className={`${styles.diagramNode} glass`}>
            <div className={styles.nodeIcon}>📊</div>
            <h4>Macros Excel</h4>
            <p>Captura y procesamiento inicial</p>
          </div>

          <div className={styles.diagramArrow}>→</div>

          <div className={`${styles.diagramNode} glass`}>
            <div className={styles.nodeIcon}>⚙️</div>
            <h4>SAP</h4>
            <p>Integración ERP / Extracción</p>
          </div>

          <div className={styles.diagramArrow}>→</div>

          <div className={`${styles.diagramNode} glass`}>
            <div className={styles.nodeIcon}>🗄️</div>
            <h4>Base de Datos</h4>
            <p>Almacenamiento Estructurado</p>
          </div>

          <div className={styles.diagramArrow}>→</div>

          <div className={`${styles.diagramNode} glass`}>
            <div className={styles.nodeIcon}>📈</div>
            <h4>Power BI</h4>
            <p>Dashboards & Analytics</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={styles.section}>
        <h3 className={styles.sectionTitle}>Stack <span className="text-metallic">Tecnológico</span></h3>
        <div className={styles.skillsGrid}>
          {['Python', 'Power BI', 'SQL', 'SAP', 'Excel (Macros/VBA)', 'Data Engineering', 'ETL', 'Data Visualization'].map(skill => (
            <div key={skill} className={`${styles.skillCard} glass`}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Placeholder */}
      <section id="projects" className={styles.section}>
        <h3 className={styles.sectionTitle}>Proyectos <span className="text-metallic">Destacados</span></h3>
        <p className={styles.sectionDesc}>Explora algunos de mis casos de éxito y soluciones implementadas.</p>
        <div className={styles.projectsGrid}>
          {projectsData.map(project => (
            <div key={project.id} className={`${styles.projectCard} glass`}>
              <div className={styles.projectImagePlaceholder} style={{ padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  width={400} 
                  height={200} 
                  style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.5rem' }} 
                />
              </div>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <button 
                className={styles.secondaryBtn} 
                style={{marginTop: 'auto', alignSelf: 'flex-start'}}
                onClick={() => setSelectedProject(project)}
              >
                Ver Detalles
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className={styles.footer}>
        <div style={{ marginBottom: '2rem' }}>
          <h3 className={styles.sectionTitle} style={{ fontSize: '2rem' }}>¿Listo para <span className="text-metallic">trabajar juntos</span>?</h3>
          <p>Contacta conmigo para discutir sobre datos, dashboards y automatización.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
            <a href="mailto:tu-correo@ejemplo.com" className={styles.secondaryBtn}>ConsultingDtree@gmail.com</a>
            <a href="tel:+1234567890" className={styles.secondaryBtn}>3344433642</a>
          </div>
        </div>
        <p>© 2026 Carlos Ostos. Consulting D Tree.</p>
      </footer>

      {/* Modal para proyectos */}
      {selectedProject && (
        <div className={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div className={`${styles.modalContent} glass`} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedProject(null)}>✕</button>
            <div className={styles.modalImageContainer}>
              <Image 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                width={1200} 
                height={800} 
                style={{ width: '100%', maxHeight: '55vh', objectFit: 'contain', borderRadius: '8px' }} 
              />
            </div>
            <div className={styles.modalInfo}>
              <h3 style={{fontFamily: 'var(--font-orbitron)', fontSize: '2.5rem', marginBottom: '1rem', color: '#c0c5ce'}}>{selectedProject.title}</h3>
              <p style={{fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6'}}>{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
