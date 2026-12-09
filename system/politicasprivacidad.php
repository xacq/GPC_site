<?php
$legalPage = $legalPage ?? 'privacy';
$isEnglish = strtolower((string) ($_GET['lang'] ?? 'es')) === 'en';

$privacyCopy = [
    'es' => [
        'title' => 'Política de Privacidad',
        'badge' => 'Protección de datos personales',
        'intro' => 'En Green PC tratamos los datos personales con criterios de confidencialidad, uso legítimo y acceso restringido. Esta política explica qué información puede recopilar el sistema, para qué se utiliza, cómo se protege y qué derechos tiene cada usuario conforme a la normativa aplicable en Ecuador, incluida la Ley Orgánica de Protección de Datos Personales (LOPDP).',
        'highlights' => [['Última actualización', '9 de diciembre de 2026'], ['Ámbito', 'Usuarios de los sitios y sistemas de Green PC'], ['Canal de contacto', 'info@greenpc.dev']],
        'sections' => [
            ['Datos que podemos recopilar', 'La información tratada depende del uso del sitio, del sistema y de los formularios completados por cada usuario.', ['Nombres y apellidos.', 'Correo electrónico.', 'Número de identificación cuando sea necesario.', 'Credenciales protegidas para el acceso al sistema.', 'Datos técnicos básicos de acceso, sesión y seguridad.']],
            ['Finalidad del tratamiento', 'Los datos se utilizan para operar los servicios, administrar cuentas, validar accesos, atender solicitudes y cumplir obligaciones legales o contractuales.', ['Crear y administrar cuentas de usuario.', 'Permitir el acceso seguro a servicios autorizados.', 'Validar identidad, credenciales y permisos.', 'Atender solicitudes de soporte o administrativas.', 'Prevenir fraude, abuso e incidentes de seguridad.']],
            ['Seguridad de la información', 'Aplicamos medidas técnicas y organizativas razonables para proteger la información frente a accesos no autorizados, alteraciones, pérdida o divulgación indebida.', ['Acceso restringido a personal autorizado.', 'Contraseñas protegidas mediante funciones hash seguras.', 'Controles de autenticación, sesiones y cuentas.', 'Revisión periódica de procesos y medidas de protección.']],
            ['Conservación de los datos', 'Conservamos los datos durante el tiempo necesario para cumplir la finalidad para la cual fueron recopilados y atender obligaciones legales, contractuales o de auditoría. Cuando dejan de ser necesarios, se eliminan, anonimizan o bloquean según corresponda.', []],
            ['Derechos del titular', 'El titular puede solicitar el ejercicio de los derechos reconocidos por la LOPDP. Las solicitudes pueden enviarse a info@greenpc.dev.', ['Acceso a sus datos personales.', 'Rectificación o actualización.', 'Eliminación cuando sea legalmente procedente.', 'Oposición o limitación del tratamiento.', 'Portabilidad cuando resulte aplicable.']],
            ['Actualizaciones de esta política', 'Esta política puede modificarse para reflejar cambios operativos, legales o técnicos. La versión vigente será la publicada en esta página con su fecha de actualización.', []],
        ],
        'summaryTitle' => 'Resumen rápido',
        'summary' => ['Los datos se usan para prestar servicios, autenticar usuarios y atender solicitudes.', 'Las contraseñas no se almacenan en texto plano.', 'El titular puede solicitar acceso, rectificación o eliminación cuando corresponda.'],
        'contactTitle' => 'Contacto',
        'contactText' => 'Para consultas sobre privacidad o ejercicio de derechos:',
        'languageLabel' => 'English',
        'languageCode' => 'en',
    ],
    'en' => [
        'title' => 'Privacy Policy',
        'badge' => 'Personal data protection',
        'intro' => 'At Green PC, we handle personal data under principles of confidentiality, lawful use and restricted access. This policy explains what information our website and systems may collect, why it is used, how it is protected and the rights available under applicable Ecuadorian law, including the Organic Law on Personal Data Protection (LOPDP).',
        'highlights' => [['Last updated', 'December 9, 2026'], ['Scope', 'Users of Green PC websites and systems'], ['Contact channel', 'info@greenpc.dev']],
        'sections' => [
            ['Data we may collect', 'The information processed depends on how the website, system and forms are used.', ['First and last name.', 'Email address.', 'Identification number when required.', 'Protected credentials for system access.', 'Basic technical access, session and security data.']],
            ['Purposes of processing', 'We use data to operate our services, administer accounts, validate access, respond to requests and meet legal or contractual obligations.', ['Create and administer user accounts.', 'Provide secure access to authorized services.', 'Validate identity, credentials and permissions.', 'Handle support or administrative requests.', 'Prevent fraud, abuse and security incidents.']],
            ['Information security', 'We apply reasonable technical and organizational measures to protect information from unauthorized access, alteration, loss or improper disclosure.', ['Restricted access for authorized personnel.', 'Passwords protected using secure hashing functions.', 'Authentication, session and account controls.', 'Periodic review of processes and safeguards.']],
            ['Data retention', 'We retain data for as long as needed to fulfill the purpose for which it was collected and to meet legal, contractual or audit obligations. When no longer required, it is deleted, anonymized or blocked as appropriate.', []],
            ['Your data protection rights', 'You may request the rights recognized by the LOPDP. Requests can be sent to info@greenpc.dev.', ['Access to your personal data.', 'Correction or update.', 'Deletion when legally applicable.', 'Objection to or restriction of processing.', 'Data portability when applicable.']],
            ['Updates to this policy', 'We may update this policy to reflect operational, legal or technical changes. The current version will always be published on this page with its update date.', []],
        ],
        'summaryTitle' => 'Quick summary',
        'summary' => ['Data is used to provide services, authenticate users and respond to requests.', 'Passwords are not stored as plain text.', 'You may request access, correction or deletion where applicable.'],
        'contactTitle' => 'Contact',
        'contactText' => 'For privacy questions or data-rights requests:',
        'languageLabel' => 'Español',
        'languageCode' => 'es',
    ],
];

$termsCopy = [
    'es' => [
        'title' => 'Términos y Condiciones',
        'badge' => 'Condiciones de uso',
        'intro' => 'Estos términos regulan el acceso y uso de los sitios, demostraciones, formularios y sistemas publicados por Green PC. Al utilizar estos servicios, aceptas estas condiciones y te comprometes a emplearlos de forma lícita, responsable y segura.',
        'highlights' => [['Última actualización', '9 de diciembre de 2026'], ['Aplicación', 'Sitios y servicios digitales de Green PC'], ['Canal de contacto', 'info@greenpc.dev']],
        'sections' => [
            ['Aceptación de los términos', 'El acceso o uso de los servicios implica la aceptación de estos términos. Si no estás de acuerdo, debes abstenerte de utilizar las funciones que requieran su aceptación.', []],
            ['Uso permitido', 'Los servicios deben utilizarse únicamente para fines legítimos y de acuerdo con la legislación aplicable.', ['No vulnerar sistemas, cuentas o controles de seguridad.', 'No introducir código malicioso ni realizar pruebas sin autorización.', 'No utilizar los servicios para fraude, abuso o actividades ilícitas.', 'Proporcionar información veraz cuando un formulario la requiera.']],
            ['Cuentas y credenciales', 'Cuando un servicio requiera una cuenta, cada usuario es responsable de mantener sus credenciales confidenciales y de informar cualquier uso no autorizado. Green PC puede suspender accesos que representen un riesgo de seguridad.', []],
            ['Propiedad intelectual', 'Los diseños, textos, marcas, código, demostraciones y demás materiales pertenecen a Green PC o a sus respectivos titulares. Su disponibilidad en el sitio no concede licencias de reproducción, distribución o explotación salvo autorización expresa.', []],
            ['Disponibilidad y enlaces externos', 'Trabajamos para mantener los servicios disponibles y seguros, pero no garantizamos operación ininterrumpida. Los enlaces a servicios de terceros se ofrecen como referencia y se rigen por sus propias condiciones y políticas.', []],
            ['Responsabilidad y cambios', 'En la medida permitida por la ley, Green PC no responde por daños derivados del uso indebido, interrupciones ajenas a su control o decisiones tomadas únicamente con base en contenido demostrativo. Estos términos pueden actualizarse y la versión vigente será la publicada en esta página.', []],
        ],
        'summaryTitle' => 'Resumen rápido',
        'summary' => ['Utiliza los servicios de forma lícita y responsable.', 'Protege tus credenciales y reporta accesos no autorizados.', 'El contenido y el software conservan sus derechos de propiedad intelectual.'],
        'contactTitle' => 'Contacto',
        'contactText' => 'Para consultas sobre estos términos:',
        'languageLabel' => 'English',
        'languageCode' => 'en',
    ],
    'en' => [
        'title' => 'Terms and Conditions',
        'badge' => 'Terms of use',
        'intro' => 'These terms govern access to and use of the websites, demonstrations, forms and systems published by Green PC. By using these services, you accept these conditions and agree to use them lawfully, responsibly and securely.',
        'highlights' => [['Last updated', 'December 9, 2026'], ['Applies to', 'Green PC websites and digital services'], ['Contact channel', 'info@greenpc.dev']],
        'sections' => [
            ['Acceptance of these terms', 'Accessing or using the services means that you accept these terms. If you do not agree, you should not use features that require acceptance.', []],
            ['Permitted use', 'The services may only be used for legitimate purposes and in accordance with applicable law.', ['Do not compromise systems, accounts or security controls.', 'Do not introduce malicious code or perform tests without authorization.', 'Do not use the services for fraud, abuse or unlawful activity.', 'Provide accurate information when a form requires it.']],
            ['Accounts and credentials', 'When a service requires an account, each user is responsible for keeping credentials confidential and reporting unauthorized use. Green PC may suspend access that creates a security risk.', []],
            ['Intellectual property', 'Designs, text, trademarks, code, demonstrations and other materials belong to Green PC or their respective owners. Availability on the website does not grant a license to reproduce, distribute or exploit them without express authorization.', []],
            ['Availability and external links', 'We work to keep services available and secure, but we do not guarantee uninterrupted operation. Links to third-party services are provided for reference and are governed by their own terms and policies.', []],
            ['Liability and changes', 'To the extent permitted by law, Green PC is not liable for harm resulting from misuse, interruptions beyond its control or decisions based solely on demonstration content. We may update these terms, and the current version will be the one published on this page.', []],
        ],
        'summaryTitle' => 'Quick summary',
        'summary' => ['Use the services lawfully and responsibly.', 'Protect your credentials and report unauthorized access.', 'Content and software remain protected by intellectual-property rights.'],
        'contactTitle' => 'Contact',
        'contactText' => 'For questions about these terms:',
        'languageLabel' => 'Español',
        'languageCode' => 'es',
    ],
];

$helpCopy = [
    'es' => [
        'title' => 'Ayuda del sitio',
        'badge' => 'Guía de navegación y soporte',
        'intro' => 'Encuentra rápidamente las principales áreas de Green PC, conoce cómo usar los ejemplos funcionales y descubre el canal adecuado para solicitar soporte o conversar sobre un proyecto.',
        'highlights' => [['Disponibilidad', 'Acceso público las 24 horas'], ['Idiomas', 'Español e inglés'], ['Soporte', 'info@greenpc.dev']],
        'sections' => [
            ['Navegar por el sitio', 'La portada organiza la información en capacidades, trabajos seleccionados, modelos de colaboración y contacto. El menú principal permite llegar directamente a cada sección.', ['Usa “Capacidades” para conocer Desarrollo, IA y Ciberseguridad.', 'Revisa “Trabajo seleccionado” para explorar implementaciones recientes.', 'Consulta “Ejemplos” para abrir demostraciones funcionales.']],
            ['Ejemplos funcionales', 'La página de ejemplos contiene proyectos demostrativos y casos implementados. Algunos enlaces abren sitios externos en una nueva pestaña; puedes regresar a Green PC sin perder tu posición.', []],
            ['Cambio de idioma', 'Las páginas principales, legales y de ayuda ofrecen versiones en español e inglés. Utiliza el selector de idioma disponible en la navegación o en la parte superior de esta página.', []],
            ['Problemas de acceso', 'Si una página no carga correctamente, actualiza el navegador, verifica tu conexión y vuelve a intentarlo. Para formularios o áreas privadas, confirma que los datos ingresados sean correctos.', ['No compartas contraseñas ni códigos de acceso.', 'Comprueba que la dirección pertenezca al dominio esperado.', 'Reporta mensajes de error indicando la página y el paso realizado.']],
            ['Privacidad y condiciones', 'Antes de enviar información puedes consultar la Política de Privacidad y los Términos y Condiciones mediante los enlaces permanentes del pie de página.', []],
            ['Contacto y soporte', 'Para asistencia técnica, consultas sobre el sitio o conversaciones sobre un proyecto, escribe a info@greenpc.dev o utiliza el canal de WhatsApp disponible en el pie de página.', []],
        ],
        'summaryTitle' => 'Accesos rápidos',
        'summary' => ['Los ejemplos funcionales se encuentran en el menú “Ejemplos”.', 'Las páginas legales están disponibles en el pie de página.', 'Para soporte, incluye la URL y una breve descripción del problema.'],
        'contactTitle' => '¿Necesitas ayuda?',
        'contactText' => 'Escríbenos con el detalle de tu consulta:',
        'languageLabel' => 'English',
        'languageCode' => 'en',
    ],
    'en' => [
        'title' => 'Site Help',
        'badge' => 'Navigation and support guide',
        'intro' => 'Quickly find the main areas of Green PC, learn how to use the functional examples and choose the right channel for support or a project conversation.',
        'highlights' => [['Availability', 'Public access 24 hours a day'], ['Languages', 'English and Spanish'], ['Support', 'info@greenpc.dev']],
        'sections' => [
            ['Navigate the website', 'The homepage organizes information into capabilities, selected work, collaboration models and contact details. The main menu links directly to each section.', ['Use “Capabilities” to explore Software, AI and Cybersecurity.', 'Review “Selected work” to see recent implementations.', 'Open “Examples” to use functional demonstrations.']],
            ['Functional examples', 'The examples page contains demonstration projects and implemented cases. Some links open external websites in a new tab, so you can return to Green PC without losing your place.', []],
            ['Change language', 'The main, legal and help pages are available in English and Spanish. Use the language selector in the navigation or at the top of this page.', []],
            ['Access problems', 'If a page does not load correctly, refresh the browser, check your connection and try again. For forms or private areas, confirm that the entered information is correct.', ['Never share passwords or access codes.', 'Confirm that the address belongs to the expected domain.', 'When reporting an error, include the page and the step you performed.']],
            ['Privacy and terms', 'Before submitting information, you can review the Privacy Policy and Terms and Conditions using the permanent links in the footer.', []],
            ['Contact and support', 'For technical assistance, website questions or project conversations, email info@greenpc.dev or use the WhatsApp channel in the footer.', []],
        ],
        'summaryTitle' => 'Quick links',
        'summary' => ['Functional examples are available from the “Examples” menu.', 'Legal pages are permanently available in the footer.', 'For support, include the URL and a short description of the problem.'],
        'contactTitle' => 'Need help?',
        'contactText' => 'Send us the details of your question:',
        'languageLabel' => 'Español',
        'languageCode' => 'es',
    ],
];

$copySources = ['privacy' => $privacyCopy, 'terms' => $termsCopy, 'help' => $helpCopy];
$copySource = $copySources[$legalPage] ?? $privacyCopy;
$copy = $copySource[$isEnglish ? 'en' : 'es'];
$title = $copy['title'];
include './includes/head.php';
?>

<style>
    :root {
        --privacy-primary: #62e6cd;
        --privacy-blue: #73bfff;
        --privacy-primary-soft: rgba(98, 230, 205, 0.12);
        --privacy-surface: rgba(7, 32, 48, 0.74);
        --privacy-surface-strong: rgba(5, 27, 42, 0.92);
        --privacy-border: rgba(115, 191, 255, 0.19);
        --privacy-text: #edf9ff;
        --privacy-muted: #abc6d2;
    }

    html {
        background: #061d2d;
    }

    body {
        min-height: 100vh;
        background:
            radial-gradient(circle at 10% 12%, rgba(27, 177, 153, 0.18), transparent 30rem),
            radial-gradient(circle at 88% 30%, rgba(36, 127, 197, 0.16), transparent 34rem),
            radial-gradient(circle at 50% 88%, rgba(30, 157, 164, 0.12), transparent 32rem),
            linear-gradient(145deg, #061d2d 0%, #0a2a3c 46%, #08343a 100%);
        color: var(--privacy-text);
        font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        position: relative;
        overflow-x: hidden;
    }

    body::before {
        content: "";
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        opacity: 0.48;
        background-image:
            radial-gradient(circle, rgba(98, 230, 205, 0.7) 1px, transparent 1.4px),
            radial-gradient(circle, rgba(115, 191, 255, 0.5) 1px, transparent 1.4px);
        background-position: 0 0, 19px 19px;
        background-size: 38px 38px;
        mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.72) 70%, transparent 100%);
    }

    .privacy-page {
        padding: clamp(32px, 6vw, 82px) 0 96px;
    }

    .privacy-hero,
    .privacy-card,
    .privacy-sidebar {
        background: linear-gradient(145deg, rgba(11, 48, 67, 0.86), rgba(5, 29, 45, 0.74));
        border: 1px solid var(--privacy-border);
        border-radius: 28px;
        box-shadow: 0 24px 70px rgba(0, 10, 20, 0.28), inset 0 1px rgba(255, 255, 255, 0.035);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
    }

    .privacy-hero {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        padding: clamp(32px, 6vw, 72px);
        margin-bottom: 30px;
    }

    .privacy-language {
        position: absolute;
        top: clamp(20px, 3vw, 34px);
        right: clamp(20px, 3vw, 38px);
        z-index: 2;
        padding: 9px 15px;
        border: 1px solid rgba(115, 191, 255, 0.3);
        border-radius: 999px;
        color: var(--privacy-text);
        background: rgba(4, 27, 41, 0.68);
        font-size: 0.82rem;
        font-weight: 700;
        text-decoration: none;
        transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
    }

    .privacy-language:hover {
        transform: translateY(-2px);
        border-color: var(--privacy-primary);
        color: #041d28;
        background: var(--privacy-primary);
    }

    .privacy-hero::before {
        content: "";
        position: absolute;
        width: min(40vw, 420px);
        aspect-ratio: 1;
        right: -9%;
        top: -35%;
        z-index: -1;
        border: 1px solid rgba(98, 230, 205, 0.22);
        border-radius: 50%;
        box-shadow:
            0 0 0 38px rgba(115, 191, 255, 0.035),
            0 0 0 84px rgba(98, 230, 205, 0.025);
        animation: privacy-orbit 9s ease-in-out infinite;
    }

    .privacy-hero::after {
        content: "01";
        position: absolute;
        right: clamp(24px, 5vw, 64px);
        bottom: 18px;
        z-index: -1;
        color: rgba(237, 249, 255, 0.035);
        font-size: clamp(6rem, 15vw, 13rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.08em;
    }

    .privacy-badge {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 14px;
        margin-bottom: 18px;
        border-radius: 999px;
        border: 1px solid rgba(98, 230, 205, 0.22);
        background: var(--privacy-primary-soft);
        color: var(--privacy-primary);
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
    }

    .privacy-hero h1 {
        max-width: 800px;
        font-size: clamp(2.6rem, 6vw, 5rem);
        line-height: 0.98;
        letter-spacing: -0.055em;
        margin-bottom: 14px;
        color: var(--privacy-text);
    }

    .privacy-hero p {
        max-width: 890px;
        color: var(--privacy-muted);
        font-size: clamp(1rem, 1.8vw, 1.16rem);
        line-height: 1.8;
        margin-bottom: 0;
    }

    .privacy-layout {
        display: grid;
        grid-template-columns: minmax(0, 1.75fr) minmax(280px, 0.95fr);
        gap: 24px;
        align-items: start;
    }

    .privacy-card {
        position: relative;
        padding: clamp(26px, 4vw, 38px);
        transition: transform 260ms ease, border-color 260ms ease, background 260ms ease;
    }

    .privacy-card + .privacy-card {
        margin-top: 20px;
    }

    .privacy-card:hover {
        transform: translateY(-3px);
        border-color: rgba(98, 230, 205, 0.38);
        background: linear-gradient(145deg, rgba(12, 55, 72, 0.92), rgba(6, 32, 48, 0.82));
    }

    .privacy-section-number {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border: 1px solid rgba(98, 230, 205, 0.26);
        border-radius: 50%;
        background: var(--privacy-primary-soft);
        color: var(--privacy-primary);
        font-weight: 700;
        margin-bottom: 16px;
    }

    .privacy-card h2 {
        font-size: 1.45rem;
        margin-bottom: 12px;
        color: var(--privacy-text);
    }

    .privacy-card p,
    .privacy-card li {
        color: var(--privacy-muted);
        line-height: 1.8;
    }

    .privacy-card ul {
        padding-left: 1.1rem;
        margin-bottom: 0;
    }

    .privacy-highlight-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 14px;
        margin-top: 24px;
    }

    .privacy-highlight {
        padding: 18px;
        border-radius: 18px;
        background: rgba(3, 25, 39, 0.46);
        border: 1px solid rgba(115, 191, 255, 0.14);
    }

    .privacy-highlight strong {
        display: block;
        margin-bottom: 8px;
        color: var(--privacy-text);
    }

    .privacy-highlight span,
    .privacy-page .text-secondary {
        color: var(--privacy-muted) !important;
    }

    .privacy-sidebar {
        padding: 28px;
        position: sticky;
        top: 28px;
    }

    .privacy-sidebar h3 {
        font-size: 1.15rem;
        margin-bottom: 16px;
        color: var(--privacy-text);
    }

    .privacy-sidebar ul {
        list-style: none;
        padding: 0;
        margin: 0 0 24px;
    }

    .privacy-sidebar li {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        color: var(--privacy-muted);
        line-height: 1.7;
    }

    .privacy-sidebar li + li {
        margin-top: 14px;
    }

    .privacy-sidebar li svg {
        flex-shrink: 0;
        color: var(--privacy-primary);
        margin-top: 4px;
    }

    .privacy-contact-box {
        padding: 18px;
        border-radius: 18px;
        background: linear-gradient(135deg, rgba(98, 230, 205, 0.09), rgba(115, 191, 255, 0.07));
        border: 1px solid rgba(98, 230, 205, 0.18);
    }

    .privacy-contact-box a {
        color: var(--privacy-primary);
        font-weight: 600;
        text-decoration: none;
    }

    .privacy-contact-box a:hover {
        color: #b5fff2;
        text-decoration: underline;
    }

    .privacy-page .link-primario {
        color: var(--privacy-primary);
        font-weight: 650;
    }

    .fab-back {
        background: linear-gradient(135deg, #139b86 0%, #176b99 100%) !important;
        box-shadow: 0 8px 30px rgba(7, 19, 31, 0.45) !important;
    }

    @keyframes privacy-orbit {
        0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
        50% { transform: translate3d(-18px, 14px, 0) scale(1.06); }
    }

    @media (max-width: 991.98px) {
        .privacy-layout {
            grid-template-columns: 1fr;
        }

        .privacy-sidebar {
            position: static;
        }
    }

    @media (max-width: 575.98px) {
        .privacy-page {
            padding-top: 28px;
        }

        .privacy-hero,
        .privacy-card,
        .privacy-sidebar {
            border-radius: 20px;
            padding: 24px;
        }

        .privacy-hero::before {
            width: 260px;
            right: -38%;
        }

        .privacy-highlight-grid {
            grid-template-columns: 1fr;
        }

        .privacy-language {
            position: relative;
            inset: auto;
            display: table;
            margin: 0 0 18px auto;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .privacy-hero::before {
            animation: none;
        }

        .privacy-card {
            transition: none;
        }

        .privacy-language {
            transition: none;
        }
    }
</style>


<main class="privacy-page" lang="<?= $isEnglish ? 'en' : 'es'; ?>">
    <div class="container">
        <section class="privacy-hero">
            <a class="privacy-language" href="?lang=<?= $copy['languageCode']; ?>" aria-label="<?= htmlspecialchars($copy['languageLabel'], ENT_QUOTES, 'UTF-8'); ?>">
                <?= htmlspecialchars($copy['languageLabel'], ENT_QUOTES, 'UTF-8'); ?>
            </a>
            <span class="privacy-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c-.69 0-1.281.355-1.686.74-.405.384-.77.96-1.07 1.648C4.646 3.756 4.5 5.254 4.5 6v1H3a2 2 0 0 0-2 2v4.5A2.5 2.5 0 0 0 3.5 16h9a2.5 2.5 0 0 0 2.5-2.5V9a2 2 0 0 0-2-2h-1.5V6c0-.746-.146-2.244-.744-3.612-.3-.688-.665-1.264-1.07-1.648C9.281.355 8.69 0 8 0m2.5 7h-5V6c0-.587.12-1.852.579-2.903.23-.526.5-.93.8-1.214C7.18 1.6 7.548 1.5 8 1.5s.82.1 1.121.383c.3.285.57.688.8 1.214.459 1.051.579 2.316.579 2.903z"/></svg>
                <?= htmlspecialchars($copy['badge'], ENT_QUOTES, 'UTF-8'); ?>
            </span>
            <h1><?= htmlspecialchars($copy['title'], ENT_QUOTES, 'UTF-8'); ?></h1>
            <p><?= htmlspecialchars($copy['intro'], ENT_QUOTES, 'UTF-8'); ?></p>
            <div class="privacy-highlight-grid">
                <?php foreach ($copy['highlights'] as $highlight): ?>
                    <div class="privacy-highlight">
                        <strong><?= htmlspecialchars($highlight[0], ENT_QUOTES, 'UTF-8'); ?></strong>
                        <span><?= htmlspecialchars($highlight[1], ENT_QUOTES, 'UTF-8'); ?></span>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <div class="privacy-layout">
            <div>
                <?php foreach ($copy['sections'] as $index => $section): ?>
                    <section class="privacy-card">
                        <span class="privacy-section-number"><?= $index + 1; ?></span>
                        <h2><?= htmlspecialchars($section[0], ENT_QUOTES, 'UTF-8'); ?></h2>
                        <p<?= empty($section[2]) ? ' class="mb-0"' : ''; ?>><?= htmlspecialchars($section[1], ENT_QUOTES, 'UTF-8'); ?></p>
                        <?php if (!empty($section[2])): ?>
                            <ul>
                                <?php foreach ($section[2] as $item): ?>
                                    <li><?= htmlspecialchars($item, ENT_QUOTES, 'UTF-8'); ?></li>
                                <?php endforeach; ?>
                            </ul>
                        <?php endif; ?>
                    </section>
                <?php endforeach; ?>
            </div>

            <aside class="privacy-sidebar">
                <h3><?= htmlspecialchars($copy['summaryTitle'], ENT_QUOTES, 'UTF-8'); ?></h3>
                <ul>
                    <?php foreach ($copy['summary'] as $item): ?>
                        <li>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M7 4.5a.5.5 0 0 0-1 0V8c0 .133.053.26.146.354l2.5 2.5a.5.5 0 0 0 .708-.708L7 7.793z"/></svg>
                            <?= htmlspecialchars($item, ENT_QUOTES, 'UTF-8'); ?>
                        </li>
                    <?php endforeach; ?>
                </ul>
                <div class="privacy-contact-box">
                    <h3><?= htmlspecialchars($copy['contactTitle'], ENT_QUOTES, 'UTF-8'); ?></h3>
                    <p class="text-secondary mb-2"><?= htmlspecialchars($copy['contactText'], ENT_QUOTES, 'UTF-8'); ?></p>
                    <p class="mb-1"><a href="mailto:info@greenpc.dev">info@greenpc.dev</a></p>
                    <p class="text-secondary mb-0">Green PC</p>
                </div>
            </aside>
        </div>
    </div>
</main>

<?php
$back_fallback = $isEnglish ? '../index.php' : '../index_es.php';
include './includes/back_button.php';
?>
<?php include './includes/footer.php'; ?>
