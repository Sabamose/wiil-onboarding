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
      en: { question: 'How many concurrent conversations can Wiil handle?', options: ['100+', '1,000+', '5,000+', '10,000+'] },
      fr: { question: 'Combien de conversations simultanées Wiil peut-il gérer ?', options: ['100+', '1 000+', '5 000+', '10 000+'] },
      correct: 3,
    },
    {
      en: { question: 'In how many countries does Wiil currently operate?', options: ['3', '5', '9', '15'] },
      fr: { question: 'Dans combien de pays Wiil opère-t-il actuellement ?', options: ['3', '5', '9', '15'] },
      correct: 2,
    },
    {
      en: { question: 'What is Wiil\'s core value proposition?', options: ['Replacing human employees entirely', 'AI assistants that handle customer communication 24/7 across channels', 'Building websites for businesses', 'Providing CRM software'] },
      fr: { question: 'Quelle est la proposition de valeur fondamentale de Wiil ?', options: ['Remplacer entièrement les employés humains', 'Des assistants IA qui gèrent la communication client 24/7 sur tous les canaux', 'Créer des sites web pour les entreprises', 'Fournir un logiciel CRM'] },
      correct: 1,
    },
  ],

  2: [
    {
      en: { question: 'How many languages does Wiil\'s Phone Assistant support?', options: ['10+', '20+', '30+', '50+'] },
      fr: { question: 'Combien de langues l\'assistant téléphonique de Wiil prend-il en charge ?', options: ['10+', '20+', '30+', '50+'] },
      correct: 2,
    },
    {
      en: { question: 'What are the three communication modes for the Web Assistant?', options: ['Audio, Video, Chat', 'Text, Voice, Unified', 'Email, SMS, Web', 'Call, Message, Stream'] },
      fr: { question: 'Quels sont les trois modes de communication pour l\'assistant web ?', options: ['Audio, Vidéo, Chat', 'Texte, Voix, Unifié', 'Email, SMS, Web', 'Appel, Message, Streaming'] },
      correct: 1,
    },
    {
      en: { question: 'What key feature differentiates Wiil\'s omnichannel approach?', options: ['Multiple phone numbers', 'Unified context across all channels', 'Cheaper pricing per channel', 'Manual escalation only'] },
      fr: { question: 'Quelle caractéristique clé différencie l\'approche omnicanale de Wiil ?', options: ['Plusieurs numéros de téléphone', 'Contexte unifié sur tous les canaux', 'Tarification moins chère par canal', 'Escalade manuelle uniquement'] },
      correct: 1,
    },
    {
      en: { question: 'Which of these is a Phone Assistant capability?', options: ['Video conferencing', 'Call transfer to human agents', 'Social media posting', 'File sharing'] },
      fr: { question: 'Laquelle de ces options est une capacité de l\'assistant téléphonique ?', options: ['Vidéoconférence', 'Transfert d\'appel vers des agents humains', 'Publication sur les réseaux sociaux', 'Partage de fichiers'] },
      correct: 1,
    },
  ],

  3: [
    {
      en: { question: 'Which service handles booking and rescheduling appointments?', options: ['Reservations', 'Products & Orders', 'Appointments & Scheduling', 'CRM'] },
      fr: { question: 'Quel service gère la prise et la modification de rendez-vous ?', options: ['Réservations', 'Produits et commandes', 'Rendez-vous et planification', 'CRM'] },
      correct: 2,
    },
    {
      en: { question: 'What type of business would primarily use Menu Orders?', options: ['Real estate agency', 'Restaurant or hotel', 'Law firm', 'Car dealership'] },
      fr: { question: 'Quel type d\'entreprise utiliserait principalement les commandes de menu ?', options: ['Agence immobilière', 'Restaurant ou hôtel', 'Cabinet d\'avocats', 'Concessionnaire automobile'] },
      correct: 1,
    },
    {
      en: { question: 'Property Inquiry is designed for which industries?', options: ['Healthcare and beauty', 'Real estate and hospitality', 'Automotive and retail', 'Fitness and gyms'] },
      fr: { question: 'Pour quels secteurs la fonctionnalité Property Inquiry est-elle conçue ?', options: ['Santé et beauté', 'Immobilier et hôtellerie', 'Automobile et commerce de détail', 'Fitness et salles de sport'] },
      correct: 1,
    },
    {
      en: { question: 'What does the Contacts/CRM service capture?', options: ['Only phone numbers', 'Lead information and customer data', 'Only email addresses', 'Social media profiles'] },
      fr: { question: 'Que capture le service Contacts/CRM ?', options: ['Uniquement les numéros de téléphone', 'Les informations sur les prospects et les données clients', 'Uniquement les adresses email', 'Les profils de réseaux sociaux'] },
      correct: 1,
    },
  ],

  4: [
    {
      en: { question: 'What is a key healthcare pain point that Wiil solves?', options: ['Building hospital websites', '24/7 patient scheduling without staff', 'Medical diagnosis', 'Insurance underwriting'] },
      fr: { question: 'Quel est un problème clé du secteur santé que Wiil résout ?', options: ['Créer des sites web pour hôpitaux', 'Planification des patients 24/7 sans personnel', 'Diagnostic médical', 'Souscription d\'assurance'] },
      correct: 1,
    },
    {
      en: { question: 'For hospitality, which services are most relevant?', options: ['Products & Inventory', 'Reservations, Menu Orders & Appointments', 'Only Phone Assistant', 'CRM only'] },
      fr: { question: 'Pour l\'hôtellerie, quels services sont les plus pertinents ?', options: ['Produits et inventaire', 'Réservations, commandes de menu et rendez-vous', 'Assistant téléphonique uniquement', 'CRM uniquement'] },
      correct: 1,
    },
    {
      en: { question: 'How should you handle the objection "AI sounds robotic"?', options: ['Agree and offer a discount', 'Explain Wiil uses advanced ElevenLabs voices that sound natural', 'Suggest they don\'t need AI', 'Skip to pricing'] },
      fr: { question: 'Comment gérer l\'objection « L\'IA semble robotique » ?', options: ['Être d\'accord et offrir une remise', 'Expliquer que Wiil utilise des voix avancées ElevenLabs au son naturel', 'Suggérer qu\'ils n\'ont pas besoin d\'IA', 'Passer directement à la tarification'] },
      correct: 1,
    },
    {
      en: { question: 'What is the strongest ROI argument for automotive dealerships?', options: ['Cheaper phone bills', 'Never miss a test drive booking or parts inquiry — 24/7 availability', 'Automated car repairs', 'Social media management'] },
      fr: { question: 'Quel est le meilleur argument ROI pour les concessionnaires automobiles ?', options: ['Factures téléphoniques moins chères', 'Ne jamais manquer une réservation d\'essai ou une demande de pièces — disponibilité 24/7', 'Réparations automobiles automatisées', 'Gestion des réseaux sociaux'] },
      correct: 1,
    },
    {
      en: { question: 'When a prospect says "We prefer human agents," you should:', options: ['Give up on the sale', 'Explain Wiil augments humans — it handles routine calls so staff focus on complex cases', 'Agree completely', 'Offer to replace all their staff'] },
      fr: { question: 'Quand un prospect dit « Nous préférons les agents humains », vous devez :', options: ['Abandonner la vente', 'Expliquer que Wiil augmente les humains — il gère les appels routiniers pour que le personnel se concentre sur les cas complexes', 'Être complètement d\'accord', 'Proposer de remplacer tout leur personnel'] },
      correct: 1,
    },
  ],

  5: [
    {
      en: { question: 'What is included in Wiil\'s Free tier?', options: ['Unlimited calls', 'A trial with limited conversations to test the platform', 'Full API access', 'Dedicated account manager'] },
      fr: { question: 'Que comprend le niveau gratuit de Wiil ?', options: ['Appels illimités', 'Un essai avec des conversations limitées pour tester la plateforme', 'Accès API complet', 'Un gestionnaire de compte dédié'] },
      correct: 1,
    },
    {
      en: { question: 'How should you frame Wiil\'s pricing in a sales conversation?', options: ['Compare to software licenses', 'Anchor against the cost of a full-time call center agent ($3,000+/month)', 'Never discuss pricing', 'Always offer the cheapest plan'] },
      fr: { question: 'Comment devez-vous présenter la tarification de Wiil lors d\'une conversation commerciale ?', options: ['Comparer aux licences logicielles', 'Ancrer par rapport au coût d\'un agent de centre d\'appels à plein temps (3 000 $/mois+)', 'Ne jamais discuter de la tarification', 'Toujours proposer le plan le moins cher'] },
      correct: 1,
    },
    {
      en: { question: 'What is Wiil\'s key advantage over traditional IVR systems?', options: ['Lower price only', 'Natural conversation vs. "Press 1 for..." menu trees', 'More hold music options', 'Fax machine integration'] },
      fr: { question: 'Quel est l\'avantage clé de Wiil par rapport aux systèmes IVR traditionnels ?', options: ['Prix plus bas uniquement', 'Conversation naturelle vs. arborescences de menus « Appuyez sur 1 pour... »', 'Plus d\'options de musique d\'attente', 'Intégration de fax'] },
      correct: 1,
    },
    {
      en: { question: 'What is the recommended first step when closing a deal?', options: ['Send a contract immediately', 'Offer a free trial so they can experience the platform firsthand', 'Require a 12-month commitment', 'Ask them to read all documentation'] },
      fr: { question: 'Quelle est la première étape recommandée pour conclure une vente ?', options: ['Envoyer un contrat immédiatement', 'Offrir un essai gratuit pour qu\'ils puissent découvrir la plateforme', 'Exiger un engagement de 12 mois', 'Leur demander de lire toute la documentation'] },
      correct: 1,
    },
  ],

  6: [
    {
      en: { question: 'What cloud provider does Wiil\'s architecture primarily run on?', options: ['AWS', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Heroku'] },
      fr: { question: 'Sur quel fournisseur cloud l\'architecture de Wiil fonctionne-t-elle principalement ?', options: ['AWS', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Heroku'] },
      correct: 1,
    },
    {
      en: { question: 'What is the URL for the Wiil management console?', options: ['app.wiil.io', 'console.wiil.io', 'admin.wiil.io', 'dashboard.wiil.io'] },
      fr: { question: 'Quelle est l\'URL de la console de gestion Wiil ?', options: ['app.wiil.io', 'console.wiil.io', 'admin.wiil.io', 'dashboard.wiil.io'] },
      correct: 1,
    },
    {
      en: { question: 'What is the name of Wiil\'s JavaScript SDK?', options: ['wiil-sdk', 'wiil-js', '@wiil/client', 'wiil-api'] },
      fr: { question: 'Quel est le nom du SDK JavaScript de Wiil ?', options: ['wiil-sdk', 'wiil-js', '@wiil/client', 'wiil-api'] },
      correct: 1,
    },
  ],
};

export function getQuiz(moduleId) {
  return quizzes[moduleId] || [];
}
