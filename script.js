<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Emmanuel Alexander | Desarrollador Frontend Elite</title>
    <meta name="description" content="Portafolio de Emmanuel Alexander, Desarrollador Frontend con más de 7 años de experiencia en la creación de interfaces de usuario robustas y escalables con React, HTML5, CSS3 y JavaScript.">
    <meta name="keywords" content="Frontend Developer, Emmanuel Alexander, React.js, HTML5, CSS3, JavaScript ES6+, Web Development, Portfolio, Responsive Design, UI/UX">
    <meta name="author" content="Emmanuel Alexander">
    <link rel="icon" type="image/svg+xml" href="https://www.svgrepo.com/show/303258/frontend.svg">
    
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="style.css">
</head>
<body data-bs-spy="scroll" data-bs-target="#mainNavbar" data-bs-offset="100">

    <nav id="mainNavbar" class="navbar navbar-expand-lg fixed-top py-3">
        <div class="container">
            <a class="navbar-brand fw-bold" href="#home">Emmanuel Alexander <span class="text-primary">/ Frontend Dev</span></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="#home">Inicio</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#about">Sobre Mí</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#projects">Proyectos</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#experience">Experiencia</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#contact">Contacto</a>
                    </li>
                    <li class="nav-item ms-lg-3">
                        <button id="darkModeToggle" class="btn btn-outline-light btn-sm mt-2 mt-lg-0" aria-label="Alternar modo oscuro">
                            <i class="fas fa-moon"></i>
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <section id="home" class="hero-section d-flex align-items-center vh-100 text-white text-center">
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <img src="https://cdn3.iconfinder.com/data/icons/data-science-set-01-2/65/20-512.png" class="img-fluid rounded-circle mb-4 profile-img" alt="Foto de perfil de Emmanuel Alexander">
                    <h1 class="display-3 fw-bolder mb-3 animate__animated animate__fadeInUp">Emmanuel Alexander</h1>
                    <p class="lead text-shadow-sm animate__animated animate__fadeInUp animate__delay-1s">
                        Desarrollador Frontend <span class="text-primary">Innovador</span> & Experto en UI/UX 🚀
                    </p>
                    <div class="mt-4 animate__animated animate__fadeInUp animate__delay-2s">
                        <a href="#projects" class="btn btn-primary btn-lg me-2">Ver Proyectos</a>
                        <a href="#contact" class="btn btn-outline-light btn-lg">Contacto</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="about" class="py-5">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-10 text-center">
                    <h2 class="display-4 fw-bold mb-4"><i class="fas fa-user-tie text-primary me-2"></i>Sobre Mí</h2>
                    <p class="lead mb-5">
                        Con más de <span class="fw-bold text-primary">7 años de experiencia</span> en la industria tecnológica, soy Emmanuel Alexander, un apasionado desarrollador frontend especializado en crear interfaces de usuario atractivas, responsivas y de alto rendimiento. Mi enfoque principal radica en transformar ideas complejas en experiencias digitales fluidas e intuitivas. Mi dominio se extiende desde la conceptualización hasta la implementación, garantizando un código limpio y optimizado. 📸
                    </p>
                </div>
            </div>
            <div class="row text-center mt-4">
                <div class="col-md-4 mb-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white skill-card">
                        <i class="fas fa-laptop-code fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold">Desarrollo Web Moderno</h5>
                        <p class="text-muted">Creación de aplicaciones web con las últimas tecnologías y mejores prácticas del sector.</p>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white skill-card">
                        <i class="fas fa-users-cog fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold">Colaboración Efectiva</h5>
                        <p class="text-muted">Trabajo en equipo con diseñadores UX/UI y desarrolladores backend para lograr objetivos comunes.</p>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="p-4 border rounded shadow-sm h-100 bg-white skill-card">
                        <i class="fas fa-bullseye fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold">Orientado a Resultados</h5>
                        <p class="text-muted">Comprometido con la entrega de soluciones funcionales, escalables y orientadas al usuario final.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="projects" class="py-5 bg-light-gray">
        <div class="container">
            <h2 class="display-4 fw-bold text-center mb-5"><i class="fas fa-project-diagram text-primary me-2"></i>Proyectos Destacados</h2>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                <div class="col">
                    <div class="card project-card h-100 shadow-sm border-0 rounded-lg overflow-hidden">
                        <img src="https://www.tucanit.com/wp-content/uploads/2021/10/almadraba.jpg" class="card-img-top" alt="Captura de pantalla de un proyecto de E-commerce moderno">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fw-bold text-primary">Plataforma de E-commerce Avanzada</h5>
                            <p class="card-text text-muted">Desarrollo de una tienda online responsiva con carrito de compras dinámico, filtros de productos y autenticación de usuarios. Construido con React y un diseño de UI personalizado.</p>
                            <div class="mt-auto">
                                <span class="badge bg-secondary me-2">React</span>
                                <span class="badge bg-secondary me-2">Redux</span>
                                <span class="badge bg-secondary">Node.js (API)</span>
                                <a href="#" class="btn btn-primary btn-sm mt-3 stretched-link" target="_blank" rel="noopener noreferrer">Ver Proyecto <i class="fas fa-external-link-alt ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col">
                    <div class="card project-card h-100 shadow-sm border-0 rounded-lg overflow-hidden">
                        <img src="https://www.tucanit.com/wp-content/uploads/2021/10/oficina.jpg" class="card-img-top" alt="Captura de pantalla de un Dashboard de Administración">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fw-bold text-primary">Dashboard de Gestión Empresarial</h5>
                            <p class="card-text text-muted">Implementación de un panel de administración intuitivo para seguimiento de métricas, gestión de usuarios y visualización de datos en tiempo real. Interfaz optimizada para productividad.</p>
                            <div class="mt-auto">
                                <span class="badge bg-secondary me-2">Vue.js</span>
                                <span class="badge bg-secondary me-2">Chart.js</span>
                                <span class="badge bg-secondary">REST API</span>
                                <a href="#" class="btn btn-primary btn-sm mt-3 stretched-link" target="_blank" rel="noopener noreferrer">Ver Proyecto <i class="fas fa-external-link-alt ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col">
                    <div class="card project-card h-100 shadow-sm border-0 rounded-lg overflow-hidden">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMIjzhc7m8zFXXhW09E_ZnBNVNRCAwdKZHAQ&s" class="card-img-top" alt="Captura de pantalla de una aplicación móvil híbrida">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fw-bold text-primary">Aplicación Móvil Híbrida (UI)</h5>
                            <p class="card-text text-muted">Diseño y desarrollo de la interfaz de usuario para una aplicación móvil multiplataforma, enfocada en la experiencia de usuario y la navegación fluida. Prototipo funcional.</p>
                            <div class="mt-auto">
                                <span class="badge bg-secondary me-2">React Native</span>
                                <span class="badge bg-secondary me-2">Expo</span>
                                <span class="badge bg-secondary">Firebase</span>
                                <a href="#" class="btn btn-primary btn-sm mt-3 stretched-link" target="_blank" rel="noopener noreferrer">Ver Proyecto <i class="fas fa-external-link-alt ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="experience" class="py-5">
        <div class="container">
            <h2 class="display-4 fw-bold text-center mb-5"><i class="fas fa-briefcase text-primary me-2"></i>Experiencia Profesional</h2>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                <div class="col">
                    <div class="card experience-card h-100 shadow-sm border-primary border-2 rounded-lg p-4 text-center">
                        <i class="fas fa-building fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold mb-2">Senior Frontend Developer</h5>
                        <p class="text-muted mb-1">TechCorp Innovations</p>
                        <p class="small text-muted mb-3">Enero 2021 – Actualidad</p>
                        <ul class="list-unstyled text-start small mb-0">
                            <li><i class="fas fa-check-circle text-success me-2"></i>Liderazgo en el desarrollo de la arquitectura frontend para plataformas SaaS a gran escala.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Optimización del rendimiento de aplicaciones, reduciendo tiempos de carga en un 30%.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Mentoría de equipos junior y mid-level, fomentando las mejores prácticas de código.</li>
                        </ul>
                    </div>
                </div>
                <div class="col">
                    <div class="card experience-card h-100 shadow-sm border-primary border-2 rounded-lg p-4 text-center">
                        <i class="fas fa-code-branch fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold mb-2">Frontend Developer</h5>
                        <p class="text-muted mb-1">Innovate Solutions</p>
                        <p class="small text-muted mb-3">Febrero 2018 – Diciembre 2020</p>
                        <ul class="list-unstyled text-start small mb-0">
                            <li><i class="fas fa-check-circle text-success me-2"></i>Desarrollo e implementación de componentes UI reutilizables con React.js.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Colaboración estrecha con equipos de diseño para asegurar la fidelidad visual.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Integración de APIs RESTful para funcionalidad dinámica.</li>
                        </ul>
                    </div>
                </div>
                <div class="col">
                    <div class="card experience-card h-100 shadow-sm border-primary border-2 rounded-lg p-4 text-center">
                        <i class="fas fa-graduation-cap fa-4x text-primary mb-3"></i>
                        <h5 class="fw-bold mb-2">Junior Web Developer</h5>
                        <p class="text-muted mb-1">Creative Spark Agency</p>
                        <p class="small text-muted mb-3">Agosto 2016 – Enero 2018</p>
                        <ul class="list-unstyled text-start small mb-0">
                            <li><i class="fas fa-check-circle text-success me-2"></i>Maquetación de sitios web responsivos utilizando HTML5, CSS3 y Bootstrap.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Asistencia en la optimización SEO y pruebas de compatibilidad en navegadores.</li>
                            <li><i class="fas fa-check-circle text-success me-2"></i>Aprendizaje y aplicación de JavaScript vanilla para interacciones básicas.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="contact" class="py-5 bg-light-gray">
        <div class="container">
            <h2 class="display-4 fw-bold text-center mb-5"><i class="fas fa-envelope-open-text text-primary me-2"></i>Contáctame</h2>
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="card p-4 shadow-lg rounded-lg border-0">
                        <div class="card-body">
                            <form id="contactForm">
                                <div class="mb-3">
                                    <label for="name" class="form-label visually-hidden">Tu Nombre</label>
                                    <input type="text" class="form-control form-control-lg" id="name" placeholder="Tu Nombre Completo" required aria-label="Campo para ingresar tu nombre completo">
                                </div>
                                <div class="mb-3">
                                    <label for="email" class="form-label visually-hidden">Tu Correo Electrónico</label>
                                    <input type="email" class="form-control form-control-lg" id="email" placeholder="Correo Electrónico" required aria-label="Campo para ingresar tu correo electrónico">
                                </div>
                                <div class="mb-4">
                                    <label for="message" class="form-label visually-hidden">Tu Mensaje</label>
                                    <textarea class="form-control form-control-lg" id="message" rows="6" placeholder="Escribe tu mensaje aquí..." required aria-label="Campo para escribir tu mensaje"></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary btn-lg w-100">Enviar Mensaje <i class="fas fa-paper-plane ms-2"></i></button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row mt-5">
                <div class="col-12 text-center">
                    <h5 class="fw-bold mb-4">Conéctate en Redes</h5>
                    <div class="social-icons">
                        <a href="https://www.linkedin.com/in/emmanuelalexander" target="_blank" rel="noopener noreferrer" class="social-icon-link me-4" aria-label="Perfil de LinkedIn de Emmanuel Alexander">
                            <i class="fab fa-linkedin fa-3x text-primary"></i>
                        </a>
                        <a href="https://github.com/emmanuelalexander" target="_blank" rel="noopener noreferrer" class="social-icon-link me-4" aria-label="Perfil de GitHub de Emmanuel Alexander">
                            <i class="fab fa-github fa-3x text-dark"></i>
                        </a>
                        <a href="https://twitter.com/emmanuelalex" target="_blank" rel="noopener noreferrer" class="social-icon-link me-4" aria-label="Perfil de Twitter de Emmanuel Alexander">
                            <i class="fab fa-twitter fa-3x text-info"></i>
                        </a>
                        <a href="https://www.instagram.com/emmanuelalex" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="Perfil de Instagram de Emmanuel Alexander">
                            <i class="fab fa-instagram fa-3x text-danger"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-dark text-white py-4">
        <div class="container text-center">
            <p class="mb-0">&copy; 2025 Emmanuel Alexander. Hecho con <i class="fas fa-heart text-danger mx-1"></i> y pasión por el código.</p>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    <script src="script.js"></script>
</body>
</html>