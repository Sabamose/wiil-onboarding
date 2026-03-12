import { useTranslation } from '../../i18n/useTranslation';

// All lesson content by moduleId, lessonIndex, and language
const content = {
  // ====== MODULE 1: Welcome to Wiil ======
  1: {
    0: {
      en: {
        title: 'What is Wiil?',
        body: (
          <>
            <p>Wiil is a <strong>Communication as a Service (CaaS)</strong> platform that provides businesses with AI-powered virtual assistants capable of handling customer communications across every channel — phone, web chat, SMS, and mobile.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Key Definition</div>
              <p><strong>CaaS (Communication as a Service)</strong> means businesses subscribe to Wiil's AI assistant platform rather than building or hiring their own communication infrastructure.</p>
            </div>
            <h3>Company Overview</h3>
            <p>Wiil deploys intelligent AI assistants that can understand natural language, answer questions, book appointments, take orders, handle reservations, and transfer calls to humans — all while sounding natural and professional.</p>
            <p>Unlike basic chatbots or IVR menus, Wiil's assistants hold real conversations. They understand context, handle multiple topics in a single interaction, and work 24 hours a day, 7 days a week without breaks.</p>
            <h3>How It Works</h3>
            <ol>
              <li><strong>Business signs up</strong> on the Wiil Console (console.wiil.io)</li>
              <li><strong>Configures their AI assistant</strong> — name, role, services, knowledge base</li>
              <li><strong>Deploys across channels</strong> — gets a phone number, embeds a web widget, enables SMS</li>
              <li><strong>Customers interact naturally</strong> — the AI handles conversations, books appointments, takes orders</li>
              <li><strong>Business reviews results</strong> — conversations, transactions, and analytics in the console</li>
            </ol>
          </>
        ),
      },
      fr: {
        title: "Qu'est-ce que Wiil ?",
        body: (
          <>
            <p>Wiil est une plateforme <strong>Communication as a Service (CaaS)</strong> qui fournit aux entreprises des assistants virtuels alimentés par l'IA, capables de gérer les communications clients sur tous les canaux — téléphone, chat web, SMS et mobile.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Définition clé</div>
              <p><strong>CaaS (Communication as a Service)</strong> signifie que les entreprises s'abonnent à la plateforme d'assistants IA de Wiil plutôt que de construire ou d'embaucher leur propre infrastructure de communication.</p>
            </div>
            <h3>Aperçu de l'entreprise</h3>
            <p>Wiil déploie des assistants IA intelligents capables de comprendre le langage naturel, répondre aux questions, prendre des rendez-vous, passer des commandes, gérer des réservations et transférer des appels à des humains — tout en étant naturels et professionnels.</p>
            <p>Contrairement aux chatbots basiques ou aux menus IVR, les assistants de Wiil tiennent de vraies conversations. Ils comprennent le contexte, gèrent plusieurs sujets dans une seule interaction et fonctionnent 24h/24, 7j/7 sans pause.</p>
            <h3>Comment ça marche</h3>
            <ol>
              <li><strong>L'entreprise s'inscrit</strong> sur la console Wiil (console.wiil.io)</li>
              <li><strong>Configure son assistant IA</strong> — nom, rôle, services, base de connaissances</li>
              <li><strong>Déploie sur les canaux</strong> — obtient un numéro de téléphone, intègre un widget web, active le SMS</li>
              <li><strong>Les clients interagissent naturellement</strong> — l'IA gère les conversations, prend des rendez-vous, passe des commandes</li>
              <li><strong>L'entreprise examine les résultats</strong> — conversations, transactions et analyses dans la console</li>
            </ol>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'The Problem We Solve',
        body: (
          <>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">85%</div>
                <div className="lesson-stat-label">Calls go unanswered</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">$75B</div>
                <div className="lesson-stat-label">Revenue lost annually</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">62%</div>
                <div className="lesson-stat-label">Customers won't call back</div>
              </div>
            </div>
            <p>The average business misses <strong>85% of incoming customer calls</strong>. This means lost appointments, abandoned orders, missed leads, and frustrated customers who go to competitors.</p>
            <h3>Why Businesses Struggle</h3>
            <ul>
              <li><strong>Limited staff hours</strong> — most businesses operate 8-10 hours/day, but customers call 24/7</li>
              <li><strong>Peak hour overflow</strong> — during busy times, calls go to voicemail or get abandoned</li>
              <li><strong>High labor costs</strong> — hiring receptionists or call center agents costs $3,000-5,000+/month per person</li>
              <li><strong>Inconsistent service</strong> — human agents have different knowledge levels, moods, and availability</li>
              <li><strong>No multilingual support</strong> — hiring agents who speak multiple languages is expensive and rare</li>
            </ul>
            <div className="lesson-callout lesson-callout--warning">
              <div className="lesson-callout-title">The Cost of Silence</div>
              <p>Every unanswered call is a missed opportunity. A dental clinic missing 10 calls/day at $200/appointment average = <strong>$2,000/day in lost revenue</strong>.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Le problème que nous résolvons',
        body: (
          <>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">85%</div>
                <div className="lesson-stat-label">Appels sans réponse</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">75 Md$</div>
                <div className="lesson-stat-label">Revenus perdus annuellement</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">62%</div>
                <div className="lesson-stat-label">Clients ne rappellent pas</div>
              </div>
            </div>
            <p>L'entreprise moyenne manque <strong>85% des appels clients entrants</strong>. Cela signifie des rendez-vous perdus, des commandes abandonnées, des prospects manqués et des clients frustrés qui vont chez la concurrence.</p>
            <h3>Pourquoi les entreprises peinent</h3>
            <ul>
              <li><strong>Horaires limités du personnel</strong> — la plupart des entreprises fonctionnent 8-10h/jour, mais les clients appellent 24/7</li>
              <li><strong>Débordement aux heures de pointe</strong> — pendant les périodes chargées, les appels vont vers la messagerie</li>
              <li><strong>Coûts salariaux élevés</strong> — embaucher des réceptionnistes coûte 3 000-5 000+ $/mois par personne</li>
              <li><strong>Service incohérent</strong> — les agents humains ont différents niveaux de connaissance et d'humeur</li>
              <li><strong>Pas de support multilingue</strong> — embaucher des agents multilingues est cher et rare</li>
            </ul>
            <div className="lesson-callout lesson-callout--warning">
              <div className="lesson-callout-title">Le coût du silence</div>
              <p>Chaque appel sans réponse est une opportunité manquée. Une clinique dentaire manquant 10 appels/jour à 200 $/rendez-vous = <strong>2 000 $/jour de revenus perdus</strong>.</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'The Wiil Vision',
        body: (
          <>
            <p>Wiil's vision is simple: <strong>every business deserves an AI assistant that never sleeps, never gets tired, and handles customer communication flawlessly.</strong></p>
            <h3>24/7 AI-Powered Communication</h3>
            <p>Wiil's assistants work around the clock. Whether a customer calls at 2 AM on a Sunday or sends a chat message during a holiday, they get an immediate, professional response.</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">24/7</div>
                <div className="lesson-stat-label">Always available</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">10K+</div>
                <div className="lesson-stat-label">Concurrent conversations</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">30+</div>
                <div className="lesson-stat-label">Languages supported</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">&lt;1s</div>
                <div className="lesson-stat-label">Response time</div>
              </div>
            </div>
            <h3>Scale Without Limits</h3>
            <p>A single human receptionist handles one call at a time. Wiil can handle <strong>10,000+ simultaneous conversations</strong> without any degradation in quality. This means no hold times, no voicemail, and no missed opportunities — regardless of call volume.</p>
            <h3>Continuous Improvement</h3>
            <p>Wiil's AI learns from every conversation. It adapts to each business's specific needs, refines its responses based on customer interactions, and gets better over time — without manual intervention.</p>
          </>
        ),
      },
      fr: {
        title: 'La vision de Wiil',
        body: (
          <>
            <p>La vision de Wiil est simple : <strong>chaque entreprise mérite un assistant IA qui ne dort jamais, ne se fatigue jamais et gère la communication client parfaitement.</strong></p>
            <h3>Communication IA 24/7</h3>
            <p>Les assistants de Wiil fonctionnent 24h/24. Qu'un client appelle à 2h du matin un dimanche ou envoie un message chat pendant un jour férié, il reçoit une réponse immédiate et professionnelle.</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">24/7</div>
                <div className="lesson-stat-label">Toujours disponible</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">10K+</div>
                <div className="lesson-stat-label">Conversations simultanées</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">30+</div>
                <div className="lesson-stat-label">Langues supportées</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">&lt;1s</div>
                <div className="lesson-stat-label">Temps de réponse</div>
              </div>
            </div>
            <h3>Évolutivité sans limites</h3>
            <p>Un réceptionniste humain gère un appel à la fois. Wiil peut gérer <strong>10 000+ conversations simultanées</strong> sans dégradation de qualité. Cela signifie aucun temps d'attente, aucune messagerie vocale et aucune opportunité manquée.</p>
            <h3>Amélioration continue</h3>
            <p>L'IA de Wiil apprend de chaque conversation. Elle s'adapte aux besoins spécifiques de chaque entreprise, affine ses réponses et s'améliore au fil du temps — sans intervention manuelle.</p>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Who We Serve',
        body: (
          <>
            <p>Wiil serves businesses across <strong>9+ industries in 9 countries</strong>, with over 25 active clients trusting our platform for their customer communications.</p>
            <h3>Industries We Serve</h3>
            <table className="lesson-table">
              <thead>
                <tr><th>Industry</th><th>Primary Use Cases</th></tr>
              </thead>
              <tbody>
                <tr><td>Healthcare</td><td>Patient scheduling, prescription refills, insurance verification</td></tr>
                <tr><td>Hospitality & Hotels</td><td>Room reservations, room service, spa bookings</td></tr>
                <tr><td>Restaurants</td><td>Table reservations, takeout & delivery orders, menu inquiries</td></tr>
                <tr><td>Retail & E-commerce</td><td>Product discovery, order tracking, stock availability</td></tr>
                <tr><td>Real Estate</td><td>Lead qualification, property inquiries, showing scheduling</td></tr>
                <tr><td>Automotive</td><td>Test drive scheduling, vehicle & parts inquiries, service bookings</td></tr>
                <tr><td>Beauty & Personal Care</td><td>Service appointments, stylist selection, product sales</td></tr>
                <tr><td>Professional Services</td><td>Consultation booking, client intake, callback scheduling</td></tr>
                <tr><td>Fitness & Gyms</td><td>Class bookings, personal training, membership inquiries</td></tr>
              </tbody>
            </table>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">9+</div>
                <div className="lesson-stat-label">Industries</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">25+</div>
                <div className="lesson-stat-label">Active clients</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">9</div>
                <div className="lesson-stat-label">Countries</div>
              </div>
            </div>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Sales Tip</div>
              <p>The sweet spot for Wiil is any business that receives customer calls, has appointments or orders, and can't afford (or doesn't need) a full-time call center. Think: dental clinics, hotel front desks, auto dealerships, beauty salons.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Qui nous servons',
        body: (
          <>
            <p>Wiil sert des entreprises dans <strong>9+ secteurs dans 9 pays</strong>, avec plus de 25 clients actifs faisant confiance à notre plateforme pour leurs communications clients.</p>
            <h3>Secteurs que nous servons</h3>
            <table className="lesson-table">
              <thead>
                <tr><th>Secteur</th><th>Cas d'utilisation principaux</th></tr>
              </thead>
              <tbody>
                <tr><td>Santé</td><td>Planification des patients, renouvellements d'ordonnances, vérification d'assurance</td></tr>
                <tr><td>Hôtellerie</td><td>Réservations de chambres, service en chambre, réservations spa</td></tr>
                <tr><td>Restaurants</td><td>Réservations de table, commandes à emporter et livraison</td></tr>
                <tr><td>Commerce de détail</td><td>Découverte de produits, suivi de commandes, disponibilité en stock</td></tr>
                <tr><td>Immobilier</td><td>Qualification de prospects, demandes de propriété, planification de visites</td></tr>
                <tr><td>Automobile</td><td>Planification d'essais routiers, demandes de véhicules et pièces</td></tr>
                <tr><td>Beauté et soins</td><td>Rendez-vous de service, sélection de styliste, ventes de produits</td></tr>
                <tr><td>Services professionnels</td><td>Réservation de consultations, accueil client</td></tr>
                <tr><td>Fitness et salles</td><td>Réservations de cours, entraînement personnel, demandes d'adhésion</td></tr>
              </tbody>
            </table>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">9+</div>
                <div className="lesson-stat-label">Secteurs</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">25+</div>
                <div className="lesson-stat-label">Clients actifs</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">9</div>
                <div className="lesson-stat-label">Pays</div>
              </div>
            </div>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil de vente</div>
              <p>Le point idéal pour Wiil est toute entreprise qui reçoit des appels clients, a des rendez-vous ou des commandes, et ne peut pas se permettre un centre d'appels à temps plein. Pensez : cliniques dentaires, réceptions d'hôtel, concessionnaires auto, salons de beauté.</p>
            </div>
          </>
        ),
      },
    },
  },

  // ====== MODULE 2: Products & Channels ======
  2: {
    0: {
      en: {
        title: 'Phone Assistant',
        body: (
          <>
            <p>The Wiil Phone Assistant turns any phone number into a 24/7 AI-powered receptionist. It answers calls, understands natural language, and performs real actions — all with a voice that sounds remarkably human.</p>
            <h3>Key Capabilities</h3>
            <ul>
              <li><strong>Natural voice conversations</strong> — powered by ElevenLabs for human-quality speech</li>
              <li><strong>Call transfer</strong> — seamlessly route to human agents (warm or blind transfer)</li>
              <li><strong>Call recording</strong> — record conversations for quality assurance and training</li>
              <li><strong>30+ languages</strong> — auto-detect caller language and respond accordingly</li>
              <li><strong>Appointment booking</strong> — check availability and book directly during the call</li>
              <li><strong>Order taking</strong> — handle product and menu orders by phone</li>
              <li><strong>Lead capture</strong> — collect caller information and save to CRM</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Demo Tip</div>
              <p>During demos, have the prospect call the Wiil number live. Hearing a natural AI voice handling their specific use case is the most powerful selling tool.</p>
            </div>
            <h3>Setup in Minutes</h3>
            <p>Businesses can get a phone number and have their AI assistant answering calls within 5 minutes using the Dynamic Agent API — just one API call.</p>
          </>
        ),
      },
      fr: {
        title: 'Assistant Téléphonique',
        body: (
          <>
            <p>L'assistant téléphonique Wiil transforme n'importe quel numéro de téléphone en réceptionniste IA 24/7. Il répond aux appels, comprend le langage naturel et effectue de vraies actions — le tout avec une voix remarquablement humaine.</p>
            <h3>Capacités clés</h3>
            <ul>
              <li><strong>Conversations vocales naturelles</strong> — alimentées par ElevenLabs pour une qualité de parole humaine</li>
              <li><strong>Transfert d'appel</strong> — routage fluide vers des agents humains (transfert accompagné ou aveugle)</li>
              <li><strong>Enregistrement d'appel</strong> — enregistrement des conversations pour l'assurance qualité</li>
              <li><strong>30+ langues</strong> — détection automatique de la langue de l'appelant</li>
              <li><strong>Prise de rendez-vous</strong> — vérification de disponibilité et réservation directe</li>
              <li><strong>Prise de commande</strong> — gestion des commandes de produits et menu par téléphone</li>
              <li><strong>Capture de prospects</strong> — collecte d'informations et sauvegarde dans le CRM</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil démo</div>
              <p>Lors des démos, faites appeler le numéro Wiil en direct par le prospect. Entendre une voix IA naturelle gérer leur cas d'utilisation spécifique est l'outil de vente le plus puissant.</p>
            </div>
            <h3>Installation en minutes</h3>
            <p>Les entreprises peuvent obtenir un numéro et avoir leur assistant IA opérationnel en 5 minutes grâce à l'API Dynamic Agent — un seul appel API.</p>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'Web Assistant',
        body: (
          <>
            <p>The Wiil Web Assistant is an AI-powered chat widget that embeds directly into any website. It supports text, voice, and unified communication modes.</p>
            <h3>Three Communication Modes</h3>
            <table className="lesson-table">
              <thead><tr><th>Mode</th><th>Description</th><th>Best For</th></tr></thead>
              <tbody>
                <tr><td><strong>TEXT</strong></td><td>Chat messages, rich media, typing indicators</td><td>E-commerce, support pages</td></tr>
                <tr><td><strong>VOICE</strong></td><td>Voice input/output via WebRTC, speech recognition</td><td>Accessibility, hands-free</td></tr>
                <tr><td><strong>UNIFIED</strong></td><td>Text + Voice combined, seamless switching</td><td>Premium experience (default)</td></tr>
              </tbody>
            </table>
            <h3>Branding & Customization</h3>
            <p>The web widget is fully customizable — businesses can match it to their brand colors, position it left or right, and configure the greeting message. The widget loads via a simple script tag.</p>
            <h3>Integration</h3>
            <p>Adding Wiil to a website takes just 3 lines of code:</p>
            <div className="lesson-callout lesson-callout--info">
              <p>1. Add the Wiil script tag<br/>2. Place a div with your config ID<br/>3. Initialize the widget</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Assistant Web',
        body: (
          <>
            <p>L'assistant web Wiil est un widget de chat alimenté par l'IA qui s'intègre directement dans n'importe quel site web. Il prend en charge les modes de communication texte, voix et unifié.</p>
            <h3>Trois modes de communication</h3>
            <table className="lesson-table">
              <thead><tr><th>Mode</th><th>Description</th><th>Idéal pour</th></tr></thead>
              <tbody>
                <tr><td><strong>TEXTE</strong></td><td>Messages chat, médias enrichis, indicateurs de saisie</td><td>E-commerce, pages de support</td></tr>
                <tr><td><strong>VOIX</strong></td><td>Entrée/sortie vocale via WebRTC, reconnaissance vocale</td><td>Accessibilité, mains libres</td></tr>
                <tr><td><strong>UNIFIÉ</strong></td><td>Texte + Voix combinés, basculement fluide</td><td>Expérience premium (par défaut)</td></tr>
              </tbody>
            </table>
            <h3>Branding et personnalisation</h3>
            <p>Le widget web est entièrement personnalisable — les entreprises peuvent l'adapter à leurs couleurs de marque, le positionner à gauche ou à droite, et configurer le message d'accueil.</p>
            <h3>Intégration</h3>
            <p>Ajouter Wiil à un site web ne prend que 3 lignes de code :</p>
            <div className="lesson-callout lesson-callout--info">
              <p>1. Ajouter la balise script Wiil<br/>2. Placer un div avec votre ID de configuration<br/>3. Initialiser le widget</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'SMS & Mobile',
        body: (
          <>
            <p>Wiil's SMS channel allows AI assistants to communicate with customers via text messaging, providing another convenient touchpoint for customer interactions.</p>
            <h3>SMS Capabilities</h3>
            <ul>
              <li><strong>Two-way SMS conversations</strong> — customers text in, AI responds intelligently</li>
              <li><strong>Appointment reminders</strong> — automated text reminders reduce no-shows</li>
              <li><strong>Order confirmations</strong> — send instant confirmation texts after orders</li>
              <li><strong>Lead follow-up</strong> — automated text sequences for lead nurturing</li>
              <li><strong>Omnichannel context</strong> — SMS conversations share context with phone and web</li>
            </ul>
            <h3>Technical Details</h3>
            <ul>
              <li>Standard SMS: 160 characters per message</li>
              <li>Toll-free numbers: 3 messages/second throughput</li>
              <li>Local numbers: 1 message/second throughput</li>
              <li>US requires 10DLC registration for business SMS</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Mobile App (Coming Soon)</div>
              <p>Wiil is developing native mobile SDK integration using package/bundle IDs, enabling businesses to embed AI assistants directly into their mobile apps.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'SMS & Mobile',
        body: (
          <>
            <p>Le canal SMS de Wiil permet aux assistants IA de communiquer avec les clients par messagerie texte, offrant un autre point de contact pratique.</p>
            <h3>Capacités SMS</h3>
            <ul>
              <li><strong>Conversations SMS bidirectionnelles</strong> — les clients envoient des textos, l'IA répond intelligemment</li>
              <li><strong>Rappels de rendez-vous</strong> — les rappels texte automatisés réduisent les absences</li>
              <li><strong>Confirmations de commande</strong> — envoi de textes de confirmation instantanés</li>
              <li><strong>Suivi de prospects</strong> — séquences texte automatisées pour le nurturing</li>
              <li><strong>Contexte omnicanal</strong> — les conversations SMS partagent le contexte avec le téléphone et le web</li>
            </ul>
            <h3>Détails techniques</h3>
            <ul>
              <li>SMS standard : 160 caractères par message</li>
              <li>Numéros sans frais : 3 messages/seconde</li>
              <li>Numéros locaux : 1 message/seconde</li>
              <li>Les US exigent l'enregistrement 10DLC pour les SMS professionnels</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Application mobile (bientôt)</div>
              <p>Wiil développe une intégration SDK mobile native, permettant aux entreprises d'intégrer des assistants IA directement dans leurs applications mobiles.</p>
            </div>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Omnichannel Experience',
        body: (
          <>
            <p>What makes Wiil truly powerful is its <strong>unified omnichannel approach</strong>. A customer can start a conversation on the web chat, continue it via phone, and follow up via SMS — and the AI maintains full context throughout.</p>
            <h3>How It Works</h3>
            <p>Each customer interaction is linked to a single customer profile. When someone calls in after chatting on the website, the AI already knows what they discussed, what they need, and where they left off.</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Key Differentiator</div>
              <p>Most competitors offer separate chatbots and phone bots with no shared context. Wiil's unified approach means customers never have to repeat themselves — a frustration that drives 67% of customers away.</p>
            </div>
            <h3>Channel Architecture</h3>
            <p>Each deployment configuration maps to a single channel. For multi-channel deployments, businesses create separate deployments that share the same agent configuration and instruction set, ensuring consistent behavior across all touchpoints.</p>
            <h3>Supported Channels</h3>
            <table className="lesson-table">
              <thead><tr><th>Channel</th><th>Identifier</th><th>Setup Time</th></tr></thead>
              <tbody>
                <tr><td>Voice Calls</td><td>Phone number (E.164)</td><td>~5 minutes</td></tr>
                <tr><td>SMS</td><td>Phone number (E.164)</td><td>~5 minutes</td></tr>
                <tr><td>Web Chat</td><td>Website URL</td><td>~2 minutes</td></tr>
                <tr><td>Mobile</td><td>App Package ID</td><td>In development</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
      fr: {
        title: 'Expérience Omnicanale',
        body: (
          <>
            <p>Ce qui rend Wiil vraiment puissant est son <strong>approche omnicanale unifiée</strong>. Un client peut commencer une conversation sur le chat web, la poursuivre par téléphone et faire un suivi par SMS — et l'IA maintient le contexte complet tout au long.</p>
            <h3>Comment ça fonctionne</h3>
            <p>Chaque interaction client est liée à un profil client unique. Quand quelqu'un appelle après avoir chatté sur le site web, l'IA sait déjà ce qui a été discuté, ce dont ils ont besoin et où ils en étaient.</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Différenciateur clé</div>
              <p>La plupart des concurrents offrent des chatbots et des bots téléphoniques séparés sans contexte partagé. L'approche unifiée de Wiil signifie que les clients n'ont jamais à se répéter — une frustration qui fait fuir 67% des clients.</p>
            </div>
            <h3>Architecture des canaux</h3>
            <p>Chaque configuration de déploiement correspond à un seul canal. Pour les déploiements multi-canaux, les entreprises créent des déploiements séparés partageant la même configuration d'agent, assurant un comportement cohérent.</p>
            <h3>Canaux supportés</h3>
            <table className="lesson-table">
              <thead><tr><th>Canal</th><th>Identifiant</th><th>Temps de mise en place</th></tr></thead>
              <tbody>
                <tr><td>Appels vocaux</td><td>Numéro de téléphone (E.164)</td><td>~5 minutes</td></tr>
                <tr><td>SMS</td><td>Numéro de téléphone (E.164)</td><td>~5 minutes</td></tr>
                <tr><td>Chat Web</td><td>URL du site web</td><td>~2 minutes</td></tr>
                <tr><td>Mobile</td><td>ID du package de l'app</td><td>En développement</td></tr>
              </tbody>
            </table>
          </>
        ),
      },
    },
  },

  // ====== MODULE 3: Platform Services ======
  3: {
    0: {
      en: {
        title: 'Appointments & Scheduling',
        body: (
          <>
            <p>The Appointments & Scheduling service is one of Wiil's most popular features. It allows the AI assistant to manage a business's complete appointment lifecycle — from booking to reminders to rescheduling.</p>
            <h3>What the AI Can Do</h3>
            <ul>
              <li><strong>Book appointments</strong> — check real-time availability and confirm bookings</li>
              <li><strong>Reschedule</strong> — handle change requests seamlessly</li>
              <li><strong>Cancel</strong> — process cancellations with appropriate confirmations</li>
              <li><strong>Send reminders</strong> — automated reminders reduce no-shows</li>
              <li><strong>Assign providers</strong> — route appointments to specific staff members</li>
              <li><strong>Calendar sync</strong> — integrates with Google Calendar and Outlook</li>
            </ul>
            <h3>Appointment Lifecycle</h3>
            <p><strong>PENDING</strong> → <strong>CONFIRMED</strong> → <strong>COMPLETED</strong> (or CANCELLED / NO_SHOW)</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Industries That Love This</div>
              <p>Healthcare (patient scheduling), Beauty & Salons (stylist bookings), Automotive (service appointments), Professional Services (consultations), Fitness (class bookings).</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Rendez-vous et planification',
        body: (
          <>
            <p>Le service de rendez-vous et planification est l'une des fonctionnalités les plus populaires de Wiil. Il permet à l'assistant IA de gérer le cycle complet des rendez-vous — de la réservation aux rappels en passant par la replanification.</p>
            <h3>Ce que l'IA peut faire</h3>
            <ul>
              <li><strong>Prendre des rendez-vous</strong> — vérifier la disponibilité en temps réel et confirmer</li>
              <li><strong>Replanifier</strong> — gérer les demandes de changement</li>
              <li><strong>Annuler</strong> — traiter les annulations avec les confirmations appropriées</li>
              <li><strong>Envoyer des rappels</strong> — les rappels automatisés réduisent les absences</li>
              <li><strong>Assigner des prestataires</strong> — router les rendez-vous vers des membres du personnel spécifiques</li>
              <li><strong>Synchronisation calendrier</strong> — intégration avec Google Calendar et Outlook</li>
            </ul>
            <h3>Cycle de vie du rendez-vous</h3>
            <p><strong>EN ATTENTE</strong> → <strong>CONFIRMÉ</strong> → <strong>TERMINÉ</strong> (ou ANNULÉ / ABSENT)</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Secteurs qui adorent cette fonctionnalité</div>
              <p>Santé (planification des patients), Beauté et salons (réservations de styliste), Automobile (rendez-vous de service), Services professionnels (consultations), Fitness (réservations de cours).</p>
            </div>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'Products, Orders & Menu Orders',
        body: (
          <>
            <p>Wiil powers two types of ordering: <strong>Product Orders</strong> for retail/e-commerce and <strong>Menu Orders</strong> for restaurants and food service.</p>
            <h3>Product Orders</h3>
            <ul>
              <li>Product catalog with pricing, descriptions, and SKUs</li>
              <li>Inventory tracking with real-time stock levels</li>
              <li>Order placement with shipping and billing addresses</li>
              <li>Order status tracking and delivery updates</li>
              <li>Payment status management</li>
            </ul>
            <h3>Menu Orders</h3>
            <ul>
              <li>Digital menu with categories, items, prices, and allergen info</li>
              <li>Dine-in, takeout, and delivery order types</li>
              <li>Item customization and special requests</li>
              <li>Real-time order status updates</li>
              <li>Prep time estimation</li>
            </ul>
            <h3>Order Lifecycle</h3>
            <p><strong>pending</strong> → confirmed → preparing → ready → out_for_delivery → <strong>completed</strong></p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Payment Statuses</div>
              <p>Pending → Paid → Partial → Failed → Refunded. The AI collects order details; payment processing is handled by the business's existing systems.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Produits, commandes et commandes de menu',
        body: (
          <>
            <p>Wiil propose deux types de commandes : <strong>Commandes de produits</strong> pour le commerce de détail et <strong>Commandes de menu</strong> pour les restaurants.</p>
            <h3>Commandes de produits</h3>
            <ul>
              <li>Catalogue de produits avec prix, descriptions et SKU</li>
              <li>Suivi d'inventaire avec niveaux de stock en temps réel</li>
              <li>Placement de commandes avec adresses de livraison et facturation</li>
              <li>Suivi du statut des commandes et mises à jour de livraison</li>
              <li>Gestion du statut de paiement</li>
            </ul>
            <h3>Commandes de menu</h3>
            <ul>
              <li>Menu numérique avec catégories, articles, prix et informations allergènes</li>
              <li>Types de commande : sur place, à emporter et livraison</li>
              <li>Personnalisation des articles et demandes spéciales</li>
              <li>Mises à jour du statut de commande en temps réel</li>
              <li>Estimation du temps de préparation</li>
            </ul>
            <h3>Cycle de vie de la commande</h3>
            <p><strong>en attente</strong> → confirmée → en préparation → prête → en livraison → <strong>terminée</strong></p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Statuts de paiement</div>
              <p>En attente → Payé → Partiel → Échoué → Remboursé. L'IA collecte les détails de la commande ; le traitement des paiements est géré par les systèmes existants de l'entreprise.</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'Reservations & Property Inquiry',
        body: (
          <>
            <p>Wiil handles <strong>reservations</strong> for hospitality businesses and <strong>property inquiries</strong> for real estate — two high-value use cases.</p>
            <h3>Reservations</h3>
            <p>The reservation system supports multiple resource types:</p>
            <table className="lesson-table">
              <thead><tr><th>Resource Type</th><th>Example</th><th>Duration Unit</th></tr></thead>
              <tbody>
                <tr><td>TABLE</td><td>Restaurant table</td><td>Minutes/Hours</td></tr>
                <tr><td>ROOM</td><td>Hotel room</td><td>Nights</td></tr>
                <tr><td>RENTALS</td><td>Equipment rental</td><td>Hours/Days</td></tr>
                <tr><td>RESOURCE</td><td>Conference room</td><td>Hours</td></tr>
              </tbody>
            </table>
            <h3>Property Inquiry</h3>
            <p>For real estate, the AI handles the entire lead funnel:</p>
            <ul>
              <li><strong>Property types:</strong> Residential, Commercial, Land</li>
              <li><strong>Inquiry types:</strong> Offer submissions, general inquiries</li>
              <li><strong>Lead lifecycle:</strong> New → Contacted → Viewing Scheduled → Follow-up → Converted/Closed</li>
              <li><strong>Viewing management:</strong> Schedule and track property showings</li>
            </ul>
          </>
        ),
      },
      fr: {
        title: 'Réservations et demandes immobilières',
        body: (
          <>
            <p>Wiil gère les <strong>réservations</strong> pour l'hôtellerie et les <strong>demandes immobilières</strong> — deux cas d'utilisation à forte valeur ajoutée.</p>
            <h3>Réservations</h3>
            <p>Le système de réservation supporte plusieurs types de ressources :</p>
            <table className="lesson-table">
              <thead><tr><th>Type de ressource</th><th>Exemple</th><th>Unité de durée</th></tr></thead>
              <tbody>
                <tr><td>TABLE</td><td>Table de restaurant</td><td>Minutes/Heures</td></tr>
                <tr><td>CHAMBRE</td><td>Chambre d'hôtel</td><td>Nuits</td></tr>
                <tr><td>LOCATION</td><td>Location d'équipement</td><td>Heures/Jours</td></tr>
                <tr><td>RESSOURCE</td><td>Salle de conférence</td><td>Heures</td></tr>
              </tbody>
            </table>
            <h3>Demandes immobilières</h3>
            <p>Pour l'immobilier, l'IA gère l'ensemble du tunnel de prospects :</p>
            <ul>
              <li><strong>Types de propriété :</strong> Résidentiel, Commercial, Terrain</li>
              <li><strong>Types de demande :</strong> Soumissions d'offre, demandes générales</li>
              <li><strong>Cycle de vie des prospects :</strong> Nouveau → Contacté → Visite planifiée → Suivi → Converti/Fermé</li>
              <li><strong>Gestion des visites :</strong> Planifier et suivre les visites de propriété</li>
            </ul>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Contacts, CRM & Inventory',
        body: (
          <>
            <p>Every customer interaction through Wiil automatically creates and enriches customer profiles, turning your AI assistant into a powerful lead capture and CRM tool.</p>
            <h3>Contacts & CRM</h3>
            <ul>
              <li><strong>Automatic lead capture</strong> — every caller or chatter becomes a contact</li>
              <li><strong>Customer profiles</strong> — name, phone, email, interaction history</li>
              <li><strong>Conversation history</strong> — full transcript of every interaction across channels</li>
              <li><strong>Sentiment tracking</strong> — AI detects customer mood (Positive, Neutral, Negative, Mixed)</li>
              <li><strong>Organization context</strong> — contacts are scoped to the business's organization</li>
            </ul>
            <h3>Inventory Management</h3>
            <ul>
              <li><strong>Real-time stock tracking</strong> — AI knows exactly what's in stock</li>
              <li><strong>Product availability</strong> — answer "Do you have X?" questions instantly</li>
              <li><strong>Low stock awareness</strong> — AI can inform customers about limited availability</li>
              <li><strong>SKU and barcode support</strong> — precise product identification</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Sales Angle</div>
              <p>Position Wiil's CRM capability as a "bonus" — businesses get a lead capture system included with their AI assistant, no extra CRM subscription needed for basic contact management.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Contacts, CRM et inventaire',
        body: (
          <>
            <p>Chaque interaction client via Wiil crée et enrichit automatiquement les profils clients, transformant votre assistant IA en un outil puissant de capture de prospects et de CRM.</p>
            <h3>Contacts et CRM</h3>
            <ul>
              <li><strong>Capture automatique de prospects</strong> — chaque appelant ou chatteur devient un contact</li>
              <li><strong>Profils clients</strong> — nom, téléphone, email, historique d'interactions</li>
              <li><strong>Historique des conversations</strong> — transcription complète de chaque interaction</li>
              <li><strong>Suivi du sentiment</strong> — l'IA détecte l'humeur du client (Positif, Neutre, Négatif, Mixte)</li>
              <li><strong>Contexte organisationnel</strong> — les contacts sont rattachés à l'organisation</li>
            </ul>
            <h3>Gestion de l'inventaire</h3>
            <ul>
              <li><strong>Suivi de stock en temps réel</strong> — l'IA sait exactement ce qui est en stock</li>
              <li><strong>Disponibilité des produits</strong> — réponse instantanée aux questions de disponibilité</li>
              <li><strong>Alerte stock bas</strong> — l'IA peut informer les clients de la disponibilité limitée</li>
              <li><strong>Support SKU et code-barres</strong> — identification précise des produits</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Angle de vente</div>
              <p>Positionnez la capacité CRM de Wiil comme un « bonus » — les entreprises obtiennent un système de capture de prospects inclus avec leur assistant IA, sans abonnement CRM supplémentaire nécessaire.</p>
            </div>
          </>
        ),
      },
    },
  },

  // ====== MODULE 4: Selling Wiil — Industry Playbooks ======
  4: {
    0: {
      en: {
        title: 'Healthcare Pitch',
        body: (
          <>
            <h3>Pain Points</h3>
            <ul>
              <li>Patients can't book appointments outside office hours</li>
              <li>Front desk staff overwhelmed with phone calls</li>
              <li>No-shows from lack of automated reminders</li>
              <li>Multilingual patient base can't be served properly</li>
              <li>Prescription refill requests clog phone lines</li>
            </ul>
            <h3>Value Proposition</h3>
            <p>"Wiil gives your practice a <strong>24/7 AI receptionist</strong> that books patient appointments, handles prescription refill requests, verifies insurance, and sends automated reminders — all while your staff focuses on in-office patient care."</p>
            <h3>Key Use Cases</h3>
            <ol>
              <li><strong>Appointment Scheduling</strong> — round-the-clock booking with provider selection</li>
              <li><strong>Prescription Refills</strong> — identity verification + pharmacy forwarding</li>
              <li><strong>Insurance Verification</strong> — pre-visit coverage confirmation</li>
              <li><strong>Post-Visit Follow-ups</strong> — automated care reminders</li>
              <li><strong>New Patient Intake</strong> — information collection before first visit</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">ROI Talking Point</div>
              <p>"A single missed appointment costs $200+ on average. If your practice misses even 5 calls a day, that's $1,000/day or $22,000/month in lost revenue. Wiil costs a fraction of that."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Argumentaire santé',
        body: (
          <>
            <h3>Points de douleur</h3>
            <ul>
              <li>Les patients ne peuvent pas prendre de rendez-vous en dehors des heures de bureau</li>
              <li>Le personnel d'accueil est submergé d'appels téléphoniques</li>
              <li>Absences dues au manque de rappels automatisés</li>
              <li>La base de patients multilingue ne peut pas être bien servie</li>
              <li>Les demandes de renouvellement d'ordonnance engorgent les lignes</li>
            </ul>
            <h3>Proposition de valeur</h3>
            <p>"Wiil offre à votre cabinet un <strong>réceptionniste IA 24/7</strong> qui prend les rendez-vous, gère les renouvellements d'ordonnance, vérifie l'assurance et envoie des rappels automatisés — pendant que votre personnel se concentre sur les soins en cabinet."</p>
            <h3>Cas d'utilisation clés</h3>
            <ol>
              <li><strong>Planification de rendez-vous</strong> — réservation 24h/24 avec sélection du praticien</li>
              <li><strong>Renouvellement d'ordonnances</strong> — vérification d'identité + transmission à la pharmacie</li>
              <li><strong>Vérification d'assurance</strong> — confirmation de couverture pré-visite</li>
              <li><strong>Suivis post-visite</strong> — rappels de soins automatisés</li>
              <li><strong>Accueil des nouveaux patients</strong> — collecte d'informations avant la première visite</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Argument ROI</div>
              <p>"Un seul rendez-vous manqué coûte 200 $+ en moyenne. Si votre cabinet manque 5 appels par jour, c'est 1 000 $/jour ou 22 000 $/mois de revenus perdus. Wiil coûte une fraction de ce montant."</p>
            </div>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'Hospitality & Restaurants',
        body: (
          <>
            <h3>Hotels — Pain Points & Value</h3>
            <ul>
              <li>Front desk can't handle call volume during peak check-in/out</li>
              <li>International guests need multilingual support</li>
              <li>Room service and spa bookings go to voicemail after hours</li>
            </ul>
            <p><strong>Wiil services:</strong> Reservations (rooms), Menu Orders (room service), Appointments (spa), multilingual support in 30+ languages.</p>

            <h3>Restaurants — Pain Points & Value</h3>
            <ul>
              <li>Staff can't answer phone during dinner rush</li>
              <li>Takeout and delivery orders lost to missed calls</li>
              <li>Reservation no-shows from lack of confirmation</li>
            </ul>
            <p><strong>Wiil services:</strong> Reservations (tables), Menu Orders (takeout/delivery/dine-in), contact capture for marketing.</p>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Pitch Template</div>
              <p>"Imagine never losing a reservation or takeout order because the phone was busy. Wiil's AI answers every call, takes orders perfectly, and speaks your guests' language — whether that's French, Arabic, or Mandarin."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Hôtellerie & Restaurants',
        body: (
          <>
            <h3>Hôtels — Points de douleur & Valeur</h3>
            <ul>
              <li>La réception ne peut pas gérer le volume d'appels pendant les heures de pointe</li>
              <li>Les clients internationaux ont besoin d'un support multilingue</li>
              <li>Le service en chambre et les réservations spa vont sur la messagerie après les heures</li>
            </ul>
            <p><strong>Services Wiil :</strong> Réservations (chambres), Commandes menu (service en chambre), Rendez-vous (spa), support multilingue en 30+ langues.</p>

            <h3>Restaurants — Points de douleur & Valeur</h3>
            <ul>
              <li>Le personnel ne peut pas répondre au téléphone pendant le coup de feu</li>
              <li>Les commandes à emporter et livraison sont perdues à cause des appels manqués</li>
              <li>Absences de réservation dues au manque de confirmation</li>
            </ul>
            <p><strong>Services Wiil :</strong> Réservations (tables), Commandes menu (emporter/livraison/sur place), capture de contacts pour le marketing.</p>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Modèle d'argumentaire</div>
              <p>"Imaginez ne jamais perdre une réservation ou une commande à emporter parce que le téléphone était occupé. L'IA de Wiil répond à chaque appel, prend les commandes parfaitement et parle la langue de vos clients — que ce soit le français, l'arabe ou le mandarin."</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'Retail, Automotive & Beauty',
        body: (
          <>
            <h3>Retail & E-commerce</h3>
            <p><strong>Use cases:</strong> Product discovery, order tracking, place orders, stock availability, product support.</p>
            <p><strong>Key pitch:</strong> "Wiil turns your phone line into a 24/7 shopping assistant. Customers call, ask about products, check availability, and place orders — all handled by AI."</p>

            <h3>Automotive</h3>
            <p><strong>Use cases:</strong> Test drive scheduling, vehicle inquiries (specs, features, pricing), car parts inquiries, stock availability, parts ordering, service appointments.</p>
            <p><strong>Key pitch:</strong> "Every missed call is a missed test drive. Wiil books test drives, answers vehicle questions, checks parts availability, and schedules service appointments 24/7."</p>

            <h3>Beauty & Personal Care</h3>
            <p><strong>Use cases:</strong> Service appointments, stylist/therapist selection, spa treatments, service inquiries, hours and availability, product sales.</p>
            <p><strong>Key pitch:</strong> "Your clients want to book at 10 PM on a Sunday. With Wiil, they can — and they'll get the same warm, professional experience as calling during business hours."</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Common Thread</div>
              <p>All three industries have one thing in common: high-value transactions that happen on the phone, and customers who expect instant availability. Wiil bridges the gap.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Commerce de détail, Automobile & Beauté',
        body: (
          <>
            <h3>Commerce de détail & E-commerce</h3>
            <p><strong>Cas d'utilisation :</strong> Découverte de produits, suivi de commandes, passage de commandes, disponibilité en stock, support produit.</p>
            <p><strong>Argumentaire clé :</strong> "Wiil transforme votre ligne téléphonique en assistant shopping 24/7. Les clients appellent, posent des questions sur les produits, vérifient la disponibilité et passent des commandes — le tout géré par l'IA."</p>

            <h3>Automobile</h3>
            <p><strong>Cas d'utilisation :</strong> Planification d'essais routiers, demandes de véhicules, demandes de pièces, disponibilité en stock, commandes de pièces, rendez-vous de service.</p>
            <p><strong>Argumentaire clé :</strong> "Chaque appel manqué est un essai routier manqué. Wiil réserve les essais, répond aux questions sur les véhicules et planifie les rendez-vous de service 24/7."</p>

            <h3>Beauté & Soins personnels</h3>
            <p><strong>Cas d'utilisation :</strong> Rendez-vous de service, sélection de styliste, traitements spa, demandes de service, horaires et disponibilité.</p>
            <p><strong>Argumentaire clé :</strong> "Vos clients veulent réserver à 22h un dimanche. Avec Wiil, ils le peuvent — et ils auront la même expérience chaleureuse et professionnelle qu'en appelant pendant les heures d'ouverture."</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Fil conducteur</div>
              <p>Ces trois secteurs ont un point commun : des transactions de haute valeur qui se font par téléphone, et des clients qui attendent une disponibilité instantanée. Wiil comble le fossé.</p>
            </div>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Real Estate & Professional Services',
        body: (
          <>
            <h3>Real Estate</h3>
            <p>Real estate agents live and die by lead response time. Studies show leads contacted within 5 minutes are <strong>9x more likely to convert</strong>.</p>
            <ul>
              <li><strong>Lead Qualification</strong> — AI screens budget, timeline, and property preferences</li>
              <li><strong>Showing Scheduling</strong> — book property tours automatically</li>
              <li><strong>Property Details</strong> — answer questions about square footage, amenities, HOA fees</li>
              <li><strong>Property Search</strong> — match buyers with listings based on criteria</li>
              <li><strong>Installment Calculator</strong> — estimate monthly payments</li>
            </ul>
            <h3>Professional Services (Law, Accounting, Consulting)</h3>
            <ul>
              <li><strong>Consultation booking</strong> — schedule initial consultations 24/7</li>
              <li><strong>Client intake</strong> — collect preliminary information before meetings</li>
              <li><strong>Service inquiries</strong> — answer "What do you specialize in?" questions</li>
              <li><strong>Callback scheduling</strong> — if the matter needs a human, schedule a callback</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Real Estate Pitch</div>
              <p>"Your next $500K listing lead is calling right now. If you don't answer in 5 minutes, they'll call your competitor. Wiil answers instantly, qualifies the lead, and books the showing — so you never lose a deal."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Immobilier & Services professionnels',
        body: (
          <>
            <h3>Immobilier</h3>
            <p>Les agents immobiliers vivent et meurent par leur temps de réponse aux prospects. Les études montrent que les prospects contactés dans les 5 minutes sont <strong>9 fois plus susceptibles de convertir</strong>.</p>
            <ul>
              <li><strong>Qualification des prospects</strong> — l'IA évalue le budget, le calendrier et les préférences</li>
              <li><strong>Planification des visites</strong> — réservation automatique de visites de propriété</li>
              <li><strong>Détails de propriété</strong> — répondre aux questions sur la superficie, les commodités</li>
              <li><strong>Recherche de propriété</strong> — associer les acheteurs aux annonces selon leurs critères</li>
              <li><strong>Calculateur de mensualités</strong> — estimer les paiements mensuels</li>
            </ul>
            <h3>Services professionnels (Droit, Comptabilité, Conseil)</h3>
            <ul>
              <li><strong>Réservation de consultation</strong> — planifier des consultations initiales 24/7</li>
              <li><strong>Accueil client</strong> — collecter les informations préliminaires avant les réunions</li>
              <li><strong>Demandes de services</strong> — répondre aux questions de spécialisation</li>
              <li><strong>Planification de rappel</strong> — planifier un rappel humain si nécessaire</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Argumentaire immobilier</div>
              <p>"Votre prochain prospect pour une propriété à 500K $ appelle en ce moment. Si vous ne répondez pas en 5 minutes, il appellera votre concurrent. Wiil répond instantanément, qualifie le prospect et réserve la visite."</p>
            </div>
          </>
        ),
      },
    },
    4: {
      en: {
        title: 'Handling Objections',
        body: (
          <>
            <p>Every sales rep faces objections. Here are the most common ones and how to handle them confidently.</p>
            <h3>Objection 1: "AI will sound robotic"</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Response:</strong> "Wiil uses ElevenLabs, the world's leading voice AI technology. Our assistants sound so natural that most callers don't realize they're talking to AI. Let me call you right now so you can hear it yourself."</p>
            </div>
            <h3>Objection 2: "We prefer human agents"</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Response:</strong> "Wiil doesn't replace your team — it augments them. Your AI handles the routine calls (appointment bookings, hours, FAQs) so your staff can focus on complex cases that truly need a human touch. Plus, Wiil transfers to your team whenever needed."</p>
            </div>
            <h3>Objection 3: "It's too expensive"</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Response:</strong> "Consider this: a single receptionist costs $3,000-5,000/month, works 8 hours a day, handles one call at a time, and takes vacations. Wiil works 24/7, handles unlimited calls simultaneously, and costs a fraction. The ROI is typically 5-10x."</p>
            </div>
            <h3>Objection 4: "We tried a chatbot before and it was terrible"</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Response:</strong> "Traditional chatbots follow rigid scripts and fail when customers go off-script. Wiil's AI understands natural language, handles complex conversations, and learns from every interaction. It's the difference between a vending machine and a personal assistant."</p>
            </div>
            <h3>Objection 5: "Our customers want to talk to a real person"</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Response:</strong> "Your customers want their problem solved quickly. Right now, 85% of calls go unanswered. Wiil ensures every caller gets an immediate response. And for customers who insist on a human, the AI seamlessly transfers the call."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Gestion des objections',
        body: (
          <>
            <p>Chaque commercial fait face à des objections. Voici les plus courantes et comment y répondre avec confiance.</p>
            <h3>Objection 1 : « L'IA va sonner robotique »</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Réponse :</strong> "Wiil utilise ElevenLabs, la technologie de voix IA leader mondial. Nos assistants sonnent si naturellement que la plupart des appelants ne réalisent pas qu'ils parlent à une IA. Laissez-moi vous appeler maintenant pour que vous puissiez l'entendre vous-même."</p>
            </div>
            <h3>Objection 2 : « Nous préférons les agents humains »</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Réponse :</strong> "Wiil ne remplace pas votre équipe — il la complète. Votre IA gère les appels routiniers (réservations, horaires, FAQ) pour que votre personnel se concentre sur les cas complexes. De plus, Wiil transfère à votre équipe quand c'est nécessaire."</p>
            </div>
            <h3>Objection 3 : « C'est trop cher »</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Réponse :</strong> "Considérez ceci : un seul réceptionniste coûte 3 000-5 000 $/mois, travaille 8h par jour, gère un appel à la fois et prend des vacances. Wiil fonctionne 24/7, gère des appels illimités simultanément et coûte une fraction. Le ROI est généralement de 5-10x."</p>
            </div>
            <h3>Objection 4 : « Nous avons essayé un chatbot et c'était terrible »</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Réponse :</strong> "Les chatbots traditionnels suivent des scripts rigides et échouent dès que le client sort du script. L'IA de Wiil comprend le langage naturel, gère des conversations complexes et apprend de chaque interaction. C'est la différence entre un distributeur automatique et un assistant personnel."</p>
            </div>
            <h3>Objection 5 : « Nos clients veulent parler à une vraie personne »</h3>
            <div className="lesson-callout lesson-callout--tip">
              <p><strong>Réponse :</strong> "Vos clients veulent que leur problème soit résolu rapidement. Actuellement, 85% des appels restent sans réponse. Wiil assure que chaque appelant reçoit une réponse immédiate. Et pour ceux qui insistent pour un humain, l'IA transfère l'appel de manière fluide."</p>
            </div>
          </>
        ),
      },
    },
  },

  // ====== MODULE 5: Pricing & Competitive Landscape ======
  5: {
    0: {
      en: {
        title: 'Pricing Tiers',
        body: (
          <>
            <p>Wiil offers a tiered pricing model designed to scale with businesses — from startups to enterprises.</p>
            <table className="lesson-table">
              <thead><tr><th>Tier</th><th>Target</th><th>Key Features</th></tr></thead>
              <tbody>
                <tr><td><strong>Free</strong></td><td>Trial/testing</td><td>Limited conversations, basic features, single channel</td></tr>
                <tr><td><strong>Basic</strong></td><td>Small businesses</td><td>Increased conversation limits, core services, web + phone</td></tr>
                <tr><td><strong>Professional</strong></td><td>Growing businesses</td><td>Higher limits, full service suite, API access, 300 req/min</td></tr>
                <tr><td><strong>Enterprise</strong></td><td>Large organizations</td><td>Custom limits, dedicated support, custom integrations, SLA</td></tr>
              </tbody>
            </table>
            <h3>What's Included in Every Tier</h3>
            <ul>
              <li>AI-powered phone and/or web assistant</li>
              <li>Natural voice (ElevenLabs) on phone channel</li>
              <li>Contact/lead capture (CRM)</li>
              <li>Console access (console.wiil.io)</li>
              <li>Conversation analytics</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Rate Limits by Tier</div>
              <p>Standard: 100 req/min | Professional: 300 req/min | Enterprise: Custom</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Niveaux de tarification',
        body: (
          <>
            <p>Wiil propose un modèle de tarification par paliers conçu pour évoluer avec les entreprises — des startups aux grandes entreprises.</p>
            <table className="lesson-table">
              <thead><tr><th>Niveau</th><th>Cible</th><th>Fonctionnalités clés</th></tr></thead>
              <tbody>
                <tr><td><strong>Gratuit</strong></td><td>Essai/test</td><td>Conversations limitées, fonctionnalités de base, canal unique</td></tr>
                <tr><td><strong>Basique</strong></td><td>Petites entreprises</td><td>Limites de conversation augmentées, services essentiels, web + téléphone</td></tr>
                <tr><td><strong>Professionnel</strong></td><td>Entreprises en croissance</td><td>Limites plus élevées, suite complète, accès API, 300 req/min</td></tr>
                <tr><td><strong>Entreprise</strong></td><td>Grandes organisations</td><td>Limites personnalisées, support dédié, intégrations personnalisées, SLA</td></tr>
              </tbody>
            </table>
            <h3>Ce qui est inclus dans chaque niveau</h3>
            <ul>
              <li>Assistant téléphonique et/ou web alimenté par l'IA</li>
              <li>Voix naturelle (ElevenLabs) sur le canal téléphonique</li>
              <li>Capture de contacts/prospects (CRM)</li>
              <li>Accès à la console (console.wiil.io)</li>
              <li>Analyses de conversations</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Limites de débit par niveau</div>
              <p>Standard : 100 req/min | Professionnel : 300 req/min | Entreprise : Personnalisé</p>
            </div>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'How to Talk About Pricing',
        body: (
          <>
            <h3>The ROI Framework</h3>
            <p>Never lead with price — lead with value. Use this framework:</p>
            <ol>
              <li><strong>Quantify the problem</strong> — "How many calls does your business miss per day?"</li>
              <li><strong>Calculate the cost</strong> — "At $X per appointment/order, that's $Y/month in lost revenue."</li>
              <li><strong>Show the solution cost</strong> — "Wiil costs less than a single missed appointment per day."</li>
              <li><strong>Anchor against alternatives</strong> — "A full-time receptionist costs $3,000-5,000/month."</li>
            </ol>
            <h3>Anchor Against Call Centers</h3>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">$3-5K</div>
                <div className="lesson-stat-label">Monthly cost per human agent</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">8 hrs</div>
                <div className="lesson-stat-label">Human shift length</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">1</div>
                <div className="lesson-stat-label">Calls at a time (human)</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">10K+</div>
                <div className="lesson-stat-label">Concurrent calls (Wiil)</div>
              </div>
            </div>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Golden Rule</div>
              <p>Always make pricing a conversation about ROI, not cost. The question isn't "Can we afford Wiil?" — it's "Can we afford NOT to have Wiil?"</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Comment parler de la tarification',
        body: (
          <>
            <h3>Le cadre ROI</h3>
            <p>Ne commencez jamais par le prix — commencez par la valeur. Utilisez ce cadre :</p>
            <ol>
              <li><strong>Quantifier le problème</strong> — "Combien d'appels votre entreprise manque-t-elle par jour ?"</li>
              <li><strong>Calculer le coût</strong> — "À X $ par rendez-vous/commande, c'est Y $/mois de revenus perdus."</li>
              <li><strong>Montrer le coût de la solution</strong> — "Wiil coûte moins qu'un seul rendez-vous manqué par jour."</li>
              <li><strong>Ancrer par rapport aux alternatives</strong> — "Un réceptionniste à temps plein coûte 3 000-5 000 $/mois."</li>
            </ol>
            <h3>Ancrer par rapport aux centres d'appels</h3>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">3-5K $</div>
                <div className="lesson-stat-label">Coût mensuel par agent humain</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">8 h</div>
                <div className="lesson-stat-label">Durée d'un poste humain</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">1</div>
                <div className="lesson-stat-label">Appel à la fois (humain)</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">10K+</div>
                <div className="lesson-stat-label">Appels simultanés (Wiil)</div>
              </div>
            </div>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Règle d'or</div>
              <p>Faites toujours de la tarification une conversation sur le ROI, pas sur le coût. La question n'est pas « Pouvons-nous nous permettre Wiil ? » — c'est « Pouvons-nous nous permettre de NE PAS avoir Wiil ? »</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'Competitive Landscape',
        body: (
          <>
            <h3>Wiil vs. Traditional IVR</h3>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>IVR</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td>Experience</td><td>"Press 1 for..." menus</td><td>Natural conversation</td></tr>
                <tr><td>Intelligence</td><td>Fixed menu tree</td><td>AI understanding</td></tr>
                <tr><td>Actions</td><td>Route calls only</td><td>Book, order, schedule</td></tr>
                <tr><td>Languages</td><td>Pre-recorded prompts</td><td>30+ languages, dynamic</td></tr>
              </tbody>
            </table>
            <h3>Wiil vs. Live Answering Services</h3>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>Live Answering</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td>Availability</td><td>Business hours</td><td>24/7/365</td></tr>
                <tr><td>Capacity</td><td>1 call at a time</td><td>10,000+ concurrent</td></tr>
                <tr><td>Cost</td><td>$3-5K/month/agent</td><td>Fraction of cost</td></tr>
                <tr><td>Consistency</td><td>Varies by person</td><td>100% consistent</td></tr>
                <tr><td>Transactions</td><td>Message taking only</td><td>Full booking/ordering</td></tr>
              </tbody>
            </table>
            <h3>Wiil vs. Other AI Platforms</h3>
            <p>Wiil's key differentiators vs. generic AI chatbot platforms:</p>
            <ul>
              <li><strong>True omnichannel</strong> — unified context across phone, web, and SMS</li>
              <li><strong>Built-in business services</strong> — appointments, orders, reservations, CRM included</li>
              <li><strong>Voice-first</strong> — phone channel with natural voice (most competitors are text-only)</li>
              <li><strong>Industry-specific</strong> — pre-built templates for 9+ industries</li>
            </ul>
          </>
        ),
      },
      fr: {
        title: 'Paysage concurrentiel',
        body: (
          <>
            <h3>Wiil vs. IVR Traditionnel</h3>
            <table className="lesson-table">
              <thead><tr><th>Fonctionnalité</th><th>IVR</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td>Expérience</td><td>Menus « Appuyez sur 1... »</td><td>Conversation naturelle</td></tr>
                <tr><td>Intelligence</td><td>Arborescence fixe</td><td>Compréhension IA</td></tr>
                <tr><td>Actions</td><td>Routage d'appels uniquement</td><td>Réserver, commander, planifier</td></tr>
                <tr><td>Langues</td><td>Messages pré-enregistrés</td><td>30+ langues, dynamique</td></tr>
              </tbody>
            </table>
            <h3>Wiil vs. Services de réponse en direct</h3>
            <table className="lesson-table">
              <thead><tr><th>Fonctionnalité</th><th>Réponse en direct</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td>Disponibilité</td><td>Heures ouvrables</td><td>24/7/365</td></tr>
                <tr><td>Capacité</td><td>1 appel à la fois</td><td>10 000+ simultanés</td></tr>
                <tr><td>Coût</td><td>3-5K $/mois/agent</td><td>Fraction du coût</td></tr>
                <tr><td>Cohérence</td><td>Varie selon la personne</td><td>100% cohérent</td></tr>
                <tr><td>Transactions</td><td>Prise de messages uniquement</td><td>Réservation/commande complète</td></tr>
              </tbody>
            </table>
            <h3>Wiil vs. Autres plateformes IA</h3>
            <p>Les différenciateurs clés de Wiil :</p>
            <ul>
              <li><strong>Vrai omnicanal</strong> — contexte unifié sur téléphone, web et SMS</li>
              <li><strong>Services métier intégrés</strong> — rendez-vous, commandes, réservations, CRM inclus</li>
              <li><strong>Voix d'abord</strong> — canal téléphonique avec voix naturelle</li>
              <li><strong>Spécifique par secteur</strong> — modèles pré-construits pour 9+ secteurs</li>
            </ul>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Closing the Deal',
        body: (
          <>
            <h3>The Wiil Sales Process</h3>
            <ol>
              <li><strong>Discovery</strong> — understand their pain points, call volume, current solution</li>
              <li><strong>Live Demo</strong> — show (don't tell) with a real phone call to a Wiil assistant</li>
              <li><strong>ROI Calculation</strong> — quantify their specific lost revenue from missed calls</li>
              <li><strong>Free Trial</strong> — offer the free tier so they can experience it firsthand</li>
              <li><strong>Onboarding</strong> — help them set up their assistant and go live</li>
            </ol>
            <h3>Free Trial Strategy</h3>
            <p>The free trial is your most powerful closing tool. Once a business experiences Wiil answering their calls for a week, they rarely go back. Key steps:</p>
            <ul>
              <li>Help them configure their assistant with their specific services</li>
              <li>Set up their phone number or web widget</li>
              <li>Check in after 2-3 days to review conversations and value delivered</li>
              <li>Present upgrade options based on their actual usage data</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Closing Line</div>
              <p>"Based on what we've seen this week, Wiil handled X calls that would have gone unanswered. At your average appointment value, that's $Y in recovered revenue. The Professional plan would cost you less than one day's worth of those recovered appointments."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Conclure la vente',
        body: (
          <>
            <h3>Le processus de vente Wiil</h3>
            <ol>
              <li><strong>Découverte</strong> — comprendre leurs points de douleur, volume d'appels, solution actuelle</li>
              <li><strong>Démo en direct</strong> — montrer (ne pas dire) avec un vrai appel à un assistant Wiil</li>
              <li><strong>Calcul du ROI</strong> — quantifier leur revenu perdu spécifique des appels manqués</li>
              <li><strong>Essai gratuit</strong> — offrir le niveau gratuit pour qu'ils puissent l'expérimenter</li>
              <li><strong>Onboarding</strong> — les aider à configurer leur assistant et à démarrer</li>
            </ol>
            <h3>Stratégie d'essai gratuit</h3>
            <p>L'essai gratuit est votre outil de closing le plus puissant. Une fois qu'une entreprise expérimente Wiil répondant à leurs appels pendant une semaine, elle revient rarement en arrière.</p>
            <ul>
              <li>Aidez-les à configurer leur assistant avec leurs services spécifiques</li>
              <li>Mettez en place leur numéro de téléphone ou widget web</li>
              <li>Faites un suivi après 2-3 jours pour revoir les conversations et la valeur apportée</li>
              <li>Présentez les options de mise à niveau basées sur leurs données d'utilisation réelles</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Phrase de closing</div>
              <p>"D'après ce que nous avons vu cette semaine, Wiil a géré X appels qui seraient restés sans réponse. À la valeur moyenne de vos rendez-vous, c'est Y $ de revenus récupérés. Le plan Professionnel vous coûterait moins qu'une journée de ces rendez-vous récupérés."</p>
            </div>
          </>
        ),
      },
    },
  },

  // ====== MODULE 6: Technical Overview & Demo Skills ======
  6: {
    0: {
      en: {
        title: 'Architecture at a Glance',
        body: (
          <>
            <p>You don't need to be a developer to sell Wiil, but understanding the architecture at a high level helps you answer technical questions with confidence.</p>
            <h3>Infrastructure</h3>
            <ul>
              <li><strong>Cloud:</strong> Google Cloud Platform (GCP) — enterprise-grade reliability</li>
              <li><strong>Architecture:</strong> Microservices — each component scales independently</li>
              <li><strong>Voice AI:</strong> ElevenLabs for text-to-speech, Deepgram for speech-to-text</li>
              <li><strong>LLMs:</strong> Best-in-class models from OpenAI, Anthropic, and Google</li>
            </ul>
            <h3>Three Integration Points</h3>
            <ol>
              <li><strong>Conversations</strong> — connecting AI agents to customers across channels</li>
              <li><strong>Instructions</strong> — defining how the AI behaves, what it knows, and its guardrails</li>
              <li><strong>Transactions</strong> — business outcomes (appointments, orders, reservations)</li>
            </ol>
            <h3>Voice Processing Pipeline</h3>
            <p>For phone calls: <strong>Customer speaks → STT (Deepgram) → AI Agent (LLM) → TTS (ElevenLabs) → Customer hears response</strong></p>
            <p>This entire pipeline executes in under 1 second, creating a natural conversation flow.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">For Technical Buyers</div>
              <p>Wiil offers a full REST API, JavaScript SDK (wiil-js), and webhook integrations. Enterprise clients can integrate Wiil deeply into their existing tech stack.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Architecture en un coup d\'oeil',
        body: (
          <>
            <p>Vous n'avez pas besoin d'être développeur pour vendre Wiil, mais comprendre l'architecture à haut niveau vous aide à répondre aux questions techniques avec confiance.</p>
            <h3>Infrastructure</h3>
            <ul>
              <li><strong>Cloud :</strong> Google Cloud Platform (GCP) — fiabilité de niveau entreprise</li>
              <li><strong>Architecture :</strong> Microservices — chaque composant évolue indépendamment</li>
              <li><strong>Voix IA :</strong> ElevenLabs pour le text-to-speech, Deepgram pour le speech-to-text</li>
              <li><strong>LLMs :</strong> Modèles de premier plan d'OpenAI, Anthropic et Google</li>
            </ul>
            <h3>Trois points d'intégration</h3>
            <ol>
              <li><strong>Conversations</strong> — connecter les agents IA aux clients sur tous les canaux</li>
              <li><strong>Instructions</strong> — définir comment l'IA se comporte et ce qu'elle sait</li>
              <li><strong>Transactions</strong> — résultats métier (rendez-vous, commandes, réservations)</li>
            </ol>
            <h3>Pipeline de traitement vocal</h3>
            <p>Pour les appels : <strong>Le client parle → STT (Deepgram) → Agent IA (LLM) → TTS (ElevenLabs) → Le client entend la réponse</strong></p>
            <p>Ce pipeline s'exécute en moins d'une seconde, créant un flux de conversation naturel.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Pour les acheteurs techniques</div>
              <p>Wiil offre une API REST complète, un SDK JavaScript (wiil-js) et des intégrations webhook. Les clients Enterprise peuvent intégrer Wiil profondément dans leur stack technologique existante.</p>
            </div>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'The Wiil Console',
        body: (
          <>
            <p>The <strong>Wiil Console</strong> (console.wiil.io) is the management dashboard where businesses configure, deploy, and monitor their AI assistants.</p>
            <h3>Key Console Features</h3>
            <ul>
              <li><strong>Agent Configuration</strong> — name your AI, set its role, define instructions and guardrails</li>
              <li><strong>Deployment Management</strong> — create and manage phone, web, and SMS deployments</li>
              <li><strong>Conversation Review</strong> — read transcripts, listen to recordings, track sentiment</li>
              <li><strong>Business Services</strong> — manage appointments, orders, reservations, products, menus</li>
              <li><strong>Knowledge Sources</strong> — upload FAQs and documentation for the AI to reference</li>
              <li><strong>Analytics</strong> — call volume, conversation outcomes, customer sentiment trends</li>
              <li><strong>API Keys</strong> — generate and manage API keys under Settings</li>
            </ul>
            <h3>Setup Workflow in Console</h3>
            <ol>
              <li>Create a Project</li>
              <li>Define Instruction Configuration (role, greeting, behavior, guardrails)</li>
              <li>Create Agent Configuration (link instructions + model)</li>
              <li>Purchase phone number or create web channel</li>
              <li>Create Deployment (links everything together)</li>
              <li>Go live!</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Demo Tip</div>
              <p>During sales demos, walk through the console to show how easy setup is. The visual dashboard helps non-technical buyers feel comfortable with the platform.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'La console Wiil',
        body: (
          <>
            <p>La <strong>Console Wiil</strong> (console.wiil.io) est le tableau de bord de gestion où les entreprises configurent, déploient et surveillent leurs assistants IA.</p>
            <h3>Fonctionnalités clés de la console</h3>
            <ul>
              <li><strong>Configuration d'agent</strong> — nommer votre IA, définir son rôle, ses instructions et ses garde-fous</li>
              <li><strong>Gestion des déploiements</strong> — créer et gérer les déploiements téléphone, web et SMS</li>
              <li><strong>Revue des conversations</strong> — lire les transcriptions, écouter les enregistrements, suivre le sentiment</li>
              <li><strong>Services métier</strong> — gérer les rendez-vous, commandes, réservations, produits, menus</li>
              <li><strong>Sources de connaissances</strong> — télécharger des FAQ et de la documentation pour l'IA</li>
              <li><strong>Analyses</strong> — volume d'appels, résultats des conversations, tendances de sentiment</li>
              <li><strong>Clés API</strong> — générer et gérer les clés API dans les Paramètres</li>
            </ul>
            <h3>Workflow de configuration dans la console</h3>
            <ol>
              <li>Créer un projet</li>
              <li>Définir la configuration d'instructions (rôle, accueil, comportement, garde-fous)</li>
              <li>Créer la configuration d'agent (lier instructions + modèle)</li>
              <li>Acheter un numéro de téléphone ou créer un canal web</li>
              <li>Créer un déploiement (lie tout ensemble)</li>
              <li>Passer en production !</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil démo</div>
              <p>Pendant les démos commerciales, parcourez la console pour montrer la facilité de configuration. Le tableau de bord visuel aide les acheteurs non-techniques à se sentir à l'aise.</p>
            </div>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'REST API & wiil-js SDK',
        body: (
          <>
            <p>For technical buyers and developer audiences, Wiil offers a comprehensive REST API and a JavaScript/TypeScript SDK for programmatic control.</p>
            <h3>REST API</h3>
            <ul>
              <li><strong>Base URL:</strong> https://api.wiil.io/v1</li>
              <li><strong>Auth:</strong> API key via X-WIIL-API-Key header</li>
              <li><strong>Format:</strong> JSON request/response</li>
            </ul>
            <h3>Dynamic Agent API (Key Selling Point)</h3>
            <p>The Dynamic Agent API lets developers deploy a fully functional AI assistant with a <strong>single API call</strong>. Compare this to the traditional 7+ step setup:</p>
            <table className="lesson-table">
              <thead><tr><th>Aspect</th><th>Dynamic Setup</th><th>Traditional</th></tr></thead>
              <tbody>
                <tr><td>API Calls</td><td>1</td><td>7+</td></tr>
                <tr><td>Config Linking</td><td>Automatic</td><td>Manual</td></tr>
                <tr><td>Time to Deploy</td><td>Minutes</td><td>Hours</td></tr>
                <tr><td>Best For</td><td>Rapid deployment</td><td>Fine-grained control</td></tr>
              </tbody>
            </table>
            <h3>wiil-js SDK</h3>
            <p>Install via npm: <strong>npm install wiil-js</strong></p>
            <p>The SDK provides typed methods for all API operations, making integration straightforward for JavaScript/TypeScript developers.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">For Sales Conversations</div>
              <p>You don't need to know the API details — just know that Wiil can be integrated into any existing tech stack via API, and the SDK makes it easy for developers.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'API REST & SDK wiil-js',
        body: (
          <>
            <p>Pour les acheteurs techniques, Wiil offre une API REST complète et un SDK JavaScript/TypeScript pour le contrôle programmatique.</p>
            <h3>API REST</h3>
            <ul>
              <li><strong>URL de base :</strong> https://api.wiil.io/v1</li>
              <li><strong>Auth :</strong> Clé API via l'en-tête X-WIIL-API-Key</li>
              <li><strong>Format :</strong> Requête/réponse JSON</li>
            </ul>
            <h3>API Dynamic Agent (Argument de vente clé)</h3>
            <p>L'API Dynamic Agent permet de déployer un assistant IA fonctionnel avec <strong>un seul appel API</strong>. Comparez avec la configuration traditionnelle en 7+ étapes :</p>
            <table className="lesson-table">
              <thead><tr><th>Aspect</th><th>Configuration dynamique</th><th>Traditionnelle</th></tr></thead>
              <tbody>
                <tr><td>Appels API</td><td>1</td><td>7+</td></tr>
                <tr><td>Liaison config</td><td>Automatique</td><td>Manuelle</td></tr>
                <tr><td>Temps de déploiement</td><td>Minutes</td><td>Heures</td></tr>
                <tr><td>Idéal pour</td><td>Déploiement rapide</td><td>Contrôle précis</td></tr>
              </tbody>
            </table>
            <h3>SDK wiil-js</h3>
            <p>Installation via npm : <strong>npm install wiil-js</strong></p>
            <p>Le SDK fournit des méthodes typées pour toutes les opérations API.</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Pour les conversations commerciales</div>
              <p>Vous n'avez pas besoin de connaître les détails de l'API — sachez simplement que Wiil peut s'intégrer à n'importe quel stack technologique existant via API.</p>
            </div>
          </>
        ),
      },
    },
    3: {
      en: {
        title: 'Running a Live Demo',
        body: (
          <>
            <p>The live demo is your most powerful sales tool. Here's a step-by-step script for running an effective demo.</p>
            <h3>Before the Demo</h3>
            <ol>
              <li>Configure a Wiil assistant tailored to the prospect's industry</li>
              <li>Set up relevant services (appointments, menu orders, etc.)</li>
              <li>Test the assistant yourself — make sure it handles their specific use cases</li>
              <li>Prepare the phone number and/or web widget URL to share</li>
            </ol>
            <h3>Demo Script (15 minutes)</h3>
            <ol>
              <li><strong>[2 min] Open with the problem</strong> — "How many calls does your team miss per day?"</li>
              <li><strong>[3 min] Show the console</strong> — walk through agent setup (how easy it is)</li>
              <li><strong>[5 min] Live call</strong> — have the prospect call the Wiil number. Let them interact naturally. This is the wow moment.</li>
              <li><strong>[3 min] Show results</strong> — open the console and show the conversation transcript, captured contact, and booked appointment/order</li>
              <li><strong>[2 min] Close</strong> — "This is what every missed call could look like. Want to try it with your real services?"</li>
            </ol>
            <h3>Demo Tips</h3>
            <ul>
              <li>Let the prospect discover features by asking questions naturally</li>
              <li>If the AI doesn't know something, show how easy it is to add knowledge</li>
              <li>Always have a backup recording in case of network issues</li>
              <li>Show the web widget too — open it on their actual website if possible</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">The Closer</div>
              <p>End every demo with: "Everything you just saw can be live for your business within 24 hours. Shall we get started with the free trial?"</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Réaliser une démo en direct',
        body: (
          <>
            <p>La démo en direct est votre outil de vente le plus puissant. Voici un script étape par étape pour une démo efficace.</p>
            <h3>Avant la démo</h3>
            <ol>
              <li>Configurer un assistant Wiil adapté au secteur du prospect</li>
              <li>Mettre en place les services pertinents (rendez-vous, commandes menu, etc.)</li>
              <li>Tester l'assistant vous-même — assurez-vous qu'il gère leurs cas d'utilisation</li>
              <li>Préparer le numéro de téléphone et/ou l'URL du widget web à partager</li>
            </ol>
            <h3>Script de démo (15 minutes)</h3>
            <ol>
              <li><strong>[2 min] Ouvrir avec le problème</strong> — "Combien d'appels votre équipe manque-t-elle par jour ?"</li>
              <li><strong>[3 min] Montrer la console</strong> — parcourir la configuration de l'agent (montrer la simplicité)</li>
              <li><strong>[5 min] Appel en direct</strong> — faire appeler le numéro Wiil par le prospect. Le laisser interagir naturellement. C'est le moment wow.</li>
              <li><strong>[3 min] Montrer les résultats</strong> — ouvrir la console et montrer la transcription, le contact capturé et le rendez-vous/commande</li>
              <li><strong>[2 min] Conclure</strong> — "C'est ce que chaque appel manqué pourrait donner. Voulez-vous l'essayer avec vos vrais services ?"</li>
            </ol>
            <h3>Conseils de démo</h3>
            <ul>
              <li>Laissez le prospect découvrir les fonctionnalités en posant des questions naturellement</li>
              <li>Si l'IA ne sait pas quelque chose, montrez comme il est facile d'ajouter des connaissances</li>
              <li>Ayez toujours un enregistrement de secours en cas de problème réseau</li>
              <li>Montrez aussi le widget web — ouvrez-le sur leur site si possible</li>
            </ul>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">La phrase finale</div>
              <p>Terminez chaque démo avec : "Tout ce que vous venez de voir peut être en production pour votre entreprise sous 24 heures. On commence avec l'essai gratuit ?"</p>
            </div>
          </>
        ),
      },
    },
  },
};

export default function LessonContent({ moduleId, lessonIndex }) {
  const { language } = useTranslation();
  const lesson = content[moduleId]?.[lessonIndex]?.[language] || content[moduleId]?.[lessonIndex]?.en;

  if (!lesson) {
    return <div className="lesson-content"><p>Lesson content not available.</p></div>;
  }

  return (
    <div className="lesson-content fade-in">
      <h2>{lesson.title}</h2>
      {lesson.body}
    </div>
  );
}
