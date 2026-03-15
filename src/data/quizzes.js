// Quiz questions per module — each question has EN + FR versions
// correct is the 0-based index of the correct answer

export const quizzes = {
  1: [
    {
      en: { question: 'What does CaaS stand for in the context of Wiil?', options: ['Cloud as a Service', 'Communication as a Service', 'Customer as a Service', 'Computing as a Service'] },
      fr: { question: 'Que signifie CaaS dans le contexte de Wiil ?', options: ['Cloud en tant que service', 'Communication en tant que service', 'Client en tant que service', 'Calcul en tant que service'] },
      correct: 1,
    },
    {
      en: { question: 'What percentage of customer calls go unanswered according to industry data Wiil cites?', options: ['50%', '65%', '85%', '95%'] },
      fr: { question: 'Quel pourcentage d\'appels clients restent sans réponse selon les données citées par Wiil ?', options: ['50%', '65%', '85%', '95%'] },
      correct: 2,
    },
    {
      en: { question: 'What is Wiil\'s core value proposition?', options: ['Replacing human employees entirely', 'AI assistants that handle customer communication 24/7 across channels and execute real business operations', 'Building websites for businesses', 'Providing CRM software'] },
      fr: { question: 'Quelle est la proposition de valeur fondamentale de Wiil ?', options: ['Remplacer entièrement les employés humains', 'Des assistants IA qui gèrent la communication client 24/7 sur tous les canaux et exécutent de vraies opérations métier', 'Créer des sites web pour les entreprises', 'Fournir un logiciel CRM'] },
      correct: 1,
    },
    {
      en: { question: 'Which voice processing pipeline does Wiil use for phone calls?', options: ['Customer speaks → LLM → Speaker', 'Customer speaks → STT (Deepgram) → AI Agent (LLM) → TTS (ElevenLabs) → Customer hears', 'Customer speaks → Transcription → Email to agent', 'Customer speaks → IVR menu → Hold music'] },
      fr: { question: 'Quel pipeline de traitement vocal Wiil utilise-t-il pour les appels ?', options: ['Le client parle → LLM → Haut-parleur', 'Le client parle → STT (Deepgram) → Agent IA (LLM) → TTS (ElevenLabs) → Le client entend', 'Le client parle → Transcription → Email à l\'agent', 'Le client parle → Menu IVR → Musique d\'attente'] },
      correct: 1,
    },
    {
      en: { question: 'What are the 7 platform services Wiil provides to power business operations?', options: ['Email, Chat, Video, Social, Blog, SEO, Ads', 'Appointments, Products, Menu Orders, Reservations, Inventory, Contacts, Notifications', 'CRM, ERP, HR, Finance, Payroll, Marketing, Sales', 'Hosting, DNS, SSL, CDN, Storage, Compute, Database'] },
      fr: { question: 'Quels sont les 7 services de plateforme que Wiil fournit pour les opérations métier ?', options: ['Email, Chat, Vidéo, Social, Blog, SEO, Publicité', 'Rendez-vous, Produits, Commandes menu, Réservations, Inventaire, Contacts, Notifications', 'CRM, ERP, RH, Finance, Paie, Marketing, Ventes', 'Hébergement, DNS, SSL, CDN, Stockage, Calcul, Base de données'] },
      correct: 1,
    },
  ],

  2: [
    {
      en: { question: 'What are the three communication modes for the Web Assistant?', options: ['Audio, Video, Chat', 'Text, Voice, Unified', 'Email, SMS, Web', 'Call, Message, Stream'] },
      fr: { question: 'Quels sont les trois modes de communication pour l\'assistant web ?', options: ['Audio, Vidéo, Chat', 'Texte, Voix, Unifié', 'Email, SMS, Web', 'Appel, Message, Streaming'] },
      correct: 1,
    },
    {
      en: { question: 'What is the relationship between deployments and channels in Wiil\'s architecture?', options: ['One deployment can handle unlimited channels', 'It is a 1:1 relationship — each deployment maps to exactly one channel', 'Channels are optional for deployments', 'Multiple deployments share a single channel'] },
      fr: { question: 'Quelle est la relation entre les déploiements et les canaux dans l\'architecture Wiil ?', options: ['Un déploiement peut gérer des canaux illimités', 'C\'est une relation 1:1 — chaque déploiement correspond à exactement un canal', 'Les canaux sont optionnels pour les déploiements', 'Plusieurs déploiements partagent un seul canal'] },
      correct: 1,
    },
    {
      en: { question: 'What happens when a customer calls a Wiil phone number and then later chats on the web widget?', options: ['They start a completely new conversation with no history', 'The AI recognizes them and has full context from the previous phone conversation', 'They are asked to re-identify themselves', 'Phone and web channels cannot be linked'] },
      fr: { question: 'Que se passe-t-il quand un client appelle un numéro Wiil puis chatte ensuite sur le widget web ?', options: ['Il commence une conversation entièrement nouvelle sans historique', 'L\'IA le reconnaît et dispose du contexte complet de la conversation téléphonique précédente', 'Il lui est demandé de se réidentifier', 'Les canaux téléphone et web ne peuvent pas être liés'] },
      correct: 1,
    },
    {
      en: { question: 'Which call transfer types does Wiil\'s Phone Assistant support?', options: ['Only voicemail forwarding', 'Warm transfer (with context handoff) and blind transfer (direct forward)', 'Only blind transfer', 'Only email escalation'] },
      fr: { question: 'Quels types de transfert d\'appel l\'assistant téléphonique Wiil prend-il en charge ?', options: ['Uniquement le renvoi vers la messagerie', 'Transfert accompagné (avec contexte) et transfert aveugle (direct)', 'Uniquement le transfert aveugle', 'Uniquement l\'escalade par email'] },
      correct: 1,
    },
  ],

  3: [
    {
      en: { question: 'What is the full appointment status lifecycle in Wiil?', options: ['Open → Closed', 'PENDING → CONFIRMED → COMPLETED (or CANCELLED / NO_SHOW)', 'New → Active → Done', 'Booked → Attended'] },
      fr: { question: 'Quel est le cycle de vie complet du statut de rendez-vous dans Wiil ?', options: ['Ouvert → Fermé', 'EN ATTENTE → CONFIRMÉ → TERMINÉ (ou ANNULÉ / ABSENT)', 'Nouveau → Actif → Fait', 'Réservé → Présent'] },
      correct: 1,
    },
    {
      en: { question: 'What are the four reservation resource types supported by Wiil?', options: ['Small, Medium, Large, XL', 'TABLE, ROOM, RENTALS, RESOURCE', 'Hotel, Restaurant, Gym, Spa', 'Room, Suite, Penthouse, Villa'] },
      fr: { question: 'Quels sont les quatre types de ressources de réservation supportés par Wiil ?', options: ['Petit, Moyen, Grand, XL', 'TABLE, CHAMBRE, LOCATIONS, RESSOURCE', 'Hôtel, Restaurant, Gym, Spa', 'Chambre, Suite, Penthouse, Villa'] },
      correct: 1,
    },
    {
      en: { question: 'How does Wiil\'s automated CRM qualification flow work during conversations?', options: ['Agent manually enters data after the call', 'AI automatically collects name, phone, email during natural conversation and creates a contact profile', 'Customer fills out a web form first', 'CRM data is imported from spreadsheets only'] },
      fr: { question: 'Comment fonctionne le flux de qualification CRM automatisé de Wiil pendant les conversations ?', options: ['L\'agent saisit manuellement les données après l\'appel', 'L\'IA collecte automatiquement nom, téléphone, email pendant la conversation et crée un profil contact', 'Le client remplit un formulaire web d\'abord', 'Les données CRM sont importées uniquement depuis des tableurs'] },
      correct: 1,
    },
    {
      en: { question: 'What data import methods does Wiil support for products, menus, and inventory?', options: ['Manual entry only', 'CSV, Excel (XLS/XLSX), JSON bulk import plus manual entry', 'API only', 'Only through the mobile app'] },
      fr: { question: 'Quelles méthodes d\'importation de données Wiil supporte-t-il pour les produits, menus et inventaire ?', options: ['Saisie manuelle uniquement', 'CSV, Excel (XLS/XLSX), importation JSON en masse plus saisie manuelle', 'API uniquement', 'Uniquement via l\'application mobile'] },
      correct: 1,
    },
  ],

  4: [
    {
      en: { question: 'What is the key ROI argument when pitching Wiil to any business?', options: ['Wiil is cheaper than a website', 'Quantify missed calls × average transaction value = lost revenue, then show Wiil costs a fraction', 'Wiil replaces all employees', 'Wiil is free forever'] },
      fr: { question: 'Quel est l\'argument ROI clé lors du pitch de Wiil ?', options: ['Wiil est moins cher qu\'un site web', 'Quantifier appels manqués × valeur moyenne de transaction = revenus perdus, puis montrer que Wiil coûte une fraction', 'Wiil remplace tous les employés', 'Wiil est gratuit pour toujours'] },
      correct: 1,
    },
    {
      en: { question: 'Which platform services does Wiil auto-enable for a hospitality/hotel business?', options: ['Products & Inventory only', 'Reservations, Menu Orders, and Appointments', 'Only Phone Assistant', 'CRM only'] },
      fr: { question: 'Quels services de plateforme Wiil active-t-il automatiquement pour une entreprise hôtelière ?', options: ['Produits et inventaire uniquement', 'Réservations, commandes de menu et rendez-vous', 'Assistant téléphonique uniquement', 'CRM uniquement'] },
      correct: 1,
    },
    {
      en: { question: 'How should you handle the objection "AI sounds robotic"?', options: ['Agree and offer a discount', 'Demonstrate live — have them call the Wiil number to hear ElevenLabs natural voice quality firsthand', 'Suggest they don\'t need AI', 'Skip to pricing'] },
      fr: { question: 'Comment gérer l\'objection « L\'IA semble robotique » ?', options: ['Être d\'accord et offrir une remise', 'Démontrer en direct — les faire appeler le numéro Wiil pour entendre la qualité vocale naturelle ElevenLabs', 'Suggérer qu\'ils n\'ont pas besoin d\'IA', 'Passer directement à la tarification'] },
      correct: 1,
    },
    {
      en: { question: 'When a prospect says "We prefer human agents," the correct response is:', options: ['Give up on the sale', 'Explain Wiil augments humans — AI handles routine calls (bookings, FAQs, hours) so staff focus on complex cases, with seamless transfer when needed', 'Agree completely', 'Offer to replace all their staff'] },
      fr: { question: 'Quand un prospect dit « Nous préférons les agents humains », la bonne réponse est :', options: ['Abandonner la vente', 'Expliquer que Wiil augmente les humains — l\'IA gère les appels routiniers pour que le personnel se concentre sur les cas complexes, avec transfert fluide si nécessaire', 'Être complètement d\'accord', 'Proposer de remplacer tout leur personnel'] },
      correct: 1,
    },
    {
      en: { question: 'What industries does Wiil auto-configure with Appointments + Products + Inventory services?', options: ['Healthcare and restaurants', 'Automotive, Retail, and Beauty & Personal Care', 'Real estate and fitness', 'Only professional services'] },
      fr: { question: 'Pour quels secteurs Wiil configure-t-il automatiquement Rendez-vous + Produits + Inventaire ?', options: ['Santé et restaurants', 'Automobile, Commerce de détail et Beauté & Soins', 'Immobilier et fitness', 'Services professionnels uniquement'] },
      correct: 1,
    },
  ],

  5: [
    {
      en: { question: 'What are the four Wiil pricing tiers?', options: ['Starter, Growth, Scale, Ultimate', 'Free, Basic ($29.99), Professional ($99), Enterprise ($299)', 'Trial, Standard, Premium, Platinum', 'Solo, Team, Business, Corporate'] },
      fr: { question: 'Quels sont les quatre niveaux de tarification Wiil ?', options: ['Starter, Growth, Scale, Ultimate', 'Gratuit, Basique (29,99 $), Professionnel (99 $), Entreprise (299 $)', 'Essai, Standard, Premium, Platine', 'Solo, Équipe, Business, Corporate'] },
      correct: 1,
    },
    {
      en: { question: 'What is the pay-as-you-go rate for Wiil voice minutes?', options: ['$0.50 per minute', '$0.095 per minute', '$1.00 per minute', '$0.01 per minute'] },
      fr: { question: 'Quel est le tarif à l\'utilisation pour les minutes vocales Wiil ?', options: ['0,50 $ par minute', '0,095 $ par minute', '1,00 $ par minute', '0,01 $ par minute'] },
      correct: 1,
    },
    {
      en: { question: 'What is Wiil\'s key advantage over traditional IVR systems?', options: ['Lower price only', 'Natural AI conversation with real actions (booking, ordering) vs rigid "Press 1 for..." menu trees', 'More hold music options', 'Fax machine integration'] },
      fr: { question: 'Quel est l\'avantage clé de Wiil par rapport aux systèmes IVR traditionnels ?', options: ['Prix plus bas uniquement', 'Conversation IA naturelle avec de vraies actions (réservation, commande) vs menus rigides « Appuyez sur 1 pour... »', 'Plus d\'options de musique d\'attente', 'Intégration de fax'] },
      correct: 1,
    },
    {
      en: { question: 'What is the recommended first step when closing a deal?', options: ['Send a contract immediately', 'Offer the free tier (10 minutes included) so they can experience the platform firsthand', 'Require a 12-month commitment', 'Ask them to read all documentation'] },
      fr: { question: 'Quelle est la première étape recommandée pour conclure une vente ?', options: ['Envoyer un contrat immédiatement', 'Offrir le niveau gratuit (10 minutes incluses) pour qu\'ils puissent découvrir la plateforme', 'Exiger un engagement de 12 mois', 'Leur demander de lire toute la documentation'] },
      correct: 1,
    },
  ],

  6: [
    {
      en: { question: 'What is the correct dependency order for creating a Wiil deployment?', options: ['Agent → Channel → Project → Deployment', 'Project → Instruction Config → Agent Config → Channel → Deployment Config', 'Deployment → Agent → Instructions', 'Channel → Deployment → Agent → Instructions'] },
      fr: { question: 'Quel est l\'ordre correct de dépendances pour créer un déploiement Wiil ?', options: ['Agent → Canal → Projet → Déploiement', 'Projet → Config d\'instructions → Config d\'agent → Canal → Config de déploiement', 'Déploiement → Agent → Instructions', 'Canal → Déploiement → Agent → Instructions'] },
      correct: 1,
    },
    {
      en: { question: 'How does the Dynamic Agent API compare to the traditional multi-step setup?', options: ['It takes more API calls but is more reliable', 'It deploys a functional agent in 1 API call vs 7+ calls for traditional setup', 'It only works for web agents, not phone', 'It requires manual configuration linking'] },
      fr: { question: 'Comment l\'API Dynamic Agent se compare-t-elle à la configuration traditionnelle multi-étapes ?', options: ['Elle nécessite plus d\'appels API mais est plus fiable', 'Elle déploie un agent fonctionnel en 1 appel API vs 7+ pour la configuration traditionnelle', 'Elle ne fonctionne que pour les agents web, pas le téléphone', 'Elle nécessite une liaison de configuration manuelle'] },
      correct: 1,
    },
    {
      en: { question: 'What authentication method does the Wiil API use?', options: ['OAuth 2.0 with refresh tokens', 'API key via X-WIIL-API-Key header, organization-scoped and revocable', 'Username and password', 'JWT tokens only'] },
      fr: { question: 'Quelle méthode d\'authentification l\'API Wiil utilise-t-elle ?', options: ['OAuth 2.0 avec tokens de rafraîchissement', 'Clé API via l\'en-tête X-WIIL-API-Key, rattachée à l\'organisation et révocable', 'Nom d\'utilisateur et mot de passe', 'Tokens JWT uniquement'] },
      correct: 1,
    },
  ],
};

export function getQuiz(moduleId) {
  return quizzes[moduleId] || [];
}
