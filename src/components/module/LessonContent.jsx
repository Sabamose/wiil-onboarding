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
            <p>Wiil is a <strong>Communication as a Service (CaaS)</strong> platform that deploys AI-powered virtual assistants to handle the entirety of a business's customer communications — across phone calls, web chat, SMS, and mobile app channels. Rather than offering a single chatbot or a simple IVR replacement, Wiil provides a full-stack communication layer that plugs into a business's operations, executes real transactions, and feeds structured data back to the business.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Key Definition: Communication as a Service (CaaS)</div>
              <p><strong>CaaS</strong> means businesses subscribe to Wiil's AI communication infrastructure as a managed service. They do not build bots, hire developers, or manage telephony. Wiil handles the entire communication stack — from provisioning phone numbers to training the AI agent on business-specific data to routing calls and messages across channels. Think of it as "Twilio + AI Agent + CRM" delivered as a single subscription.</p>
            </div>

            <h3>How Wiil Differs from Chatbots, IVR, and Call Centers</h3>
            <p>It is critical to understand the difference between Wiil and legacy solutions, because prospects will ask. Here is the precise comparison:</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Dimension</th><th>Traditional IVR</th><th>Basic Chatbot</th><th>Human Call Center</th><th>Wiil CaaS</th></tr>
              </thead>
              <tbody>
                <tr><td>Conversation style</td><td>Rigid menu trees ("Press 1 for...")</td><td>Keyword matching, limited NLU</td><td>Natural but inconsistent</td><td>Natural language, multi-turn, contextual</td></tr>
                <tr><td>Channels</td><td>Phone only</td><td>Web chat only</td><td>Phone + sometimes chat</td><td>Phone, Web (text/voice/unified), SMS, Mobile</td></tr>
                <tr><td>Can execute actions</td><td>No (routes to humans)</td><td>Limited (FAQ only)</td><td>Yes (slow, error-prone)</td><td>Yes — books, orders, reserves, captures leads in real time</td></tr>
                <tr><td>Availability</td><td>24/7 but useless off-hours</td><td>24/7 for text</td><td>8-12 hrs/day, business days</td><td>24/7 across all channels</td></tr>
                <tr><td>Scalability</td><td>Infinite but no value</td><td>Moderate</td><td>Linear cost per agent</td><td>10,000+ concurrent conversations</td></tr>
                <tr><td>Languages</td><td>1-3 pre-recorded</td><td>1-2 usually</td><td>1-3 per agent</td><td>30+ with auto-detection</td></tr>
                <tr><td>Data output</td><td>None / call logs</td><td>Chat transcripts</td><td>Manual CRM entry</td><td>Structured data: contacts, appointments, orders, analytics</td></tr>
              </tbody>
            </table>

            <h3>The 7 Platform Services</h3>
            <p>Wiil is not just a conversational AI — it is a platform with seven distinct operational services that the AI agent can invoke during conversations to execute real business transactions:</p>
            <table className="lesson-table">
              <thead>
                <tr><th>#</th><th>Service</th><th>What It Does</th><th>Key Actions</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td><strong>Appointments</strong></td><td>Full appointment lifecycle management</td><td>Book, reschedule, cancel, remind, assign provider</td></tr>
                <tr><td>2</td><td><strong>Products</strong></td><td>Product catalog and ordering</td><td>Browse, search, check stock, place orders, track status</td></tr>
                <tr><td>3</td><td><strong>Menu Orders</strong></td><td>Restaurant/food service ordering</td><td>View menu, customize items, place dine-in/takeout/delivery orders</td></tr>
                <tr><td>4</td><td><strong>Reservations</strong></td><td>Resource reservation (tables, rooms, rentals)</td><td>Check availability, reserve, modify, cancel</td></tr>
                <tr><td>5</td><td><strong>Inventory</strong></td><td>Stock level tracking</td><td>Query availability, low-stock alerts, bulk import</td></tr>
                <tr><td>6</td><td><strong>Contacts</strong></td><td>Automated CRM / lead capture</td><td>Collect name, phone, email during conversation; auto-create profiles</td></tr>
                <tr><td>7</td><td><strong>Notifications</strong></td><td>Outbound messaging</td><td>Appointment reminders, order confirmations, follow-up sequences</td></tr>
              </tbody>
            </table>

            <h3>The 3 Channel Types</h3>
            <p>Every Wiil deployment operates through one of three channel types, each with its own technical identifier and provisioning flow:</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">Phone</div>
                <div className="lesson-stat-label">Voice calls via E.164 numbers — STT/TTS pipeline — ~5 min setup</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">Web</div>
                <div className="lesson-stat-label">Chat + voice widget via URL — Text/Voice/Unified modes — ~2 min setup</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">SMS</div>
                <div className="lesson-stat-label">Two-way text messaging via E.164 — auto-created with phone — ~5 min setup</div>
              </div>
            </div>

            <h3>Technical Architecture Overview</h3>
            <p>Under the hood, Wiil is a cloud-native platform built on <strong>Google Cloud Platform (GCP)</strong> and composed of <strong>14 microservices</strong> that work together to power every conversation. Here is the high-level architecture:</p>
            <ul>
              <li><strong>Infrastructure:</strong> GCP (Cloud Run, Cloud SQL, Pub/Sub, Cloud Storage, Cloud Functions)</li>
              <li><strong>Speech-to-Text (STT):</strong> Deepgram (nova-2, recommended), with fallbacks to OpenAI Whisper, Google Cloud Speech, and Cartesia</li>
              <li><strong>Text-to-Speech (TTS):</strong> ElevenLabs (eleven_turbo_v2, recommended), with fallbacks to OpenAI TTS, Google Cloud TTS, and Cartesia</li>
              <li><strong>LLM Providers:</strong> OpenAI (GPT-4o), Anthropic (Claude), and Google (Gemini) — configurable per agent</li>
              <li><strong>Telephony:</strong> Twilio for phone number provisioning, call routing, and SMS delivery</li>
              <li><strong>Real-time communication:</strong> WebRTC for browser-based voice, WebSocket for streaming</li>
              <li><strong>API Layer:</strong> RESTful API at api.wiil.io with X-WIIL-API-Key authentication</li>
            </ul>

            <h3>How Business Data Flows Through Wiil</h3>
            <p>Understanding the data flow is essential for explaining value to prospects. Here is the complete cycle:</p>
            <ol>
              <li><strong>Business uploads data</strong> — Products, menu items, service catalog, availability, business hours, FAQs, and custom instructions are entered via the Console or imported via CSV/Excel/JSON</li>
              <li><strong>AI agent accesses data on-the-fly</strong> — During a live conversation, the agent queries the business's data in real time. When a customer asks "Do you have the iPhone 16 in stock?", the agent queries the Products and Inventory services instantly</li>
              <li><strong>Agent executes transactions</strong> — The agent does not just answer questions; it performs actions. It creates appointment records, places orders, captures contact information, and makes reservations — all within the conversation flow</li>
              <li><strong>Results flow back to the business</strong> — Every transaction, contact, and conversation is stored and visible in the Console. Businesses see new appointments on their calendar, new orders in their queue, new leads in their CRM — all generated automatically by the AI</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">The "CRM for AI Agents" Vision</div>
              <p>Wiil's long-term vision is to become the data platform for AI-driven customer interactions. The real value is not just the conversations — it is the structured business data the agents produce: qualified leads, booked appointments, completed orders, customer preferences. This is why we call it "the CRM for AI Agents."</p>
            </div>

            <h3>Console V3: Business Mode vs Developer Mode</h3>
            <p>The Wiil Console (console.wiil.io) is the web dashboard where businesses manage everything. Console V3 introduces a dual-mode toggle:</p>
            <ul>
              <li><strong>Business Mode:</strong> Simplified interface for business users — view conversations, manage appointments, review orders, check analytics. No technical jargon. Designed for the business owner or office manager who will use Wiil daily.</li>
              <li><strong>Developer Mode:</strong> Full technical access — API keys, deployment configurations, agent config JSON, instruction editing, webhook URLs, channel management, and advanced settings. Designed for technical teams or Wiil staff during setup.</li>
            </ul>
            <p>This dual-mode approach is a key selling point: the platform is powerful enough for developers but simple enough for non-technical business owners.</p>
          </>
        ),
      },
      fr: {
        title: "Qu'est-ce que Wiil ?",
        body: (
          <>
            <p>Wiil est une plateforme <strong>Communication as a Service (CaaS)</strong> qui deploie des assistants virtuels alimentes par l'IA pour gerer l'integralite des communications clients d'une entreprise — par telephone, chat web, SMS et application mobile. Plutot que d'offrir un simple chatbot ou un remplacement d'IVR, Wiil fournit une couche de communication complete qui se connecte aux operations de l'entreprise, execute de vraies transactions et renvoie des donnees structurees a l'entreprise.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Definition cle : Communication as a Service (CaaS)</div>
              <p><strong>CaaS</strong> signifie que les entreprises s'abonnent a l'infrastructure de communication IA de Wiil en tant que service gere. Elles ne construisent pas de bots, n'embauchent pas de developpeurs et ne gerent pas la telephonie. Wiil gere l'ensemble de la pile de communication — de l'approvisionnement des numeros de telephone a la formation de l'agent IA sur les donnees specifiques de l'entreprise, en passant par le routage des appels et messages sur tous les canaux. Pensez-y comme "Twilio + Agent IA + CRM" livre en un seul abonnement.</p>
            </div>

            <h3>Comment Wiil se differencie des chatbots, IVR et centres d'appels</h3>
            <p>Il est essentiel de comprendre la difference entre Wiil et les solutions existantes, car les prospects poseront la question. Voici la comparaison precise :</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Dimension</th><th>IVR traditionnel</th><th>Chatbot basique</th><th>Centre d'appels humain</th><th>Wiil CaaS</th></tr>
              </thead>
              <tbody>
                <tr><td>Style de conversation</td><td>Menus rigides ("Appuyez sur 1 pour...")</td><td>Correspondance de mots-cles, NLU limite</td><td>Naturel mais incoherent</td><td>Langage naturel, multi-tours, contextuel</td></tr>
                <tr><td>Canaux</td><td>Telephone uniquement</td><td>Chat web uniquement</td><td>Telephone + parfois chat</td><td>Telephone, Web (texte/voix/unifie), SMS, Mobile</td></tr>
                <tr><td>Execute des actions</td><td>Non (redirige vers des humains)</td><td>Limite (FAQ uniquement)</td><td>Oui (lent, sujet aux erreurs)</td><td>Oui — reserve, commande, capture des leads en temps reel</td></tr>
                <tr><td>Disponibilite</td><td>24/7 mais inutile hors horaires</td><td>24/7 pour le texte</td><td>8-12h/jour, jours ouvrables</td><td>24/7 sur tous les canaux</td></tr>
                <tr><td>Scalabilite</td><td>Infinie mais sans valeur</td><td>Moderee</td><td>Cout lineaire par agent</td><td>10 000+ conversations simultanees</td></tr>
                <tr><td>Langues</td><td>1-3 pre-enregistrees</td><td>1-2 generalement</td><td>1-3 par agent</td><td>30+ avec detection automatique</td></tr>
                <tr><td>Donnees produites</td><td>Aucune / journaux d'appels</td><td>Transcriptions chat</td><td>Saisie CRM manuelle</td><td>Donnees structurees : contacts, RDV, commandes, analytics</td></tr>
              </tbody>
            </table>

            <h3>Les 7 services de plateforme</h3>
            <p>Wiil n'est pas seulement une IA conversationnelle — c'est une plateforme avec sept services operationnels distincts que l'agent IA peut invoquer pendant les conversations pour executer de vraies transactions commerciales :</p>
            <table className="lesson-table">
              <thead>
                <tr><th>#</th><th>Service</th><th>Ce qu'il fait</th><th>Actions cles</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td><strong>Rendez-vous</strong></td><td>Gestion complete du cycle de vie des RDV</td><td>Reserver, replanifier, annuler, rappeler, assigner un prestataire</td></tr>
                <tr><td>2</td><td><strong>Produits</strong></td><td>Catalogue de produits et commandes</td><td>Parcourir, rechercher, verifier le stock, passer des commandes</td></tr>
                <tr><td>3</td><td><strong>Commandes menu</strong></td><td>Commandes de restauration</td><td>Voir le menu, personnaliser, commander sur place/a emporter/livraison</td></tr>
                <tr><td>4</td><td><strong>Reservations</strong></td><td>Reservation de ressources (tables, chambres, locations)</td><td>Verifier la disponibilite, reserver, modifier, annuler</td></tr>
                <tr><td>5</td><td><strong>Inventaire</strong></td><td>Suivi des niveaux de stock</td><td>Interroger la disponibilite, alertes de stock bas, import en masse</td></tr>
                <tr><td>6</td><td><strong>Contacts</strong></td><td>CRM automatise / capture de leads</td><td>Collecter nom, telephone, email pendant la conversation ; creation auto de profils</td></tr>
                <tr><td>7</td><td><strong>Notifications</strong></td><td>Messagerie sortante</td><td>Rappels de RDV, confirmations de commande, sequences de suivi</td></tr>
              </tbody>
            </table>

            <h3>Les 3 types de canaux</h3>
            <p>Chaque deploiement Wiil fonctionne via l'un des trois types de canaux, chacun avec son propre identifiant technique et flux de provisionnement :</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">Telephone</div>
                <div className="lesson-stat-label">Appels vocaux via numeros E.164 — pipeline STT/TTS — ~5 min de configuration</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">Web</div>
                <div className="lesson-stat-label">Widget chat + voix via URL — modes Texte/Voix/Unifie — ~2 min de configuration</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">SMS</div>
                <div className="lesson-stat-label">Messagerie texte bidirectionnelle via E.164 — cree auto avec le telephone — ~5 min</div>
              </div>
            </div>

            <h3>Architecture technique</h3>
            <p>Sous le capot, Wiil est une plateforme cloud-native construite sur <strong>Google Cloud Platform (GCP)</strong> et composee de <strong>14 microservices</strong> qui fonctionnent ensemble pour alimenter chaque conversation :</p>
            <ul>
              <li><strong>Infrastructure :</strong> GCP (Cloud Run, Cloud SQL, Pub/Sub, Cloud Storage, Cloud Functions)</li>
              <li><strong>Speech-to-Text (STT) :</strong> Deepgram (nova-2, recommande), avec repli vers OpenAI Whisper, Google Cloud Speech et Cartesia</li>
              <li><strong>Text-to-Speech (TTS) :</strong> ElevenLabs (eleven_turbo_v2, recommande), avec repli vers OpenAI TTS, Google Cloud TTS et Cartesia</li>
              <li><strong>Fournisseurs LLM :</strong> OpenAI (GPT-4o), Anthropic (Claude) et Google (Gemini) — configurable par agent</li>
              <li><strong>Telephonie :</strong> Twilio pour l'approvisionnement des numeros, le routage des appels et la livraison SMS</li>
              <li><strong>Communication temps reel :</strong> WebRTC pour la voix dans le navigateur, WebSocket pour le streaming</li>
              <li><strong>Couche API :</strong> API RESTful sur api.wiil.io avec authentification X-WIIL-API-Key</li>
            </ul>

            <h3>Comment les donnees commerciales circulent dans Wiil</h3>
            <p>Comprendre le flux de donnees est essentiel pour expliquer la valeur aux prospects. Voici le cycle complet :</p>
            <ol>
              <li><strong>L'entreprise telecharge ses donnees</strong> — Produits, articles de menu, catalogue de services, disponibilites, horaires, FAQ et instructions personnalisees sont saisis via la Console ou importes via CSV/Excel/JSON</li>
              <li><strong>L'agent IA accede aux donnees en temps reel</strong> — Pendant une conversation en direct, l'agent interroge les donnees de l'entreprise instantanement. Quand un client demande "Avez-vous l'iPhone 16 en stock ?", l'agent interroge les services Produits et Inventaire</li>
              <li><strong>L'agent execute des transactions</strong> — L'agent ne se contente pas de repondre aux questions ; il effectue des actions. Il cree des rendez-vous, passe des commandes, capture des informations de contact et fait des reservations — tout dans le flux de la conversation</li>
              <li><strong>Les resultats reviennent a l'entreprise</strong> — Chaque transaction, contact et conversation est stocke et visible dans la Console. Les entreprises voient les nouveaux RDV dans leur calendrier, les nouvelles commandes dans leur file d'attente, les nouveaux leads dans leur CRM — tout genere automatiquement par l'IA</li>
            </ol>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">La vision "CRM pour agents IA"</div>
              <p>La vision a long terme de Wiil est de devenir la plateforme de donnees pour les interactions client pilotees par l'IA. La vraie valeur n'est pas seulement les conversations — ce sont les donnees commerciales structurees que les agents produisent : leads qualifies, rendez-vous reserves, commandes completees, preferences clients. C'est pourquoi nous l'appelons "le CRM pour agents IA".</p>
            </div>

            <h3>Console V3 : Mode Business vs Mode Developpeur</h3>
            <p>La Console Wiil (console.wiil.io) est le tableau de bord web ou les entreprises gerent tout. Console V3 introduit un basculement double mode :</p>
            <ul>
              <li><strong>Mode Business :</strong> Interface simplifiee pour les utilisateurs metier — voir les conversations, gerer les rendez-vous, examiner les commandes, consulter les analyses. Aucun jargon technique. Concu pour le proprietaire d'entreprise ou le responsable de bureau.</li>
              <li><strong>Mode Developpeur :</strong> Acces technique complet — cles API, configurations de deploiement, JSON de config d'agent, edition d'instructions, URLs webhook, gestion des canaux et parametres avances. Concu pour les equipes techniques ou le personnel Wiil lors de la mise en place.</li>
            </ul>
            <p>Cette approche double mode est un argument de vente cle : la plateforme est assez puissante pour les developpeurs mais assez simple pour les proprietaires d'entreprise non techniques.</p>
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
            <p>Wiil is designed for <strong>any business that receives customer calls and needs to execute transactions</strong> — appointments, orders, reservations, or lead capture. The platform auto-configures itself based on the business's industry, activating the right combination of services automatically during onboarding.</p>

            <h3>Industry Auto-Configuration</h3>
            <p>When a business selects its industry during setup, Wiil automatically enables the relevant platform services. Here is exactly what gets activated per industry:</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Industry</th><th>Auto-Enabled Services</th><th>Primary AI Actions</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Healthcare</strong></td><td>Appointments, Contacts, Notifications</td><td>Book patient visits, send reminders, capture insurance info, triage urgency</td></tr>
                <tr><td><strong>Hospitality & Hotels</strong></td><td>Reservations, Menu Orders, Appointments</td><td>Reserve rooms, handle room service orders, book spa appointments</td></tr>
                <tr><td><strong>Restaurants</strong></td><td>Reservations, Menu Orders, Contacts</td><td>Reserve tables, take takeout/delivery orders, handle allergen questions</td></tr>
                <tr><td><strong>Retail & E-commerce</strong></td><td>Products, Inventory, Contacts</td><td>Search products, check stock, place orders, track deliveries</td></tr>
                <tr><td><strong>Real Estate</strong></td><td>Contacts, Appointments</td><td>Qualify leads (budget/timeline/preferences), schedule showings, answer property questions</td></tr>
                <tr><td><strong>Automotive</strong></td><td>Appointments, Products, Inventory</td><td>Schedule test drives and service, check vehicle/parts availability, place parts orders</td></tr>
                <tr><td><strong>Beauty & Personal Care</strong></td><td>Appointments, Products, Inventory</td><td>Book stylist/therapist, sell products, manage waitlists</td></tr>
                <tr><td><strong>Professional Services</strong></td><td>Appointments, Contacts</td><td>Schedule consultations, collect intake info, handle callback requests</td></tr>
                <tr><td><strong>Fitness & Gyms</strong></td><td>Appointments, Contacts</td><td>Book classes and personal training, answer membership questions</td></tr>
              </tbody>
            </table>

            <h3>The Ideal Wiil Customer Profile</h3>
            <p>When prospecting, look for businesses that match these criteria:</p>
            <ul>
              <li><strong>Receives 10+ customer calls per day</strong> — enough volume that missed calls translate to real revenue loss</li>
              <li><strong>Has transaction-based revenue</strong> — appointments, orders, or reservations that can be booked by AI</li>
              <li><strong>Operates limited hours</strong> — staff availability doesn't match customer demand (evenings, weekends, holidays)</li>
              <li><strong>Has 1-50 employees</strong> — large enough to benefit, small enough that hiring a call center is impractical</li>
              <li><strong>Values customer experience</strong> — understands that unanswered calls mean lost customers</li>
            </ul>

            <h3>How Wiil's AI Adapts Per Industry</h3>
            <p>Beyond service activation, Wiil's instruction system adapts the AI's behavior to each industry. The agent receives a <strong>role template</strong> (e.g., CUSTOMER_SUPPORT_GENERAL, SALES_REPRESENTATIVE, APPOINTMENT_MANAGER) that shapes its conversation style, tone, and decision-making. A healthcare assistant is trained to be empathetic and cautious; a restaurant assistant is trained to be enthusiastic and efficient.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Industry-Specific Knowledge</div>
              <p>Each industry template includes pre-built instruction patterns. For example, the healthcare template includes HIPAA-aware language guidelines, the restaurant template includes allergen inquiry handling, and the automotive template includes test drive qualification questions. These templates accelerate setup from hours to minutes.</p>
            </div>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Sales Tip</div>
              <p>The sweet spot for Wiil is any business that receives customer calls, has appointments or orders, and can't afford (or doesn't need) a full-time call center. Think: dental clinics, hotel front desks, auto dealerships, beauty salons. During the pitch, emphasize that Wiil auto-configures for their industry — they don't need to build anything from scratch.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Qui nous servons',
        body: (
          <>
            <p>Wiil est concu pour <strong>toute entreprise qui recoit des appels clients et doit executer des transactions</strong> — rendez-vous, commandes, reservations ou capture de prospects. La plateforme se configure automatiquement selon le secteur de l'entreprise, activant la bonne combinaison de services pendant l'onboarding.</p>

            <h3>Auto-configuration par secteur</h3>
            <p>Quand une entreprise selectionne son secteur lors de l'inscription, Wiil active automatiquement les services pertinents :</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Secteur</th><th>Services auto-actives</th><th>Actions IA principales</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Sante</strong></td><td>Rendez-vous, Contacts, Notifications</td><td>Reserver des visites, envoyer des rappels, capturer les infos d'assurance</td></tr>
                <tr><td><strong>Hotellerie</strong></td><td>Reservations, Commandes menu, Rendez-vous</td><td>Reserver des chambres, gerer le service en chambre, reserver le spa</td></tr>
                <tr><td><strong>Restaurants</strong></td><td>Reservations, Commandes menu, Contacts</td><td>Reserver des tables, prendre des commandes a emporter/livraison</td></tr>
                <tr><td><strong>Commerce</strong></td><td>Produits, Inventaire, Contacts</td><td>Rechercher des produits, verifier le stock, passer des commandes</td></tr>
                <tr><td><strong>Immobilier</strong></td><td>Contacts, Rendez-vous</td><td>Qualifier les prospects, planifier des visites, repondre aux questions</td></tr>
                <tr><td><strong>Automobile</strong></td><td>Rendez-vous, Produits, Inventaire</td><td>Planifier des essais routiers et services, verifier la disponibilite</td></tr>
                <tr><td><strong>Beaute</strong></td><td>Rendez-vous, Produits, Inventaire</td><td>Reserver styliste/therapeute, vendre des produits</td></tr>
                <tr><td><strong>Services pro</strong></td><td>Rendez-vous, Contacts</td><td>Planifier des consultations, collecter les infos d'accueil</td></tr>
                <tr><td><strong>Fitness</strong></td><td>Rendez-vous, Contacts</td><td>Reserver des cours et entrainements personnels</td></tr>
              </tbody>
            </table>

            <h3>Le profil client ideal</h3>
            <p>Lors de la prospection, cherchez les entreprises qui correspondent a ces criteres :</p>
            <ul>
              <li><strong>Recoit 10+ appels clients par jour</strong> — assez de volume pour que les appels manques representent de vrais revenus perdus</li>
              <li><strong>A des revenus bases sur les transactions</strong> — rendez-vous, commandes ou reservations qui peuvent etre geres par l'IA</li>
              <li><strong>Fonctionne avec des horaires limites</strong> — la disponibilite du personnel ne correspond pas a la demande client</li>
              <li><strong>Compte 1-50 employes</strong> — assez grand pour beneficier, trop petit pour un centre d'appels</li>
              <li><strong>Valorise l'experience client</strong> — comprend que les appels manques signifient des clients perdus</li>
            </ul>

            <h3>Comment l'IA de Wiil s'adapte par secteur</h3>
            <p>Au-dela de l'activation des services, le systeme d'instructions de Wiil adapte le comportement de l'IA a chaque secteur. L'agent recoit un <strong>modele de role</strong> (ex. CUSTOMER_SUPPORT_GENERAL, SALES_REPRESENTATIVE, APPOINTMENT_MANAGER) qui faconne son style de conversation et sa prise de decision.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Connaissances specifiques au secteur</div>
              <p>Chaque modele sectoriel inclut des instructions pre-construites. Par exemple, le modele sante inclut des directives de langage conformes a la confidentialite medicale, le modele restaurant inclut la gestion des allergenes, et le modele automobile inclut des questions de qualification pour les essais routiers.</p>
            </div>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil de vente</div>
              <p>Le point ideal pour Wiil est toute entreprise qui recoit des appels clients, a des rendez-vous ou des commandes, et ne peut pas se permettre un centre d'appels. Pendant le pitch, insistez sur le fait que Wiil se configure automatiquement pour leur secteur — ils n'ont rien a construire de zero.</p>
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

            <h3>Voice Processing Pipeline (How It Actually Works)</h3>
            <p>Understanding the voice pipeline is essential for answering technical questions. Here is exactly what happens when a customer calls a Wiil phone number:</p>
            <ol>
              <li><strong>Customer speaks</strong> → Audio stream captured via Twilio</li>
              <li><strong>Speech-to-Text (STT)</strong> → Deepgram (nova-2 model) transcribes speech to text in real-time with {"<"}300ms latency</li>
              <li><strong>AI Agent (LLM)</strong> → The transcribed text is sent to the configured LLM (GPT-4o, Claude, or Gemini) along with the conversation history, business data, and instructions</li>
              <li><strong>Text-to-Speech (TTS)</strong> → ElevenLabs (eleven_turbo_v2) converts the AI's response to natural-sounding speech</li>
              <li><strong>Customer hears response</strong> → Audio streamed back to the caller</li>
            </ol>
            <p>The entire pipeline executes in <strong>under 1 second</strong>, creating a natural conversation flow indistinguishable from a human receptionist.</p>

            <h3>STT Provider Options</h3>
            <table className="lesson-table">
              <thead><tr><th>Provider</th><th>Model</th><th>Speed</th><th>Best For</th></tr></thead>
              <tbody>
                <tr><td><strong>Deepgram</strong></td><td>nova-2</td><td>Fastest</td><td>Default — best balance of speed and accuracy</td></tr>
                <tr><td>OpenAI</td><td>Whisper</td><td>Moderate</td><td>Highest accuracy for complex speech</td></tr>
                <tr><td>Google Cloud</td><td>Speech-to-Text</td><td>Moderate</td><td>Enterprise compliance requirements</td></tr>
                <tr><td>Cartesia</td><td>—</td><td>Fast</td><td>Low-latency fallback</td></tr>
              </tbody>
            </table>

            <h3>TTS Voice Configuration</h3>
            <p>Each assistant has a configurable voice. The voice settings include:</p>
            <ul>
              <li><strong>Voice ID</strong> — select from ElevenLabs voice library or clone a custom voice</li>
              <li><strong>Model</strong> — eleven_turbo_v2 (recommended for speed) or eleven_multilingual_v2 (for non-English)</li>
              <li><strong>Stability</strong> — controls how consistent the voice sounds (0.0-1.0)</li>
              <li><strong>Similarity Boost</strong> — how closely to match the original voice (0.0-1.0)</li>
            </ul>

            <h3>Call Transfer Types</h3>
            <table className="lesson-table">
              <thead><tr><th>Type</th><th>How It Works</th><th>When to Use</th></tr></thead>
              <tbody>
                <tr><td><strong>Warm Transfer</strong></td><td>AI briefs the human agent on the conversation context before connecting</td><td>Complex issues requiring human expertise</td></tr>
                <tr><td><strong>Blind Transfer</strong></td><td>AI directly forwards the call to the destination number</td><td>Routine transfers (e.g., to specific departments)</td></tr>
              </tbody>
            </table>

            <h3>Phone Number Provisioning</h3>
            <ul>
              <li><strong>Format:</strong> E.164 international format (e.g., +1234567890)</li>
              <li><strong>Types:</strong> Local numbers, toll-free numbers, international numbers</li>
              <li><strong>Provider:</strong> Twilio (provisioned automatically through the Console or API)</li>
              <li><strong>SMS auto-enabled:</strong> When you purchase a phone number, SMS capability is automatically activated on the same number</li>
            </ul>

            <h3>Call Recording & Analytics</h3>
            <ul>
              <li><strong>Full recording</strong> — every call is recorded and stored for review</li>
              <li><strong>Transcription</strong> — complete text transcript with speaker labels and timestamps</li>
              <li><strong>Sentiment analysis</strong> — AI classifies caller sentiment (Positive, Neutral, Negative, Mixed)</li>
              <li><strong>Action tracking</strong> — every transaction (appointment booked, order placed) is logged with the conversation</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Demo Tip</div>
              <p>During demos, have the prospect call the Wiil number live. Hearing a natural AI voice handling their specific use case is the most powerful selling tool. After the call, immediately show them the transcript, captured contact, and booked appointment in the Console.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Assistant Telephonique',
        body: (
          <>
            <p>L'assistant telephonique Wiil transforme n'importe quel numero de telephone en receptionniste IA 24/7. Il repond aux appels, comprend le langage naturel et effectue de vraies actions — le tout avec une voix remarquablement humaine.</p>

            <h3>Pipeline de traitement vocal (comment ca fonctionne)</h3>
            <p>Voici exactement ce qui se passe quand un client appelle un numero Wiil :</p>
            <ol>
              <li><strong>Le client parle</strong> → Flux audio capture via Twilio</li>
              <li><strong>Speech-to-Text (STT)</strong> → Deepgram (modele nova-2) transcrit la parole en texte en temps reel avec {"<"}300ms de latence</li>
              <li><strong>Agent IA (LLM)</strong> → Le texte transcrit est envoye au LLM configure (GPT-4o, Claude ou Gemini) avec l'historique de conversation et les donnees metier</li>
              <li><strong>Text-to-Speech (TTS)</strong> → ElevenLabs (eleven_turbo_v2) convertit la reponse de l'IA en parole naturelle</li>
              <li><strong>Le client entend la reponse</strong> → Audio renvoye a l'appelant</li>
            </ol>
            <p>Le pipeline complet s'execute en <strong>moins d'une seconde</strong>, creant un flux de conversation naturel.</p>

            <h3>Options de fournisseurs STT</h3>
            <table className="lesson-table">
              <thead><tr><th>Fournisseur</th><th>Modele</th><th>Vitesse</th><th>Ideal pour</th></tr></thead>
              <tbody>
                <tr><td><strong>Deepgram</strong></td><td>nova-2</td><td>Plus rapide</td><td>Par defaut — meilleur equilibre vitesse/precision</td></tr>
                <tr><td>OpenAI</td><td>Whisper</td><td>Modere</td><td>Meilleure precision pour la parole complexe</td></tr>
                <tr><td>Google Cloud</td><td>Speech-to-Text</td><td>Modere</td><td>Exigences de conformite entreprise</td></tr>
                <tr><td>Cartesia</td><td>—</td><td>Rapide</td><td>Repli a faible latence</td></tr>
              </tbody>
            </table>

            <h3>Configuration de la voix TTS</h3>
            <ul>
              <li><strong>Voice ID</strong> — selection dans la bibliotheque de voix ElevenLabs ou clonage de voix personnalisee</li>
              <li><strong>Modele</strong> — eleven_turbo_v2 (recommande pour la vitesse) ou eleven_multilingual_v2 (pour les langues non-anglaises)</li>
              <li><strong>Stabilite</strong> — controle la constance de la voix (0.0-1.0)</li>
              <li><strong>Similarity Boost</strong> — fidelite a la voix originale (0.0-1.0)</li>
            </ul>

            <h3>Types de transfert d'appel</h3>
            <table className="lesson-table">
              <thead><tr><th>Type</th><th>Fonctionnement</th><th>Quand l'utiliser</th></tr></thead>
              <tbody>
                <tr><td><strong>Transfert accompagne</strong></td><td>L'IA informe l'agent humain du contexte avant de connecter</td><td>Problemes complexes necessitant une expertise humaine</td></tr>
                <tr><td><strong>Transfert aveugle</strong></td><td>L'IA transfère directement l'appel au numero de destination</td><td>Transferts routiniers (ex. vers des departements specifiques)</td></tr>
              </tbody>
            </table>

            <h3>Provisionnement des numeros</h3>
            <ul>
              <li><strong>Format :</strong> Format international E.164 (ex. +1234567890)</li>
              <li><strong>Types :</strong> Numeros locaux, sans frais, internationaux</li>
              <li><strong>Fournisseur :</strong> Twilio (provisionne automatiquement via la Console ou l'API)</li>
              <li><strong>SMS auto-active :</strong> L'achat d'un numero active automatiquement les SMS sur ce meme numero</li>
            </ul>

            <h3>Enregistrement d'appels et analytics</h3>
            <ul>
              <li><strong>Enregistrement complet</strong> — chaque appel est enregistre et stocke</li>
              <li><strong>Transcription</strong> — transcription texte complete avec labels de locuteur et horodatage</li>
              <li><strong>Analyse de sentiment</strong> — l'IA classifie le sentiment de l'appelant (Positif, Neutre, Negatif, Mixte)</li>
              <li><strong>Suivi des actions</strong> — chaque transaction est enregistree avec la conversation</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil demo</div>
              <p>Lors des demos, faites appeler le numero Wiil en direct par le prospect. Apres l'appel, montrez-leur immediatement la transcription, le contact capture et le rendez-vous reserve dans la Console.</p>
            </div>
          </>
        ),
      },
    },
    1: {
      en: {
        title: 'Web Assistant',
        body: (
          <>
            <p>The Wiil Web Assistant is an AI-powered chat widget that embeds directly into any website. It supports three distinct communication modes and provides the same AI capabilities as the Phone Assistant — but through a visual, interactive interface.</p>

            <h3>Three Communication Modes</h3>
            <table className="lesson-table">
              <thead><tr><th>Mode</th><th>Technology</th><th>How It Works</th><th>Best For</th></tr></thead>
              <tbody>
                <tr><td><strong>TEXT</strong></td><td>WebSocket messaging</td><td>Chat messages with typing indicators, rich media (images, links), message history</td><td>E-commerce, support pages, documentation sites</td></tr>
                <tr><td><strong>VOICE</strong></td><td>WebRTC audio</td><td>Browser microphone → STT (Deepgram) → AI → TTS (ElevenLabs) → speaker. Same voice pipeline as Phone Assistant</td><td>Accessibility, hands-free use, mobile browsers</td></tr>
                <tr><td><strong>UNIFIED</strong></td><td>WebSocket + WebRTC</td><td>Both text and voice available simultaneously. User can type or speak, seamlessly switch between modes mid-conversation</td><td>Premium experience — this is the default mode</td></tr>
              </tbody>
            </table>

            <h3>Widget Customization Options</h3>
            <p>Every aspect of the web widget can be branded to match the business:</p>
            <ul>
              <li><strong>Brand color</strong> — primary color for the widget header and buttons</li>
              <li><strong>Position</strong> — bottom-left or bottom-right corner of the page</li>
              <li><strong>Greeting message</strong> — customizable welcome text (e.g., "Hi! I'm Sarah, your virtual assistant.")</li>
              <li><strong>Avatar</strong> — custom avatar image for the AI assistant</li>
              <li><strong>Widget shape</strong> — round or square launcher button</li>
              <li><strong>Auto-open</strong> — optionally open the widget automatically after a delay</li>
              <li><strong>Language</strong> — default language matching the business's primary audience</li>
            </ul>

            <h3>Technical Integration</h3>
            <p>Embedding the Web Assistant requires adding a single script tag to the website. The widget is identified by its <strong>channel ID</strong> (a URL-based identifier created in the Console). The script handles all rendering, WebSocket connections, and WebRTC setup automatically.</p>

            <h3>Web Channel Architecture</h3>
            <p>Each web deployment creates a unique channel identified by the website URL. The system tracks:</p>
            <ul>
              <li><strong>Visitor sessions</strong> — each web visitor gets a session that persists across page navigations</li>
              <li><strong>Conversation continuity</strong> — if a visitor returns later, the AI can reference previous conversations</li>
              <li><strong>Cross-channel context</strong> — if the visitor previously called the phone number, the web AI has that context</li>
              <li><strong>Concurrent sessions</strong> — unlimited simultaneous visitors can interact with the widget</li>
            </ul>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Deployment Relationship: 1:1</div>
              <p>Each deployment maps to exactly one channel. A business wanting both a Phone Assistant and a Web Assistant creates two separate deployments — but they share the same agent configuration and instruction set, ensuring the AI behaves consistently across both channels.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Assistant Web',
        body: (
          <>
            <p>L'assistant web Wiil est un widget de chat alimente par l'IA qui s'integre directement dans n'importe quel site web. Il prend en charge trois modes de communication distincts et fournit les memes capacites IA que l'assistant telephonique — mais via une interface visuelle et interactive.</p>

            <h3>Trois modes de communication</h3>
            <table className="lesson-table">
              <thead><tr><th>Mode</th><th>Technologie</th><th>Fonctionnement</th><th>Ideal pour</th></tr></thead>
              <tbody>
                <tr><td><strong>TEXTE</strong></td><td>WebSocket</td><td>Messages chat avec indicateurs de saisie, medias enrichis, historique</td><td>E-commerce, pages de support</td></tr>
                <tr><td><strong>VOIX</strong></td><td>WebRTC audio</td><td>Micro navigateur → STT (Deepgram) → IA → TTS (ElevenLabs) → haut-parleur</td><td>Accessibilite, mains libres</td></tr>
                <tr><td><strong>UNIFIE</strong></td><td>WebSocket + WebRTC</td><td>Texte et voix disponibles simultanement, basculement fluide en cours de conversation</td><td>Experience premium — mode par defaut</td></tr>
              </tbody>
            </table>

            <h3>Options de personnalisation du widget</h3>
            <ul>
              <li><strong>Couleur de marque</strong> — couleur principale pour l'en-tete et les boutons</li>
              <li><strong>Position</strong> — coin bas-gauche ou bas-droit de la page</li>
              <li><strong>Message d'accueil</strong> — texte de bienvenue personnalisable</li>
              <li><strong>Avatar</strong> — image d'avatar personnalisee pour l'assistant</li>
              <li><strong>Forme du widget</strong> — bouton de lancement rond ou carre</li>
              <li><strong>Ouverture automatique</strong> — ouvrir le widget automatiquement apres un delai</li>
              <li><strong>Langue</strong> — langue par defaut correspondant a l'audience principale</li>
            </ul>

            <h3>Integration technique</h3>
            <p>L'integration du Web Assistant necessite l'ajout d'une seule balise script au site web. Le widget est identifie par son <strong>ID de canal</strong> (un identifiant base sur l'URL cree dans la Console). Le script gere automatiquement le rendu, les connexions WebSocket et la configuration WebRTC.</p>

            <h3>Architecture du canal web</h3>
            <ul>
              <li><strong>Sessions visiteur</strong> — chaque visiteur obtient une session persistante entre les navigations</li>
              <li><strong>Continuite des conversations</strong> — si un visiteur revient plus tard, l'IA peut referencer les conversations precedentes</li>
              <li><strong>Contexte cross-canal</strong> — si le visiteur a appele le numero avant, l'IA web dispose de ce contexte</li>
              <li><strong>Sessions simultanees</strong> — nombre illimite de visiteurs simultanes</li>
            </ul>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Relation deploiement : 1:1</div>
              <p>Chaque deploiement correspond a exactement un canal. Une entreprise voulant un Assistant Telephonique et un Assistant Web cree deux deploiements separes — mais ils partagent la meme configuration d'agent, assurant un comportement coherent de l'IA sur les deux canaux.</p>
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
            <p>The Appointments & Scheduling service is Wiil's most widely used feature. It gives the AI assistant complete control over a business's appointment lifecycle — from initial booking through reminders, rescheduling, cancellation, and completion tracking.</p>

            <h3>What the AI Can Do During a Conversation</h3>
            <ul>
              <li><strong>Check real-time availability</strong> — query open slots by date, time, and provider</li>
              <li><strong>Book appointments</strong> — create confirmed bookings with all required details</li>
              <li><strong>Reschedule</strong> — move existing appointments to new time slots</li>
              <li><strong>Cancel</strong> — process cancellations and free up the time slot</li>
              <li><strong>Assign providers</strong> — route appointments to specific staff members (e.g., "I'd like to see Dr. Smith")</li>
              <li><strong>Send reminders</strong> — trigger automated SMS/email reminders to reduce no-shows</li>
              <li><strong>Look up existing appointments</strong> — "When is my next appointment?" queries</li>
            </ul>

            <h3>Appointment Status Lifecycle</h3>
            <p>Every appointment moves through a defined status flow. Understanding this is important for explaining the system:</p>
            <table className="lesson-table">
              <thead><tr><th>Status</th><th>Meaning</th><th>Triggered By</th></tr></thead>
              <tbody>
                <tr><td><strong>PENDING</strong></td><td>Appointment created, awaiting confirmation</td><td>AI books during conversation</td></tr>
                <tr><td><strong>CONFIRMED</strong></td><td>Business or system confirms the appointment</td><td>Auto-confirm or manual confirmation</td></tr>
                <tr><td><strong>COMPLETED</strong></td><td>Appointment took place successfully</td><td>Staff marks as complete</td></tr>
                <tr><td><strong>CANCELLED</strong></td><td>Appointment was cancelled by customer or business</td><td>Customer request or business action</td></tr>
                <tr><td><strong>NO_SHOW</strong></td><td>Customer did not show up</td><td>Staff marks after no-show</td></tr>
              </tbody>
            </table>

            <h3>Appointment Data Schema</h3>
            <p>Each appointment record contains these key fields:</p>
            <ul>
              <li><strong>Service type</strong> — what service is being booked (e.g., "Dental Cleaning", "Haircut")</li>
              <li><strong>Provider</strong> — which staff member is assigned</li>
              <li><strong>Date & time</strong> — scheduled start time with timezone support</li>
              <li><strong>Duration</strong> — length in minutes (configurable per service type)</li>
              <li><strong>Customer info</strong> — linked to a Contact record (name, phone, email)</li>
              <li><strong>Notes</strong> — special instructions or requirements from the customer</li>
              <li><strong>Recurrence</strong> — support for recurring appointments (weekly, monthly)</li>
            </ul>

            <h3>Data Import</h3>
            <p>Businesses can bulk import their existing appointment data and service types via <strong>CSV, Excel (XLS/XLSX), or JSON</strong> files. This is critical for onboarding businesses that already have calendars full of bookings.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Calendar Integration</div>
              <p>Wiil syncs with Google Calendar and Outlook. When an appointment is booked through Wiil, it appears on the business's calendar. When a slot is blocked on the calendar, the AI knows it's unavailable. This two-way sync prevents double-booking.</p>
            </div>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Industries That Love This</div>
              <p>Healthcare (patient scheduling), Beauty & Salons (stylist bookings), Automotive (service appointments), Professional Services (consultations), Fitness (class bookings). Any business where missed appointments = missed revenue.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Rendez-vous et planification',
        body: (
          <>
            <p>Le service de rendez-vous est la fonctionnalite la plus utilisee de Wiil. Il donne a l'assistant IA un controle complet sur le cycle de vie des rendez-vous — de la reservation initiale aux rappels, replanification, annulation et suivi.</p>

            <h3>Ce que l'IA peut faire pendant une conversation</h3>
            <ul>
              <li><strong>Verifier la disponibilite en temps reel</strong> — interroger les creneaux ouverts par date, heure et prestataire</li>
              <li><strong>Reserver des rendez-vous</strong> — creer des reservations confirmees avec tous les details</li>
              <li><strong>Replanifier</strong> — deplacer les rendez-vous existants vers de nouveaux creneaux</li>
              <li><strong>Annuler</strong> — traiter les annulations et liberer les creneaux</li>
              <li><strong>Assigner des prestataires</strong> — router vers un membre du personnel specifique</li>
              <li><strong>Envoyer des rappels</strong> — declencher des rappels automatises SMS/email</li>
              <li><strong>Consulter les rendez-vous existants</strong> — repondre a "Quand est mon prochain rendez-vous ?"</li>
            </ul>

            <h3>Cycle de vie des statuts de rendez-vous</h3>
            <table className="lesson-table">
              <thead><tr><th>Statut</th><th>Signification</th><th>Declenche par</th></tr></thead>
              <tbody>
                <tr><td><strong>PENDING</strong></td><td>Rendez-vous cree, en attente de confirmation</td><td>L'IA reserve pendant la conversation</td></tr>
                <tr><td><strong>CONFIRMED</strong></td><td>L'entreprise ou le systeme confirme</td><td>Confirmation automatique ou manuelle</td></tr>
                <tr><td><strong>COMPLETED</strong></td><td>Le rendez-vous a eu lieu</td><td>Le personnel marque comme termine</td></tr>
                <tr><td><strong>CANCELLED</strong></td><td>Annule par le client ou l'entreprise</td><td>Demande du client ou action de l'entreprise</td></tr>
                <tr><td><strong>NO_SHOW</strong></td><td>Le client ne s'est pas presente</td><td>Le personnel marque apres absence</td></tr>
              </tbody>
            </table>

            <h3>Schema de donnees du rendez-vous</h3>
            <ul>
              <li><strong>Type de service</strong> — quel service est reserve (ex. "Nettoyage dentaire", "Coupe de cheveux")</li>
              <li><strong>Prestataire</strong> — quel membre du personnel est assigne</li>
              <li><strong>Date et heure</strong> — heure de debut programmee avec support de fuseau horaire</li>
              <li><strong>Duree</strong> — duree en minutes (configurable par type de service)</li>
              <li><strong>Info client</strong> — lie a un enregistrement Contact (nom, telephone, email)</li>
              <li><strong>Notes</strong> — instructions speciales du client</li>
              <li><strong>Recurrence</strong> — support pour rendez-vous recurrents (hebdomadaire, mensuel)</li>
            </ul>

            <h3>Import de donnees</h3>
            <p>Les entreprises peuvent importer en masse leurs donnees de rendez-vous et types de services existants via des fichiers <strong>CSV, Excel (XLS/XLSX) ou JSON</strong>.</p>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Integration calendrier</div>
              <p>Wiil se synchronise avec Google Calendar et Outlook. Quand un rendez-vous est reserve via Wiil, il apparait dans le calendrier de l'entreprise. Quand un creneau est bloque dans le calendrier, l'IA sait qu'il est indisponible. Cette synchronisation bidirectionnelle empeche les doubles reservations.</p>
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
            <p>Wiil uses a <strong>tiered pricing model</strong> designed to let businesses start free and scale as they grow. Every plan includes access to the core platform -- AI assistants, ElevenLabs voice synthesis, built-in CRM, the Wiil Console, and conversation analytics. Plans differ in volume allocations, number of assistants, phone numbers, and support levels.</p>

            <h3>Plan Comparison</h3>
            <table className="lesson-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Monthly Price</th>
                  <th>Voice Minutes</th>
                  <th>Chat Tickets</th>
                  <th>Web Assistants</th>
                  <th>Phone Assistants</th>
                  <th>Phone Numbers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Free</strong></td>
                  <td>$0</td>
                  <td>10 min</td>
                  <td>Limited</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td><strong>Basic</strong></td>
                  <td>$29.99</td>
                  <td>316 (5 hrs)</td>
                  <td>3,160</td>
                  <td>2</td>
                  <td>4</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td><strong>Professional</strong></td>
                  <td>$99</td>
                  <td>1,042 (17 hrs)</td>
                  <td>10,420</td>
                  <td>5</td>
                  <td>10</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td><strong>Enterprise</strong></td>
                  <td>$299</td>
                  <td>3,147 (52 hrs)</td>
                  <td>31,470</td>
                  <td>30</td>
                  <td>20</td>
                  <td>10</td>
                </tr>
              </tbody>
            </table>

            <h3>Pay-As-You-Go Overage Rates</h3>
            <p>When a business exceeds their plan's included minutes or tickets, they are billed at pay-as-you-go rates automatically -- no service interruption occurs.</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">$0.095</div>
                <div className="lesson-stat-label">Per voice minute (overage)</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">$0.0095</div>
                <div className="lesson-stat-label">Per chat ticket (overage)</div>
              </div>
            </div>

            <h3>Phone Number Costs</h3>
            <p>Phone numbers are provisioned through Wiil's telephony partners (Twilio, SignalWire). Costs vary by number type:</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Number Type</th><th>Monthly Fee</th><th>Per-Minute Usage</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Local</strong></td><td>$2/month</td><td>$0.045/min</td></tr>
                <tr><td><strong>Toll-Free</strong></td><td>$5/month</td><td>$0.05/min</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Phone number fees are separate from plan pricing</div>
              <p>The monthly phone number fee covers number provisioning and maintenance. The per-minute usage fee is for telephony carrier costs and is separate from Wiil's voice minute allocations. Make sure prospects understand this distinction.</p>
            </div>

            <h3>What Every Tier Includes</h3>
            <p>Even on the Free plan, businesses get access to the full Wiil platform. There are no feature gates -- only volume and scale limits:</p>
            <ul>
              <li><strong>AI-powered assistants</strong> -- both phone and web, with full natural language understanding</li>
              <li><strong>ElevenLabs voice synthesis</strong> -- the same premium, human-quality voice on every tier</li>
              <li><strong>Built-in CRM</strong> -- automatic contact capture, conversation history, customer profiles</li>
              <li><strong>Wiil Console</strong> -- full access to console.wiil.io for configuration, monitoring, and analytics</li>
              <li><strong>Conversation analytics</strong> -- duration, sentiment, resolution status, message counts, and more</li>
              <li><strong>Platform services</strong> -- appointment booking, order management, reservations, inventory -- available on all plans</li>
              <li><strong>Knowledge base</strong> -- text, URL scraping, and document upload for training the AI</li>
              <li><strong>Omnichannel deployment</strong> -- phone, web chat, and SMS channels</li>
            </ul>

            <h3>Rate Limits</h3>
            <table className="lesson-table">
              <thead>
                <tr><th>Plan</th><th>API Rate Limit</th><th>Priority Support</th><th>Dedicated Account Manager</th></tr>
              </thead>
              <tbody>
                <tr><td>Free / Basic</td><td>100 requests/min</td><td>No</td><td>No</td></tr>
                <tr><td>Professional</td><td>300 requests/min</td><td>Yes</td><td>No</td></tr>
                <tr><td>Enterprise</td><td>Custom (negotiable)</td><td>Yes</td><td>Yes</td></tr>
              </tbody>
            </table>

            <h3>Plan Switching and Billing</h3>
            <p>Businesses can upgrade or downgrade their plan at any time from the Wiil Console under Settings. Billing is handled with <strong>prorated billing</strong>:</p>
            <ul>
              <li><strong>Upgrading mid-cycle</strong> -- the business is charged the prorated difference for the remaining days in the billing period, and the new plan's allocations take effect immediately</li>
              <li><strong>Downgrading mid-cycle</strong> -- the change takes effect at the start of the next billing cycle; the business retains their current plan's allocations until then</li>
              <li><strong>No cancellation fees</strong> -- plans are month-to-month with no long-term contracts</li>
              <li><strong>Annual billing</strong> -- available on Professional and Enterprise tiers at a discount (contact sales)</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Sales Tip: Positioning the Free Tier</div>
              <p>The Free plan is not a "limited demo" -- it is a fully functional Wiil deployment with 10 voice minutes. Use it as a closing tool: "Start free, see real results, then scale." Those 10 minutes are typically enough for 5-8 real phone conversations, which is plenty to prove value.</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Niveaux de tarification',
        body: (
          <>
            <p>Wiil utilise un <strong>modele de tarification par paliers</strong> concu pour permettre aux entreprises de commencer gratuitement et de monter en charge a mesure qu'elles grandissent. Chaque plan inclut l'acces a la plateforme de base -- assistants IA, synthese vocale ElevenLabs, CRM integre, la Console Wiil et les analyses de conversations. Les plans different en volumes alloues, nombre d'assistants, numeros de telephone et niveaux de support.</p>

            <h3>Comparaison des plans</h3>
            <table className="lesson-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Prix mensuel</th>
                  <th>Minutes vocales</th>
                  <th>Tickets chat</th>
                  <th>Assistants web</th>
                  <th>Assistants tel.</th>
                  <th>Numeros tel.</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Gratuit</strong></td>
                  <td>0 $</td>
                  <td>10 min</td>
                  <td>Limite</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td><strong>Basique</strong></td>
                  <td>29,99 $</td>
                  <td>316 (5 h)</td>
                  <td>3 160</td>
                  <td>2</td>
                  <td>4</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td><strong>Professionnel</strong></td>
                  <td>99 $</td>
                  <td>1 042 (17 h)</td>
                  <td>10 420</td>
                  <td>5</td>
                  <td>10</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td><strong>Entreprise</strong></td>
                  <td>299 $</td>
                  <td>3 147 (52 h)</td>
                  <td>31 470</td>
                  <td>30</td>
                  <td>20</td>
                  <td>10</td>
                </tr>
              </tbody>
            </table>

            <h3>Tarifs de depassement (Pay-As-You-Go)</h3>
            <p>Lorsqu'une entreprise depasse les minutes ou tickets inclus dans son plan, la facturation au depassement s'applique automatiquement -- aucune interruption de service.</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">0,095 $</div>
                <div className="lesson-stat-label">Par minute vocale (depassement)</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">0,0095 $</div>
                <div className="lesson-stat-label">Par ticket chat (depassement)</div>
              </div>
            </div>

            <h3>Couts des numeros de telephone</h3>
            <p>Les numeros de telephone sont provisionnes via les partenaires telephoniques de Wiil (Twilio, SignalWire). Les couts varient selon le type :</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Type de numero</th><th>Frais mensuels</th><th>Usage par minute</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Local</strong></td><td>2 $/mois</td><td>0,045 $/min</td></tr>
                <tr><td><strong>Numero vert</strong></td><td>5 $/mois</td><td>0,05 $/min</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Les frais de numero sont separes de la tarification du plan</div>
              <p>Les frais mensuels du numero couvrent le provisionnement et la maintenance. Les frais d'utilisation par minute sont pour les couts de l'operateur telephonique et sont separes des allocations de minutes vocales de Wiil. Assurez-vous que les prospects comprennent cette distinction.</p>
            </div>

            <h3>Ce que chaque niveau inclut</h3>
            <p>Meme sur le plan Gratuit, les entreprises ont acces a la plateforme Wiil complete. Il n'y a pas de restrictions de fonctionnalites -- seulement des limites de volume et d'echelle :</p>
            <ul>
              <li><strong>Assistants alimentes par l'IA</strong> -- telephone et web, avec comprehension complete du langage naturel</li>
              <li><strong>Synthese vocale ElevenLabs</strong> -- la meme voix premium de qualite humaine sur chaque niveau</li>
              <li><strong>CRM integre</strong> -- capture automatique des contacts, historique des conversations, profils clients</li>
              <li><strong>Console Wiil</strong> -- acces complet a console.wiil.io pour la configuration, le suivi et les analyses</li>
              <li><strong>Analyses de conversations</strong> -- duree, sentiment, statut de resolution, nombre de messages, et plus</li>
              <li><strong>Services de la plateforme</strong> -- prise de rendez-vous, gestion des commandes, reservations, inventaire -- disponibles sur tous les plans</li>
              <li><strong>Base de connaissances</strong> -- texte, scraping d'URL et telechargement de documents pour former l'IA</li>
              <li><strong>Deploiement omnicanal</strong> -- canaux telephone, chat web et SMS</li>
            </ul>

            <h3>Limites de debit</h3>
            <table className="lesson-table">
              <thead>
                <tr><th>Plan</th><th>Limite API</th><th>Support prioritaire</th><th>Gestionnaire de compte dedie</th></tr>
              </thead>
              <tbody>
                <tr><td>Gratuit / Basique</td><td>100 requetes/min</td><td>Non</td><td>Non</td></tr>
                <tr><td>Professionnel</td><td>300 requetes/min</td><td>Oui</td><td>Non</td></tr>
                <tr><td>Entreprise</td><td>Personnalise (negociable)</td><td>Oui</td><td>Oui</td></tr>
              </tbody>
            </table>

            <h3>Changement de plan et facturation</h3>
            <p>Les entreprises peuvent passer a un plan superieur ou inferieur a tout moment depuis la Console Wiil dans Parametres. La facturation est geree avec une <strong>facturation au prorata</strong> :</p>
            <ul>
              <li><strong>Mise a niveau en cours de cycle</strong> -- l'entreprise est facturee de la difference au prorata pour les jours restants, et les allocations du nouveau plan prennent effet immediatement</li>
              <li><strong>Retrogradation en cours de cycle</strong> -- le changement prend effet au debut du prochain cycle de facturation ; l'entreprise conserve les allocations du plan actuel jusque-la</li>
              <li><strong>Pas de frais d'annulation</strong> -- les plans sont au mois sans contrat a long terme</li>
              <li><strong>Facturation annuelle</strong> -- disponible sur les niveaux Professionnel et Entreprise avec une remise (contacter les ventes)</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Conseil de vente : Positionner le plan Gratuit</div>
              <p>Le plan Gratuit n'est pas une "demo limitee" -- c'est un deploiement Wiil entierement fonctionnel avec 10 minutes vocales. Utilisez-le comme outil de closing : "Commencez gratuitement, voyez de vrais resultats, puis montez en charge." Ces 10 minutes suffisent generalement pour 5 a 8 vraies conversations telephoniques, ce qui est largement suffisant pour prouver la valeur.</p>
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
            <p>Pricing conversations can make or break a deal. The key principle is simple: <strong>never lead with price, always lead with value</strong>. By the time you mention a dollar amount, the prospect should already be thinking about how much money they are losing without Wiil.</p>

            <h3>The ROI Framework (4 Steps)</h3>
            <p>Use this structured framework in every pricing conversation. It works because it shifts the discussion from "How much does Wiil cost?" to "How much is the problem costing me?"</p>
            <ol>
              <li><strong>Step 1: Quantify the problem</strong> -- Ask discovery questions to establish the pain in numbers. "How many calls does your business miss per day?" "How many go to voicemail?" "What happens to those callers?" The goal is to get a concrete number.</li>
              <li><strong>Step 2: Calculate the cost</strong> -- Turn missed calls into missed revenue. "If you miss 10 calls per day and your average appointment is worth $200, that's $2,000 per day -- or roughly $60,000 per month in potential lost revenue." Let the prospect do the math with you.</li>
              <li><strong>Step 3: Show the solution cost</strong> -- Now introduce Wiil's pricing in context. "The Professional plan at $99/month gives you 17 hours of voice time -- enough to handle those missed calls. That's less than the cost of a single missed appointment." The contrast should feel dramatic.</li>
              <li><strong>Step 4: Anchor against alternatives</strong> -- Compare to what they would pay otherwise. "A full-time receptionist costs $3,000-5,000/month, works 8-hour shifts, handles one call at a time, takes vacation and sick days. Wiil costs a fraction of that and works 24/7."</li>
            </ol>

            <h3>Anchoring Against Call Center Costs</h3>
            <p>This is one of your most powerful comparison points. Make the economics crystal clear:</p>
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
            <p>Human agents have hard limits: they work single shifts, handle one caller at a time, require training, take sick days, go on vacation, and vary in quality. Wiil eliminates every single one of these constraints. When a prospect says "We already have a receptionist," your response should be: "Great -- Wiil handles the calls your receptionist cannot. After hours, during lunch, when they're on another line, on weekends."</p>

            <h3>Anchoring Against Missed Revenue</h3>
            <p>This is where industry-specific ROI examples become your most powerful weapon. Always customize the math to the prospect's industry:</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Industry</th><th>Missed Calls/Day</th><th>Avg. Transaction Value</th><th>Daily Lost Revenue</th><th>Monthly Lost Revenue</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Dental Clinic</strong></td><td>10</td><td>$200/appointment</td><td>$2,000</td><td>~$60,000</td></tr>
                <tr><td><strong>Restaurant</strong></td><td>15</td><td>$35/takeout order</td><td>$525</td><td>~$15,750</td></tr>
                <tr><td><strong>Real Estate</strong></td><td>3</td><td>Potential commission</td><td>Thousands</td><td>Tens of thousands</td></tr>
                <tr><td><strong>Auto Dealership</strong></td><td>8</td><td>$150/service appointment</td><td>$1,200</td><td>~$36,000</td></tr>
                <tr><td><strong>Beauty Salon</strong></td><td>6</td><td>$85/service</td><td>$510</td><td>~$15,300</td></tr>
              </tbody>
            </table>

            <div className="lesson-callout lesson-callout--warning">
              <div className="lesson-callout-title">Never say the price first</div>
              <p>If a prospect asks "How much does it cost?" before you've established value, redirect: "It depends on your volume -- let me ask a few questions so I can recommend the right plan. How many calls does your team handle per day?" This keeps you in control of the conversation.</p>
            </div>

            <h3>The Golden Question</h3>
            <p>After you have walked through the ROI framework, ask the question that reframes the entire conversation:</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">"Can you afford NOT to have Wiil?"</div>
              <p>This question flips the script. The cost of Wiil is no longer the issue -- the cost of not having Wiil is. When a dental clinic is losing $2,000/day in missed appointments, $99/month for the Professional plan is not an expense -- it is an investment with a 600x return.</p>
            </div>

            <h3>Using the Free Trial to Close the Pricing Conversation</h3>
            <p>If a prospect hesitates on pricing, the Free plan is your closer. It eliminates the objection entirely:</p>
            <ul>
              <li>"You don't have to decide on a plan today. Start with our Free tier -- 10 voice minutes, full platform access, no credit card required."</li>
              <li>"Use it for a week. See how many calls Wiil handles that would have been missed. Then we'll look at the data together and you'll know exactly which plan makes sense."</li>
              <li>"Most businesses upgrade within the first week because the ROI is obvious from the first day."</li>
            </ul>
            <p>The Free trial is not a concession -- it is a strategic tool. Once a business sees Wiil handling real calls, the upgrade conversation becomes about which plan, not whether to buy.</p>
          </>
        ),
      },
      fr: {
        title: 'Comment parler de la tarification',
        body: (
          <>
            <p>Les conversations sur la tarification peuvent faire ou defaire une affaire. Le principe cle est simple : <strong>ne commencez jamais par le prix, commencez toujours par la valeur</strong>. Au moment ou vous mentionnez un montant, le prospect devrait deja penser a combien d'argent il perd sans Wiil.</p>

            <h3>Le cadre ROI (4 etapes)</h3>
            <p>Utilisez ce cadre structure dans chaque conversation sur la tarification. Il fonctionne car il deplace la discussion de "Combien coute Wiil ?" a "Combien me coute le probleme ?"</p>
            <ol>
              <li><strong>Etape 1 : Quantifier le probleme</strong> -- Posez des questions de decouverte pour etablir la douleur en chiffres. "Combien d'appels votre entreprise manque-t-elle par jour ?" "Combien vont sur la messagerie ?" "Que se passe-t-il avec ces appelants ?" L'objectif est d'obtenir un chiffre concret.</li>
              <li><strong>Etape 2 : Calculer le cout</strong> -- Transformez les appels manques en revenus manques. "Si vous manquez 10 appels par jour et que votre rendez-vous moyen vaut 200 $, c'est 2 000 $ par jour -- soit environ 60 000 $ par mois de revenus potentiellement perdus." Laissez le prospect faire le calcul avec vous.</li>
              <li><strong>Etape 3 : Montrer le cout de la solution</strong> -- Presentez maintenant la tarification de Wiil en contexte. "Le plan Professionnel a 99 $/mois vous donne 17 heures de temps vocal -- suffisant pour gerer ces appels manques. C'est moins que le cout d'un seul rendez-vous manque." Le contraste doit etre frappant.</li>
              <li><strong>Etape 4 : Ancrer par rapport aux alternatives</strong> -- Comparez a ce qu'ils paieraient autrement. "Un receptionniste a temps plein coute 3 000-5 000 $/mois, travaille en postes de 8 heures, gere un appel a la fois, prend des vacances et des conges maladie. Wiil coute une fraction de cela et fonctionne 24/7."</li>
            </ol>

            <h3>Ancrer par rapport aux couts des centres d'appels</h3>
            <p>C'est l'un de vos points de comparaison les plus puissants. Rendez l'economie parfaitement claire :</p>
            <div className="lesson-stat-grid">
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">3-5K $</div>
                <div className="lesson-stat-label">Cout mensuel par agent humain</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">8 h</div>
                <div className="lesson-stat-label">Duree d'un poste humain</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">1</div>
                <div className="lesson-stat-label">Appel a la fois (humain)</div>
              </div>
              <div className="lesson-stat-card">
                <div className="lesson-stat-value">10K+</div>
                <div className="lesson-stat-label">Appels simultanes (Wiil)</div>
              </div>
            </div>
            <p>Les agents humains ont des limites strictes : ils travaillent en postes uniques, gerent un appelant a la fois, necessitent une formation, prennent des conges maladie, partent en vacances et varient en qualite. Wiil elimine chacune de ces contraintes. Quand un prospect dit "Nous avons deja un receptionniste", votre reponse devrait etre : "Parfait -- Wiil gere les appels que votre receptionniste ne peut pas prendre. Apres les heures, pendant le dejeuner, quand il est en ligne, le week-end."</p>

            <h3>Ancrer par rapport aux revenus manques</h3>
            <p>C'est la que les exemples de ROI specifiques a l'industrie deviennent votre arme la plus puissante. Personnalisez toujours le calcul pour le secteur du prospect :</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Secteur</th><th>Appels manques/jour</th><th>Valeur moy. transaction</th><th>Revenus perdus/jour</th><th>Revenus perdus/mois</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Clinique dentaire</strong></td><td>10</td><td>200 $/rdv</td><td>2 000 $</td><td>~60 000 $</td></tr>
                <tr><td><strong>Restaurant</strong></td><td>15</td><td>35 $/commande</td><td>525 $</td><td>~15 750 $</td></tr>
                <tr><td><strong>Immobilier</strong></td><td>3</td><td>Commission potentielle</td><td>Milliers</td><td>Dizaines de milliers</td></tr>
                <tr><td><strong>Concessionnaire auto</strong></td><td>8</td><td>150 $/rdv service</td><td>1 200 $</td><td>~36 000 $</td></tr>
                <tr><td><strong>Salon de beaute</strong></td><td>6</td><td>85 $/service</td><td>510 $</td><td>~15 300 $</td></tr>
              </tbody>
            </table>

            <div className="lesson-callout lesson-callout--warning">
              <div className="lesson-callout-title">Ne dites jamais le prix en premier</div>
              <p>Si un prospect demande "Combien ca coute ?" avant que vous ayez etabli la valeur, redirigez : "Cela depend de votre volume -- laissez-moi vous poser quelques questions pour recommander le bon plan. Combien d'appels votre equipe gere-t-elle par jour ?" Cela vous garde en controle de la conversation.</p>
            </div>

            <h3>La question en or</h3>
            <p>Apres avoir presente le cadre ROI, posez la question qui recadre toute la conversation :</p>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">"Pouvez-vous vous permettre de NE PAS avoir Wiil ?"</div>
              <p>Cette question inverse la perspective. Le cout de Wiil n'est plus le probleme -- c'est le cout de ne pas avoir Wiil. Quand une clinique dentaire perd 2 000 $/jour en rendez-vous manques, 99 $/mois pour le plan Professionnel n'est pas une depense -- c'est un investissement avec un retour de 600x.</p>
            </div>

            <h3>Utiliser l'essai gratuit pour conclure la conversation tarifaire</h3>
            <p>Si un prospect hesite sur la tarification, le plan Gratuit est votre argument de cloture. Il elimine completement l'objection :</p>
            <ul>
              <li>"Vous n'avez pas a decider d'un plan aujourd'hui. Commencez avec notre niveau Gratuit -- 10 minutes vocales, acces complet a la plateforme, pas de carte de credit requise."</li>
              <li>"Utilisez-le pendant une semaine. Voyez combien d'appels Wiil gere qui auraient ete manques. Ensuite nous regarderons les donnees ensemble et vous saurez exactement quel plan convient."</li>
              <li>"La plupart des entreprises passent a un niveau superieur des la premiere semaine car le ROI est evident des le premier jour."</li>
            </ul>
            <p>L'essai gratuit n'est pas une concession -- c'est un outil strategique. Une fois qu'une entreprise voit Wiil gerer de vrais appels, la conversation de mise a niveau porte sur quel plan, pas sur acheter ou non.</p>
          </>
        ),
      },
    },
    2: {
      en: {
        title: 'Competitive Landscape',
        body: (
          <>
            <p>Understanding the competitive landscape is essential for positioning Wiil effectively. You will encounter three primary categories of competitors: traditional IVR systems, live answering services, and other AI platforms. Each has fundamental limitations that Wiil solves.</p>

            <h3>Wiil vs. Traditional IVR Systems</h3>
            <p>Interactive Voice Response (IVR) systems are the "Press 1 for sales, Press 2 for support" menus that most people are familiar with. They have been the standard for decades, but they are fundamentally limited by their rigid, tree-based architecture.</p>
            <table className="lesson-table">
              <thead><tr><th>Dimension</th><th>Traditional IVR</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>User Experience</strong></td><td>"Press 1 for..." menus, frustrating navigation</td><td>Natural conversation -- caller speaks freely</td></tr>
                <tr><td><strong>Intelligence</strong></td><td>Fixed decision tree, no understanding</td><td>AI-powered NLU, understands intent and context</td></tr>
                <tr><td><strong>Actions</strong></td><td>Route calls to departments only</td><td>Book appointments, take orders, manage reservations, capture leads</td></tr>
                <tr><td><strong>Languages</strong></td><td>Pre-recorded prompts per language (expensive to add)</td><td>30+ languages, dynamically detected and switched</td></tr>
                <tr><td><strong>Customization</strong></td><td>Requires developer to change menu tree</td><td>Business user updates knowledge base in console</td></tr>
                <tr><td><strong>Setup Time</strong></td><td>Weeks to months with vendor</td><td>Minutes via console or Dynamic Agent API</td></tr>
                <tr><td><strong>Customer Satisfaction</strong></td><td>Low -- callers frequently abandon</td><td>High -- natural, fast, resolves issues on first call</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Key selling point vs IVR</div>
              <p>When a prospect says "We already have an IVR," ask them: "How many callers press 0 to speak to a human because they can't navigate the menu? How many just hang up?" IVR systems were designed to reduce call center load, not to serve customers. Wiil actually resolves customer needs.</p>
            </div>

            <h3>Wiil vs. Live Answering Services</h3>
            <p>Live answering services employ human operators to answer calls on behalf of businesses. They provide a personal touch but come with severe limitations in cost, scalability, and capability.</p>
            <table className="lesson-table">
              <thead><tr><th>Dimension</th><th>Live Answering Service</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>Availability</strong></td><td>Business hours only (or expensive after-hours add-on)</td><td>24/7/365 -- no exceptions</td></tr>
                <tr><td><strong>Capacity</strong></td><td>1 call at a time per agent</td><td>10,000+ concurrent conversations</td></tr>
                <tr><td><strong>Cost</strong></td><td>$3,000-5,000/month per agent</td><td>Starting at $29.99/month</td></tr>
                <tr><td><strong>Consistency</strong></td><td>Varies by operator -- mood, knowledge, experience</td><td>100% consistent -- same quality every time</td></tr>
                <tr><td><strong>Transactions</strong></td><td>Message taking and basic call routing only</td><td>Full transactional capability -- booking, ordering, reservations</td></tr>
                <tr><td><strong>Languages</strong></td><td>Typically 1-2 languages per operator</td><td>30+ languages with automatic detection</td></tr>
                <tr><td><strong>Training</strong></td><td>Weeks of onboarding, ongoing supervision</td><td>Knowledge base updates in minutes</td></tr>
                <tr><td><strong>Sick Days/Turnover</strong></td><td>Yes -- creates coverage gaps</td><td>Never -- AI is always available</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Handling the "but humans are better" objection</div>
              <p>When a prospect says "We prefer the human touch," agree with them: "You're right -- personal service matters. But Wiil doesn't replace your team. It handles the calls your team cannot: after hours, during peak times, on holidays, when everyone is busy with in-person customers. Wiil ensures no call goes unanswered, and it can transfer to a human whenever needed."</p>
            </div>

            <h3>Wiil vs. Other AI Platforms</h3>
            <p>The AI assistant market is growing rapidly, but most competitors fall into the "chatbot" category -- text-only, Q&A-focused, with no real business operations built in. Here is how Wiil differs:</p>
            <table className="lesson-table">
              <thead><tr><th>Capability</th><th>Typical AI Chatbot</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>Channels</strong></td><td>Web chat only (some add SMS)</td><td>Phone + Web + SMS -- true omnichannel with unified context</td></tr>
                <tr><td><strong>Voice</strong></td><td>None or basic TTS</td><td>ElevenLabs premium voice, Deepgram STT, phone-native</td></tr>
                <tr><td><strong>Business Operations</strong></td><td>Q&A and FAQ only</td><td>Built-in appointment booking, order management, reservations, CRM, inventory</td></tr>
                <tr><td><strong>Industry Templates</strong></td><td>Generic</td><td>Pre-built configurations for 9+ industries with auto-setup</td></tr>
                <tr><td><strong>Context Continuity</strong></td><td>Siloed per channel</td><td>Unified conversation context across all channels</td></tr>
                <tr><td><strong>Backend Services</strong></td><td>Requires custom integration</td><td>Platform services built in -- no external booking/ordering tools needed</td></tr>
                <tr><td><strong>Setup Complexity</strong></td><td>Developer-heavy, weeks of integration</td><td>Console wizard or single API call (Dynamic Agent API)</td></tr>
              </tbody>
            </table>

            <h3>The Wiil Differentiator Summary</h3>
            <p>When asked "What makes Wiil different?" -- here is your answer in one sentence:</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">The One-Sentence Differentiator</div>
              <p><strong>Wiil is the only platform that combines AI-powered communication across phone, web, and SMS with built-in business operations -- appointment booking, order management, reservations -- and an automated CRM, all deployable in minutes.</strong></p>
            </div>
            <p>Break this down for the prospect:</p>
            <ul>
              <li><strong>True omnichannel</strong> -- Not just web chat. Phone calls with natural voice are the primary channel. Most competitors cannot do voice at all, let alone with ElevenLabs-quality synthesis.</li>
              <li><strong>Built-in business services</strong> -- Wiil does not just answer questions. It books appointments, takes orders, manages reservations, tracks inventory, and saves contacts to a CRM. Competitors require you to integrate separate booking tools, order systems, and CRMs.</li>
              <li><strong>Voice-first architecture</strong> -- Wiil was built for phone conversations from day one. The voice pipeline (Deepgram STT, LLM processing, ElevenLabs TTS) is optimized for low-latency, natural-sounding phone interactions. Other platforms bolt on voice as an afterthought.</li>
              <li><strong>Industry-specific auto-configuration</strong> -- Select your industry during setup and Wiil pre-configures the assistant with relevant role templates, capabilities, and service structures. A dental clinic gets appointment management; a restaurant gets menu ordering; a hotel gets reservations. No manual configuration needed.</li>
              <li><strong>Platform services backend</strong> -- Appointments, orders, reservations, inventory, and customer management are all native Wiil services. The AI agent talks directly to these services during conversations. There is no middleware, no webhook chain, no third-party integration layer.</li>
            </ul>
          </>
        ),
      },
      fr: {
        title: 'Paysage concurrentiel',
        body: (
          <>
            <p>Comprendre le paysage concurrentiel est essentiel pour positionner Wiil efficacement. Vous rencontrerez trois categories principales de concurrents : les systemes IVR traditionnels, les services de reponse en direct et les autres plateformes d'IA. Chacun a des limitations fondamentales que Wiil resout.</p>

            <h3>Wiil vs. systemes IVR traditionnels</h3>
            <p>Les systemes de Reponse Vocale Interactive (IVR) sont les menus "Appuyez sur 1 pour les ventes, Appuyez sur 2 pour le support" que la plupart des gens connaissent. Ils sont le standard depuis des decennies, mais sont fondamentalement limites par leur architecture rigide basee sur des arbres de decision.</p>
            <table className="lesson-table">
              <thead><tr><th>Dimension</th><th>IVR traditionnel</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>Experience utilisateur</strong></td><td>Menus "Appuyez sur 1...", navigation frustrante</td><td>Conversation naturelle -- l'appelant parle librement</td></tr>
                <tr><td><strong>Intelligence</strong></td><td>Arbre de decision fixe, pas de comprehension</td><td>NLU alimentee par l'IA, comprend l'intention et le contexte</td></tr>
                <tr><td><strong>Actions</strong></td><td>Router les appels vers les departements uniquement</td><td>Prendre des rdv, passer des commandes, gerer des reservations, capturer des prospects</td></tr>
                <tr><td><strong>Langues</strong></td><td>Messages pre-enregistres par langue (couteux a ajouter)</td><td>30+ langues, detectees et changees dynamiquement</td></tr>
                <tr><td><strong>Personnalisation</strong></td><td>Necessite un developpeur pour modifier l'arbre</td><td>L'utilisateur met a jour la base de connaissances dans la console</td></tr>
                <tr><td><strong>Temps de mise en place</strong></td><td>Semaines a mois avec le fournisseur</td><td>Minutes via la console ou l'API Dynamic Agent</td></tr>
                <tr><td><strong>Satisfaction client</strong></td><td>Faible -- les appelants abandonnent frequemment</td><td>Elevee -- naturel, rapide, resout les problemes au premier appel</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Argument cle contre l'IVR</div>
              <p>Quand un prospect dit "Nous avons deja un IVR", demandez-lui : "Combien d'appelants appuient sur 0 pour parler a un humain parce qu'ils ne peuvent pas naviguer dans le menu ? Combien raccrochent simplement ?" Les systemes IVR ont ete concus pour reduire la charge du centre d'appels, pas pour servir les clients. Wiil resout reellement les besoins des clients.</p>
            </div>

            <h3>Wiil vs. Services de reponse en direct</h3>
            <p>Les services de reponse en direct emploient des operateurs humains pour repondre aux appels au nom des entreprises. Ils offrent une touche personnelle mais presentent des limitations severes en cout, scalabilite et capacite.</p>
            <table className="lesson-table">
              <thead><tr><th>Dimension</th><th>Service de reponse en direct</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>Disponibilite</strong></td><td>Heures ouvrables uniquement (ou supplement couteux apres les heures)</td><td>24/7/365 -- sans exception</td></tr>
                <tr><td><strong>Capacite</strong></td><td>1 appel a la fois par agent</td><td>10 000+ conversations simultanees</td></tr>
                <tr><td><strong>Cout</strong></td><td>3 000-5 000 $/mois par agent</td><td>A partir de 29,99 $/mois</td></tr>
                <tr><td><strong>Coherence</strong></td><td>Varie selon l'operateur -- humeur, connaissances, experience</td><td>100% coherent -- meme qualite a chaque fois</td></tr>
                <tr><td><strong>Transactions</strong></td><td>Prise de messages et routage basique uniquement</td><td>Capacite transactionnelle complete -- reservation, commande, reservations</td></tr>
                <tr><td><strong>Langues</strong></td><td>Typiquement 1-2 langues par operateur</td><td>30+ langues avec detection automatique</td></tr>
                <tr><td><strong>Formation</strong></td><td>Semaines d'integration, supervision continue</td><td>Mises a jour de la base de connaissances en minutes</td></tr>
                <tr><td><strong>Conges maladie/rotation</strong></td><td>Oui -- cree des lacunes de couverture</td><td>Jamais -- l'IA est toujours disponible</td></tr>
              </tbody>
            </table>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Gerer l'objection "les humains sont meilleurs"</div>
              <p>Quand un prospect dit "Nous preferons le contact humain", soyez d'accord : "Vous avez raison -- le service personnel compte. Mais Wiil ne remplace pas votre equipe. Il gere les appels que votre equipe ne peut pas prendre : apres les heures, aux heures de pointe, les jours feries, quand tout le monde est occupe avec les clients en personne. Wiil garantit qu'aucun appel ne reste sans reponse, et il peut transferer a un humain a tout moment."</p>
            </div>

            <h3>Wiil vs. Autres plateformes IA</h3>
            <p>Le marche des assistants IA croit rapidement, mais la plupart des concurrents entrent dans la categorie "chatbot" -- texte uniquement, axes sur les Q&R, sans operations commerciales reelles integrees. Voici comment Wiil se differencie :</p>
            <table className="lesson-table">
              <thead><tr><th>Capacite</th><th>Chatbot IA typique</th><th>Wiil</th></tr></thead>
              <tbody>
                <tr><td><strong>Canaux</strong></td><td>Chat web uniquement (certains ajoutent le SMS)</td><td>Telephone + Web + SMS -- vrai omnicanal avec contexte unifie</td></tr>
                <tr><td><strong>Voix</strong></td><td>Aucune ou TTS basique</td><td>Voix premium ElevenLabs, STT Deepgram, natif telephone</td></tr>
                <tr><td><strong>Operations commerciales</strong></td><td>Q&R et FAQ uniquement</td><td>Prise de rdv, gestion des commandes, reservations, CRM, inventaire integres</td></tr>
                <tr><td><strong>Modeles par secteur</strong></td><td>Generiques</td><td>Configurations pre-construites pour 9+ secteurs avec auto-configuration</td></tr>
                <tr><td><strong>Continuite du contexte</strong></td><td>Cloisonne par canal</td><td>Contexte de conversation unifie sur tous les canaux</td></tr>
                <tr><td><strong>Services backend</strong></td><td>Necessite une integration personnalisee</td><td>Services de plateforme integres -- pas d'outils externes necessaires</td></tr>
                <tr><td><strong>Complexite de mise en place</strong></td><td>Necessitant des developpeurs, semaines d'integration</td><td>Assistant de la console ou un seul appel API (Dynamic Agent API)</td></tr>
              </tbody>
            </table>

            <h3>Resume du differenciateur Wiil</h3>
            <p>Quand on vous demande "Qu'est-ce qui rend Wiil different ?" -- voici votre reponse en une phrase :</p>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Le differenciateur en une phrase</div>
              <p><strong>Wiil est la seule plateforme qui combine la communication alimentee par l'IA sur telephone, web et SMS avec des operations commerciales integrees -- prise de rendez-vous, gestion des commandes, reservations -- et un CRM automatise, le tout deployable en quelques minutes.</strong></p>
            </div>
            <p>Decomposez cela pour le prospect :</p>
            <ul>
              <li><strong>Vrai omnicanal</strong> -- Pas seulement du chat web. Les appels telephoniques avec voix naturelle sont le canal principal. La plupart des concurrents ne peuvent pas faire de voix du tout, encore moins avec une synthese de qualite ElevenLabs.</li>
              <li><strong>Services commerciaux integres</strong> -- Wiil ne se contente pas de repondre aux questions. Il prend des rendez-vous, passe des commandes, gere des reservations, suit l'inventaire et sauvegarde les contacts dans un CRM. Les concurrents necessitent d'integrer des outils de reservation, systemes de commande et CRM separes.</li>
              <li><strong>Architecture voix d'abord</strong> -- Wiil a ete construit pour les conversations telephoniques des le premier jour. Le pipeline vocal (STT Deepgram, traitement LLM, TTS ElevenLabs) est optimise pour des interactions telephoniques a faible latence et au son naturel. Les autres plateformes ajoutent la voix comme une reflexion apres coup.</li>
              <li><strong>Auto-configuration par secteur</strong> -- Selectionnez votre secteur lors de la configuration et Wiil pre-configure l'assistant avec les modeles de role, capacites et structures de service pertinents. Une clinique dentaire obtient la gestion des rendez-vous ; un restaurant obtient la commande par menu ; un hotel obtient les reservations. Aucune configuration manuelle necessaire.</li>
              <li><strong>Backend de services de plateforme</strong> -- Rendez-vous, commandes, reservations, inventaire et gestion des clients sont tous des services natifs de Wiil. L'agent IA communique directement avec ces services pendant les conversations. Il n'y a pas de middleware, pas de chaine de webhooks, pas de couche d'integration tierce.</li>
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
            <p>Closing a Wiil deal is not about high-pressure sales tactics. It is about guiding the prospect through a structured process where they discover the value themselves. The entire sales cycle is designed so that by the time you ask for the sale, the answer is already obvious.</p>

            <h3>The 5-Step Wiil Sales Process</h3>
            <table className="lesson-table">
              <thead><tr><th>Step</th><th>Goal</th><th>Duration</th><th>Key Action</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Discovery</strong></td><td>Understand the prospect's pain</td><td>15-20 min</td><td>Ask the right questions, listen</td></tr>
                <tr><td><strong>2. Live Demo</strong></td><td>Create the "wow" moment</td><td>15 min</td><td>Prospect calls a Wiil assistant live</td></tr>
                <tr><td><strong>3. ROI Calculation</strong></td><td>Quantify the value</td><td>5-10 min</td><td>Calculate missed revenue vs Wiil cost</td></tr>
                <tr><td><strong>4. Free Trial</strong></td><td>Remove risk, prove value</td><td>5-7 days</td><td>Set up their real assistant, let them use it</td></tr>
                <tr><td><strong>5. Onboarding</strong></td><td>Convert trial to paying customer</td><td>30 min</td><td>Review data, recommend plan, upgrade</td></tr>
              </tbody>
            </table>

            <h3>Step 1: Discovery Questions</h3>
            <p>The discovery call is where you earn the right to demo. Ask these questions to understand the prospect's situation and identify pain points:</p>
            <ul>
              <li><strong>Call volume:</strong> "How many inbound calls does your business receive per day/week?"</li>
              <li><strong>Missed calls:</strong> "What percentage of those calls go unanswered or to voicemail?"</li>
              <li><strong>Peak hours:</strong> "When are your busiest times? Do you have enough staff to handle calls during those peaks?"</li>
              <li><strong>Current solution:</strong> "How do you currently handle incoming calls? Receptionist? Voicemail? Answering service?"</li>
              <li><strong>Pain points:</strong> "What is the biggest frustration with your current phone/communication setup?"</li>
              <li><strong>After hours:</strong> "What happens when a customer calls after your business closes?"</li>
              <li><strong>Cost awareness:</strong> "Have you calculated how much a missed call costs your business?"</li>
              <li><strong>Multilingual needs:</strong> "Do you receive calls from customers who speak different languages?"</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Listen for trigger phrases</div>
              <p>When a prospect says any of these, they are telling you they need Wiil: "We miss a lot of calls," "We can't afford a full-time receptionist," "Our voicemail is always full," "We lose customers to competitors who answer faster," "We need someone who speaks [language]," "We're closed on weekends but customers still call."</p>
            </div>

            <h3>Step 2: Demo Strategy</h3>
            <p>The live demo is covered in detail in Module 6, Lesson 3. The key points for closing purposes:</p>
            <ul>
              <li><strong>Configure for their industry</strong> -- do not show a generic demo. Set up a Wiil assistant that matches their exact business type.</li>
              <li><strong>Live call demonstration</strong> -- have the prospect call the Wiil number themselves. Let them experience the AI as a customer would.</li>
              <li><strong>Show the console results</strong> -- after the call, open the console and show the transcript, captured contact info, and any booked appointments or orders. This proves the AI actually does what you claimed.</li>
            </ul>

            <h3>Step 3: ROI Calculation</h3>
            <p>Use the numbers from the discovery call to build a custom ROI case. Write it down or share it on screen:</p>
            <ul>
              <li>Missed calls per day: [their number]</li>
              <li>Average transaction value: [their number]</li>
              <li>Daily lost revenue: missed calls x transaction value</li>
              <li>Monthly lost revenue: daily x business days</li>
              <li>Wiil cost: $29.99 - $299/month depending on volume</li>
              <li>ROI: monthly lost revenue / Wiil cost = Xx return</li>
            </ul>

            <h3>Step 4: Free Trial Setup</h3>
            <p>The Free plan includes 10 voice minutes -- enough for 5-8 real conversations. Use these steps to maximize trial success:</p>
            <ol>
              <li><strong>Help them configure their specific services</strong> -- set up appointment types, menu items, or whatever matches their business</li>
              <li><strong>Add their knowledge base</strong> -- scrape their website URL, upload their FAQ document, or enter key information manually</li>
              <li><strong>Set up their phone number or web widget</strong> -- make sure they have a working channel from day one</li>
              <li><strong>Check in after 2-3 days</strong> -- review conversations in the console together. Show them the data: calls handled, contacts captured, appointments booked</li>
            </ol>

            <h3>Step 5: The Onboarding Flow</h3>
            <p>When a business signs up for Wiil, they go through a structured onboarding process. Understanding this helps you guide prospects smoothly:</p>
            <p><strong>7-step account setup:</strong></p>
            <ol>
              <li><strong>Workspace Type</strong> -- individual or team workspace</li>
              <li><strong>Industry</strong> -- selects from 9+ industry categories (auto-configures templates)</li>
              <li><strong>Business Info</strong> -- company name, website, description</li>
              <li><strong>Address</strong> -- business location for local phone number provisioning</li>
              <li><strong>Communication Preferences</strong> -- preferred channels and notification settings</li>
              <li><strong>Operating Hours</strong> -- business hours for the AI to reference</li>
              <li><strong>Platform Services</strong> -- which services to enable (appointments, orders, reservations, etc.)</li>
            </ol>
            <p><strong>7-step assistant configuration:</strong></p>
            <ol>
              <li><strong>Assistant Type</strong> -- Phone Assistant, Web Assistant, or both</li>
              <li><strong>Voice & Language</strong> -- select ElevenLabs voice, primary language, additional languages</li>
              <li><strong>Role Template</strong> -- CUSTOMER_SUPPORT_GENERAL, SALES_REPRESENTATIVE, etc.</li>
              <li><strong>Capabilities</strong> -- which business services the assistant can perform</li>
              <li><strong>Knowledge Base</strong> -- add text, URLs, or documents</li>
              <li><strong>Channel Config</strong> -- phone number selection, web widget customization</li>
              <li><strong>Testing</strong> -- make a test call or chat to verify everything works</li>
            </ol>

            <h3>Post-Trial Conversion</h3>
            <p>After the trial period, schedule a review call with the prospect. In this call:</p>
            <ul>
              <li><strong>Review actual usage data</strong> -- "Your Wiil assistant handled 12 calls in the past 5 days. Here are the transcripts."</li>
              <li><strong>Show recovered revenue</strong> -- "Of those 12 calls, 8 were after hours. At your average transaction value, that's $X in revenue you would have lost."</li>
              <li><strong>Present the upgrade path</strong> -- "Based on your volume, the Basic plan at $29.99/month would give you 316 minutes -- more than enough for your current needs, with room to grow."</li>
            </ul>

            <h3>Closing Line Templates</h3>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Proven closing lines</div>
              <p><strong>For ROI-focused prospects:</strong> "Based on this week's data, Wiil handled X calls that would have gone unanswered. At your average appointment value, that's $Y in recovered revenue. The Professional plan costs less than one day's worth of those recovered appointments."</p>
              <p><strong>For risk-averse prospects:</strong> "There's no contract, no commitment, and you can cancel anytime. But based on what we've seen, I don't think you'll want to."</p>
              <p><strong>For busy prospects:</strong> "Everything you just saw can be live for your business within 24 hours. Shall we get it set up right now?"</p>
              <p><strong>For competitive situations:</strong> "You mentioned you're also looking at [competitor]. The difference is simple -- Wiil doesn't just answer questions, it books appointments and takes orders. Can [competitor] do that?"</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Conclure la vente',
        body: (
          <>
            <p>Conclure une vente Wiil ne repose pas sur des tactiques de pression. Il s'agit de guider le prospect a travers un processus structure ou il decouvre la valeur par lui-meme. Le cycle de vente entier est concu pour que lorsque vous demandez la vente, la reponse soit deja evidente.</p>

            <h3>Le processus de vente Wiil en 5 etapes</h3>
            <table className="lesson-table">
              <thead><tr><th>Etape</th><th>Objectif</th><th>Duree</th><th>Action cle</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Decouverte</strong></td><td>Comprendre la douleur du prospect</td><td>15-20 min</td><td>Poser les bonnes questions, ecouter</td></tr>
                <tr><td><strong>2. Demo en direct</strong></td><td>Creer le moment "wow"</td><td>15 min</td><td>Le prospect appelle un assistant Wiil en direct</td></tr>
                <tr><td><strong>3. Calcul du ROI</strong></td><td>Quantifier la valeur</td><td>5-10 min</td><td>Calculer les revenus manques vs cout Wiil</td></tr>
                <tr><td><strong>4. Essai gratuit</strong></td><td>Eliminer le risque, prouver la valeur</td><td>5-7 jours</td><td>Configurer leur vrai assistant, les laisser l'utiliser</td></tr>
                <tr><td><strong>5. Onboarding</strong></td><td>Convertir l'essai en client payant</td><td>30 min</td><td>Revoir les donnees, recommander un plan, mettre a niveau</td></tr>
              </tbody>
            </table>

            <h3>Etape 1 : Questions de decouverte</h3>
            <p>L'appel de decouverte est le moment ou vous gagnez le droit de faire une demo. Posez ces questions pour comprendre la situation du prospect et identifier les points de douleur :</p>
            <ul>
              <li><strong>Volume d'appels :</strong> "Combien d'appels entrants votre entreprise recoit-elle par jour/semaine ?"</li>
              <li><strong>Appels manques :</strong> "Quel pourcentage de ces appels restent sans reponse ou vont sur la messagerie ?"</li>
              <li><strong>Heures de pointe :</strong> "Quels sont vos moments les plus charges ? Avez-vous assez de personnel pour gerer les appels pendant ces pics ?"</li>
              <li><strong>Solution actuelle :</strong> "Comment gerez-vous actuellement les appels entrants ? Receptionniste ? Messagerie ? Service de reponse ?"</li>
              <li><strong>Points de douleur :</strong> "Quelle est la plus grande frustration avec votre configuration telephonique actuelle ?"</li>
              <li><strong>Apres les heures :</strong> "Que se passe-t-il quand un client appelle apres la fermeture ?"</li>
              <li><strong>Conscience du cout :</strong> "Avez-vous calcule combien un appel manque coute a votre entreprise ?"</li>
              <li><strong>Besoins multilingues :</strong> "Recevez-vous des appels de clients parlant differentes langues ?"</li>
            </ul>
            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Ecoutez les phrases declencheuses</div>
              <p>Quand un prospect dit l'une de ces phrases, il vous dit qu'il a besoin de Wiil : "Nous manquons beaucoup d'appels", "Nous ne pouvons pas nous permettre un receptionniste a temps plein", "Notre messagerie est toujours pleine", "Nous perdons des clients face aux concurrents qui repondent plus vite", "Nous avons besoin de quelqu'un parlant [langue]", "Nous sommes fermes le week-end mais les clients appellent quand meme."</p>
            </div>

            <h3>Etape 2 : Strategie de demo</h3>
            <p>La demo en direct est couverte en detail dans le Module 6, Lecon 3. Les points cles pour la conclusion :</p>
            <ul>
              <li><strong>Configurer pour leur secteur</strong> -- ne montrez pas une demo generique. Configurez un assistant Wiil qui correspond exactement a leur type d'entreprise.</li>
              <li><strong>Demonstration d'appel en direct</strong> -- faites appeler le numero Wiil par le prospect lui-meme. Laissez-le vivre l'experience de l'IA comme le ferait un client.</li>
              <li><strong>Montrer les resultats dans la console</strong> -- apres l'appel, ouvrez la console et montrez la transcription, les coordonnees capturees et tout rendez-vous ou commande reserve. Cela prouve que l'IA fait reellement ce que vous avez affirme.</li>
            </ul>

            <h3>Etape 3 : Calcul du ROI</h3>
            <p>Utilisez les chiffres de l'appel de decouverte pour construire un cas ROI personnalise. Ecrivez-le ou partagez-le a l'ecran :</p>
            <ul>
              <li>Appels manques par jour : [leur chiffre]</li>
              <li>Valeur moyenne de transaction : [leur chiffre]</li>
              <li>Revenus perdus par jour : appels manques x valeur de transaction</li>
              <li>Revenus perdus par mois : quotidien x jours ouvrables</li>
              <li>Cout Wiil : 29,99 - 299 $/mois selon le volume</li>
              <li>ROI : revenus perdus mensuels / cout Wiil = Xx de retour</li>
            </ul>

            <h3>Etape 4 : Configuration de l'essai gratuit</h3>
            <p>Le plan Gratuit inclut 10 minutes vocales -- suffisant pour 5 a 8 vraies conversations. Suivez ces etapes pour maximiser le succes de l'essai :</p>
            <ol>
              <li><strong>Aidez-les a configurer leurs services specifiques</strong> -- configurez les types de rendez-vous, les elements de menu, ou tout ce qui correspond a leur activite</li>
              <li><strong>Ajoutez leur base de connaissances</strong> -- scrapez l'URL de leur site web, telechargez leur document FAQ, ou entrez les informations cles manuellement</li>
              <li><strong>Configurez leur numero de telephone ou widget web</strong> -- assurez-vous qu'ils ont un canal fonctionnel des le premier jour</li>
              <li><strong>Faites un suivi apres 2-3 jours</strong> -- examinez les conversations dans la console ensemble. Montrez-leur les donnees : appels geres, contacts captures, rendez-vous reserves</li>
            </ol>

            <h3>Etape 5 : Le flux d'onboarding</h3>
            <p>Quand une entreprise s'inscrit sur Wiil, elle passe par un processus d'onboarding structure. Comprendre cela vous aide a guider les prospects en douceur :</p>
            <p><strong>Configuration de compte en 7 etapes :</strong></p>
            <ol>
              <li><strong>Type d'espace de travail</strong> -- espace individuel ou equipe</li>
              <li><strong>Secteur d'activite</strong> -- selectionne parmi 9+ categories (auto-configure les modeles)</li>
              <li><strong>Informations entreprise</strong> -- nom, site web, description</li>
              <li><strong>Adresse</strong> -- emplacement pour le provisionnement du numero local</li>
              <li><strong>Preferences de communication</strong> -- canaux preferes et parametres de notification</li>
              <li><strong>Heures d'ouverture</strong> -- horaires pour que l'IA puisse les referencer</li>
              <li><strong>Services de la plateforme</strong> -- quels services activer (rdv, commandes, reservations, etc.)</li>
            </ol>
            <p><strong>Configuration de l'assistant en 7 etapes :</strong></p>
            <ol>
              <li><strong>Type d'assistant</strong> -- Assistant telephonique, Assistant web, ou les deux</li>
              <li><strong>Voix et langue</strong> -- selectionner la voix ElevenLabs, langue principale, langues supplementaires</li>
              <li><strong>Modele de role</strong> -- CUSTOMER_SUPPORT_GENERAL, SALES_REPRESENTATIVE, etc.</li>
              <li><strong>Capacites</strong> -- quels services l'assistant peut effectuer</li>
              <li><strong>Base de connaissances</strong> -- ajouter du texte, des URLs ou des documents</li>
              <li><strong>Configuration du canal</strong> -- selection du numero, personnalisation du widget web</li>
              <li><strong>Tests</strong> -- passer un appel test ou un chat pour verifier que tout fonctionne</li>
            </ol>

            <h3>Conversion post-essai</h3>
            <p>Apres la periode d'essai, planifiez un appel de revue avec le prospect. Lors de cet appel :</p>
            <ul>
              <li><strong>Revoir les donnees d'utilisation reelles</strong> -- "Votre assistant Wiil a gere 12 appels au cours des 5 derniers jours. Voici les transcriptions."</li>
              <li><strong>Montrer les revenus recuperes</strong> -- "Sur ces 12 appels, 8 etaient apres les heures. A votre valeur de transaction moyenne, c'est X $ de revenus que vous auriez perdus."</li>
              <li><strong>Presenter le chemin de mise a niveau</strong> -- "D'apres votre volume, le plan Basique a 29,99 $/mois vous donnerait 316 minutes -- plus que suffisant pour vos besoins actuels, avec de la marge pour grandir."</li>
            </ul>

            <h3>Modeles de phrases de conclusion</h3>
            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Phrases de closing eprouvees</div>
              <p><strong>Pour les prospects axes sur le ROI :</strong> "D'apres les donnees de cette semaine, Wiil a gere X appels qui seraient restes sans reponse. A la valeur moyenne de vos rendez-vous, c'est Y $ de revenus recuperes. Le plan Professionnel coute moins qu'une journee de ces rendez-vous recuperes."</p>
              <p><strong>Pour les prospects prudents :</strong> "Il n'y a pas de contrat, pas d'engagement, et vous pouvez annuler a tout moment. Mais d'apres ce que nous avons vu, je ne pense pas que vous le voudrez."</p>
              <p><strong>Pour les prospects presses :</strong> "Tout ce que vous venez de voir peut etre en production pour votre entreprise sous 24 heures. On le met en place maintenant ?"</p>
              <p><strong>Pour les situations concurrentielles :</strong> "Vous avez mentionne que vous regardez aussi [concurrent]. La difference est simple -- Wiil ne se contente pas de repondre aux questions, il prend des rendez-vous et passe des commandes. Est-ce que [concurrent] peut faire cela ?"</p>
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
            <p>You don't need to be a developer to sell Wiil, but understanding the architecture helps you answer technical questions with confidence and handle objections from IT teams.</p>

            <h3>Infrastructure Stack</h3>
            <table className="lesson-table">
              <thead><tr><th>Layer</th><th>Technology</th><th>Purpose</th></tr></thead>
              <tbody>
                <tr><td>Cloud</td><td>Google Cloud Platform (GCP)</td><td>Enterprise-grade hosting, global availability, SOC 2 compliance</td></tr>
                <tr><td>Compute</td><td>Cloud Run (containers)</td><td>Auto-scaling microservices, pay-per-use, zero cold starts</td></tr>
                <tr><td>Database</td><td>Cloud SQL (PostgreSQL)</td><td>Structured data: appointments, orders, contacts, configurations</td></tr>
                <tr><td>Messaging</td><td>Pub/Sub</td><td>Event-driven communication between microservices</td></tr>
                <tr><td>Storage</td><td>Cloud Storage</td><td>Call recordings, knowledge base documents, media files</td></tr>
                <tr><td>Functions</td><td>Cloud Functions</td><td>Webhooks, notifications, background processing</td></tr>
                <tr><td>Telephony</td><td>Twilio</td><td>Phone number provisioning, SIP trunking, SMS delivery</td></tr>
                <tr><td>STT</td><td>Deepgram (nova-2)</td><td>Real-time speech recognition, 30+ languages</td></tr>
                <tr><td>TTS</td><td>ElevenLabs (turbo_v2)</td><td>Natural-sounding voice synthesis</td></tr>
                <tr><td>LLM</td><td>OpenAI / Anthropic / Google</td><td>Conversation intelligence, decision-making</td></tr>
                <tr><td>Real-time</td><td>WebRTC + WebSocket</td><td>Browser voice calls and streaming text</td></tr>
              </tbody>
            </table>

            <h3>The 14 Microservices</h3>
            <p>Wiil runs as 14 independent microservices. Each handles a specific domain and can scale independently. The key ones to know:</p>
            <ul>
              <li><strong>Gateway Service</strong> — API routing, authentication, rate limiting</li>
              <li><strong>Conversation Service</strong> — manages active conversations across all channels</li>
              <li><strong>Agent Service</strong> — AI agent logic, LLM orchestration, tool calling</li>
              <li><strong>Voice Service</strong> — STT/TTS pipeline management, audio streaming</li>
              <li><strong>Channel Service</strong> — phone, web, SMS channel provisioning and routing</li>
              <li><strong>Appointment Service</strong> — booking, scheduling, calendar sync</li>
              <li><strong>Order Service</strong> — product orders and menu orders</li>
              <li><strong>Reservation Service</strong> — table/room/resource reservations</li>
              <li><strong>Contact Service</strong> — CRM, lead capture, customer profiles</li>
              <li><strong>Notification Service</strong> — SMS/email reminders and confirmations</li>
              <li><strong>Knowledge Service</strong> — FAQ storage, document embedding, RAG retrieval</li>
            </ul>

            <h3>Three Conceptual Layers</h3>
            <p>When explaining Wiil's architecture to technical buyers, frame it as three layers:</p>
            <ol>
              <li><strong>Conversations Layer</strong> — how AI agents connect to customers (channels, voice pipeline, WebSocket/WebRTC)</li>
              <li><strong>Instructions Layer</strong> — how the AI is configured (role templates, guardrails, knowledge bases, system prompts)</li>
              <li><strong>Transactions Layer</strong> — what business outcomes the AI produces (appointments, orders, reservations, contacts)</li>
            </ol>

            <h3>Deployment Configuration Chain</h3>
            <p>Understanding how Wiil's configuration objects link together is critical. Here is the dependency chain:</p>
            <p><strong>Project → Instruction Config → Agent Config → Channel → Deployment Config</strong></p>
            <table className="lesson-table">
              <thead><tr><th>Object</th><th>Contains</th><th>Depends On</th></tr></thead>
              <tbody>
                <tr><td><strong>Project</strong></td><td>Top-level container for a business</td><td>Organization</td></tr>
                <tr><td><strong>Instruction Config</strong></td><td>System prompt, role, guardrails, greeting, knowledge sources</td><td>Project</td></tr>
                <tr><td><strong>Agent Config</strong></td><td>LLM model selection, voice settings, language, links to instructions</td><td>Instruction Config</td></tr>
                <tr><td><strong>Channel</strong></td><td>Phone number, web URL, or SMS number</td><td>Project</td></tr>
                <tr><td><strong>Deployment Config</strong></td><td>Links Agent Config + Channel, enables/disables services</td><td>Agent Config + Channel</td></tr>
              </tbody>
            </table>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Security & Compliance</div>
              <p>Wiil uses API key authentication via the <strong>X-WIIL-API-Key</strong> header. Keys are organization-scoped and revocable. All data is encrypted in transit (TLS 1.3) and at rest. Call recordings are stored in region-specific GCP buckets. The platform supports GDPR data deletion requests.</p>
            </div>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">For Non-Technical Conversations</div>
              <p>When talking to business owners (not IT teams), skip the microservices detail. Simply say: "Wiil runs on Google Cloud, uses the same AI technology as top tech companies, and your data is fully encrypted and secure."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'Architecture en un coup d\'oeil',
        body: (
          <>
            <p>Vous n'avez pas besoin d'etre developpeur pour vendre Wiil, mais comprendre l'architecture vous aide a repondre aux questions techniques avec confiance.</p>

            <h3>Stack d'infrastructure</h3>
            <table className="lesson-table">
              <thead><tr><th>Couche</th><th>Technologie</th><th>Fonction</th></tr></thead>
              <tbody>
                <tr><td>Cloud</td><td>Google Cloud Platform (GCP)</td><td>Hebergement entreprise, disponibilite mondiale</td></tr>
                <tr><td>Calcul</td><td>Cloud Run (conteneurs)</td><td>Microservices auto-scalables, paiement a l'usage</td></tr>
                <tr><td>Base de donnees</td><td>Cloud SQL (PostgreSQL)</td><td>Donnees structurees : RDV, commandes, contacts, configs</td></tr>
                <tr><td>Messagerie</td><td>Pub/Sub</td><td>Communication evenementielle entre microservices</td></tr>
                <tr><td>Stockage</td><td>Cloud Storage</td><td>Enregistrements d'appels, documents, fichiers medias</td></tr>
                <tr><td>Telephonie</td><td>Twilio</td><td>Provisionnement de numeros, SIP trunking, livraison SMS</td></tr>
                <tr><td>STT</td><td>Deepgram (nova-2)</td><td>Reconnaissance vocale temps reel, 30+ langues</td></tr>
                <tr><td>TTS</td><td>ElevenLabs (turbo_v2)</td><td>Synthese vocale naturelle</td></tr>
                <tr><td>LLM</td><td>OpenAI / Anthropic / Google</td><td>Intelligence conversationnelle, prise de decision</td></tr>
                <tr><td>Temps reel</td><td>WebRTC + WebSocket</td><td>Appels vocaux navigateur et texte en streaming</td></tr>
              </tbody>
            </table>

            <h3>Les 14 microservices</h3>
            <p>Wiil fonctionne comme 14 microservices independants. Les principaux a connaitre :</p>
            <ul>
              <li><strong>Gateway Service</strong> — routage API, authentification, limitation de debit</li>
              <li><strong>Conversation Service</strong> — gere les conversations actives sur tous les canaux</li>
              <li><strong>Agent Service</strong> — logique d'agent IA, orchestration LLM, appel d'outils</li>
              <li><strong>Voice Service</strong> — gestion du pipeline STT/TTS, streaming audio</li>
              <li><strong>Channel Service</strong> — provisionnement et routage des canaux</li>
              <li><strong>Appointment / Order / Reservation / Contact Services</strong> — services metier</li>
              <li><strong>Knowledge Service</strong> — stockage FAQ, embedding de documents, recherche RAG</li>
            </ul>

            <h3>Chaine de configuration de deploiement</h3>
            <p><strong>Projet → Config d'instructions → Config d'agent → Canal → Config de deploiement</strong></p>
            <table className="lesson-table">
              <thead><tr><th>Objet</th><th>Contenu</th><th>Depend de</th></tr></thead>
              <tbody>
                <tr><td><strong>Projet</strong></td><td>Conteneur de niveau superieur pour une entreprise</td><td>Organisation</td></tr>
                <tr><td><strong>Config d'instructions</strong></td><td>Prompt systeme, role, garde-fous, accueil, sources de connaissances</td><td>Projet</td></tr>
                <tr><td><strong>Config d'agent</strong></td><td>Selection du modele LLM, parametres vocaux, langue</td><td>Config d'instructions</td></tr>
                <tr><td><strong>Canal</strong></td><td>Numero de telephone, URL web ou numero SMS</td><td>Projet</td></tr>
                <tr><td><strong>Config de deploiement</strong></td><td>Lie Config d'agent + Canal, active/desactive les services</td><td>Config d'agent + Canal</td></tr>
              </tbody>
            </table>

            <div className="lesson-callout lesson-callout--info">
              <div className="lesson-callout-title">Securite et conformite</div>
              <p>Wiil utilise l'authentification par cle API via l'en-tete <strong>X-WIIL-API-Key</strong>. Les cles sont liees a l'organisation et revocables. Toutes les donnees sont chiffrees en transit (TLS 1.3) et au repos. Les enregistrements d'appels sont stockes dans des buckets GCP par region.</p>
            </div>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Pour les conversations non-techniques</div>
              <p>Avec les proprietaires d'entreprise (pas les equipes IT), dites simplement : "Wiil tourne sur Google Cloud, utilise la meme technologie IA que les plus grandes entreprises tech, et vos donnees sont entierement chiffrees et securisees."</p>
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
            <p>Wiil provides a comprehensive REST API and a JavaScript/TypeScript SDK for programmatic control. Understanding the API is important for technical buyers and for explaining Wiil's integration capabilities.</p>

            <h3>REST API Fundamentals</h3>
            <table className="lesson-table">
              <thead><tr><th>Property</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>Base URL</td><td><strong>https://api.wiil.io/v1</strong></td></tr>
                <tr><td>Authentication</td><td>API key via <strong>X-WIIL-API-Key</strong> header</td></tr>
                <tr><td>Format</td><td>JSON request/response</td></tr>
                <tr><td>Key Scope</td><td>Organization-level (one key per organization)</td></tr>
                <tr><td>Key Management</td><td>Generated and revoked in Console → Settings → API Keys</td></tr>
              </tbody>
            </table>

            <h3>Key API Resource Groups</h3>
            <ul>
              <li><strong>/projects</strong> — create and manage projects</li>
              <li><strong>/instruction-configs</strong> — define AI behavior, role, guardrails</li>
              <li><strong>/agent-configs</strong> — configure LLM model, voice, language</li>
              <li><strong>/channels</strong> — provision phone numbers, web channels</li>
              <li><strong>/deployment-configs</strong> — link agent + channel + services</li>
              <li><strong>/conversations</strong> — retrieve transcripts, recordings, metadata</li>
              <li><strong>/appointments</strong> — CRUD for appointment records</li>
              <li><strong>/orders</strong> — product and menu order management</li>
              <li><strong>/reservations</strong> — table/room/resource reservations</li>
              <li><strong>/contacts</strong> — CRM contact profiles</li>
              <li><strong>/products</strong> — product catalog management</li>
              <li><strong>/inventory</strong> — stock level tracking</li>
            </ul>

            <h3>Dynamic Agent API vs Traditional Setup</h3>
            <p>This is the key technical differentiator. The Dynamic Agent API deploys a complete AI assistant in <strong>a single API call</strong> vs 7+ sequential calls with the traditional approach:</p>
            <table className="lesson-table">
              <thead><tr><th>Aspect</th><th>Dynamic Agent API</th><th>Traditional Setup</th></tr></thead>
              <tbody>
                <tr><td>API Calls Required</td><td><strong>1</strong></td><td>7+ (project → instructions → agent → channel → deployment)</td></tr>
                <tr><td>Config Linking</td><td>Automatic — system creates and links all objects</td><td>Manual — you must link each config ID</td></tr>
                <tr><td>Time to Deploy</td><td>Seconds</td><td>Minutes to hours</td></tr>
                <tr><td>Customization</td><td>Full — pass all settings in one payload</td><td>Full — configure each object individually</td></tr>
                <tr><td>Best For</td><td>Rapid deployment, SaaS integrations, demos</td><td>Fine-grained control, complex multi-channel setups</td></tr>
              </tbody>
            </table>

            <h3>wiil-js SDK</h3>
            <p>The official JavaScript/TypeScript SDK wraps the REST API with typed methods:</p>
            <ul>
              <li><strong>Install:</strong> npm install wiil-js</li>
              <li><strong>Initialization:</strong> Pass the API key to create a client instance</li>
              <li><strong>TypeScript support:</strong> Full type definitions for all request/response objects</li>
              <li><strong>All API endpoints</strong> are available as SDK methods</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">For Sales Conversations</div>
              <p>When a prospect's CTO asks about integration, say: "Wiil has a full REST API and JavaScript SDK. Your developers can deploy an AI assistant with a single API call using our Dynamic Agent endpoint. We also support webhooks for real-time event notifications — so when a customer books an appointment through Wiil, your system knows instantly."</p>
            </div>
          </>
        ),
      },
      fr: {
        title: 'API REST & SDK wiil-js',
        body: (
          <>
            <p>Wiil fournit une API REST complete et un SDK JavaScript/TypeScript pour le controle programmatique. Comprendre l'API est important pour les acheteurs techniques.</p>

            <h3>Fondamentaux de l'API REST</h3>
            <table className="lesson-table">
              <thead><tr><th>Propriete</th><th>Valeur</th></tr></thead>
              <tbody>
                <tr><td>URL de base</td><td><strong>https://api.wiil.io/v1</strong></td></tr>
                <tr><td>Authentification</td><td>Cle API via en-tete <strong>X-WIIL-API-Key</strong></td></tr>
                <tr><td>Format</td><td>Requete/reponse JSON</td></tr>
                <tr><td>Portee de la cle</td><td>Niveau organisation (une cle par organisation)</td></tr>
                <tr><td>Gestion des cles</td><td>Generees et revoquees dans Console → Parametres → Cles API</td></tr>
              </tbody>
            </table>

            <h3>Groupes de ressources API principaux</h3>
            <ul>
              <li><strong>/projects</strong> — creer et gerer des projets</li>
              <li><strong>/instruction-configs</strong> — definir le comportement IA, role, garde-fous</li>
              <li><strong>/agent-configs</strong> — configurer le modele LLM, la voix, la langue</li>
              <li><strong>/channels</strong> — provisionner des numeros de telephone, canaux web</li>
              <li><strong>/deployment-configs</strong> — lier agent + canal + services</li>
              <li><strong>/conversations</strong> — recuperer les transcriptions, enregistrements, metadonnees</li>
              <li><strong>/appointments, /orders, /reservations, /contacts</strong> — services metier</li>
            </ul>

            <h3>API Dynamic Agent vs Configuration traditionnelle</h3>
            <table className="lesson-table">
              <thead><tr><th>Aspect</th><th>API Dynamic Agent</th><th>Configuration traditionnelle</th></tr></thead>
              <tbody>
                <tr><td>Appels API</td><td><strong>1</strong></td><td>7+ (projet → instructions → agent → canal → deploiement)</td></tr>
                <tr><td>Liaison config</td><td>Automatique — le systeme cree et lie tous les objets</td><td>Manuelle — vous devez lier chaque ID de config</td></tr>
                <tr><td>Temps de deploiement</td><td>Secondes</td><td>Minutes a heures</td></tr>
                <tr><td>Personnalisation</td><td>Complete — tous les parametres dans un seul payload</td><td>Complete — configurer chaque objet individuellement</td></tr>
                <tr><td>Ideal pour</td><td>Deploiement rapide, integrations SaaS, demos</td><td>Controle precis, configurations multi-canaux complexes</td></tr>
              </tbody>
            </table>

            <h3>SDK wiil-js</h3>
            <ul>
              <li><strong>Installation :</strong> npm install wiil-js</li>
              <li><strong>Initialisation :</strong> Passer la cle API pour creer une instance client</li>
              <li><strong>Support TypeScript :</strong> Definitions de types completes pour tous les objets</li>
              <li><strong>Tous les endpoints API</strong> sont disponibles comme methodes du SDK</li>
            </ul>

            <div className="lesson-callout lesson-callout--tip">
              <div className="lesson-callout-title">Pour les conversations commerciales</div>
              <p>Quand le CTO d'un prospect pose des questions sur l'integration, dites : "Wiil a une API REST complete et un SDK JavaScript. Vos developpeurs peuvent deployer un assistant IA avec un seul appel API via notre endpoint Dynamic Agent. Nous supportons aussi les webhooks pour les notifications d'evenements en temps reel."</p>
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
