import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightLeft,
  BadgeCheck,
  Bell,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileCheck,
  Globe,
  History,
  Landmark,
  Languages,
  LayoutDashboard,
  Lock,
  Menu,
  ReceiptText,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  User,
  UserPlus,
  Users,
  Wallet,
  X,
  UserCog,
  Briefcase,
  AlertTriangle,
  Check,
  Ban,
  FileSearch,
  Mail,
  Phone,
  KeyRound,
  ShieldAlert,
  Database,
  EyeOff,
  Eye,
} from "lucide-react";

const rates = {
  MUR_MGA: 86,
  MGA_MUR: 1 / 86,
};

const translations = {
  fr: {
    brandTag: "Prototype complet fintech MUR / MGA",
    common: {
      loginRegister: "Connexion / Inscription",
      completed: "Terminé",
      pending: "En attente",
      review: "En revue",
      verified: "Vérifié",
      recent: "Récent",
      frequent: "Fréquent",
      level1: "Niveau 1 vérifié",
      verifiedStatus: "Vérification en cours",
      viewDetails: "Voir détails",
      backToHistory: "Retour à l'historique",
      backToDashboard: "Retour au dashboard",
      simulated: "Simulation",
      amount: "Montant",
      fees: "Frais",
      rate: "Taux",
      beneficiaryReceives: "Le bénéficiaire reçoit",
      sender: "Expéditeur",
      beneficiary: "Bénéficiaire",
      method: "Mode",
      status: "Statut",
      time: "Heure",
      reference: "Référence",
      search: "Rechercher une transaction",
      today: "Aujourd'hui",
      yesterday: "Hier",
      actions: "Actions",
      corridor: "Corridor",
      logout: "Déconnexion",
      role: "Rôle",
      account: "Compte",
      approve: "Approuver",
      reject: "Rejeter",
      requestInfo: "Demander infos",
      priority: "Priorité",
      risk: "Risque",
      unauthorized: "Accès refusé",
      sessionLocked: "Session verrouillée",
      unlock: "Déverrouiller",
      continue: "Continuer",
      trustedDevice: "Appareil approuvé",
      removed: "Retiré",
    },
    nav: {
      landing: "Accueil",
      dashboard: "Dashboard",
      send: "Envoyer",
      history: "Historique",
      admin: "Admin",
      beneficiaries: "Bénéficiaires",
      kyc: "KYC",
      details: "Détails",
      security: "Sécurité",
    },
    profiles: {
      personal: "Particulier",
      business: "Business",
      admin: "Admin",
      compliance: "Conformité",
    },
    sidebar: {
      account: "Compte personnel",
      country: "Maurice",
    },
    landing: {
      badge: "Version structurée comme une plateforme complète de change et transfert",
      title: "Envoyer, recevoir et suivre l'argent entre Maurice et Madagascar.",
      text: "Cette version montre les grandes étapes d'une plateforme fintech : accueil, inscription, calculateur, bénéficiaires, historique, KYC, dashboard utilisateur, détails transaction et aperçu admin.",
      start: "Commencer un envoi",
      create: "Créer un compte",
      journey: "Parcours client",
      overview: "Vue d'ensemble",
      steps: [
        "1. Création de compte",
        "2. Vérification e-mail & téléphone",
        "3. KYC / identité",
        "4. Ajout bénéficiaire",
        "5. Simulation & frais",
        "6. Paiement & suivi",
      ],
      servicesEyebrow: "Services",
      servicesTitle: "Les modules essentiels du site",
      servicesText: "J'ai ajouté les grandes briques qu'on retrouve sur une vraie plateforme de transfert, avec une identité visuelle originale.",
      stats: {
        corridors: "Couloirs",
        delivery: "Livraison",
        kyc: "KYC",
        tracking: "Suivi",
      },
      statsValues: {
        corridors: "MUR ↔ MGA",
        delivery: "Wallet, banque, cash",
        kyc: "Obligatoire",
        tracking: "Temps réel",
      },
      features: {
        exchangeTitle: "Échange transparent",
        exchangeText: "Le client voit le taux, les frais et le montant reçu avant confirmation.",
        walletTitle: "Wallet & mobile money",
        walletText: "Réception possible sur wallet, dépôt bancaire ou retrait cash selon le corridor.",
        kycTitle: "KYC intégré",
        kycText: "Vérification d'identité, justificatifs et niveau de validation du compte.",
        trackingTitle: "Suivi & conformité",
        trackingText: "Historique, statuts, alertes, anti-fraude et journal d'activité.",
      },
    },
    send: {
      eyebrow: "Transaction",
      title: "Nouvel envoi",
      text: "Le client choisit le corridor, le montant, le mode de réception et le bénéficiaire avant confirmation.",
      transferDirection: "Sens du transfert",
      sentAmount: "Montant envoyé",
      beneficiary: "Bénéficiaire",
      receivingMethod: "Mode de réception",
      clientReference: "Référence client",
      paymentMethod: "Moyen de paiement",
      card: "Carte",
      bank: "Banque",
      wallet: "Wallet",
      verify: "Vérifier puis confirmer",
      summary: "Résumé",
      enteredAmount: "Montant saisi",
      convertedAmount: "Montant converti",
      availableChannels: "Canaux disponibles",
      placeholderAmount: "Entrer un montant en",
      placeholderReference: "Paiement loyer, aide famille...",
    },
    checkout: {
      eyebrow: "Confirmation finale",
      title: "Vérifier et payer",
      text: "Cette étape résume toute l'opération avant la validation finale du paiement.",
      transferReview: "Récapitulatif de l'envoi",
      recipientSection: "Bénéficiaire et réception",
      paymentSection: "Paiement",
      complianceSection: "Contrôle & conformité",
      amountToPay: "Montant à payer",
      recipientGets: "Montant reçu",
      processingFee: "Frais de traitement",
      rateUsed: "Taux utilisé",
      paymentMethod: "Méthode de paiement",
      sourceAccount: "Compte / source",
      recipientName: "Nom du bénéficiaire",
      recipientChannel: "Canal de réception",
      recipientAccount: "Compte bénéficiaire",
      transferReason: "Motif du transfert",
      complianceText: "En confirmant, le client accepte les frais, le taux affiché, les contrôles KYC/AML et les conditions de traitement.",
      terms: "J'accepte les conditions générales et les contrôles de conformité.",
      editTransfer: "Modifier l'envoi",
      confirmPayment: "Confirmer et payer",
      secureNotice: "Transaction sécurisée · chiffrement des données · vérification réglementaire",
    },
    success: {
      eyebrow: "Paiement confirmé",
      title: "Transaction envoyée avec succès",
      text: "Le paiement a été enregistré. Le client peut télécharger le reçu et suivre le traitement en direct.",
      receipt: "Reçu de transaction",
      tracking: "Suivi en direct",
      generatedRef: "Référence générée",
      statusNow: "Statut actuel",
      amountPaid: "Montant payé",
      recipientGets: "Montant reçu",
      recipient: "Bénéficiaire",
      channel: "Canal",
      paymentSource: "Source de paiement",
      createdAt: "Créée le",
      downloadReceipt: "Télécharger le reçu",
      viewDetails: "Voir les détails",
      newTransfer: "Faire un autre envoi",
      goDashboard: "Aller au dashboard",
      liveHint: "Le suivi se met à jour au fur et à mesure du traitement du transfert.",
      stepInitiated: "Paiement initié",
      stepValidated: "Paiement validé",
      stepCompliance: "Contrôle conformité",
      stepPayout: "Paiement bénéficiaire",
    },
    dashboard: {
      walletBalance: "Solde portefeuille",
      monthlyTransactions: "Transactions ce mois",
      beneficiaries: "Bénéficiaires enregistrés",
      account: "Compte",
      activityEyebrow: "Activité",
      recentTitle: "Transactions récentes",
      recentText: "Le client retrouve ici ses transferts récents avec leur statut.",
      viewAll: "Tout voir",
      quickAction: "Action rapide",
      sendMoney: "Envoyer de l'argent",
      quickText: "Lance une nouvelle transaction vers wallet, banque ou retrait cash.",
      start: "Commencer",
      kycStatus: "Statut KYC",
      validated: "3 / 5 validés",
    },
    beneficiaries: {
      eyebrow: "Bénéficiaires",
      title: "Gestion des destinataires",
      text: "Ajout, recherche, validation et sélection rapide des destinataires les plus utilisés.",
      add: "Ajouter un bénéficiaire",
      channel: "Canal",
      account: "Compte",
      country: "Pays",
    },
    history: {
      eyebrow: "Historique",
      title: "Toutes les transactions",
      text: "Recherche, filtres, statuts et détails du parcours d'un transfert.",
      headers: {
        ref: "Référence",
        corridor: "Corridor",
        amount: "Montant",
        status: "Statut",
        time: "Heure",
      },
    },
    kyc: {
      eyebrow: "KYC",
      title: "Vérification du compte",
      text: "Cette partie reprend la logique de progression d'un utilisateur avant déblocage complet du compte.",
      docNeeded: "Document ou validation requise",
      done: "Validé",
      todo: "À faire",
      level: "Niveau actuel",
      progress: "60% du parcours complété",
      sideText: "Le compte peut commencer certaines opérations, mais les plafonds et fonctionnalités complètes exigent une vérification avancée.",
    },
    admin: {
      dayTransactions: "Transactions du jour",
      reviewAccounts: "Comptes en review",
      estimatedVolume: "Volume estimé",
      completionRate: "Taux de complétion",
      eyebrow: "Back-office",
      title: "Validation manuelle & supervision",
      text: "Vue admin pour traiter les dossiers sensibles, les KYC incomplets et les transactions à risque.",
      tools: "Outils admin",
      verifyKyc: "Vérifier KYC",
      audit: "Auditer transactions",
      manageUsers: "Gérer utilisateurs",
      partners: "Paramétrer partenaires",
      queue: "File de validation manuelle",
      queueText: "Transactions et comptes nécessitant une action humaine.",
      usersTitle: "Profils utilisateurs",
      usersText: "Contrôle des rôles, niveaux KYC et état des comptes.",
      notes: "Notes analyste",
      assign: "Assigné à",
      approveText: "Transaction approuvée",
      rejectText: "Transaction rejetée",
      requestInfoText: "Information supplémentaire demandée",
      actionLog: "Journal des actions",
    },
    auth: {
      access: "Accès sécurisé",
      login: "Connexion",
      register: "Créer un compte",
      firstName: "Prénom",
      lastName: "Nom",
      email: "Email",
      phone: "Téléphone",
      password: "Mot de passe",
      hint: "Après création de compte, l'utilisateur passe par la vérification e-mail, téléphone et KYC.",
      loginBtn: "Se connecter",
      registerBtn: "Créer le compte",
      chooseProfile: "Choisir un profil",
      demoAccess: "Accès démo rapide",
      remember: "Se souvenir de moi",
      rememberDevice: "Se souvenir de cet appareil",
      forgot: "Mot de passe oublié ?",
      sessionTitle: "Session active",
      personalText: "Utilisateur standard pour envoyer et suivre des transferts.",
      businessText: "Compte société avec bénéficiaires et volume plus élevé.",
      adminText: "Back-office pour suivi opérationnel et support.",
      complianceText: "Revue manuelle KYC/AML et validation des cas sensibles.",
    },
    details: {
      eyebrow: "Détails transaction",
      title: "Suivi complet de l'opération",
      text: "Une vraie page de détail montre la référence, les montants, les frais, les parties impliquées et la timeline du traitement.",
      transferSummary: "Résumé du transfert",
      participants: "Participants",
      financialBreakdown: "Détail financier",
      payout: "Informations de paiement",
      timeline: "Chronologie",
      support: "Support & conformité",
      supportText: "En cas d'anomalie, cette opération peut être envoyée à l'équipe conformité pour revue manuelle.",
      sourceOfFunds: "Source of funds check",
      paymentSource: "Source de paiement",
      destinationChannel: "Canal de réception",
      createdAt: "Créée le",
      lastUpdate: "Dernière mise à jour",
      feeApplied: "Frais appliqués",
      netConverted: "Montant net converti",
      recipientAccount: "Compte bénéficiaire",
      senderContact: "Contact expéditeur",
      beneficiaryContact: "Contact bénéficiaire",
      downloadReceipt: "Télécharger reçu",
      raiseSupport: "Contacter support",
      completedStep: "Vérifié et envoyé",
      pendingStep: "En traitement",
      payoutStep: "Paiement bénéficiaire",
      complianceStep: "Contrôle conformité",
    },
    security: {
      eyebrow: "Sécurité",
      title: "Security Center",
      text: "Centre de sécurité pour les comptes, les paiements et la protection contre la fraude.",
      accountShield: "Protection du compte",
      accountShieldText: "Mot de passe fort, verrouillage de session, 2FA et appareils reconnus.",
      paymentShield: "Protection des paiements",
      paymentShieldText: "Step-up verification, limites, contrôle de fréquence et détection des anomalies.",
      dataShield: "Protection des données",
      dataShieldText: "Chiffrement, masquage des données sensibles et journalisation complète.",
      opsShield: "Protection opérationnelle",
      opsShieldText: "Séparation des rôles, audit log, validation manuelle et restrictions d'accès.",
      mfa: "Authentification à 2 facteurs",
      device: "Vérification appareil",
      timeout: "Expiration de session",
      velocity: "Contrôle fréquence transactions",
      masked: "Masquage des données sensibles",
      audit: "Journal d'audit immuable",
      limits: "Limites par niveau KYC",
      adminRule: "Approbation admin / conformité seulement",
      on: "Actif",
      sessionTitle: "État de la session",
      lockSession: "Verrouiller la session",
      sessionText: "Après inactivité, la session doit être reverrouillée avant accès aux écrans sensibles.",
      accessDeniedTitle: "Tu n'as pas accès à cette page",
      accessDeniedText: "Cette section est réservée selon le rôle connecté. Pour accéder au back-office, connecte-toi avec un profil Admin ou Conformité.",
      backSafe: "Retour à une page autorisée",
      timeoutNotice: "Auto-lock après 90 secondes d'inactivité",
      devicesTitle: "Appareils approuvés",
      devicesText: "Gère les navigateurs et téléphones mémorisés pour accélérer les prochaines connexions.",
      thisDevice: "Cet appareil",
      removeDevice: "Retirer",
      trustedSince: "Appareil mémorisé",
      removedAt: "Retiré le",
      filterAll: "Tous",
      filterCurrent: "Cet appareil",
      filterRemoved: "Retirés",
      removeAllOthers: "Retirer tous les autres",
      restoreDevice: "Restaurer",
      emptyDevices: "Aucun appareil à afficher dans ce filtre."
    },
  },
  en: {
    brandTag: "Complete MUR / MGA fintech prototype",
    common: {
      loginRegister: "Login / Register",
      completed: "Completed",
      pending: "Pending",
      review: "In review",
      verified: "Verified",
      recent: "Recent",
      frequent: "Frequent",
      level1: "Level 1 verified",
      verifiedStatus: "Verification in progress",
      viewDetails: "View details",
      backToHistory: "Back to history",
      backToDashboard: "Back to dashboard",
      simulated: "Simulation",
      amount: "Amount",
      fees: "Fees",
      rate: "Rate",
      beneficiaryReceives: "Recipient receives",
      sender: "Sender",
      beneficiary: "Beneficiary",
      method: "Method",
      status: "Status",
      time: "Time",
      reference: "Reference",
      search: "Search a transaction",
      today: "Today",
      yesterday: "Yesterday",
      actions: "Actions",
      corridor: "Corridor",
      logout: "Logout",
      role: "Role",
      account: "Account",
      approve: "Approve",
      reject: "Reject",
      requestInfo: "Request info",
      priority: "Priority",
      risk: "Risk",
      unauthorized: "Access denied",
      sessionLocked: "Session locked",
      unlock: "Unlock",
      continue: "Continue",
      trustedDevice: "Trusted device",
      removed: "Removed"
    },
    nav: {
      landing: "Home",
      dashboard: "Dashboard",
      send: "Send",
      history: "History",
      admin: "Admin",
      beneficiaries: "Beneficiaries",
      kyc: "KYC",
      details: "Details",
      security: "Security",
    },
    profiles: {
      personal: "Personal",
      business: "Business",
      admin: "Admin",
      compliance: "Compliance",
    },
    sidebar: {
      account: "Personal account",
      country: "Mauritius",
    },
    landing: {
      badge: "Structured like a full exchange and transfer platform",
      title: "Send, receive and track money between Mauritius and Madagascar.",
      text: "This version shows the main steps of a fintech platform: home, sign up, calculator, beneficiaries, history, KYC, user dashboard, transaction details and admin preview.",
      start: "Start a transfer",
      create: "Create an account",
      journey: "Customer journey",
      overview: "Overview",
      steps: [
        "1. Account creation",
        "2. Email & phone verification",
        "3. KYC / identity",
        "4. Add beneficiary",
        "5. Simulation & fees",
        "6. Payment & tracking",
      ],
      servicesEyebrow: "Services",
      servicesTitle: "Core site modules",
      servicesText: "I added the major building blocks found in a real transfer platform, with an original visual identity.",
      stats: {
        corridors: "Corridors",
        delivery: "Delivery",
        kyc: "KYC",
        tracking: "Tracking",
      },
      statsValues: {
        corridors: "MUR ↔ MGA",
        delivery: "Wallet, bank, cash",
        kyc: "Required",
        tracking: "Real-time",
      },
      features: {
        exchangeTitle: "Transparent exchange",
        exchangeText: "The customer sees the rate, fees and received amount before confirmation.",
        walletTitle: "Wallet & mobile money",
        walletText: "Receiving is possible by wallet, bank deposit or cash pickup depending on the corridor.",
        kycTitle: "Integrated KYC",
        kycText: "Identity verification, supporting documents and account validation level.",
        trackingTitle: "Tracking & compliance",
        trackingText: "History, statuses, alerts, anti-fraud and activity log.",
      },
    },
    send: {
      eyebrow: "Transaction",
      title: "New transfer",
      text: "The customer selects the corridor, amount, receiving method and beneficiary before confirmation.",
      transferDirection: "Transfer direction",
      sentAmount: "Amount sent",
      beneficiary: "Beneficiary",
      receivingMethod: "Receiving method",
      clientReference: "Client reference",
      paymentMethod: "Payment method",
      card: "Card",
      bank: "Bank",
      wallet: "Wallet",
      verify: "Review and confirm",
      summary: "Summary",
      enteredAmount: "Entered amount",
      convertedAmount: "Converted amount",
      availableChannels: "Available channels",
      placeholderAmount: "Enter an amount in",
      placeholderReference: "Rent payment, family support...",
    },
    checkout: {
      eyebrow: "Final confirmation",
      title: "Review and pay",
      text: "This step summarizes the whole operation before final payment confirmation.",
      transferReview: "Transfer summary",
      recipientSection: "Recipient and payout",
      paymentSection: "Payment",
      complianceSection: "Checks & compliance",
      amountToPay: "Amount to pay",
      recipientGets: "Recipient gets",
      processingFee: "Processing fee",
      rateUsed: "Rate used",
      paymentMethod: "Payment method",
      sourceAccount: "Account / source",
      recipientName: "Recipient name",
      recipientChannel: "Payout channel",
      recipientAccount: "Recipient account",
      transferReason: "Transfer reason",
      complianceText: "By confirming, the customer accepts the displayed fees, rate, KYC/AML checks and processing terms.",
      terms: "I accept the terms and conditions and compliance checks.",
      editTransfer: "Edit transfer",
      confirmPayment: "Confirm and pay",
      secureNotice: "Secure transaction · encrypted data · regulatory verification",
    },
    success: {
      eyebrow: "Payment confirmed",
      title: "Transaction sent successfully",
      text: "The payment has been recorded. The customer can download the receipt and monitor live processing.",
      receipt: "Transaction receipt",
      tracking: "Live tracking",
      generatedRef: "Generated reference",
      statusNow: "Current status",
      amountPaid: "Amount paid",
      recipientGets: "Recipient gets",
      recipient: "Recipient",
      channel: "Channel",
      paymentSource: "Payment source",
      createdAt: "Created at",
      downloadReceipt: "Download receipt",
      viewDetails: "View details",
      newTransfer: "Make another transfer",
      goDashboard: "Go to dashboard",
      liveHint: "Tracking updates as the transfer moves through processing.",
      stepInitiated: "Payment initiated",
      stepValidated: "Payment validated",
      stepCompliance: "Compliance check",
      stepPayout: "Recipient payout",
    },
    dashboard: {
      walletBalance: "Wallet balance",
      monthlyTransactions: "Transactions this month",
      beneficiaries: "Saved beneficiaries",
      account: "Account",
      activityEyebrow: "Activity",
      recentTitle: "Recent transactions",
      recentText: "The customer finds recent transfers and statuses here.",
      viewAll: "View all",
      quickAction: "Quick action",
      sendMoney: "Send money",
      quickText: "Start a new transfer to wallet, bank or cash pickup.",
      start: "Start",
      kycStatus: "KYC status",
      validated: "3 / 5 validated",
    },
    beneficiaries: {
      eyebrow: "Beneficiaries",
      title: "Recipient management",
      text: "Add, search, validate and quickly select the most used recipients.",
      add: "Add beneficiary",
      channel: "Channel",
      account: "Account",
      country: "Country",
    },
    history: {
      eyebrow: "History",
      title: "All transactions",
      text: "Search, filters, statuses and detailed transfer journey.",
      headers: {
        ref: "Reference",
        corridor: "Corridor",
        amount: "Amount",
        status: "Status",
        time: "Time",
      },
    },
    kyc: {
      eyebrow: "KYC",
      title: "Account verification",
      text: "This section mirrors how a user progresses before full account unlock.",
      docNeeded: "Document or validation required",
      done: "Done",
      todo: "To do",
      level: "Current level",
      progress: "60% of the journey completed",
      sideText: "The account can start some operations, but full limits and features require advanced verification.",
    },
    admin: {
      dayTransactions: "Transactions today",
      reviewAccounts: "Accounts in review",
      estimatedVolume: "Estimated volume",
      completionRate: "Completion rate",
      eyebrow: "Back office",
      title: "Manual review & supervision",
      text: "Admin view to handle sensitive cases, incomplete KYC and higher-risk transactions.",
      tools: "Admin tools",
      verifyKyc: "Verify KYC",
      audit: "Audit transactions",
      manageUsers: "Manage users",
      partners: "Configure partners",
      queue: "Manual validation queue",
      queueText: "Transactions and accounts requiring human action.",
      usersTitle: "User profiles",
      usersText: "Control roles, KYC level and account state.",
      notes: "Analyst notes",
      assign: "Assigned to",
      approveText: "Transaction approved",
      rejectText: "Transaction rejected",
      requestInfoText: "Additional info requested",
      actionLog: "Action log",
    },
    auth: {
      access: "Secure access",
      login: "Login",
      register: "Create account",
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      password: "Password",
      hint: "After account creation, the user goes through email, phone and KYC verification.",
      loginBtn: "Log in",
      registerBtn: "Create account",
      chooseProfile: "Choose a profile",
      demoAccess: "Quick demo access",
      remember: "Remember me",
      rememberDevice: "Remember this device",
      forgot: "Forgot password?",
      sessionTitle: "Active session",
      personalText: "Standard user to send and track transfers.",
      businessText: "Business account with saved beneficiaries and higher volume.",
      adminText: "Back-office operator for operational monitoring and support.",
      complianceText: "Manual KYC/AML review and approval of sensitive cases.",
    },
    details: {
      eyebrow: "Transaction details",
      title: "Complete operation tracking",
      text: "A real detail page shows the reference, amounts, fees, involved parties and processing timeline.",
      transferSummary: "Transfer summary",
      participants: "Participants",
      financialBreakdown: "Financial breakdown",
      payout: "Payment information",
      timeline: "Timeline",
      support: "Support & compliance",
      supportText: "If an issue is detected, this operation can be escalated to the compliance team for manual review.",
      sourceOfFunds: "Source of funds check",
      paymentSource: "Payment source",
      destinationChannel: "Destination channel",
      createdAt: "Created at",
      lastUpdate: "Last update",
      feeApplied: "Applied fee",
      netConverted: "Net converted amount",
      recipientAccount: "Recipient account",
      senderContact: "Sender contact",
      beneficiaryContact: "Beneficiary contact",
      downloadReceipt: "Download receipt",
      raiseSupport: "Contact support",
      completedStep: "Verified and sent",
      pendingStep: "Processing",
      payoutStep: "Recipient payout",
      complianceStep: "Compliance check",
    },
    security: {
      eyebrow: "Security",
      title: "Security Center",
      text: "Security hub for accounts, payments and fraud prevention.",
      accountShield: "Account protection",
      accountShieldText: "Strong password, session lock, 2FA and recognized devices.",
      paymentShield: "Payment protection",
      paymentShieldText: "Step-up verification, limits, velocity controls and anomaly detection.",
      dataShield: "Data protection",
      dataShieldText: "Encryption, masking of sensitive data and full logging.",
      opsShield: "Operational protection",
      opsShieldText: "Role separation, audit log, manual validation and restricted access.",
      mfa: "Two-factor authentication",
      device: "Device verification",
      timeout: "Session timeout",
      velocity: "Transaction velocity control",
      masked: "Sensitive data masking",
      audit: "Immutable audit trail",
      limits: "Limits by KYC level",
      adminRule: "Admin / compliance approval only",
      on: "Active",
      sessionTitle: "Session state",
      lockSession: "Lock session",
      sessionText: "After inactivity, the session must be re-locked before accessing sensitive screens.",
      accessDeniedTitle: "You do not have access to this page",
      accessDeniedText: "This section is restricted based on the signed-in role. To access the back office, sign in with an Admin or Compliance profile.",
      backSafe: "Back to an allowed page",
      timeoutNotice: "Auto-lock after 90 seconds of inactivity",
      devicesTitle: "Trusted devices",
      devicesText: "Manage browsers and phones remembered to speed up future sign-ins.",
      thisDevice: "This device",
      removeDevice: "Remove",
      trustedSince: "Remembered device",
      removedAt: "Removed on",
      filterAll: "All",
      filterCurrent: "This device",
      filterRemoved: "Removed",
      removeAllOthers: "Remove all others",
      restoreDevice: "Restore",
      emptyDevices: "No devices to display for this filter."
    },
  },
};

const corridors = {
  mauriceToMada: {
    key: "mauriceToMada",
    labelFr: "Maurice → Madagascar",
    labelEn: "Mauritius → Madagascar",
    sendCurrency: "MUR",
    receiveCurrency: "MGA",
    rate: 88,
    feePercent: 2.0,
    minFee: 120,
    methods: ["Orange Money", "mVola", "Airtel Money", "Bank Deposit", "Cash Pickup"],
  },
  madaToMaurice: {
    key: "madaToMaurice",
    labelFr: "Madagascar → Maurice",
    labelEn: "Madagascar → Mauritius",
    sendCurrency: "MGA",
    receiveCurrency: "MUR",
    rate: rates.MGA_MUR,
    feePercent: 1.5,
    minFee: 2500,
    methods: ["Bank Transfer", "Juice Refill", "Cash Pickup", "Wallet"],
    collectionMethods: ["mVola Admin", "Orange Money Admin", "Airtel Money Admin", "BNI Bank Admin"],
  },
};

const collectionDestinations = {
  "mVola Admin": {
    operator: "MoriMada Admin Desk",
    channel: "mVola Admin",
    account: "034 12 600 21",
    locationFr: "Antananarivo, Madagascar",
    locationEn: "Antananarivo, Madagascar",
  },
  "Orange Money Admin": {
    operator: "MoriMada Admin Desk",
    channel: "Orange Money Admin",
    account: "032 44 880 12",
    locationFr: "Antananarivo, Madagascar",
    locationEn: "Antananarivo, Madagascar",
  },
  "Airtel Money Admin": {
    operator: "MoriMada Admin Desk",
    channel: "Airtel Money Admin",
    account: "033 55 770 19",
    locationFr: "Antananarivo, Madagascar",
    locationEn: "Antananarivo, Madagascar",
  },
  "BNI Bank Admin": {
    operator: "MoriMada Admin Desk",
    channel: "BNI Bank Admin",
    account: "BNI 0004128756",
    locationFr: "Antananarivo, Madagascar",
    locationEn: "Antananarivo, Madagascar",
  },
};

const mauricePaymentDestinations = {
  juice: {
    operator: "MoriMada Mauritius Desk",
    channelFr: "Juice Admin",
    channelEn: "Admin Juice",
    account: "52567890",
    locationFr: "Port Louis, Maurice",
    locationEn: "Port Louis, Mauritius",
    hoursFr: "Lun-Sam · 08:30-18:00",
    hoursEn: "Mon-Sat · 08:30-18:00",
  },
  bank: {
    operator: "MoriMada Mauritius Desk",
    channelFr: "Compte bancaire admin",
    channelEn: "Admin bank account",
    account: "MCB 001234567890",
    locationFr: "Port Louis, Maurice",
    locationEn: "Port Louis, Mauritius",
    hoursFr: "Lun-Ven · 09:00-15:30",
    hoursEn: "Mon-Fri · 09:00-15:30",
  },
  cash: {
    operator: "MoriMada Mauritius Desk",
    channelFr: "Paiement cash",
    channelEn: "Cash payment",
    account: "Desk payment",
    locationFr: "Port Louis, Maurice",
    locationEn: "Port Louis, Mauritius",
    hoursFr: "Lun-Sam · 09:00-17:00",
    hoursEn: "Mon-Sat · 09:00-17:00",
    phone: "+230 5256 7890",
    mapUrl: "https://maps.google.com/?q=Port+Louis+Mauritius",
  },
};

const beneficiaryChannelOptions = [
  "Orange Money",
  "mVola",
  "Airtel Money",
  "Juice Refill",
  "Wallet",
  "Bank Transfer",
  "Bank Deposit",
  "Cash Pickup",
];

const beneficiaryCountryOptions = ["Madagascar", "Mauritius"];

function getExpectedDestinationCountry(corridorKey) {
  return corridorKey === "madaToMaurice" ? "Mauritius" : "Madagascar";
}

function matchesDestinationCountry(beneficiary, corridorKey) {
  const expected = getExpectedDestinationCountry(corridorKey);
  const countryEn = String(beneficiary?.countryEn || "");
  const countryFr = String(beneficiary?.countryFr || "");
  return expected === "Mauritius"
    ? countryEn === "Mauritius" || countryFr === "Maurice"
    : countryEn === "Madagascar" || countryFr === "Madagascar";
}

function getAllowedCountriesForCorridor(corridorKey) {
  return [getExpectedDestinationCountry(corridorKey)];
}

function formatCountryLabel(country, lang) {
  if (country === "Mauritius") return lang === "fr" ? "Maurice" : "Mauritius";
  return "Madagascar";
}

function getCountryFields(country) {
  return country === "Mauritius"
    ? { countryFr: "Maurice", countryEn: "Mauritius" }
    : { countryFr: "Madagascar", countryEn: "Madagascar" };
}

function normalizePayoutChannel(channel) {
  const value = String(channel || "");
  if (value === "Bank Account") return "Bank Transfer";
  if (value === "Juice Refill" || value === "Wallet") return "Juice/Wallet";
  return value;
}

const quickTransactions = [
  {
    id: "TXN-24031",
    corridor: "mauriceToMada",
    sender: "Tsiky Rasamoelina",
    senderContact: "+230 5755 2244",
    beneficiary: "Rasoa Rakoto",
    beneficiaryContact: "+261 34 12 455 98",
    amountSent: 10000,
    sendCurrency: "MUR",
    fee: 200,
    netConverted: 9800,
    amountReceived: 862400,
    receiveCurrency: "MGA",
    status: "completed",
    method: "Orange Money",
    paymentSource: "MCB Debit Card",
    recipientAccount: "034 XX XXX XX",
    time: "Today, 09:42",
    createdAt: "14 Mar 2026 · 09:39",
    updatedAt: "14 Mar 2026 · 09:42",
    timeline: [
      { key: "completed", at: "09:39", done: true },
      { key: "pending", at: "09:40", done: true },
      { key: "payout", at: "09:42", done: true },
      { key: "compliance", at: "Auto-cleared", done: true },
    ],
  },
  {
    id: "TXN-24012",
    corridor: "madaToMaurice",
    sender: "Felana Andriam",
    senderContact: "+261 32 77 440 20",
    beneficiary: "Jean Michel",
    beneficiaryContact: "+230 5988 1010",
    amountSent: 900000,
    sendCurrency: "MGA",
    fee: 13500,
    netConverted: 886500,
    amountReceived: 10308,
    receiveCurrency: "MUR",
    status: "pending",
    method: "Bank Transfer",
    paymentSource: "Ariary collection via mVola Admin",
    recipientAccount: "MCB •••• 4421",
    collectionOperator: "MoriMada Admin Desk",
    collectionChannel: "mVola Admin",
    collectionAccount: "034 12 600 21",
    collectionReference: "TXN-24012",
    collectionStatus: "received",
    payoutStatus: "queued",
    time: "Today, 08:15",
    createdAt: "14 Mar 2026 · 08:05",
    updatedAt: "14 Mar 2026 · 08:15",
    timeline: [
      { key: "completed", at: "Request created", done: true },
      { key: "pending", at: "MGA received", done: true },
      { key: "compliance", at: "Admin validation", done: true },
      { key: "payout", at: "Queued in Mauritius", done: false },
    ],
  },
  {
    id: "TXN-23988",
    corridor: "mauriceToMada",
    sender: "Lova Ranaivo",
    senderContact: "+230 5740 1188",
    beneficiary: "Miora Raharisoa",
    beneficiaryContact: "+261 34 65 333 20",
    amountSent: 5000,
    sendCurrency: "MUR",
    fee: 120,
    netConverted: 4880,
    amountReceived: 429440,
    receiveCurrency: "MGA",
    status: "review",
    method: "mVola",
    paymentSource: "Juice Wallet",
    recipientAccount: "034 XX XXX XX",
    time: "Yesterday, 18:24",
    createdAt: "13 Mar 2026 · 18:20",
    updatedAt: "13 Mar 2026 · 18:24",
    timeline: [
      { key: "completed", at: "18:20", done: true },
      { key: "pending", at: "18:22", done: true },
      { key: "payout", at: "Held for review", done: false },
      { key: "compliance", at: "Enhanced screening", done: true },
    ],
  },
];

const initialBeneficiaries = [
  {
    id: "BEN-001",
    name: "Rasoa Rakoto",
    countryFr: "Madagascar",
    countryEn: "Madagascar",
    channel: "Orange Money",
    account: "034 XX XXX XX",
    badge: "frequent",
    kind: "regular",
    favorite: true,
  },
  {
    id: "BEN-002",
    name: "Jean Michel",
    countryFr: "Maurice",
    countryEn: "Mauritius",
    channel: "Bank Transfer",
    account: "MCB •••• 4421",
    badge: "verified",
    kind: "regular",
    favorite: false,
  },
  {
    id: "BEN-003",
    name: "Miora Raharisoa",
    countryFr: "Madagascar",
    countryEn: "Madagascar",
    channel: "mVola",
    account: "034 XX XXX XX",
    badge: "recent",
    kind: "regular",
    favorite: false,
  },
];

const kycSteps = [
  { titleFr: "Adresse e-mail confirmée", titleEn: "Email address confirmed", done: true },
  { titleFr: "Numéro de téléphone confirmé", titleEn: "Phone number confirmed", done: true },
  { titleFr: "Pièce d'identité uploadée", titleEn: "ID uploaded", done: true },
  { titleFr: "Selfie de vérification", titleEn: "Verification selfie", done: false },
  { titleFr: "Justificatif d'adresse", titleEn: "Proof of address", done: false },
];

const demoProfiles = {
  personal: {
    name: "Tsiky Rasamoelina",
    email: "tsiky@example.com",
    phone: "+230 5755 2244",
    role: "personal",
    kycLevel: "Level 1",
    status: "Verified",
    countryFr: "Maurice",
    countryEn: "Mauritius",
  },
  business: {
    name: "Rova Trading Ltd",
    email: "ops@rova-trading.com",
    phone: "+230 5400 6611",
    role: "business",
    kycLevel: "Level 2",
    status: "Verified",
    countryFr: "Maurice",
    countryEn: "Mauritius",
  },
  admin: {
    name: "Admin Desk",
    email: "admin@mori-mada.com",
    phone: "+230 402 8800",
    role: "admin",
    kycLevel: "Internal",
    status: "Active",
    countryFr: "Maurice",
    countryEn: "Mauritius",
  },
  compliance: {
    name: "Compliance Officer",
    email: "compliance@mori-mada.com",
    phone: "+230 402 8811",
    role: "compliance",
    kycLevel: "Internal",
    status: "Active",
    countryFr: "Maurice",
    countryEn: "Mauritius",
  },
};

const adminQueues = {
  transactions: [
    {
      id: "TXN-24012",
      type: "transaction",
      title: "Large incoming transfer · bank settlement pending",
      customer: "Felana Andriam",
      risk: "High",
      priority: "Urgent",
      amount: "MGA 900,000 → MUR 10,209",
      note: "Source of funds document missing. Bank beneficiary name match confirmed.",
      assignedTo: "N. Devi",
      status: "pending",
    },
    {
      id: "TXN-23988",
      type: "transaction",
      title: "Wallet payout held for enhanced screening",
      customer: "Lova Ranaivo",
      risk: "Medium",
      priority: "Normal",
      amount: "MUR 5,000 → MGA 423,550",
      note: "Repeated transfers to new beneficiary within 24h.",
      assignedTo: "M. Beeharry",
      status: "review",
    },
  ],
  users: [
    {
      id: "ACC-901",
      type: "user",
      title: "Selfie mismatch",
      customer: "Miora Andry",
      risk: "High",
      priority: "Urgent",
      amount: "KYC profile",
      note: "Selfie and ID photo mismatch above threshold.",
      assignedTo: "Compliance Desk",
      status: "review",
    },
    {
      id: "ACC-877",
      type: "user",
      title: "Address proof pending",
      customer: "Jean Michel",
      risk: "Low",
      priority: "Normal",
      amount: "Level 2 upgrade",
      note: "Utility bill older than 3 months. Request updated document.",
      assignedTo: "A. Singh",
      status: "pending",
    },
  ],
};

const protectedRouteAccess = {
  public: ["landing"],
  personal: ["landing", "dashboard", "send", "checkout", "success", "history", "beneficiaries", "kyc", "details", "security"],
  business: ["landing", "dashboard", "send", "checkout", "success", "history", "beneficiaries", "kyc", "details", "security"],
  admin: ["landing", "dashboard", "history", "details", "admin", "security"],
  compliance: ["landing", "dashboard", "history", "details", "admin", "security"],
};

const sensitiveScreens = new Set(["admin", "details", "security", "checkout", "success"]);

const userDirectory = [
  { id: "USR-101", name: "Tsiky Rasamoelina", role: "personal", kyc: "Level 1", status: "Verified" },
  { id: "USR-102", name: "Rova Trading Ltd", role: "business", kyc: "Level 2", status: "Verified" },
  { id: "USR-103", name: "Miora Andry", role: "personal", kyc: "Review", status: "Restricted" },
  { id: "USR-104", name: "Jean Michel", role: "personal", kyc: "Pending", status: "Pending docs" },
];

const initialLiquidityPools = {
  "mauriceToMada::Orange Money": { corridor: "mauriceToMada", channel: "Orange Money", payoutCurrency: "MGA", available: 3500000, updatedAt: "14 Mar 2026 · 09:10" },
  "mauriceToMada::mVola": { corridor: "mauriceToMada", channel: "mVola", payoutCurrency: "MGA", available: 5200000, updatedAt: "14 Mar 2026 · 09:10" },
  "mauriceToMada::Airtel Money": { corridor: "mauriceToMada", channel: "Airtel Money", payoutCurrency: "MGA", available: 1900000, updatedAt: "14 Mar 2026 · 09:10" },
  "mauriceToMada::Bank Deposit": { corridor: "mauriceToMada", channel: "Bank Deposit", payoutCurrency: "MGA", available: 7400000, updatedAt: "14 Mar 2026 · 09:10" },
  "mauriceToMada::Cash Pickup": { corridor: "mauriceToMada", channel: "Cash Pickup", payoutCurrency: "MGA", available: 950000, updatedAt: "14 Mar 2026 · 09:10" },
  "madaToMaurice::Bank Transfer": { corridor: "madaToMaurice", channel: "Bank Transfer", payoutCurrency: "MUR", available: 28000, updatedAt: "14 Mar 2026 · 09:10" },
  "madaToMaurice::Juice/Wallet": { corridor: "madaToMaurice", channel: "Juice/Wallet", payoutCurrency: "MUR", available: 27000, updatedAt: "14 Mar 2026 · 09:10" },
  "madaToMaurice::Cash Pickup": { corridor: "madaToMaurice", channel: "Cash Pickup", payoutCurrency: "MUR", available: 7000, updatedAt: "14 Mar 2026 · 09:10" },
};

const pricingModePresets = {
  mauriceToMada: {
    normal: { rate: 88, feePercent: 2.0, minFee: 120, warningThresholdPercent: 25 },
    lowStock: { rate: 87.5, feePercent: 2.25, minFee: 120, warningThresholdPercent: 35 },
    restock: { rate: 87, feePercent: 2.5, minFee: 120, warningThresholdPercent: 45 },
  },
  madaToMaurice: {
    normal: { rate: rates.MGA_MUR, feePercent: 1.5, minFee: 2500, warningThresholdPercent: 25 },
    lowStock: { rate: 1 / 87, feePercent: 2.0, minFee: 3000, warningThresholdPercent: 35 },
    restock: { rate: 1 / 88, feePercent: 2.5, minFee: 3500, warningThresholdPercent: 45 },
  },
};

const initialPricingControls = {
  mauriceToMada: { mode: "normal", ...pricingModePresets.mauriceToMada.normal },
  madaToMaurice: { mode: "normal", ...pricingModePresets.madaToMaurice.normal },
};

function buildCorridorConfigs(pricingControls) {
  return {
    mauriceToMada: {
      ...corridors.mauriceToMada,
      ...pricingControls.mauriceToMada,
    },
    madaToMaurice: {
      ...corridors.madaToMaurice,
      ...pricingControls.madaToMaurice,
    },
  };
}

function isPricingDifferentFromPreset(corridorKey, pricingItem) {
  const preset = pricingModePresets[corridorKey]?.[pricingItem?.mode || "normal"];
  if (!preset || !pricingItem) return false;
  return ["rate", "feePercent", "minFee", "warningThresholdPercent"].some((field) => Number(pricingItem[field]) !== Number(preset[field]));
}

const initialTrustedDevices = [
  {
    id: "DEV-001",
    name: "Chrome · Windows 11",
    location: "Port Louis, Mauritius",
    lastSeen: "14 Mar 2026 · 09:01",
    current: true,
    status: "active",
    removedAt: "",
  },
  {
    id: "DEV-002",
    name: "Android App · Redmi Note",
    location: "Quatre Bornes, Mauritius",
    lastSeen: "13 Mar 2026 · 21:14",
    current: false,
    status: "active",
    removedAt: "",
  },
  {
    id: "DEV-003",
    name: "Safari · iPhone",
    location: "Antananarivo, Madagascar",
    lastSeen: "10 Mar 2026 · 18:42",
    current: false,
    status: "removed",
    removedAt: "12 Mar 2026 · 07:30",
  },
];

const initialAuditEvents = [
  {
    id: "AUD-1001",
    actor: "Admin Desk",
    role: "admin",
    action: "Liquidity increased",
    target: "Orange Money · mauriceToMada",
    result: "Success",
    channel: "MGA",
    time: "14 Mar 2026 · 09:12",
  },
  {
    id: "AUD-1002",
    actor: "Compliance Officer",
    role: "compliance",
    action: "Request info action",
    target: "TXN-23988 · Additional source of funds requested",
    result: "Pending",
    channel: "Back-office",
    time: "14 Mar 2026 · 09:05",
  },
  {
    id: "AUD-1003",
    actor: "Tsiky Rasamoelina",
    role: "personal",
    action: "2FA verification",
    target: "Login",
    result: "Success",
    channel: "sms",
    time: "14 Mar 2026 · 08:58",
  },
  {
    id: "AUD-1004",
    actor: "Admin Desk",
    role: "admin",
    action: "Pricing snapshot saved",
    target: "mauriceToMada · normal",
    result: "Success",
    channel: "Back-office",
    time: "14 Mar 2026 · 08:44",
  },
  {
    id: "AUD-1005",
    actor: "Compliance Officer",
    role: "compliance",
    action: "Login initiated",
    target: "2FA",
    result: "Pending",
    channel: "authenticator",
    time: "14 Mar 2026 · 08:30",
  },
];

const initialAdminSettings = {
  mauritiusDesk: {
    operator: "MoriMada Mauritius Desk",
    phone: "+230 5256 7890",
    whatsapp: "+230 5256 7890",
    supportEmail: "support@mori-mada.com",
    juiceNumber: "52567890",
    bankAccount: "MCB 001234567890",
    cashLocationFr: "Port Louis, Maurice",
    cashLocationEn: "Port Louis, Mauritius",
    hoursFr: "Lun-Sam · 09:00-17:00",
    hoursEn: "Mon-Sat · 09:00-17:00",
    mapUrl: "https://maps.google.com/?q=Port+Louis+Mauritius",
  },
  madaDesk: {
    operator: "MoriMada Admin Desk",
    phone: "+261 34 12 600 21",
    whatsapp: "+261 34 12 600 21",
    supportEmail: "support-mg@mori-mada.com",
    mvola: "034 12 600 21",
    orange: "032 44 880 12",
    airtel: "033 55 770 19",
    bank: "BNI 0004128756",
    locationFr: "Antananarivo, Madagascar",
    locationEn: "Antananarivo, Madagascar",
  },
  compliance: {
    email: "compliance@mori-mada.com",
    phone: "+230 402 8811",
  },
};

function createAuditEvent({ actor, role, action, target, result, channel = "Web" }) {
  const now = new Date();
  const stamp = `${now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

  return {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 900)}`,
    actor,
    role,
    action,
    target,
    result,
    channel,
    time: stamp,
  };
}

function getText(lang, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), translations[lang]) ?? path;
}

function formatMoney(value, currency, lang) {
  const locale = currency === "MGA" ? (lang === "fr" ? "fr-FR" : "en-US") : lang === "fr" ? "fr-MU" : "en-MU";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "MGA" ? 0 : 2,
  }).format(Number(value || 0));
}

function canAccessScreen(role, screen) {
  const key = role || "public";
  return (protectedRouteAccess[key] || protectedRouteAccess.public).includes(screen);
}

function firstAllowedScreen(role) {
  const key = role || "public";
  return (protectedRouteAccess[key] || protectedRouteAccess.public)[0] || "landing";
}

function maskAccount(value) {
  if (!value) return "••••";
  const source = String(value);
  let out = "";
  let digitsSeen = 0;
  for (let i = source.length - 1; i >= 0; i -= 1) {
    const ch = source[i];
    const isDigit = ch >= "0" && ch <= "9";
    if (isDigit) {
      digitsSeen += 1;
      out = `${digitsSeen > 2 ? "•" : ch}${out}`;
    } else {
      out = `${ch}${out}`;
    }
  }
  return out;
}

function isCollectFlow(corridorKey) {
  return corridorKey === "madaToMaurice";
}

function getCollectionDestination(method, adminSettings = null) {
  const madaDesk = adminSettings?.madaDesk;
  const dynamicDestinations = {
    "mVola Admin": {
      operator: madaDesk?.operator || collectionDestinations["mVola Admin"].operator,
      channel: "mVola Admin",
      account: madaDesk?.mvola || collectionDestinations["mVola Admin"].account,
      locationFr: madaDesk?.locationFr || collectionDestinations["mVola Admin"].locationFr,
      locationEn: madaDesk?.locationEn || collectionDestinations["mVola Admin"].locationEn,
      phone: madaDesk?.phone || "",
      whatsapp: madaDesk?.whatsapp || "",
    },
    "Orange Money Admin": {
      operator: madaDesk?.operator || collectionDestinations["Orange Money Admin"].operator,
      channel: "Orange Money Admin",
      account: madaDesk?.orange || collectionDestinations["Orange Money Admin"].account,
      locationFr: madaDesk?.locationFr || collectionDestinations["Orange Money Admin"].locationFr,
      locationEn: madaDesk?.locationEn || collectionDestinations["Orange Money Admin"].locationEn,
      phone: madaDesk?.phone || "",
      whatsapp: madaDesk?.whatsapp || "",
    },
    "Airtel Money Admin": {
      operator: madaDesk?.operator || collectionDestinations["Airtel Money Admin"].operator,
      channel: "Airtel Money Admin",
      account: madaDesk?.airtel || collectionDestinations["Airtel Money Admin"].account,
      locationFr: madaDesk?.locationFr || collectionDestinations["Airtel Money Admin"].locationFr,
      locationEn: madaDesk?.locationEn || collectionDestinations["Airtel Money Admin"].locationEn,
      phone: madaDesk?.phone || "",
      whatsapp: madaDesk?.whatsapp || "",
    },
    "BNI Bank Admin": {
      operator: madaDesk?.operator || collectionDestinations["BNI Bank Admin"].operator,
      channel: "BNI Bank Admin",
      account: madaDesk?.bank || collectionDestinations["BNI Bank Admin"].account,
      locationFr: madaDesk?.locationFr || collectionDestinations["BNI Bank Admin"].locationFr,
      locationEn: madaDesk?.locationEn || collectionDestinations["BNI Bank Admin"].locationEn,
      phone: madaDesk?.phone || "",
      whatsapp: madaDesk?.whatsapp || "",
    },
  };

  return dynamicDestinations[method] || dynamicDestinations["mVola Admin"];
}

function getMauricePaymentDestination(paymentMethod, adminSettings = null) {
  const mauritiusDesk = adminSettings?.mauritiusDesk;
  const dynamicDestinations = {
    juice: {
      operator: mauritiusDesk?.operator || mauricePaymentDestinations.juice.operator,
      channelFr: "Juice Admin",
      channelEn: "Admin Juice",
      account: mauritiusDesk?.juiceNumber || mauricePaymentDestinations.juice.account,
      locationFr: mauritiusDesk?.cashLocationFr || mauricePaymentDestinations.juice.locationFr,
      locationEn: mauritiusDesk?.cashLocationEn || mauricePaymentDestinations.juice.locationEn,
      hoursFr: mauritiusDesk?.hoursFr || mauricePaymentDestinations.juice.hoursFr,
      hoursEn: mauritiusDesk?.hoursEn || mauricePaymentDestinations.juice.hoursEn,
      phone: mauritiusDesk?.phone || mauricePaymentDestinations.cash.phone,
      whatsapp: mauritiusDesk?.whatsapp || mauricePaymentDestinations.cash.phone,
      supportEmail: mauritiusDesk?.supportEmail || "",
      mapUrl: mauritiusDesk?.mapUrl || mauricePaymentDestinations.cash.mapUrl,
    },
    bank: {
      operator: mauritiusDesk?.operator || mauricePaymentDestinations.bank.operator,
      channelFr: "Compte bancaire admin",
      channelEn: "Admin bank account",
      account: mauritiusDesk?.bankAccount || mauricePaymentDestinations.bank.account,
      locationFr: mauritiusDesk?.cashLocationFr || mauricePaymentDestinations.bank.locationFr,
      locationEn: mauritiusDesk?.cashLocationEn || mauricePaymentDestinations.bank.locationEn,
      hoursFr: mauritiusDesk?.hoursFr || mauricePaymentDestinations.bank.hoursFr,
      hoursEn: mauritiusDesk?.hoursEn || mauricePaymentDestinations.bank.hoursEn,
      phone: mauritiusDesk?.phone || mauricePaymentDestinations.cash.phone,
      whatsapp: mauritiusDesk?.whatsapp || mauricePaymentDestinations.cash.phone,
      supportEmail: mauritiusDesk?.supportEmail || "",
      mapUrl: mauritiusDesk?.mapUrl || mauricePaymentDestinations.cash.mapUrl,
    },
    cash: {
      operator: mauritiusDesk?.operator || mauricePaymentDestinations.cash.operator,
      channelFr: "Paiement cash",
      channelEn: "Cash payment",
      account: mauritiusDesk?.operator || mauricePaymentDestinations.cash.account,
      locationFr: mauritiusDesk?.cashLocationFr || mauricePaymentDestinations.cash.locationFr,
      locationEn: mauritiusDesk?.cashLocationEn || mauricePaymentDestinations.cash.locationEn,
      hoursFr: mauritiusDesk?.hoursFr || mauricePaymentDestinations.cash.hoursFr,
      hoursEn: mauritiusDesk?.hoursEn || mauricePaymentDestinations.cash.hoursEn,
      phone: mauritiusDesk?.phone || mauricePaymentDestinations.cash.phone,
      whatsapp: mauritiusDesk?.whatsapp || mauricePaymentDestinations.cash.phone,
      supportEmail: mauritiusDesk?.supportEmail || "",
      mapUrl: mauritiusDesk?.mapUrl || mauricePaymentDestinations.cash.mapUrl,
    },
  };

  return dynamicDestinations[paymentMethod] || dynamicDestinations.juice;
}

function getPayoutIdentifierMeta(channel, lang) {
  const value = String(channel || "").toLowerCase();

  if (value.includes("bank")) {
    return {
      label: lang === "fr" ? "IBAN du bénéficiaire" : "Beneficiary IBAN",
      placeholder: lang === "fr" ? "Ex: IBAN du bénéficiaire" : "E.g. beneficiary IBAN",
      helper: lang === "fr" ? "Saisis l’IBAN du compte bancaire qui doit recevoir le virement." : "Enter the IBAN of the bank account that must receive the transfer.",
      example: lang === "fr" ? "Exemple : MU17BOMM0101123456789100000MUR" : "Example: MU17BOMM0101123456789100000MUR",
    };
  }

  if (value.includes("mvola")) {
    return {
      label: lang === "fr" ? "Numéro mVola du bénéficiaire" : "Beneficiary mVola number",
      placeholder: lang === "fr" ? "Ex: numéro lié au compte mVola" : "E.g. number linked to the mVola account",
      helper: lang === "fr" ? "Le numéro saisi doit être celui du compte mVola du bénéficiaire." : "The entered number must be the beneficiary's mVola account number.",
      example: lang === "fr" ? "Exemple : 0341234567" : "Example: 0341234567",
    };
  }

  if (value.includes("orange")) {
    return {
      label: lang === "fr" ? "Numéro Orange Money du bénéficiaire" : "Beneficiary Orange Money number",
      placeholder: lang === "fr" ? "Ex: numéro lié au compte Orange Money" : "E.g. number linked to the Orange Money account",
      helper: lang === "fr" ? "Le numéro saisi doit être celui du compte Orange Money du bénéficiaire." : "The entered number must be the beneficiary's Orange Money account number.",
      example: lang === "fr" ? "Exemple : 0321234567" : "Example: 0321234567",
    };
  }

  if (value.includes("airtel")) {
    return {
      label: lang === "fr" ? "Numéro Airtel Money du bénéficiaire" : "Beneficiary Airtel Money number",
      placeholder: lang === "fr" ? "Ex: numéro lié au compte Airtel Money" : "E.g. number linked to the Airtel Money account",
      helper: lang === "fr" ? "Le numéro saisi doit être celui du compte Airtel Money du bénéficiaire." : "The entered number must be the beneficiary's Airtel Money account number.",
      example: lang === "fr" ? "Exemple : 0331234567" : "Example: 0331234567",
    };
  }

  if (value.includes("juice")) {
    return {
      label: lang === "fr" ? "Numéro Juice du bénéficiaire" : "Beneficiary Juice number",
      placeholder: lang === "fr" ? "Ex: numéro lié au compte Juice" : "E.g. number linked to the Juice account",
      helper: lang === "fr" ? "Le numéro saisi doit être celui du compte Juice du bénéficiaire." : "The entered number must be the beneficiary's Juice account number.",
      example: lang === "fr" ? "Exemple : 52567890" : "Example: 52567890",
    };
  }

  if (value.includes("wallet")) {
    return {
      label: lang === "fr" ? "Numéro wallet du bénéficiaire" : "Beneficiary wallet number",
      placeholder: lang === "fr" ? "Ex: numéro du wallet bénéficiaire" : "E.g. beneficiary wallet number",
      helper: lang === "fr" ? "Saisis le numéro du wallet qui recevra l'argent." : "Enter the wallet number that will receive the money.",
      example: lang === "fr" ? "Exemple : 59001234" : "Example: 59001234",
    };
  }

  if (value.includes("cash")) {
    return {
      label: lang === "fr" ? "Identifiant de retrait du bénéficiaire" : "Beneficiary cash pickup identifier",
      placeholder: lang === "fr" ? "Ex: CIN, passeport ou référence de retrait" : "E.g. national ID, passport or pickup reference",
      helper: lang === "fr" ? "Saisis l'identifiant utilisé pour le retrait cash." : "Enter the identifier used for the cash pickup.",
      example: lang === "fr" ? "Exemple : NIC123456789 ou REF-7781" : "Example: NIC123456789 or REF-7781",
    };
  }

  return {
    label: lang === "fr" ? "Identifiant payout du bénéficiaire" : "Beneficiary payout identifier",
    placeholder: lang === "fr" ? "Ex: numéro wallet, compte bancaire ou autre identifiant payout" : "E.g. wallet number, bank account or other payout identifier",
    helper: lang === "fr" ? "Saisis l'identifiant exact du compte qui recevra le paiement." : "Enter the exact identifier of the account that will receive the payout.",
    example: lang === "fr" ? "Exemple : 0341234567 ou MU17BOMM0101123456789100000MUR" : "Example: 0341234567 or MU17BOMM0101123456789100000MUR",
  };
}

function validatePayoutIdentifier(channel, account, lang) {
  const raw = String(account || "").trim();
  const value = String(channel || "").toLowerCase();

  if (!raw) {
    return lang === "fr" ? "L'identifiant payout est obligatoire." : "Payout identifier is required.";
  }

  const compact = raw.split(" ").join("").split("-").join("").split("(").join("").split(")").join("").split("+").join("");
  const isDigitsOnly = compact.length > 0 && compact.split("").every((char) => char >= "0" && char <= "9");

  if (value.includes("bank")) {
    const startsWithLetters = compact.length >= 2 && compact[0] >= "A" && compact[0] <= "Z" && compact[1] >= "A" && compact[1] <= "Z";
    if (compact.length < 12 || !startsWithLetters) {
      return lang === "fr" ? "L’IBAN semble invalide. Commence par le code pays et vérifie la longueur." : "The IBAN looks invalid. Start with the country code and check the length.";
    }
    return "";
  }

  if (value.includes("mvola") || value.includes("orange") || value.includes("airtel") || value.includes("juice") || value.includes("wallet")) {
    if (!isDigitsOnly || compact.length < 8 || compact.length > 15) {
      return lang === "fr"
        ? "Le numéro wallet / mobile money doit contenir entre 8 et 15 chiffres."
        : "The wallet / mobile money number must contain between 8 and 15 digits.";
    }
    return "";
  }

  if (value.includes("cash")) {
    if (raw.length < 5) {
      return lang === "fr" ? "L'identifiant de retrait semble trop court." : "The cash pickup identifier looks too short.";
    }
    return "";
  }

  if (raw.length < 4) {
    return lang === "fr" ? "L'identifiant payout semble invalide." : "The payout identifier looks invalid.";
  }

  return "";
}

function calculateTransferQuote(corridorConfig, amount) {
  const parsed = Number(amount) || 0;
  const fee = Math.max((parsed * corridorConfig.feePercent) / 100, corridorConfig.minFee);
  const net = Math.max(parsed - fee, 0);
  const received = net * corridorConfig.rate;
  return { parsed, fee, net, received };
}

function getPricingExamples(corridorConfig, amounts) {
  return amounts.map((amount) => {
    const quote = calculateTransferQuote(corridorConfig, amount);
    const rawFee = (Number(amount) || 0) * corridorConfig.feePercent / 100;
    return {
      amount,
      ...quote,
      usesMinimumFee: quote.fee > rawFee,
    };
  });
}

function computeMaxSendable(corridorConfig, availablePayout) {
  if (!availablePayout || availablePayout <= 0) return 0;
  let low = 0;
  let high = corridorConfig.sendCurrency === "MGA" ? 50000000 : 500000;

  while (calculateTransferQuote(corridorConfig, high).received < availablePayout && high < 1000000000) {
    high *= 2;
  }

  for (let i = 0; i < 40; i += 1) {
    const mid = (low + high) / 2;
    if (calculateTransferQuote(corridorConfig, mid).received <= availablePayout) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return low;
}

function getLiquidityKey(corridorKey, channel) {
  return `${corridorKey}::${normalizePayoutChannel(channel)}`;
}

function getLiquidityEntry(liquidityPools, corridorKey, channel, payoutCurrency) {
  const key = getLiquidityKey(corridorKey, channel);
  return liquidityPools[key] || {
    corridor: corridorKey,
    channel: normalizePayoutChannel(channel),
    payoutCurrency,
    available: 0,
    updatedAt: "—",
  };
}

function getLiquidityStatusMeta(lang, available, requested, thresholdPercent = 25) {
  if (available <= 0) {
    return {
      label: lang === "fr" ? "Indisponible" : "Unavailable",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
    };
  }
  if (requested > available) {
    return {
      label: lang === "fr" ? "Insuffisant" : "Insufficient",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
    };
  }
  if (requested > 0 && available - requested < available * (thresholdPercent / 100)) {
    return {
      label: lang === "fr" ? "Limité" : "Limited",
      tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
    };
  }
  return {
    label: lang === "fr" ? "Disponible" : "Available",
    tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
  };
}

function getLiquidityAlertMeta(corridorItem, entry, lang) {
  const maxSendable = computeMaxSendable(corridorItem, entry.available);
  const benchmark = corridorItem.sendCurrency === "MUR" ? 10000 : 1000000;

  if (Number(entry.available || 0) <= 0 || maxSendable <= 0) {
    return {
      level: "critical",
      label: lang === "fr" ? "Critique" : "Critical",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
      message: lang === "fr" ? "Canal indisponible, réapprovisionnement requis." : "Channel unavailable, restock required.",
      maxSendable,
    };
  }

  if (maxSendable < benchmark) {
    return {
      level: "critical",
      label: lang === "fr" ? "Critique" : "Critical",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
      message: lang === "fr" ? "Capacité trop faible pour un envoi standard." : "Capacity is too low for a standard transfer.",
      maxSendable,
    };
  }

  if (maxSendable < benchmark * 2) {
    return {
      level: "watch",
      label: lang === "fr" ? "À surveiller" : "Watch",
      tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
      message: lang === "fr" ? "Stock serré, surveiller les prochains envois." : "Tight balance, monitor upcoming transfers.",
      maxSendable,
    };
  }

  return {
    level: "ok",
    label: lang === "fr" ? "OK" : "OK",
    tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
    message: lang === "fr" ? "Canal confortable pour les envois courants." : "Channel is comfortable for routine transfers.",
    maxSendable,
  };
}

function getInitialLiquidityValue(corridorKey, channel) {
  const entry = initialLiquidityPools[getLiquidityKey(corridorKey, channel)];
  return Number(entry?.available || 0);
}

function getVisibleLiquidityChannels(corridorKey) {
  return corridorKey === "mauriceToMada"
    ? ["Orange Money", "mVola", "Airtel Money"]
    : ["Juice/Wallet"];
}

function isBankLikeChannel(channel) {
  const value = String(channel || "").toLowerCase();
  return value.includes("bank") || value.includes("cash");
}

function PayoutInfoBubble({ lang }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200 hover:bg-blue-400/15"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-white">i</span>
        {lang === "fr" ? "Comprendre l’identifiant payout" : "Understand the payout identifier"}
      </button>

      {open ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-xs leading-6 text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-white">{lang === "fr" ? "Wallet number" : "Wallet number"}</p>
            <p className="mt-1">{lang === "fr" ? "C’est le numéro du compte mobile money ou wallet qui reçoit l’argent, par exemple mVola, Orange Money, Airtel Money ou Juice." : "This is the number of the mobile money or wallet account receiving the funds, for example mVola, Orange Money, Airtel Money or Juice."}</p>
          </div>
          <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-white">IBAN</p>
            <p className="mt-1">{lang === "fr" ? "C’est l’identifiant bancaire international du compte bénéficiaire. Utilise-le quand le mode choisi est un virement bancaire." : "This is the international bank account identifier of the beneficiary. Use it when the selected method is a bank transfer."}</p>
          </div>
          <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-white">{lang === "fr" ? "Cash pickup identifier" : "Cash pickup identifier"}</p>
            <p className="mt-1">{lang === "fr" ? "C’est la pièce ou la référence utilisée pour retirer l’argent au guichet, par exemple CIN, passeport ou code de retrait." : "This is the ID or reference used to collect cash at the counter, for example a national ID, passport or pickup code."}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function safeCopyText(value) {
  const text = String(value || "");
  if (!text) return Promise.resolve(false);

  if (navigator?.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
      .then(() => true)
      .catch(() => {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.setAttribute("readonly", "true");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          textarea.style.pointerEvents = "none";
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(textarea);
          return ok;
        } catch (error) {
          return false;
        }
      });
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return Promise.resolve(ok);
  } catch (error) {
    return Promise.resolve(false);
  }
}

function QuickCopyButton({ value, lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await safeCopyText(value);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`rounded-full border px-3 py-1.5 text-xs transition ${copied ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200" : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"}`}
    >
      {copied ? (lang === "fr" ? "Copié" : "Copied") : (lang === "fr" ? "Copier" : "Copy")}
    </button>
  );
}

function AdminConfiguredBadge({ lang }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[11px] text-blue-200">
      <Lock className="h-3.5 w-3.5" />
      {lang === "fr" ? "Configuré par admin · lecture seule" : "Admin configured · read-only"}
    </span>
  );
}

function ReadonlyAdminField({ label, value, lang, copyValue, muted = false }) {
  return (
    <div className={`rounded-2xl border px-4 py-3 ${muted ? "border-white/10 bg-black/10" : "border-white/10 bg-slate-900/40"}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-400">{label}</p>
          <p className="mt-2 break-words text-sm font-semibold text-white">{value || "—"}</p>
        </div>
        {copyValue ? <QuickCopyButton value={copyValue} lang={lang} /> : null}
      </div>
    </div>
  );
}

function PaymentInstructionNote({ paymentMethod, paymentDestination, lang }) {
  if (paymentMethod === "juice") {
    return (
      <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-100">
        {lang === "fr"
          ? `Envoie exactement le montant affiché au numéro admin ${paymentDestination?.account || "52567890"}, puis garde la preuve de paiement.`
          : `Send the exact displayed amount to the admin number ${paymentDestination?.account || "52567890"}, then keep the payment proof.`}
      </div>
    );
  }

  if (paymentMethod === "bank") {
    return (
      <div className="mt-4 rounded-2xl border border-blue-400/20 bg-blue-400/10 p-3 text-sm text-blue-100">
        {lang === "fr"
          ? `Fais le virement vers le compte admin ${paymentDestination?.account || "MCB 001234567890"} et utilise la référence de la transaction.`
          : `Send the transfer to the admin account ${paymentDestination?.account || "MCB 001234567890"} and use the transaction reference.`}
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-100">
      {lang === "fr"
        ? "Présente-toi au point admin avec le montant exact et la référence de transaction. Vérifie aussi les heures disponibles avant de te déplacer."
        : "Go to the admin point with the exact amount and the transaction reference. Also check the available hours before travelling."}
    </div>
  );
}

function getTransactionResolutionState(transaction) {
  if (!transaction) return "pending";
  if (transaction.adminDecision === "rejected" || transaction.adminPaymentStatus === "rejected" || transaction.collectionStatus === "rejected") return "rejected";
  if (transaction.adminDecision === "info_requested" || transaction.adminPaymentStatus === "info_requested" || transaction.collectionStatus === "info_requested") return "info_requested";
  if (transaction.adminDecision === "approved" || transaction.adminPaymentStatus === "approved" || transaction.payoutStatus === "completed" || transaction.status === "completed") return "approved";
  return "pending";
}

function buildAdminQueueTransactionItem(transaction, lang) {
  const collectFlow = isCollectFlow(transaction.corridor);
  const highValue = transaction.sendCurrency === "MGA" ? Number(transaction.amountSent || 0) >= 1000000 : Number(transaction.amountSent || 0) >= 10000;
  return {
    id: transaction.id,
    type: "transaction",
    title: collectFlow
      ? (lang === "fr" ? "Collecte MGA à valider avant payout Maurice" : "Validate MGA collection before Mauritius payout")
      : (lang === "fr" ? "Preuve client à valider avant payout bénéficiaire" : "Validate customer proof before beneficiary payout"),
    customer: transaction.sender,
    risk: highValue ? "High" : "Medium",
    priority: highValue ? "Urgent" : "Normal",
    amount: `${formatMoney(transaction.amountSent, transaction.sendCurrency, lang)} → ${formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang)}`,
    note: collectFlow
      ? (lang === "fr" ? "Demande créée. Vérifier la collecte Ariary puis libérer le payout MUR." : "Request created. Verify the ariary collection, then release the MUR payout.")
      : `${lang === "fr" ? "Preuve soumise" : "Proof submitted"}${transaction.paymentProofName ? ` · ${transaction.paymentProofName}` : ""}`,
    assignedTo: "Admin Desk",
    status: "pending",
  };
}

function syncTransactionWithAdminDecision(transaction, action, adminNote, lang) {
  const now = new Date();
  const displayTime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const displayDate = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const stamp = `${displayDate} · ${displayTime}`;
  const timeLabel = lang === "fr" ? `Aujourd’hui, ${displayTime}` : `Today, ${displayTime}`;
  const collectFlow = isCollectFlow(transaction.corridor);
  const base = {
    ...transaction,
    adminLastNote: adminNote,
    adminUpdatedAt: stamp,
    updatedAt: stamp,
    time: timeLabel,
  };

  if (action === "approve") {
    return {
      ...base,
      status: "completed",
      adminDecision: "approved",
      adminPaymentStatus: collectFlow ? transaction.adminPaymentStatus : "approved",
      collectionStatus: collectFlow ? "validated" : transaction.collectionStatus,
      payoutStatus: "completed",
      timeline: collectFlow
        ? [
            { key: "completed", at: transaction.timeline?.[0]?.at || (lang === "fr" ? "Demande créée" : "Request created"), done: true },
            { key: "pending", at: lang === "fr" ? `Collecte validée · ${displayTime}` : `Collection validated · ${displayTime}`, done: true },
            { key: "compliance", at: lang === "fr" ? `Admin approuvé · ${displayTime}` : `Admin approved · ${displayTime}`, done: true },
            { key: "payout", at: lang === "fr" ? `Payout envoyé · ${displayTime}` : `Payout sent · ${displayTime}`, done: true },
          ]
        : [
            { key: "completed", at: transaction.timeline?.[0]?.at || displayTime, done: true },
            { key: "pending", at: lang === "fr" ? `Preuve validée · ${displayTime}` : `Proof validated · ${displayTime}`, done: true },
            { key: "compliance", at: lang === "fr" ? `Admin approuvé · ${displayTime}` : `Admin approved · ${displayTime}`, done: true },
            { key: "payout", at: lang === "fr" ? `Bénéficiaire payé · ${displayTime}` : `Beneficiary paid · ${displayTime}`, done: true },
          ],
    };
  }

  if (action === "reject") {
    return {
      ...base,
      status: "review",
      adminDecision: "rejected",
      adminPaymentStatus: collectFlow ? transaction.adminPaymentStatus : "rejected",
      collectionStatus: collectFlow ? "rejected" : transaction.collectionStatus,
      payoutStatus: "blocked",
      timeline: collectFlow
        ? [
            { key: "completed", at: transaction.timeline?.[0]?.at || (lang === "fr" ? "Demande créée" : "Request created"), done: true },
            { key: "pending", at: transaction.timeline?.[1]?.at || (lang === "fr" ? "Collecte en revue" : "Collection under review"), done: true },
            { key: "compliance", at: lang === "fr" ? `Rejeté · ${displayTime}` : `Rejected · ${displayTime}`, done: true },
            { key: "payout", at: lang === "fr" ? "Payout bloqué" : "Payout blocked", done: false },
          ]
        : [
            { key: "completed", at: transaction.timeline?.[0]?.at || displayTime, done: true },
            { key: "pending", at: transaction.timeline?.[1]?.at || (lang === "fr" ? "Paiement reçu" : "Payment received"), done: true },
            { key: "compliance", at: lang === "fr" ? `Rejeté · ${displayTime}` : `Rejected · ${displayTime}`, done: true },
            { key: "payout", at: lang === "fr" ? "Paiement bénéficiaire bloqué" : "Beneficiary payout blocked", done: false },
          ],
    };
  }

  return {
    ...base,
    status: "review",
    adminDecision: "info_requested",
    adminPaymentStatus: collectFlow ? transaction.adminPaymentStatus : "info_requested",
    collectionStatus: collectFlow ? "info_requested" : transaction.collectionStatus,
    payoutStatus: "blocked",
    timeline: collectFlow
      ? [
          { key: "completed", at: transaction.timeline?.[0]?.at || (lang === "fr" ? "Demande créée" : "Request created"), done: true },
          { key: "pending", at: transaction.timeline?.[1]?.at || (lang === "fr" ? "Collecte reçue" : "Collection received"), done: true },
          { key: "compliance", at: lang === "fr" ? `Infos demandées · ${displayTime}` : `Info requested · ${displayTime}`, done: true },
          { key: "payout", at: lang === "fr" ? "En attente du client" : "Waiting for customer", done: false },
        ]
      : [
          { key: "completed", at: transaction.timeline?.[0]?.at || displayTime, done: true },
          { key: "pending", at: transaction.timeline?.[1]?.at || (lang === "fr" ? "Preuve reçue" : "Proof received"), done: true },
          { key: "compliance", at: lang === "fr" ? `Infos demandées · ${displayTime}` : `Info requested · ${displayTime}`, done: true },
          { key: "payout", at: lang === "fr" ? "En attente du client" : "Waiting for customer", done: false },
        ],
  };
}

function getPaymentProgressBadges(transaction, lang) {
  const collectFlow = isCollectFlow(transaction?.corridor);
  const resolution = getTransactionResolutionState(transaction);

  if (resolution === "approved") {
    return [
      {
        key: "payment",
        label: lang === "fr" ? "Paiement validé" : "Payment validated",
        tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
      },
      {
        key: "admin",
        label: lang === "fr" ? "Admin approuvé" : "Admin approved",
        tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
      },
      {
        key: "payout",
        label: collectFlow ? (lang === "fr" ? "Payout Maurice envoyé" : "Mauritius payout sent") : (lang === "fr" ? "Bénéficiaire payé" : "Beneficiary paid"),
        tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
      },
    ];
  }

  if (resolution === "info_requested") {
    return [
      {
        key: "payment",
        label: lang === "fr" ? "Dossier en revue" : "Case in review",
        tone: "border-blue-400/20 bg-blue-400/15 text-blue-300",
      },
      {
        key: "admin",
        label: lang === "fr" ? "Infos demandées" : "Info requested",
        tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
      },
      {
        key: "payout",
        label: lang === "fr" ? "Payout suspendu" : "Payout paused",
        tone: "border-white/10 bg-white/5 text-slate-300",
      },
    ];
  }

  if (resolution === "rejected") {
    return [
      {
        key: "payment",
        label: lang === "fr" ? "Dossier rejeté" : "Case rejected",
        tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
      },
      {
        key: "admin",
        label: lang === "fr" ? "Admin a rejeté" : "Admin rejected",
        tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
      },
      {
        key: "payout",
        label: lang === "fr" ? "Payout bloqué" : "Payout blocked",
        tone: "border-white/10 bg-white/5 text-slate-300",
      },
    ];
  }

  if (collectFlow) {
    return [
      {
        key: "collection",
        label: lang === "fr" ? "Collecte en attente" : "Collection pending",
        tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
      },
      {
        key: "admin",
        label: lang === "fr" ? "Admin à valider" : "Admin to validate",
        tone: "border-blue-400/20 bg-blue-400/15 text-blue-300",
      },
      {
        key: "payout",
        label: lang === "fr" ? "Payout en attente" : "Payout pending",
        tone: "border-white/10 bg-white/5 text-slate-300",
      },
    ];
  }

  return [
    {
      key: "proof",
      label: lang === "fr" ? "Preuve reçue" : "Proof received",
      tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
    },
    {
      key: "admin",
      label: lang === "fr" ? "Admin en vérification" : "Admin in review",
      tone: "border-blue-400/20 bg-blue-400/15 text-blue-300",
    },
    {
      key: "payout",
      label: lang === "fr" ? "Paiement bénéficiaire en attente" : "Recipient payout pending",
      tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
    },
  ];
}

function getCustomerNextStep(transaction, lang) {
  const collectFlow = isCollectFlow(transaction?.corridor);
  const resolution = getTransactionResolutionState(transaction);
  const noteText = transaction?.adminLastNote ? `${lang === "fr" ? "Note admin" : "Admin note"}: ${transaction.adminLastNote}` : "";

  if (resolution === "approved") {
    return {
      title: lang === "fr" ? "Statut final" : "Final status",
      text: collectFlow
        ? (lang === "fr" ? "La collecte Ariary a été validée et le payout en Maurice a été envoyé au bénéficiaire final." : "The ariary collection has been validated and the Mauritius payout has been sent to the final beneficiary.")
        : (lang === "fr" ? "Le paiement a été validé par l’admin et le bénéficiaire a été payé avec succès." : "The payment has been validated by admin and the beneficiary has been paid successfully."),
      eta: lang === "fr" ? `Mis à jour: ${transaction?.adminUpdatedAt || transaction?.updatedAt || "—"}` : `Updated: ${transaction?.adminUpdatedAt || transaction?.updatedAt || "—"}`,
      tone: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
    };
  }

  if (resolution === "info_requested") {
    return {
      title: lang === "fr" ? "Action requise" : "Action required",
      text: noteText || (lang === "fr"
        ? "L’admin a demandé des informations complémentaires avant de poursuivre le payout."
        : "The admin requested additional information before continuing the payout."),
      eta: lang === "fr" ? "Le transfert restera en attente jusqu’à ta réponse." : "The transfer will stay on hold until you respond.",
      tone: "border-amber-400/20 bg-amber-400/10 text-amber-100",
    };
  }

  if (resolution === "rejected") {
    return {
      title: lang === "fr" ? "Transfert bloqué" : "Transfer blocked",
      text: noteText || (lang === "fr"
        ? "L’admin a rejeté ce dossier. Contacte le support pour comprendre la prochaine étape."
        : "The admin rejected this case. Contact support to understand the next step."),
      eta: lang === "fr" ? "Aucun payout ne sera envoyé tant que le dossier n’est pas corrigé." : "No payout will be sent until the case is corrected.",
      tone: "border-rose-400/20 bg-rose-400/10 text-rose-100",
    };
  }

  if (collectFlow) {
    return {
      title: lang === "fr" ? "Prochaine étape" : "Next step",
      text: lang === "fr"
        ? "Envoie maintenant les ariary vers le compte admin affiché avec la référence de transaction. Après validation, le payout en Maurice sera lancé."
        : "Now send the ariary to the displayed admin account using the transaction reference. Once validated, the Mauritius payout will be launched.",
      eta: lang === "fr" ? "Après réception MGA : validation admin puis payout MUR." : "After MGA receipt: admin validation, then MUR payout.",
      tone: "border-blue-400/20 bg-blue-400/10 text-blue-100",
    };
  }

  return {
    title: lang === "fr" ? "Prochaine étape" : "Next step",
    text: lang === "fr"
      ? "Ta preuve de paiement a bien été enregistrée. L’admin vérifie maintenant le paiement avant d’envoyer l’argent au bénéficiaire final."
      : "Your payment proof has been recorded. The admin is now checking the payment before sending funds to the final beneficiary.",
    eta: lang === "fr" ? "Temps estimé : quelques minutes après validation admin." : "Estimated time: a few minutes after admin validation.",
    tone: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
  };
}

function getWhatsAppShareUrl(transaction, lang) {
  if (!transaction) return "#";
  const corridor = getCorridorLabel(corridors[transaction.corridor], lang);
  const message = lang === "fr"
    ? `Référence de transaction: ${transaction.id}
Corridor: ${corridor}
Montant envoyé: ${formatMoney(transaction.amountSent, transaction.sendCurrency, lang)}
Montant reçu: ${formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang)}
Statut: ${statusLabel(transaction.status, lang)}`
    : `Transaction reference: ${transaction.id}
Corridor: ${corridor}
Amount sent: ${formatMoney(transaction.amountSent, transaction.sendCurrency, lang)}
Amount received: ${formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang)}
Status: ${statusLabel(transaction.status, lang)}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildReceiptHtml(transaction, lang) {
  if (!transaction) return "";

  const corridorItem = corridors[transaction.corridor];
  const corridor = getCorridorLabel(corridorItem, lang);
  const collectFlow = isCollectFlow(transaction.corridor);
  const title = lang === "fr" ? "Reçu de transaction" : "Transaction receipt";
  const nextStep = getCustomerNextStep(transaction, lang);
  const proofLabel = lang === "fr" ? "Preuve de paiement" : "Payment proof";
  const proofValue = transaction.paymentProofName || (lang === "fr" ? "Soumise" : "Submitted");
  const paymentStatusLabel = lang === "fr" ? "Statut paiement admin" : "Admin payment status";
  const paymentStatusValue = collectFlow
    ? (transaction.collectionStatus || (lang === "fr" ? "Collecte requise" : "Collection required"))
    : (transaction.adminPaymentStatus === "approved"
        ? (lang === "fr" ? "Validé" : "Approved")
        : transaction.adminPaymentStatus === "rejected"
          ? (lang === "fr" ? "Rejeté" : "Rejected")
          : transaction.adminPaymentStatus === "info_requested"
            ? (lang === "fr" ? "Infos demandées" : "Info requested")
            : (lang === "fr" ? "En revue" : "In review"));
  const printLabel = lang === "fr" ? "Imprimer" : "Print";
  const closeLabel = lang === "fr" ? "Fermer" : "Close";

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} · ${escapeHtml(transaction.id)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, Arial, sans-serif;
      background: #08111f;
      color: #e5eef8;
      padding: 32px;
    }
    .page {
      max-width: 900px;
      margin: 0 auto;
    }
    .toolbar {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-bottom: 18px;
    }
    .toolbar button {
      border: 0;
      border-radius: 999px;
      padding: 10px 16px;
      font-weight: 600;
      cursor: pointer;
    }
    .toolbar .print { background: #ffffff; color: #0f172a; }
    .toolbar .close { background: rgba(255,255,255,0.08); color: #e5eef8; }
    .receipt {
      background: linear-gradient(180deg, rgba(19,33,56,0.98), rgba(10,18,33,0.98));
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 28px;
      overflow: hidden;
      box-shadow: 0 24px 80px rgba(0,0,0,0.35);
    }
    .hero {
      padding: 28px;
      background: linear-gradient(135deg, rgba(16,185,129,0.16), rgba(59,130,246,0.16));
      border-bottom: 1px solid rgba(255,255,255,0.08);
      display: flex;
      justify-content: space-between;
      gap: 20px;
      align-items: flex-start;
    }
    .brand {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.22em;
      color: #9bdcc1;
      margin-bottom: 10px;
    }
    .hero h1 {
      margin: 0;
      font-size: 32px;
      line-height: 1.15;
    }
    .hero p {
      margin: 12px 0 0;
      max-width: 520px;
      color: #cbd5e1;
      line-height: 1.7;
      font-size: 14px;
    }
    .refbox {
      min-width: 220px;
      padding: 18px;
      border-radius: 22px;
      background: rgba(2,6,23,0.42);
      border: 1px solid rgba(255,255,255,0.08);
    }
    .refbox .label {
      color: #94a3b8;
      font-size: 12px;
    }
    .refbox .value {
      margin-top: 10px;
      font-size: 24px;
      font-weight: 700;
      color: #ffffff;
      word-break: break-word;
    }
    .content {
      padding: 26px;
      display: grid;
      gap: 18px;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .badge {
      padding: 8px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(255,255,255,0.05);
    }
    .badge.green { background: rgba(16,185,129,0.14); color: #9ef0cb; border-color: rgba(16,185,129,0.18); }
    .badge.blue { background: rgba(59,130,246,0.14); color: #b8d5ff; border-color: rgba(59,130,246,0.18); }
    .badge.amber { background: rgba(245,158,11,0.14); color: #fde68a; border-color: rgba(245,158,11,0.18); }
    .next-step {
      border-radius: 22px;
      border: 1px solid rgba(255,255,255,0.10);
      padding: 18px;
      background: rgba(255,255,255,0.05);
    }
    .next-step h3 {
      margin: 0;
      font-size: 16px;
      color: #ffffff;
    }
    .next-step p {
      margin: 8px 0 0;
      font-size: 14px;
      color: #cbd5e1;
      line-height: 1.7;
    }
    .grid {
      display: grid;
      gap: 14px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .card {
      border-radius: 22px;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(15,23,42,0.62);
      padding: 18px;
    }
    .card .k {
      color: #94a3b8;
      font-size: 12px;
      margin-bottom: 8px;
    }
    .card .v {
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;
    }
    .meta {
      display: grid;
      gap: 10px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .meta-item {
      border-radius: 18px;
      border: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.03);
      padding: 14px;
    }
    .meta-item .k { color: #94a3b8; font-size: 12px; }
    .meta-item .v { margin-top: 6px; color: #ffffff; font-size: 14px; font-weight: 600; }
    .footer {
      padding: 22px 26px 28px;
      color: #94a3b8;
      font-size: 12px;
      line-height: 1.7;
      border-top: 1px dashed rgba(255,255,255,0.10);
    }
    @media print {
      body { background: #ffffff; color: #0f172a; padding: 0; }
      .toolbar { display: none; }
      .page { max-width: none; }
      .receipt { box-shadow: none; border: 1px solid #dbe3ee; }
      .hero { background: #f3f7fb; }
      .hero p, .k, .label { color: #475569 !important; }
      .v, .hero h1, .refbox .value { color: #0f172a !important; }
      .card, .meta-item, .next-step, .refbox { background: #ffffff !important; border-color: #dbe3ee !important; }
      .footer { color: #475569; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="toolbar">
      <button class="close" onclick="window.close()">${escapeHtml(closeLabel)}</button>
      <button class="print" onclick="window.print()">${escapeHtml(printLabel)}</button>
    </div>

    <section class="receipt">
      <div class="hero">
        <div>
          <div class="brand">MoriMada Exchange</div>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(nextStep.text)}</p>
        </div>
        <div class="refbox">
          <div class="label">${escapeHtml(lang === "fr" ? "Référence générée" : "Generated reference")}</div>
          <div class="value">${escapeHtml(transaction.id)}</div>
        </div>
      </div>

      <div class="content">
        <div class="badges">
          ${collectFlow
            ? `<span class="badge amber">${escapeHtml(lang === "fr" ? "Collecte en attente" : "Collection pending")}</span>
               <span class="badge blue">${escapeHtml(lang === "fr" ? "Admin à valider" : "Admin to validate")}</span>
               <span class="badge">${escapeHtml(lang === "fr" ? "Payout en attente" : "Payout pending")}</span>`
            : `<span class="badge green">${escapeHtml(lang === "fr" ? "Preuve reçue" : "Proof received")}</span>
               <span class="badge blue">${escapeHtml(lang === "fr" ? "Admin en vérification" : "Admin in review")}</span>
               <span class="badge amber">${escapeHtml(lang === "fr" ? "Paiement bénéficiaire en attente" : "Recipient payout pending")}</span>`}
        </div>

        <div class="next-step">
          <h3>${escapeHtml(nextStep.title)}</h3>
          <p>${escapeHtml(nextStep.eta)}</p>
        </div>

        <div class="grid">
          <div class="card"><div class="k">${escapeHtml(lang === "fr" ? "Montant envoyé" : "Amount sent")}</div><div class="v">${escapeHtml(formatMoney(transaction.amountSent, transaction.sendCurrency, lang))}</div></div>
          <div class="card"><div class="k">${escapeHtml(lang === "fr" ? "Montant reçu" : "Amount received")}</div><div class="v">${escapeHtml(formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang))}</div></div>
          <div class="card"><div class="k">${escapeHtml(lang === "fr" ? "Corridor" : "Corridor")}</div><div class="v">${escapeHtml(corridor)}</div></div>
          <div class="card"><div class="k">${escapeHtml(lang === "fr" ? "Statut" : "Status")}</div><div class="v">${escapeHtml(statusLabel(transaction.status, lang))}</div></div>
        </div>

        <div class="meta">
          <div class="meta-item"><div class="k">${escapeHtml(lang === "fr" ? "Expéditeur" : "Sender")}</div><div class="v">${escapeHtml(transaction.sender)}</div></div>
          <div class="meta-item"><div class="k">${escapeHtml(lang === "fr" ? "Bénéficiaire" : "Beneficiary")}</div><div class="v">${escapeHtml(transaction.beneficiary)}</div></div>
          <div class="meta-item"><div class="k">${escapeHtml(lang === "fr" ? "Canal" : "Channel")}</div><div class="v">${escapeHtml(transaction.method)}</div></div>
          <div class="meta-item"><div class="k">${escapeHtml(lang === "fr" ? "Source de paiement" : "Payment source")}</div><div class="v">${escapeHtml(transaction.paymentSource)}</div></div>
          <div class="meta-item"><div class="k">${escapeHtml(lang === "fr" ? "Créée le" : "Created at")}</div><div class="v">${escapeHtml(transaction.createdAt)}</div></div>
          <div class="meta-item"><div class="k">${escapeHtml(paymentStatusLabel)}</div><div class="v">${escapeHtml(paymentStatusValue)}</div></div>
          ${!collectFlow ? `<div class="meta-item"><div class="k">${escapeHtml(proofLabel)}</div><div class="v">${escapeHtml(proofValue)}</div></div>` : ""}
        </div>
      </div>

      <div class="footer">
        ${escapeHtml(lang === "fr"
          ? "Ce reçu est généré par le prototype MoriMada Exchange. Présente la référence de transaction en cas de suivi ou de support."
          : "This receipt is generated by the MoriMada Exchange prototype. Present the transaction reference for tracking or support.")}
      </div>
    </section>
  </div>
</body>
</html>`;
}

function downloadMiniReceipt(transaction, lang) {
  if (!transaction) return;
  const html = buildReceiptHtml(transaction, lang);
  const receiptWindow = window.open("", "_blank", "width=980,height=840");
  if (!receiptWindow) return;
  receiptWindow.document.open();
  receiptWindow.document.write(html);
  receiptWindow.document.close();
}

function buildGeneratedTransaction(transferForm, beneficiariesData, lang, corridorMap, adminSettings) {
  const current = corridorMap[transferForm.corridor];
  const collectFlow = isCollectFlow(transferForm.corridor);
  const selectedBeneficiary =
    transferForm.beneficiaryMode === "regular"
      ? beneficiariesData.find((item) => item.name === transferForm.beneficiary && matchesDestinationCountry(item, transferForm.corridor)) || beneficiariesData.find((item) => matchesDestinationCountry(item, transferForm.corridor)) || {
          name: transferForm.corridor === "madaToMaurice" ? "Mauritius beneficiary" : "Madagascar beneficiary",
          account: "Manual entry",
          channel: transferForm.method,
          ...getCountryFields(transferForm.corridor === "madaToMaurice" ? "Mauritius" : "Madagascar"),
        }
      : {
          name: transferForm.irregularBeneficiary.name || "One-off beneficiary",
          account: transferForm.irregularBeneficiary.account || "Manual entry",
          channel: transferForm.irregularBeneficiary.channel || transferForm.method,
          ...getCountryFields(transferForm.irregularBeneficiary.country || (collectFlow ? "Mauritius" : "Madagascar")),
        };
  const parsed = Number(transferForm.amount) || 0;
  const fee = Math.max((parsed * current.feePercent) / 100, current.minFee);
  const net = Math.max(parsed - fee, 0);
  const received = net * current.rate;
  const txId = `TXN-${Math.floor(10000 + Math.random() * 90000)}`;
  const now = new Date();
  const displayTime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const displayDate = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const mauricePaymentDestination = !collectFlow ? getMauricePaymentDestination(transferForm.paymentMethod, adminSettings) : null;
  const estimatedDeliveryMeta = getEstimatedDeliveryMeta(transferForm.corridor, transferForm.method, current.mode, lang);
  const paymentSource = collectFlow
    ? `Ariary collection via ${transferForm.collectionMethod || "mVola Admin"}`
    : transferForm.paymentMethod === "juice"
      ? `Juice to admin · ${mauricePaymentDestination?.account || "52567890"}`
      : transferForm.paymentMethod === "bank"
        ? `Bank to admin · ${mauricePaymentDestination?.account || "MCB 001234567890"}`
        : `Cash at admin desk · ${mauricePaymentDestination?.locationEn || "Port Louis, Mauritius"}`;
  const collectionDestination = collectFlow ? getCollectionDestination(transferForm.collectionMethod, adminSettings) : null;

  return {
    id: txId,
    corridor: transferForm.corridor,
    sender: collectFlow ? "Madagascar sender" : "Tsiky Rasamoelina",
    senderContact: collectFlow ? "+261 local sender" : "+230 5755 2244",
    beneficiary: selectedBeneficiary.name,
    beneficiaryContact: selectedBeneficiary.account || "Manual entry",
    amountSent: parsed,
    sendCurrency: current.sendCurrency,
    fee,
    netConverted: net,
    amountReceived: received,
    receiveCurrency: current.receiveCurrency,
    status: "pending",
    method: transferForm.beneficiaryMode === "regular" ? normalizePayoutChannel(selectedBeneficiary.channel || transferForm.method) : normalizePayoutChannel(transferForm.irregularBeneficiary.channel || transferForm.method),
    paymentSource,
    rateUsed: current.rate,
    pricingMode: current.mode || "normal",
    paymentMethod: transferForm.paymentMethod,
    paymentProofName: transferForm.paymentProofName || "",
    paymentProofPreview: transferForm.paymentProofPreview || "",
    paymentProofType: transferForm.paymentProofType || "",
    paymentProofSize: transferForm.paymentProofSize || 0,
    paymentNote: transferForm.paymentNote || "",
    proofSubmitted: !collectFlow && !!transferForm.paymentConfirmed,
    adminPaymentStatus: !collectFlow ? "pending_review" : "",
    recipientAccount: selectedBeneficiary.account,
    collectionOperator: collectionDestination?.operator || "",
    collectionChannel: collectionDestination?.channel || "",
    collectionAccount: collectionDestination?.account || "",
    collectionReference: collectFlow ? txId : "",
    collectionStatus: collectFlow ? "awaiting_payment" : "",
    payoutStatus: collectFlow ? "queued" : "",
    time: `Just now · ${displayTime}`,
    createdAt: `${displayDate} · ${displayTime}`,
    updatedAt: `${displayDate} · ${displayTime}`,
    timeline: collectFlow
      ? [
          { key: "completed", at: lang === "fr" ? "Demande créée" : "Request created", done: true },
          { key: "pending", at: lang === "fr" ? "En attente du paiement MGA" : "Awaiting MGA payment", done: false },
          { key: "compliance", at: lang === "fr" ? "Validation admin" : "Admin validation", done: false },
          { key: "payout", at: lang === "fr" ? "Payout MUR en attente" : "MUR payout pending", done: false },
        ]
      : [
          { key: "completed", at: displayTime, done: true },
          { key: "pending", at: transferForm.paymentConfirmed ? (lang === "fr" ? "Preuve envoyée" : "Proof sent") : displayTime, done: true },
          { key: "compliance", at: lang === "fr" ? "Vérification admin" : "Admin review", done: false },
          { key: "payout", at: lang === "fr" ? "Paiement bénéficiaire en attente" : "Recipient payout pending", done: false },
        ],
  };
}

function getCorridorLabel(item, lang) {
  return lang === "fr" ? item.labelFr : item.labelEn;
}

function statusLabel(status, lang) {
  const key = status === "completed" ? "completed" : status === "pending" ? "pending" : "review";
  return getText(lang, `common.${key}`);
}

function statusClasses(status) {
  if (status === "completed") return "bg-emerald-400/15 text-emerald-300 border-emerald-400/20";
  if (status === "pending") return "bg-amber-400/15 text-amber-300 border-amber-400/20";
  return "bg-blue-400/15 text-blue-300 border-blue-400/20";
}

function getPricingModeMeta(mode, lang) {
  if (mode === "lowStock") {
    return {
      label: lang === "fr" ? "Mode · Stock faible" : "Mode · Low stock",
      tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
    };
  }
  if (mode === "restock") {
    return {
      label: lang === "fr" ? "Mode · Restock cher" : "Mode · Expensive restock",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
    };
  }
  return {
    label: lang === "fr" ? "Mode · Normal" : "Mode · Normal",
    tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
  };
}

function useQuoteTimer() {
  const [quoteExpiresAt, setQuoteExpiresAt] = useState(() => Date.now() + 60000);
  const [quoteSecondsLeft, setQuoteSecondsLeft] = useState(60);

  useEffect(() => {
    const update = () => {
      const next = Math.max(0, Math.ceil((quoteExpiresAt - Date.now()) / 1000));
      setQuoteSecondsLeft(next);
    };

    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [quoteExpiresAt]);

  const refreshQuote = () => {
    setQuoteExpiresAt(Date.now() + 60000);
  };

  return { quoteSecondsLeft, refreshQuote };
}

function getQuoteTimerMeta(secondsLeft, lang) {
  if (secondsLeft <= 0) {
    return {
      label: lang === "fr" ? "Devis expiré" : "Quote expired",
      helper: lang === "fr" ? "Rafraîchis le taux pour continuer avec un devis valide." : "Refresh the rate to continue with a valid quote.",
      tone: "border-rose-400/20 bg-rose-400/15 text-rose-300",
      button: lang === "fr" ? "Rafraîchir le taux" : "Refresh rate",
    };
  }

  if (secondsLeft <= 15) {
    return {
      label: lang === "fr" ? `Devis valable ${secondsLeft}s` : `Quote valid for ${secondsLeft}s`,
      helper: lang === "fr" ? "Le devis arrive bientôt à expiration." : "The quote is about to expire.",
      tone: "border-amber-400/20 bg-amber-400/15 text-amber-300",
      button: lang === "fr" ? "Rafraîchir le taux" : "Refresh rate",
    };
  }

  return {
    label: lang === "fr" ? `Devis valable ${secondsLeft}s` : `Quote valid for ${secondsLeft}s`,
    helper: lang === "fr" ? "Le taux affiché reste valable pendant cette fenêtre." : "The displayed rate stays valid during this window.",
    tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-300",
    button: lang === "fr" ? "Rafraîchir le taux" : "Refresh rate",
  };
}

function getEstimatedDeliveryMeta(corridorKey, payoutChannel, pricingMode, lang, isLimited = false) {
  const normalizedChannel = normalizePayoutChannel(payoutChannel);
  const isBank = normalizedChannel.includes("Bank");
  const isCash = normalizedChannel.includes("Cash");
  const isWallet = !isBank && !isCash;

  let label = lang === "fr" ? "Délai estimé" : "Estimated delivery";
  let eta = lang === "fr" ? "5 à 15 min" : "5 to 15 min";
  let detail = lang === "fr" ? "Wallet / mobile money généralement plus rapide." : "Wallet / mobile money is usually faster.";
  let tone = "border-emerald-400/20 bg-emerald-400/10 text-emerald-100";

  if (corridorKey === "mauriceToMada") {
    if (isBank) {
      eta = lang === "fr" ? "30 à 90 min" : "30 to 90 min";
      detail = lang === "fr" ? "Le virement bancaire dépend des validations et de la banque." : "Bank deposit depends on checks and bank processing.";
      tone = "border-blue-400/20 bg-blue-400/10 text-blue-100";
    } else if (isCash) {
      eta = lang === "fr" ? "20 à 60 min" : "20 to 60 min";
      detail = lang === "fr" ? "Retrait cash selon disponibilité opérationnelle." : "Cash pickup depends on operational availability.";
      tone = "border-amber-400/20 bg-amber-400/10 text-amber-100";
    }
  }

  if (corridorKey === "madaToMaurice") {
    if (isWallet) {
      eta = lang === "fr" ? "10 à 25 min" : "10 to 25 min";
      detail = lang === "fr" ? "Après réception MGA et validation admin." : "After MGA receipt and admin validation.";
      tone = "border-emerald-400/20 bg-emerald-400/10 text-emerald-100";
    } else if (isBank) {
      eta = lang === "fr" ? "45 à 120 min" : "45 to 120 min";
      detail = lang === "fr" ? "Le virement MUR peut prendre plus de temps selon la banque." : "The MUR bank transfer can take longer depending on the bank.";
      tone = "border-blue-400/20 bg-blue-400/10 text-blue-100";
    } else if (isCash) {
      eta = lang === "fr" ? "20 à 60 min" : "20 to 60 min";
      detail = lang === "fr" ? "Retrait cash après validation admin." : "Cash pickup after admin validation.";
      tone = "border-amber-400/20 bg-amber-400/10 text-amber-100";
    }
  }

  if (pricingMode === "lowStock") {
    eta = lang === "fr"
      ? (isBank ? "60 à 150 min" : isCash ? "30 à 90 min" : "15 à 30 min")
      : (isBank ? "60 to 150 min" : isCash ? "30 to 90 min" : "15 to 30 min");
    detail = lang === "fr" ? "Le stock est plus serré, le traitement peut être un peu plus lent." : "Stock is tighter, so processing may be a bit slower.";
    tone = "border-amber-400/20 bg-amber-400/10 text-amber-100";
  }

  if (pricingMode === "restock") {
    eta = lang === "fr"
      ? (isBank ? "2 à 4 h" : isCash ? "45 à 120 min" : "30 à 60 min")
      : (isBank ? "2 to 4 h" : isCash ? "45 to 120 min" : "30 to 60 min");
    detail = lang === "fr" ? "Restock en cours ou stock coûteux : délai plus prudent." : "Restock in progress or expensive stock: more conservative timing.";
    tone = "border-rose-400/20 bg-rose-400/10 text-rose-100";
  }

  if (isLimited && pricingMode === "normal") {
    detail = lang === "fr" ? "Le canal reste disponible mais avec un stock plus limité." : "This channel is still available but with tighter stock.";
    tone = "border-amber-400/20 bg-amber-400/10 text-amber-100";
  }

  return { label, eta, detail, tone };
}

function getFastestChannel(corridorKey, channels) {
  const normalized = channels.map((item) => normalizePayoutChannel(item));
  if (corridorKey === "mauriceToMada") {
    if (normalized.includes("mVola")) return "mVola";
    if (normalized.includes("Orange Money")) return "Orange Money";
    if (normalized.includes("Airtel Money")) return "Airtel Money";
  }
  if (corridorKey === "madaToMaurice") {
    if (normalized.includes("Juice/Wallet")) return "Juice/Wallet";
    if (normalized.includes("Bank Transfer")) return "Bank Transfer";
  }
  return normalized[0] || "";
}

function getRecommendedChannel(visibleEntries) {
  if (!visibleEntries?.length) return "";
  const best = [...visibleEntries].sort((a, b) => Number(b.entry?.available || 0) - Number(a.entry?.available || 0))[0];
  return normalizePayoutChannel(best?.channel || "");
}

function getRoutingPriorityMeta(priority, lang) {
  if (priority === "fastest") {
    return {
      label: lang === "fr" ? "Priorité · Le plus rapide" : "Priority · Fastest",
      shortLabel: lang === "fr" ? "Le plus rapide" : "Fastest",
      tone: "border-blue-400/20 bg-blue-400/15 text-blue-200",
      helper: lang === "fr" ? "Le client privilégie le délai estimé le plus court." : "The customer prioritizes the shortest estimated delay.",
    };
  }

  return {
    label: lang === "fr" ? "Priorité · Recommandé" : "Priority · Recommended",
    shortLabel: lang === "fr" ? "Recommandé" : "Recommended",
    tone: "border-emerald-400/20 bg-emerald-400/15 text-emerald-200",
    helper: lang === "fr" ? "Le client privilégie le canal avec le stock le plus confortable." : "The customer prioritizes the channel with the healthiest balance.",
  };
}

function riskClasses(risk) {
  if (risk === "High") return "border-rose-400/20 bg-rose-400/15 text-rose-300";
  if (risk === "Medium") return "border-amber-400/20 bg-amber-400/15 text-amber-300";
  return "border-emerald-400/20 bg-emerald-400/15 text-emerald-300";
}

function getAdminAuditCategory(event) {
  const action = String(event?.action || "").toLowerCase();
  const channel = String(event?.channel || "").toLowerCase();
  const target = String(event?.target || "").toLowerCase();

  if (action.includes("liquidity") || target.includes("restore corridor preset") || target.includes("note:")) return "liquidity";
  if (action.includes("pricing") || action.includes("snapshot")) return "pricing";
  if (channel.includes("security") || action.includes("2fa") || action.includes("device") || action.includes("session") || action.includes("access denied") || action.includes("login")) return "security";
  return "operations";
}

function downloadTextFile(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function csvEscape(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

function parseAuditTimestamp(value) {
  const raw = String(value || "").trim();
  const parts = raw.split(" · ");
  if (parts.length !== 2) return Number.NaN;

  const datePart = parts[0];
  const timePart = parts[1];
  const dateBits = datePart.split(" ");
  const timeBits = timePart.split(":");
  if (dateBits.length !== 3 || timeBits.length !== 2) return Number.NaN;

  const day = Number(dateBits[0]);
  const monthName = dateBits[1];
  const year = Number(dateBits[2]);
  const hour = Number(timeBits[0]);
  const minute = Number(timeBits[1]);

  const monthIndexMap = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
  };

  const monthIndex = monthIndexMap[monthName];
  if (monthIndex === undefined) return Number.NaN;
  return new Date(year, monthIndex, day, hour, minute, 0, 0).getTime();
}

function exportAuditEventsAsCsv(events, lang, filterKey = "all", dateRange = "30d") {
  // Export filtered admin audit events as CSV.
  const header = [
    lang === "fr" ? "Catégorie" : "Category",
    lang === "fr" ? "Action" : "Action",
    lang === "fr" ? "Acteur" : "Actor",
    lang === "fr" ? "Rôle" : "Role",
    lang === "fr" ? "Cible" : "Target",
    lang === "fr" ? "Résultat" : "Result",
    lang === "fr" ? "Canal" : "Channel",
    lang === "fr" ? "Heure" : "Time",
  ];

  const rows = events.map((event) => [
    getAdminAuditCategory(event),
    event.action,
    event.actor,
    event.role,
    event.target,
    event.result,
    event.channel,
    event.time,
  ]);

  const csv = [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
  const stamp = new Date().toISOString().slice(0, 10);
  downloadTextFile(`audit-${filterKey}-${dateRange}-${stamp}.csv`, csv, "text/csv;charset=utf-8");
}

function exportAuditEventsAsTxt(events, lang, filterKey = "all", dateRange = "30d") {
  // Export filtered admin audit events as plain text.
  const title = lang === "fr" ? "Journal d’audit filtré" : "Filtered audit log";
  const lines = [
    `${title}`,
    `${lang === "fr" ? "Filtre" : "Filter"}: ${filterKey}`,
    `${lang === "fr" ? "Période" : "Range"}: ${dateRange}`,
    "",
    ...events.map((event, index) => [
      `${index + 1}. ${event.action}`,
      `${lang === "fr" ? "Catégorie" : "Category"}: ${getAdminAuditCategory(event)}`,
      `${lang === "fr" ? "Acteur" : "Actor"}: ${event.actor}`,
      `${lang === "fr" ? "Rôle" : "Role"}: ${event.role}`,
      `${lang === "fr" ? "Cible" : "Target"}: ${event.target}`,
      `${lang === "fr" ? "Résultat" : "Result"}: ${event.result}`,
      `${lang === "fr" ? "Canal" : "Channel"}: ${event.channel}`,
      `${lang === "fr" ? "Heure" : "Time"}: ${event.time}`,
      "",
    ].join("\n")),
  ].join("\n");

  const stamp = new Date().toISOString().slice(0, 10);
  downloadTextFile(`audit-${filterKey}-${dateRange}-${stamp}.txt`, lines, "text/plain;charset=utf-8");
}

function roleIcon(role) {
  if (role === "business") return Briefcase;
  if (role === "admin" || role === "compliance") return UserCog;
  return User;
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text ? <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{text}</p> : null}
    </div>
  );
}

function CurrentUserBadge({ currentUser, lang, onLogout, trustedDevice }) {
  if (!currentUser) return null;
  const Icon = roleIcon(currentUser.role);
  return (
    <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 lg:flex">
      <div className="rounded-xl bg-white/10 p-2">
        <Icon className="h-4 w-4 text-white" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{currentUser.name}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>{getText(lang, `profiles.${currentUser.role}`)} · {currentUser.kycLevel}</span>
          {trustedDevice ? (
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-2.5 py-1 text-[11px] text-emerald-300">
              {getText(lang, "common.trustedDevice")}
            </span>
          ) : null}
        </div>
      </div>
      <button onClick={onLogout} className="rounded-xl border border-white/10 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10">
        {getText(lang, "common.logout")}
      </button>
    </div>
  );
}

function TopNav({ setOpenAuth, setMobileMenu, currentScreen, navigateTo, lang, setLang, currentUser, onLogout, trustedDevice }) {
  const menuItems = [
    ["landing", getText(lang, "nav.landing")],
    ["dashboard", getText(lang, "nav.dashboard")],
    ["send", getText(lang, "nav.send")],
    ["history", getText(lang, "nav.history")],
    ["security", getText(lang, "nav.security")],
    ["admin", getText(lang, "nav.admin")],
  ].filter(([key]) => canAccessScreen(currentUser?.role, key));

  return (
    <header className="sticky top-0 z-30 mb-8 rounded-3xl border border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button className="rounded-2xl border border-white/10 p-2 text-slate-300 md:hidden" onClick={() => setMobileMenu(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-blue-500 shadow-lg shadow-blue-500/20">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">MoriMada Exchange</p>
            <p className="text-xs text-slate-400">{getText(lang, "brandTag")}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {menuItems.map(([key, label]) => (
            <button
              key={key}
              onClick={() => navigateTo(key)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                currentScreen === key ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 sm:flex"
          >
            <Languages className="h-4 w-4" />
            {lang === "fr" ? "FR / EN" : "EN / FR"}
          </button>
          <button className="hidden rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300 sm:block">
            <Bell className="h-5 w-5" />
          </button>
          <CurrentUserBadge currentUser={currentUser} lang={lang} onLogout={onLogout} trustedDevice={trustedDevice} />
          {!currentUser ? (
            <button
              onClick={() => setOpenAuth(true)}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              {getText(lang, "common.loginRegister")}
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}

function Sidebar({ currentScreen, navigateTo, lang, currentUser }) {
  const items = [
    { key: "dashboard", label: getText(lang, "nav.dashboard"), icon: LayoutDashboard },
    { key: "send", label: getText(lang, "send.title"), icon: Send },
    { key: "beneficiaries", label: getText(lang, "nav.beneficiaries"), icon: Users },
    { key: "history", label: getText(lang, "nav.history"), icon: History },
    { key: "security", label: getText(lang, "nav.security"), icon: ShieldCheck },
    { key: "kyc", label: getText(lang, "nav.kyc"), icon: FileCheck },
    { key: "admin", label: getText(lang, "nav.admin"), icon: ShieldAlert },
  ].filter((item) => canAccessScreen(currentUser?.role, item.key));

  const accountName = currentUser?.name || "Tsiky Rasamoelina";
  const accountRole = currentUser ? getText(lang, `profiles.${currentUser.role}`) : getText(lang, "common.level1");
  const country = currentUser ? (lang === "fr" ? currentUser.countryFr : currentUser.countryEn) : getText(lang, "sidebar.country");

  return (
    <aside className="rounded-[28px] border border-white/10 bg-white/5 p-4">
      <div className="mb-4 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-4">
        <p className="text-sm text-emerald-200">{getText(lang, "sidebar.account")}</p>
        <p className="mt-1 text-lg font-semibold">{accountName}</p>
        <p className="mt-1 text-sm text-slate-300">{accountRole} · {country}</p>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => navigateTo(item.key)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                currentScreen === item.key ? "bg-white text-slate-950" : "bg-transparent text-slate-300 hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function Landing({ setCurrentScreen, setOpenAuth, lang }) {
  const featureCards = [
    {
      icon: ArrowRightLeft,
      title: getText(lang, "landing.features.exchangeTitle"),
      text: getText(lang, "landing.features.exchangeText"),
    },
    {
      icon: Smartphone,
      title: getText(lang, "landing.features.walletTitle"),
      text: getText(lang, "landing.features.walletText"),
    },
    {
      icon: FileCheck,
      title: getText(lang, "landing.features.kycTitle"),
      text: getText(lang, "landing.features.kycText"),
    },
    {
      icon: ShieldCheck,
      title: getText(lang, "landing.features.trackingTitle"),
      text: getText(lang, "landing.features.trackingText"),
    },
  ];

  const stats = [
    [getText(lang, "landing.stats.corridors"), getText(lang, "landing.statsValues.corridors")],
    [getText(lang, "landing.stats.delivery"), getText(lang, "landing.statsValues.delivery")],
    [getText(lang, "landing.stats.kyc"), getText(lang, "landing.statsValues.kyc")],
    [getText(lang, "landing.stats.tracking"), getText(lang, "landing.statsValues.tracking")],
  ];

  return (
    <div className="space-y-20">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
            <BadgeCheck className="h-4 w-4" />
            {getText(lang, "landing.badge")}
          </div>

          <div className="space-y-4">
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {getText(lang, "landing.title")}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{getText(lang, "landing.text")}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-2 text-lg font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setCurrentScreen("send")}
              className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:translate-y-[-1px]"
            >
              {getText(lang, "landing.start")}
            </button>
            <button
              onClick={() => setOpenAuth(true)}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition hover:bg-white/10"
            >
              {getText(lang, "landing.create")}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-slate-950/50"
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">{getText(lang, "landing.journey")}</p>
              <h3 className="text-2xl font-semibold">{getText(lang, "landing.overview")}</h3>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <CircleDollarSign className="h-6 w-6 text-emerald-300" />
            </div>
          </div>

          <div className="space-y-3">
            {getText(lang, "landing.steps").map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-sm font-semibold text-slate-950">
                  {index + 1}
                </div>
                <p className="text-sm text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow={getText(lang, "landing.servicesEyebrow")}
          title={getText(lang, "landing.servicesTitle")}
          text={getText(lang, "landing.servicesText")}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-[26px] border border-white/10 bg-white/5 p-5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Icon className="h-5 w-5 text-emerald-300" />
                </div>
                <h4 className="text-lg font-semibold">{feature.title}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-300">{feature.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function LiveDashboardScreen({ setCurrentScreen, lang, setSelectedTransaction, currentUser, transactionsData }) {
  const recentTransactions = transactionsData.slice(0, 3);
  const uniqueBeneficiaries = new Set(transactionsData.map((item) => item.beneficiary)).size;
  const cards = [
    [getText(lang, "dashboard.walletBalance"), formatMoney(48250, "MUR", lang)],
    [getText(lang, "dashboard.monthlyTransactions"), String(transactionsData.length)],
    [getText(lang, "dashboard.beneficiaries"), String(uniqueBeneficiaries)],
    [getText(lang, "dashboard.account"), currentUser ? getText(lang, `profiles.${currentUser.role}`) : getText(lang, "profiles.personal")],
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <SectionTitle
            eyebrow={getText(lang, "dashboard.activityEyebrow")}
            title={getText(lang, "dashboard.recentTitle")}
            text={getText(lang, "dashboard.recentText")}
          />
          <div className="mt-6 space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-white">{tx.id}</p>
                    <span className={`rounded-full border px-2.5 py-1 text-xs ${statusClasses(tx.status)}`}>{statusLabel(tx.status, lang)}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{tx.beneficiary} · {getCorridorLabel(corridors[tx.corridor], lang)}</p>
                  <p className="mt-1 text-xs text-slate-500">{tx.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-semibold text-emerald-300">{formatMoney(tx.amountReceived, tx.receiveCurrency, lang)}</p>
                  <button
                    onClick={() => {
                      setSelectedTransaction(tx);
                      setCurrentScreen("details");
                    }}
                    className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/10"
                  >
                    {getText(lang, "common.viewDetails")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-400/10 to-blue-500/10 p-5">
            <p className="text-sm text-slate-400">{getText(lang, "dashboard.quickAction")}</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{getText(lang, "dashboard.sendMoney")}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{getText(lang, "dashboard.quickText")}</p>
            <button onClick={() => setCurrentScreen("send")} className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
              {getText(lang, "dashboard.start")}
            </button>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{getText(lang, "dashboard.kycStatus")}</p>
            <p className="mt-2 text-lg font-semibold text-white">{getText(lang, "dashboard.validated")}</p>
            <div className="mt-4 h-3 rounded-full bg-white/10">
              <div className="h-3 w-3/5 rounded-full bg-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SendMoneyScreen({ transferForm, setTransferForm, lang, setCurrentScreen, beneficiariesData, onSaveIrregularBeneficiary, liquidityPools, activeCorridors, adminSettings }) {
  const current = activeCorridors[transferForm.corridor];
  const collectFlow = isCollectFlow(transferForm.corridor);
  const allowedCountries = getAllowedCountriesForCorridor(transferForm.corridor);
  const eligibleBeneficiaries = beneficiariesData.filter((item) => matchesDestinationCountry(item, transferForm.corridor));
  const selectedRegularBeneficiary = eligibleBeneficiaries.find((item) => item.name === transferForm.beneficiary) || eligibleBeneficiaries[0] || null;
  const currentPayoutChannel = transferForm.beneficiaryMode === "regular"
    ? normalizePayoutChannel(selectedRegularBeneficiary?.channel || transferForm.method)
    : normalizePayoutChannel(transferForm.irregularBeneficiary.channel || transferForm.method);
  const payoutMeta = getPayoutIdentifierMeta(currentPayoutChannel, lang);
  const collectionDestination = collectFlow ? getCollectionDestination(transferForm.collectionMethod, adminSettings) : null;
  const mauricePaymentDestination = !collectFlow ? getMauricePaymentDestination(transferForm.paymentMethod, adminSettings) : null;

  const calc = useMemo(() => calculateTransferQuote(current, transferForm.amount), [transferForm.amount, current]);
  const liquidityEntry = getLiquidityEntry(liquidityPools, transferForm.corridor, currentPayoutChannel, current.receiveCurrency);
  const liquidityMeta = getLiquidityStatusMeta(lang, liquidityEntry.available, calc.received, current.warningThresholdPercent);
  const visibleLiquidityChannels = getVisibleLiquidityChannels(transferForm.corridor);
  const visibleLiquidityEntries = visibleLiquidityChannels.map((channel) => ({
    channel,
    entry: getLiquidityEntry(liquidityPools, transferForm.corridor, channel, current.receiveCurrency),
  }));
  const selectedIsBankLike = isBankLikeChannel(currentPayoutChannel);
  const hasEnoughLiquidity = calc.parsed > 0 && calc.received <= liquidityEntry.available && liquidityEntry.available > 0;

  const beneficiarySummary =
    transferForm.beneficiaryMode === "regular"
      ? selectedRegularBeneficiary
      : {
          name: transferForm.irregularBeneficiary.name || (lang === "fr" ? "Bénéficiaire irrégulier" : "One-off beneficiary"),
          account: transferForm.irregularBeneficiary.account || "—",
          channel: transferForm.irregularBeneficiary.channel || transferForm.method,
        };

  const irregularValidation = useMemo(() => {
    if (transferForm.beneficiaryMode !== "irregular") return {};

    const data = transferForm.irregularBeneficiary;
    const errors = {};

    if (!data.name?.trim()) {
      errors.name = lang === "fr" ? "Le nom du bénéficiaire est obligatoire." : "Recipient name is required.";
    }

    const accountError = validatePayoutIdentifier(data.channel || transferForm.method, data.account, lang);
    if (accountError) {
      errors.account = accountError;
    }

    return errors;
  }, [transferForm, lang]);

  const baseCanProceed = transferForm.beneficiaryMode === "regular"
    ? eligibleBeneficiaries.length > 0 && !!selectedRegularBeneficiary?.name
    : Object.keys(irregularValidation).length === 0;
  const canProceed = baseCanProceed && (selectedIsBankLike ? calc.parsed > 0 : hasEnoughLiquidity);

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <SectionTitle
          eyebrow={getText(lang, "send.eyebrow")}
          title={getText(lang, "send.title")}
          text={collectFlow ? (lang === "fr" ? "Complète seulement les informations nécessaires pour créer le transfert." : "Fill in only the information needed to create the transfer.") : getText(lang, "send.text")}
        />

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.transferDirection")}</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.values(activeCorridors).map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    const expectedCountry = getExpectedDestinationCountry(item.key);
                    const fallbackBeneficiary = beneficiariesData.find((beneficiary) => matchesDestinationCountry(beneficiary, item.key));
                    setTransferForm((prev) => ({
                      ...prev,
                      corridor: item.key,
                      method: item.methods[0],
                      collectionMethod: item.collectionMethods?.[0] || prev.collectionMethod,
                      beneficiary: fallbackBeneficiary?.name || prev.beneficiary,
                      irregularBeneficiary: {
                        ...prev.irregularBeneficiary,
                        channel: item.methods[0],
                        country: expectedCountry,
                        account: "",
                      },
                    }));
                  }}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    transferForm.corridor === item.key
                      ? "border-emerald-400/50 bg-emerald-400/10"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <p className="font-medium text-white">{getCorridorLabel(item, lang)}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    1 {item.sendCurrency} = {item.rate.toFixed(item.receiveCurrency === "MUR" ? 4 : 2)} {item.receiveCurrency}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.sentAmount")} ({current.sendCurrency})</label>
            <input
              type="number"
              value={transferForm.amount}
              onChange={(e) => setTransferForm((prev) => ({ ...prev, amount: e.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-emerald-400/60"
              placeholder={`${getText(lang, "send.placeholderAmount")} ${current.sendCurrency}`}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Type de bénéficiaire" : "Beneficiary type"}</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { key: "irregular", label: lang === "fr" ? "Irrégulier" : "One-off" },
                { key: "regular", label: lang === "fr" ? "Régulier" : "Regular" },
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => setTransferForm((prev) => ({ ...prev, beneficiaryMode: item.key }))}
                  className={`rounded-2xl border px-4 py-3 text-sm transition ${
                    transferForm.beneficiaryMode === item.key
                      ? "border-blue-400/50 bg-blue-400/10 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {transferForm.beneficiaryMode === "regular" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.beneficiary")}</label>
                {eligibleBeneficiaries.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-400">
                    {lang === "fr" ? "Aucun bénéficiaire disponible pour cette destination." : "No beneficiary available for this destination."}
                  </div>
                ) : (
                  <select
                    value={transferForm.beneficiary}
                    onChange={(e) => {
                      const selected = beneficiariesData.find((item) => item.name === e.target.value);
                      setTransferForm((prev) => ({
                        ...prev,
                        beneficiary: e.target.value,
                        method: selected?.channel || prev.method,
                      }));
                    }}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-emerald-400/60"
                  >
                    {eligibleBeneficiaries.map((beneficiary) => (
                      <option key={beneficiary.id || beneficiary.name} value={beneficiary.name}>
                        {beneficiary.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.receivingMethod")}</label>
                <div className="flex h-[50px] items-center rounded-2xl border border-white/10 bg-slate-900/60 px-4 text-sm text-slate-200">
                  {selectedRegularBeneficiary?.channel || transferForm.method}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[26px] border border-amber-400/20 bg-amber-400/10 p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Nom complet" : "Full name"}</label>
                  <input
                    type="text"
                    value={transferForm.irregularBeneficiary.name}
                    onChange={(e) => setTransferForm((prev) => ({ ...prev, irregularBeneficiary: { ...prev.irregularBeneficiary, name: e.target.value } }))}
                    className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${irregularValidation.name ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-amber-300/60"}`}
                    placeholder={lang === "fr" ? "Nom du bénéficiaire" : "Recipient name"}
                  />
                  {irregularValidation.name ? <p className="mt-1 text-xs text-rose-300">{irregularValidation.name}</p> : null}
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Pays" : "Country"}</label>
                  <select
                    value={transferForm.irregularBeneficiary.country}
                    onChange={(e) => setTransferForm((prev) => ({ ...prev, irregularBeneficiary: { ...prev.irregularBeneficiary, country: e.target.value } }))}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-amber-300/60"
                  >
                    {allowedCountries.map((country) => (
                      <option key={country} value={country}>
                        {formatCountryLabel(country, lang)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.receivingMethod")}</label>
                  <select
                    value={transferForm.irregularBeneficiary.channel}
                    onChange={(e) => setTransferForm((prev) => ({
                      ...prev,
                      irregularBeneficiary: { ...prev.irregularBeneficiary, channel: e.target.value, account: "" },
                      method: e.target.value,
                    }))}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-amber-300/60"
                  >
                    {current.methods.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm text-slate-300">{payoutMeta.label}</label>
                  <input
                    type="text"
                    value={transferForm.irregularBeneficiary.account}
                    onChange={(e) => setTransferForm((prev) => ({ ...prev, irregularBeneficiary: { ...prev.irregularBeneficiary, account: e.target.value } }))}
                    className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${irregularValidation.account ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-amber-300/60"}`}
                    placeholder={payoutMeta.placeholder}
                  />
                  {irregularValidation.account ? <p className="mt-1 text-xs text-rose-300">{irregularValidation.account}</p> : null}
                </div>
              </div>

              <button
                type="button"
                onClick={onSaveIrregularBeneficiary}
                disabled={!canProceed}
                className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${canProceed ? "bg-white text-slate-950" : "cursor-not-allowed bg-white/10 text-slate-500"}`}
              >
                {lang === "fr" ? "Sauvegarder comme bénéficiaire régulier" : "Save as regular beneficiary"}
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">{collectFlow ? (lang === "fr" ? "Mode de paiement au bénéficiaire final" : "Final payout method") : getText(lang, "send.receivingMethod")}</label>
              <select
                value={transferForm.method}
                onChange={(e) => setTransferForm((prev) => ({
                  ...prev,
                  method: e.target.value,
                  irregularBeneficiary: { ...prev.irregularBeneficiary, channel: e.target.value, account: prev.beneficiaryMode === "irregular" ? "" : prev.irregularBeneficiary.account },
                }))}
                className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-emerald-400/60"
              >
                {current.methods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">{getText(lang, "send.clientReference")}</label>
              <input
                type="text"
                value={transferForm.reference}
                onChange={(e) => setTransferForm((prev) => ({ ...prev, reference: e.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-emerald-400/60"
                placeholder={getText(lang, "send.placeholderReference")}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-300">{lang === "fr" ? "Soldes disponibles" : "Available balances"}</p>
                <p className="mt-1 text-xs text-slate-400">{lang === "fr" ? "Par mobile money uniquement." : "Mobile money only."}</p>
              </div>
              {!selectedIsBankLike ? (
                <span className={`rounded-full border px-3 py-1 text-xs ${liquidityMeta.tone}`}>{liquidityMeta.label}</span>
              ) : null}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleLiquidityEntries.map(({ channel, entry }) => {
                const active = normalizePayoutChannel(channel) === currentPayoutChannel;
                const channelMeta = getLiquidityStatusMeta(lang, entry.available, active ? calc.received : 0, current.warningThresholdPercent);
                return (
                  <div
                    key={channel}
                    className={`rounded-2xl border p-4 ${active ? "border-emerald-400/30 bg-emerald-400/10" : "border-white/10 bg-black/10"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-white">{channel}</p>
                      <span className={`rounded-full border px-2.5 py-1 text-[11px] ${channelMeta.tone}`}>{channelMeta.label}</span>
                    </div>
                    <p className="mt-3 text-lg font-semibold text-white">{formatMoney(entry.available, current.receiveCurrency, lang)}</p>
                    {active ? (
                      <p className="mt-2 text-xs text-emerald-200">{lang === "fr" ? "Canal sélectionné" : "Selected channel"}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {!selectedIsBankLike && !hasEnoughLiquidity && calc.parsed > 0 ? (
              <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">
                {lang === "fr"
                  ? "Solde disponible insuffisant pour ce montant. Réduis le montant ou choisis un autre mobile money."
                  : "Available balance is insufficient for this amount. Reduce the amount or choose another mobile money channel."}
              </div>
            ) : null}
          </div>

          {collectFlow ? (
            <div className="rounded-3xl border border-blue-400/20 bg-blue-400/10 p-4">
              <p className="mb-3 text-sm font-medium text-white">{lang === "fr" ? "Compte de collecte Ariary (admin)" : "Ariary collection account (admin)"}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(current.collectionMethods || []).map((item) => (
                  <button
                    key={item}
                    onClick={() => setTransferForm((prev) => ({ ...prev, collectionMethod: item }))}
                    className={`rounded-2xl border px-4 py-3 text-sm transition ${transferForm.collectionMethod === item ? "border-blue-400/50 bg-white text-slate-950" : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/30 p-4 text-sm text-slate-200">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-300">{lang === "fr" ? "Instructions de collecte" : "Collection instructions"}</p>
                  <AdminConfiguredBadge lang={lang} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <ReadonlyAdminField label={lang === "fr" ? "Canal" : "Channel"} value={collectionDestination?.channel} lang={lang} muted />
                  <ReadonlyAdminField label={lang === "fr" ? "Compte admin" : "Admin account"} value={collectionDestination?.account} copyValue={collectionDestination?.account} lang={lang} muted />
                  <ReadonlyAdminField label={lang === "fr" ? "Téléphone admin" : "Admin phone"} value={collectionDestination?.phone || collectionDestination?.whatsapp || "—"} copyValue={collectionDestination?.phone || collectionDestination?.whatsapp || ""} lang={lang} muted />
                  <ReadonlyAdminField label={lang === "fr" ? "Lieu" : "Location"} value={lang === "fr" ? collectionDestination?.locationFr : collectionDestination?.locationEn} lang={lang} muted />
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-4">
              <p className="mb-3 text-sm font-medium text-white">{getText(lang, "send.paymentMethod")}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  { key: "juice", label: lang === "fr" ? "Juice" : "Juice", icon: Wallet },
                  { key: "bank", label: lang === "fr" ? "Banque" : "Bank", icon: Landmark },
                  { key: "cash", label: lang === "fr" ? "Cash" : "Cash", icon: CircleDollarSign },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      onClick={() => setTransferForm((prev) => ({ ...prev, paymentMethod: item.key, paymentConfirmed: false, paymentProofName: "", paymentProofPreview: "", paymentProofType: "", paymentProofSize: 0, paymentNote: "" }))}
                      className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm transition ${
                        transferForm.paymentMethod === item.key
                          ? "border-blue-400/50 bg-blue-400/10 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-black/10 p-4 text-sm text-slate-200">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-300">{lang === "fr" ? "Coordonnées de paiement admin" : "Admin payment coordinates"}</p>
                  <AdminConfiguredBadge lang={lang} />
                </div>

                <div className="grid gap-3">
                  {transferForm.paymentMethod === "juice" ? (
                    <ReadonlyAdminField label={lang === "fr" ? "Numéro admin" : "Admin number"} value={mauricePaymentDestination?.account} copyValue={mauricePaymentDestination?.account} lang={lang} muted />
                  ) : null}
                  {transferForm.paymentMethod === "bank" ? (
                    <ReadonlyAdminField label={lang === "fr" ? "Compte admin" : "Admin account"} value={mauricePaymentDestination?.account} copyValue={mauricePaymentDestination?.account} lang={lang} muted />
                  ) : null}
                  {transferForm.paymentMethod === "cash" ? (
                    <>
                      <ReadonlyAdminField label={lang === "fr" ? "Localisation admin" : "Admin location"} value={lang === "fr" ? mauricePaymentDestination?.locationFr : mauricePaymentDestination?.locationEn} lang={lang} muted />
                      <ReadonlyAdminField label={lang === "fr" ? "Heures disponibles" : "Available hours"} value={lang === "fr" ? mauricePaymentDestination?.hoursFr : mauricePaymentDestination?.hoursEn} lang={lang} muted />
                      <ReadonlyAdminField label={lang === "fr" ? "Téléphone admin" : "Admin phone"} value={mauricePaymentDestination?.phone} copyValue={mauricePaymentDestination?.phone} lang={lang} muted />
                    </>
                  ) : null}
                </div>
                <PaymentInstructionNote paymentMethod={transferForm.paymentMethod} paymentDestination={mauricePaymentDestination} lang={lang} />
              </div>
            </div>
          )}

          <button
            onClick={() => setCurrentScreen("checkout")}
            disabled={!canProceed}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 font-semibold transition ${canProceed ? "bg-white text-slate-950 hover:scale-[1.01]" : "cursor-not-allowed bg-white/10 text-slate-500"}`}
          >
            {getText(lang, "send.verify")}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-400/10 to-blue-500/10 p-5">
          <p className="text-sm text-slate-300">{getText(lang, "send.summary")}</p>
          <div className="mt-4 space-y-3 text-sm text-slate-200">
            <div className="flex items-center justify-between"><span>{getText(lang, "send.beneficiary")}</span><span className="font-medium">{beneficiarySummary?.name || "—"}</span></div>
            <div className="flex items-center justify-between"><span>{getText(lang, "send.receivingMethod")}</span><span className="font-medium">{currentPayoutChannel}</span></div>
            <div className="flex items-center justify-between"><span>{getText(lang, "send.enteredAmount")}</span><span className="font-medium">{formatMoney(calc.parsed, current.sendCurrency, lang)}</span></div>
            <div>
              <div className="flex items-center justify-between"><span>{lang === "fr" ? `Frais ${current.feePercent}%` : `Fee ${current.feePercent}%`}</span><span className="font-medium">{formatMoney(calc.fee, current.sendCurrency, lang)}</span></div>
              <p className="mt-1 text-xs text-slate-400">Minimum fee: {formatMoney(current.minFee, current.sendCurrency, lang)}</p>
            </div>
            <div className="flex items-center justify-between"><span>{getText(lang, "common.rate")}</span><span className="font-medium">1 {current.sendCurrency} = {current.rate.toFixed(current.receiveCurrency === "MUR" ? 4 : 2)} {current.receiveCurrency}</span></div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3"><span>{collectFlow ? (lang === "fr" ? "Bénéficiaire final reçoit" : "Final beneficiary receives") : getText(lang, "common.beneficiaryReceives")}</span><span className="text-lg font-semibold text-emerald-300">{formatMoney(calc.received, current.receiveCurrency, lang)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutScreen({ transferForm, setTransferForm, lang, setCurrentScreen, onConfirmPayment, beneficiariesData, activeCorridors, adminSettings, onPaymentProofSelect, onRemovePaymentProof }) {
  const current = activeCorridors[transferForm.corridor];
  const pricingModeMeta = getPricingModeMeta(current.mode, lang);
  const { quoteSecondsLeft, refreshQuote } = useQuoteTimer();
  const quoteTimerMeta = getQuoteTimerMeta(quoteSecondsLeft, lang);
  const routingPriorityMeta = getRoutingPriorityMeta(transferForm.routingPriority, lang);
  const collectFlow = isCollectFlow(transferForm.corridor);
  const selectedBeneficiary =
    transferForm.beneficiaryMode === "regular"
      ? beneficiariesData.find((item) => item.name === transferForm.beneficiary) || beneficiariesData[0]
      : {
          name: transferForm.irregularBeneficiary.name || "One-off beneficiary",
          account: transferForm.irregularBeneficiary.account || transferForm.irregularBeneficiary.phone || "Manual entry",
          channel: transferForm.irregularBeneficiary.channel || transferForm.method,
        };
  const collectionDestination = collectFlow ? getCollectionDestination(transferForm.collectionMethod, adminSettings) : null;

  const calc = useMemo(() => {
    const parsed = Number(transferForm.amount) || 0;
    const fee = Math.max((parsed * current.feePercent) / 100, current.minFee);
    const net = Math.max(parsed - fee, 0);
    const received = net * current.rate;
    return { parsed, fee, net, received };
  }, [transferForm, current]);

  const mauricePaymentDestination = !collectFlow ? getMauricePaymentDestination(transferForm.paymentMethod, adminSettings) : null;
  const paymentSourceLabel = collectFlow
    ? `${collectionDestination?.channel} · ${maskAccount(collectionDestination?.account || "")}`
    : transferForm.paymentMethod === "juice"
      ? `${lang === "fr" ? "Numéro admin" : "Admin number"} · ${mauricePaymentDestination?.account || "52567890"}`
      : transferForm.paymentMethod === "bank"
        ? `${lang === "fr" ? "Compte admin" : "Admin account"} · ${mauricePaymentDestination?.account || "MCB 001234567890"}`
        : `${lang === "fr" ? "Localisation admin" : "Admin location"} · ${lang === "fr" ? mauricePaymentDestination?.locationFr : mauricePaymentDestination?.locationEn}`;
  const estimatedDeliveryMeta = getEstimatedDeliveryMeta(transferForm.corridor, transferForm.method, current.mode, lang);

  const checkoutCanConfirm = collectFlow || (transferForm.paymentConfirmed && !!transferForm.paymentProofName);

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <SectionTitle
            eyebrow={getText(lang, "checkout.eyebrow")}
            title={getText(lang, "checkout.title")}
            text={collectFlow ? (lang === "fr" ? "Étape 1 : dépôt Ariary vers l'admin. Étape 2 : payout séparé en roupies au bénéficiaire final à Maurice." : "Step 1: deposit ariary to the admin account. Step 2: separate payout in Mauritian rupees to the final beneficiary.") : getText(lang, "checkout.text")}
          />

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-400">{getText(lang, "checkout.transferReview")}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs ${pricingModeMeta.tone}`}>{pricingModeMeta.label}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs ${routingPriorityMeta.tone}`}>{routingPriorityMeta.shortLabel}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs ${quoteTimerMeta.tone}`}>{quoteTimerMeta.label}</span>
                  <button
                    type="button"
                    onClick={refreshQuote}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-100 hover:bg-white/10"
                  >
                    {quoteTimerMeta.button}
                  </button>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-200">
                <div className={`rounded-2xl border px-3 py-2 text-xs ${routingPriorityMeta.tone}`}>
                  <p className="font-medium text-white">{lang === "fr" ? "Priorité actuelle" : "Current priority"}: {routingPriorityMeta.shortLabel}</p>
                </div>
                <div className="flex items-center justify-between"><span>{getText(lang, "common.corridor")}</span><span>{getCorridorLabel(current, lang)}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.amountToPay")}</span><span>{formatMoney(calc.parsed, current.sendCurrency, lang)}</span></div>
                <div>
                  <div className="flex items-center justify-between"><span>{getText(lang, "checkout.processingFee")} {transferForm.corridor === "mauriceToMada" ? "(2%)" : ""}</span><span>{formatMoney(calc.fee, current.sendCurrency, lang)}</span></div>
                  {transferForm.corridor === "mauriceToMada" ? (
                    <p className="mt-1 text-xs text-slate-400">Minimum fee: 120 MUR</p>
                  ) : null}
                </div>
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.rateUsed")}</span><span>1 {current.sendCurrency} = {current.rate.toFixed(current.receiveCurrency === "MUR" ? 4 : 2)} {current.receiveCurrency}</span></div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3"><span>{collectFlow ? (lang === "fr" ? "Bénéficiaire final reçoit" : "Final beneficiary receives") : getText(lang, "checkout.recipientGets")}</span><span className="font-semibold text-emerald-300">{formatMoney(calc.received, current.receiveCurrency, lang)}</span></div>
              </div>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
              <p className="text-sm text-slate-400">{collectFlow ? (lang === "fr" ? "Bénéficiaire final à Maurice" : "Final beneficiary in Mauritius") : getText(lang, "checkout.recipientSection")}</p>
              <div className="mt-4 space-y-3 text-sm text-slate-200">
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.recipientName")}</span><span>{selectedBeneficiary.name}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.recipientChannel")}</span><span>{transferForm.method}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.recipientAccount")}</span><span>{maskAccount(selectedBeneficiary.account)}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "checkout.transferReason")}</span><span>{transferForm.reference || "—"}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="text-sm text-slate-400">{collectFlow ? (lang === "fr" ? "Instructions de dépôt Ariary" : "Ariary deposit instructions") : getText(lang, "checkout.paymentSection")}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-400/20 bg-blue-400/10 px-4 py-3 text-sm text-blue-100">
                  <span>{lang === "fr" ? "Les coordonnées admin affichées ci-dessous sont en lecture seule côté client." : "The admin coordinates shown below are read-only on the customer side."}</span>
                  <AdminConfiguredBadge lang={lang} />
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">{collectFlow ? (lang === "fr" ? "Envoyer les Ariary via" : "Send ariary via") : getText(lang, "checkout.paymentMethod")}</p>
                  <p className="mt-2 font-semibold text-white">{collectFlow ? collectionDestination?.channel : (transferForm.paymentMethod === "juice" ? "Juice" : transferForm.paymentMethod === "bank" ? (lang === "fr" ? "Banque" : "Bank") : "Cash")}</p>
                </div>
                <ReadonlyAdminField label={collectFlow ? (lang === "fr" ? "Compte de collecte admin" : "Admin collection account") : getText(lang, "checkout.sourceAccount")} value={paymentSourceLabel} copyValue={!collectFlow && (transferForm.paymentMethod === "juice" || transferForm.paymentMethod === "bank") ? (mauricePaymentDestination?.account || "") : ""} lang={lang} />
                {!collectFlow && transferForm.paymentMethod === "cash" ? (
                  <>
                    <ReadonlyAdminField label={lang === "fr" ? "Localisation admin" : "Admin location"} value={lang === "fr" ? mauricePaymentDestination?.locationFr : mauricePaymentDestination?.locationEn} lang={lang} />
                    <ReadonlyAdminField label={lang === "fr" ? "Heures disponibles" : "Available hours"} value={lang === "fr" ? mauricePaymentDestination?.hoursFr : mauricePaymentDestination?.hoursEn} lang={lang} />
                    <ReadonlyAdminField label={lang === "fr" ? "Téléphone admin" : "Admin phone"} value={mauricePaymentDestination?.phone} copyValue={mauricePaymentDestination?.phone} lang={lang} />
                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                      <p className="text-sm text-slate-400">{lang === "fr" ? "Actions rapides" : "Quick actions"}</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        <a
                          href={mauricePaymentDestination?.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 hover:bg-white/10"
                        >
                          <Globe className="h-4 w-4" />
                          {lang === "fr" ? "Voir sur la carte" : "View on map"}
                        </a>
                        <a
                          href={`tel:${mauricePaymentDestination?.phone || ""}`}
                          className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100 hover:bg-emerald-400/15"
                        >
                          <Phone className="h-4 w-4" />
                          {lang === "fr" ? "Appeler l’admin" : "Call admin"}
                        </a>
                      </div>
                    </div>
                  </>
                ) : null}
                {!collectFlow ? <div className="md:col-span-2"><PaymentInstructionNote paymentMethod={transferForm.paymentMethod} paymentDestination={mauricePaymentDestination} lang={lang} /></div> : null}
                {!collectFlow ? (
                  <div className="md:col-span-2 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">{lang === "fr" ? "Preuve de paiement" : "Payment proof"}</p>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <label className="rounded-2xl border border-dashed border-white/10 bg-black/10 p-4 text-sm text-slate-300">
                        <span className="block text-slate-400">{lang === "fr" ? "Ajouter ou remplacer une capture / reçu" : "Add or replace a screenshot / receipt"}</span>
                        <input
                          type="file"
                          className="mt-3 block w-full text-xs text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-950"
                          onChange={(e) => onPaymentProofSelect(e.target.files?.[0] || null)}
                        />
                        <p className="mt-3 text-xs text-slate-400">
                          {lang === "fr" ? "Formats usuels : image ou PDF. Le client peut remplacer le fichier avant confirmation." : "Common formats: image or PDF. The customer can replace the file before confirmation."}
                        </p>
                      </label>
                      <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                        <label className="block text-sm text-slate-400">{lang === "fr" ? "Note ou référence de paiement" : "Payment note or reference"}</label>
                        <textarea
                          value={transferForm.paymentNote}
                          onChange={(e) => setTransferForm((prev) => ({ ...prev, paymentNote: e.target.value }))}
                          placeholder={lang === "fr" ? "Ex: Ref Juice, nom du payeur, heure du dépôt..." : "E.g. Juice ref, payer name, deposit time..."}
                          className="mt-3 min-h-[110px] w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none focus:border-emerald-400/60"
                        />
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/10 p-4">
                      {transferForm.paymentProofName ? (
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="font-semibold text-white">{transferForm.paymentProofName}</p>
                              <p className="mt-1 text-xs text-slate-400">{transferForm.paymentProofType || (lang === "fr" ? "Type inconnu" : "Unknown type")}{transferForm.paymentProofSize ? ` · ${(transferForm.paymentProofSize / 1024).toFixed(0)} KB` : ""}</p>
                            </div>
                            <button onClick={onRemovePaymentProof} className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs text-rose-200 hover:bg-rose-400/15">
                              {lang === "fr" ? "Supprimer" : "Delete"}
                            </button>
                          </div>

                          {transferForm.paymentProofPreview ? (
                            transferForm.paymentProofType?.startsWith("image/") ? (
                              <img src={transferForm.paymentProofPreview} alt="payment-proof" className="max-h-[240px] w-full rounded-2xl border border-white/10 object-cover" />
                            ) : (
                              <a href={transferForm.paymentProofPreview} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 px-4 py-6 text-sm text-blue-100 hover:bg-blue-400/15">
                                {lang === "fr" ? "Ouvrir le fichier joint" : "Open attached file"}
                              </a>
                            )
                          ) : null}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-400">{lang === "fr" ? "Aucun fichier ajouté pour l’instant." : "No file added yet."}</p>
                      )}
                    </div>

                    <label className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                      <input
                        type="checkbox"
                        checked={transferForm.paymentConfirmed}
                        onChange={() => setTransferForm((prev) => ({ ...prev, paymentConfirmed: !prev.paymentConfirmed }))}
                        className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-900"
                      />
                      <span>{lang === "fr" ? "Je confirme avoir envoyé ou déposé le paiement vers l’admin selon les instructions affichées ci-dessus." : "I confirm that I have sent or deposited the payment to the admin according to the instructions shown above."}</span>
                    </label>
                  </div>
                ) : null}
                {collectFlow ? (
                  <>
                    <ReadonlyAdminField label={lang === "fr" ? "Titulaire / opérateur" : "Account holder / operator"} value={collectionDestination?.operator} lang={lang} />
                    <ReadonlyAdminField label={lang === "fr" ? "Référence à indiquer" : "Reference to include"} value="AUTO GENERATED AT CONFIRMATION" lang={lang} />
                  </>
                ) : null}
              </div>
            </div>

            <div className="rounded-[26px] border border-emerald-400/20 bg-emerald-400/10 p-5">
              <p className="text-sm text-emerald-100">{collectFlow ? (lang === "fr" ? "Logique de traitement" : "Processing logic") : getText(lang, "checkout.complianceSection")}</p>
              <p className="mt-3 text-sm leading-6 text-emerald-50">{collectFlow ? (lang === "fr" ? "Après réception et validation des ariary par l'admin, le système prépare le payout en Maurice pour le bénéficiaire final." : "Once the admin receives and validates the ariary, the system prepares the Mauritius payout for the final beneficiary.") : getText(lang, "checkout.complianceText")}</p>
              <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-black/10 p-3 text-sm text-emerald-50">
                ✓ {collectFlow ? (lang === "fr" ? "Le client paie d'abord l'admin en MGA, puis le payout MUR est traité séparément." : "The sender pays the admin in MGA first, then the MUR payout is processed separately.") : getText(lang, "checkout.terms")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 p-5">
          <p className="text-sm text-slate-300">{getText(lang, "send.summary")}</p>
          <div className="mt-4 space-y-3 text-sm text-slate-200">
            <div className="flex items-center justify-between"><span>{getText(lang, "checkout.amountToPay")}</span><span>{formatMoney(calc.parsed, current.sendCurrency, lang)}</span></div>
            <div className="flex items-center justify-between"><span>{getText(lang, "checkout.processingFee")} {transferForm.corridor === "mauriceToMada" ? "(2%)" : ""}</span><span>{formatMoney(calc.fee, current.sendCurrency, lang)}</span></div>
            <div className={`rounded-2xl border px-3 py-2 text-xs ${estimatedDeliveryMeta.tone}`}>
              <p className="font-medium text-white">{estimatedDeliveryMeta.label}: {estimatedDeliveryMeta.eta}</p>
              <p className="mt-1 text-slate-200">{estimatedDeliveryMeta.detail}</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3"><span>{collectFlow ? (lang === "fr" ? "Payout final en Maurice" : "Final Mauritius payout") : getText(lang, "checkout.recipientGets")}</span><span className="text-lg font-semibold text-emerald-300">{formatMoney(calc.received, current.receiveCurrency, lang)}</span></div>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-400">{getText(lang, "checkout.secureNotice")}</p>
          <div className={`mt-3 rounded-2xl border px-3 py-2 text-xs ${quoteTimerMeta.tone}`}>
            {quoteTimerMeta.helper}
          </div>
          <div className="mt-5 space-y-3">
            <button onClick={() => setCurrentScreen("send")} className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
              {getText(lang, "checkout.editTransfer")}
            </button>
            <button onClick={onConfirmPayment} disabled={!checkoutCanConfirm || quoteSecondsLeft <= 0} className={`flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${checkoutCanConfirm && quoteSecondsLeft > 0 ? "bg-white text-slate-950" : "cursor-not-allowed bg-white/10 text-slate-500"}`}>
              <CreditCard className="h-4 w-4" />
              {collectFlow ? (lang === "fr" ? "Créer la demande et afficher les instructions" : "Create request and show instructions") : getText(lang, "checkout.confirmPayment")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessScreen({ transaction, lang, setCurrentScreen, setSelectedTransaction }) {
  if (!transaction) {
    return (
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <SectionTitle eyebrow={getText(lang, "success.eyebrow")} title={getText(lang, "success.title")} text={getText(lang, "success.text")} />
        <button onClick={() => setCurrentScreen("dashboard")} className="mt-6 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
          {getText(lang, "success.goDashboard")}
        </button>
      </div>
    );
  }

  const collectFlow = isCollectFlow(transaction.corridor);
  const progressBadges = getPaymentProgressBadges(transaction, lang);
  const nextStep = getCustomerNextStep(transaction, lang);
  const successTimeline = [
    { label: getText(lang, "success.stepInitiated"), at: transaction.timeline?.[0]?.at || "--", done: true },
    { label: getText(lang, "success.stepValidated"), at: transaction.timeline?.[1]?.at || "--", done: true },
    { label: getText(lang, "success.stepCompliance"), at: transaction.timeline?.[2]?.at || "--", done: transaction.timeline?.[2]?.done || false },
    { label: getText(lang, "success.stepPayout"), at: transaction.timeline?.[3]?.at || "--", done: !!transaction.timeline?.[3]?.done },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <SectionTitle eyebrow={getText(lang, "success.eyebrow")} title={getText(lang, "success.title")} text={getText(lang, "success.text")} />

            <div className="mt-5 flex flex-wrap gap-2">
              {progressBadges.map((badge) => (
                <span key={badge.key} className={`rounded-full border px-3 py-1.5 text-xs ${badge.tone}`}>
                  {badge.label}
                </span>
              ))}
            </div>

            <div className={`mt-5 rounded-2xl border p-4 text-sm ${nextStep.tone}`}>
              <p className="font-semibold text-white">{nextStep.title}</p>
              <p className="mt-2 leading-6">{nextStep.text}</p>
              <p className="mt-2 text-xs text-slate-200">{nextStep.eta}</p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                [getText(lang, "success.generatedRef"), transaction.id],
                [getText(lang, "success.amountPaid"), formatMoney(transaction.amountSent, transaction.sendCurrency, lang)],
                [getText(lang, "success.recipientGets"), formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang)],
                [getText(lang, "success.statusNow"), statusLabel(transaction.status, lang)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">{getText(lang, "success.tracking")}</p>
            <div className="mt-5 space-y-3">
              {successTimeline.map((step) => (
                <div key={step.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${step.done ? "bg-emerald-400/15" : "bg-white/10"}`}>
                      {step.done ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : <Clock3 className="h-5 w-5 text-slate-400" />}
                    </div>
                    <p className="font-medium text-white">{step.label}</p>
                  </div>
                  <span className="text-sm text-slate-400">{step.at}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-400/10 to-blue-500/10 p-5">
            <p className="text-sm text-slate-400">{getText(lang, "success.receipt")}</p>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="flex items-center justify-between"><span>{getText(lang, "success.recipient")}</span><span>{transaction.beneficiary}</span></div>
              <div className="flex items-center justify-between"><span>{getText(lang, "success.channel")}</span><span>{transaction.method}</span></div>
              <div className="flex items-center justify-between"><span>{getText(lang, "success.paymentSource")}</span><span>{transaction.paymentSource}</span></div>
              <div className="flex items-center justify-between"><span>{getText(lang, "success.createdAt")}</span><span>{transaction.createdAt}</span></div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <button onClick={() => downloadMiniReceipt(transaction, lang)} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
                {getText(lang, "success.downloadReceipt")}
              </button>
              <button
                onClick={() => {
                  setSelectedTransaction(transaction);
                  setCurrentScreen("details");
                }}
                className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10"
              >
                {getText(lang, "success.viewDetails")}
              </button>
              <button onClick={() => setCurrentScreen("send")} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                {getText(lang, "success.newTransfer")}
              </button>
              <button onClick={() => setCurrentScreen("dashboard")} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                {getText(lang, "success.goDashboard")}
              </button>
            </div>
          </div>

          {collectFlow ? (
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{lang === "fr" ? "Flux de collecte" : "Collection flow"}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {lang === "fr"
                  ? "Le dépôt Ariary doit être validé par l’admin avant le payout final en roupies à Maurice."
                  : "The ariary deposit must be validated by the admin before the final rupee payout in Mauritius."}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function BeneficiariesScreen({
  lang,
  beneficiariesData,
  beneficiaryForm,
  beneficiaryFormErrors,
  setBeneficiaryForm,
  onAddBeneficiary,
  onDeleteBeneficiary,
  onToggleFavoriteBeneficiary,
  onSaveBeneficiaryEdit,
}) {
  const payoutMeta = getPayoutIdentifierMeta(beneficiaryForm.channel, lang);
  const [editingId, setEditingId] = useState("");
  const [editingForm, setEditingForm] = useState({ name: "", country: "Madagascar", channel: "Orange Money", account: "" });
  const [editingErrors, setEditingErrors] = useState({});
  const editPayoutMeta = getPayoutIdentifierMeta(editingForm.channel || "Orange Money", lang);
  const sortedBeneficiaries = [...beneficiariesData].sort((a, b) => Number(!!b.favorite) - Number(!!a.favorite));

  const startEdit = (beneficiary) => {
    setEditingId(beneficiary.id || "");
    setEditingForm({
      name: beneficiary.name || "",
      country: beneficiary.countryEn || "Madagascar",
      channel: beneficiary.channel || "Orange Money",
      account: beneficiary.account || "",
    });
    setEditingErrors({});
  };

  const handleSaveEdit = () => {
    const nextErrors = {};
    if (!editingForm.name.trim()) {
      nextErrors.name = lang === "fr" ? "Le nom est obligatoire." : "Name is required.";
    }
    const accountError = validatePayoutIdentifier(editingForm.channel, editingForm.account, lang);
    if (accountError) {
      nextErrors.account = accountError;
    }
    if (Object.keys(nextErrors).length > 0) {
      setEditingErrors(nextErrors);
      return;
    }
    onSaveBeneficiaryEdit(editingId, {
      name: editingForm.name.trim(),
      country: editingForm.country,
      channel: editingForm.channel,
      account: editingForm.account,
    });
    setEditingId("");
    setEditingErrors({});
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SectionTitle
            eyebrow={getText(lang, "beneficiaries.eyebrow")}
            title={getText(lang, "beneficiaries.title")}
            text={getText(lang, "beneficiaries.text")}
          />
          <button className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">{getText(lang, "beneficiaries.add")}</button>
        </div>

        <div className="mt-6 rounded-[26px] border border-emerald-400/20 bg-emerald-400/10 p-5">
          <p className="text-sm font-medium text-emerald-100">{lang === "fr" ? "Nouveau bénéficiaire régulier" : "New regular beneficiary"}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Nom complet" : "Full name"}</label>
              <input
                type="text"
                value={beneficiaryForm.name}
                onChange={(e) => setBeneficiaryForm((prev) => ({ ...prev, name: e.target.value }))}
                className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${beneficiaryFormErrors.name ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-emerald-400/60"}`}
                placeholder={lang === "fr" ? "Nom du bénéficiaire" : "Recipient name"}
              />
              {beneficiaryFormErrors.name ? <p className="mt-1 text-xs text-rose-300">{beneficiaryFormErrors.name}</p> : null}
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Pays" : "Country"}</label>
              <select
                value={beneficiaryForm.country}
                onChange={(e) => setBeneficiaryForm((prev) => ({ ...prev, country: e.target.value }))}
                className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${beneficiaryFormErrors.country ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-emerald-400/60"}`}
              >
                {beneficiaryCountryOptions.map((country) => (
                  <option key={country} value={country}>
                    {formatCountryLabel(country, lang)}
                  </option>
                ))}
              </select>
              {beneficiaryFormErrors.country ? <p className="mt-1 text-xs text-rose-300">{beneficiaryFormErrors.country}</p> : null}
              <p className="mt-2 text-xs text-slate-400">{lang === "fr" ? "Choisis un pays prédéfini pour garder la base bénéficiaires propre." : "Choose a predefined country to keep the beneficiary list clean."}</p>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Wallet / banque / mode" : "Wallet / bank / channel"}</label>
              <select
                value={beneficiaryForm.channel}
                onChange={(e) => setBeneficiaryForm((prev) => ({ ...prev, channel: e.target.value, account: "" }))}
                className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${beneficiaryFormErrors.channel ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-emerald-400/60"}`}
              >
                {beneficiaryChannelOptions.map((channel) => (
                  <option key={channel} value={channel}>
                    {channel}
                  </option>
                ))}
              </select>
              {beneficiaryFormErrors.channel ? <p className="mt-1 text-xs text-rose-300">{beneficiaryFormErrors.channel}</p> : null}
              <p className="mt-2 text-xs text-slate-400">{lang === "fr" ? "Choisis un canal prédéfini pour garder une saisie propre et cohérente." : "Choose a predefined channel to keep the entry clean and consistent."}</p>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-300">{payoutMeta.label}</label>
              <input
                type="text"
                value={beneficiaryForm.account}
                onChange={(e) => setBeneficiaryForm((prev) => ({ ...prev, account: e.target.value }))}
                className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${beneficiaryFormErrors.account ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-emerald-400/60"}`}
                placeholder={payoutMeta.placeholder}
              />
              {beneficiaryFormErrors.account ? <p className="mt-1 text-xs text-rose-300">{beneficiaryFormErrors.account}</p> : null}
              <p className="mt-2 text-xs text-slate-400">{payoutMeta.helper}</p>
              <p className="mt-1 text-xs text-blue-200">{payoutMeta.example}</p>
              <PayoutInfoBubble lang={lang} />
            </div>
          </div>
          <button
            onClick={onAddBeneficiary}
            className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950"
          >
            {lang === "fr" ? "Enregistrer comme bénéficiaire régulier" : "Save as regular beneficiary"}
          </button>
        </div>

        {editingId ? (
          <div className="mt-6 rounded-[26px] border border-blue-400/20 bg-blue-400/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">{lang === "fr" ? "Modifier le bénéficiaire" : "Edit beneficiary"}</p>
              <button onClick={() => setEditingId("")} className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/10">
                {lang === "fr" ? "Annuler" : "Cancel"}
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Nom complet" : "Full name"}</label>
                <input
                  type="text"
                  value={editingForm.name}
                  onChange={(e) => setEditingForm((prev) => ({ ...prev, name: e.target.value }))}
                  className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${editingErrors.name ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-blue-400/60"}`}
                />
                {editingErrors.name ? <p className="mt-1 text-xs text-rose-300">{editingErrors.name}</p> : null}
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Pays" : "Country"}</label>
                <select
                  value={editingForm.country}
                  onChange={(e) => setEditingForm((prev) => ({ ...prev, country: e.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-blue-400/60"
                >
                  {beneficiaryCountryOptions.map((country) => (
                    <option key={country} value={country}>{formatCountryLabel(country, lang)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300">{lang === "fr" ? "Canal" : "Channel"}</label>
                <select
                  value={editingForm.channel}
                  onChange={(e) => setEditingForm((prev) => ({ ...prev, channel: e.target.value, account: "" }))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 outline-none focus:border-blue-400/60"
                >
                  {beneficiaryChannelOptions.map((channel) => (
                    <option key={channel} value={channel}>{channel}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-slate-300">{editPayoutMeta.label}</label>
                <input
                  type="text"
                  value={editingForm.account}
                  onChange={(e) => setEditingForm((prev) => ({ ...prev, account: e.target.value }))}
                  className={`w-full rounded-2xl border bg-slate-900/60 px-4 py-3 outline-none ${editingErrors.account ? "border-rose-400/50 focus:border-rose-400/60" : "border-white/10 focus:border-blue-400/60"}`}
                  placeholder={editPayoutMeta.placeholder}
                />
                {editingErrors.account ? <p className="mt-1 text-xs text-rose-300">{editingErrors.account}</p> : null}
              </div>
            </div>
            <button onClick={handleSaveEdit} className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
              {lang === "fr" ? "Enregistrer les modifications" : "Save changes"}
            </button>
          </div>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sortedBeneficiaries.map((beneficiary) => (
          <div key={beneficiary.id || beneficiary.name} className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <User className="h-5 w-5 text-blue-300" />
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                {beneficiary.favorite ? (
                  <span className="rounded-full border border-amber-400/20 bg-amber-400/15 px-3 py-1 text-xs text-amber-200">
                    {lang === "fr" ? "Favori" : "Favorite"}
                  </span>
                ) : null}
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-3 py-1 text-xs text-emerald-200">
                  {lang === "fr" ? "Régulier" : "Regular"}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  {getText(lang, `common.${beneficiary.badge}`)}
                </span>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{beneficiary.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{lang === "fr" ? beneficiary.countryFr : beneficiary.countryEn}</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>{getText(lang, "beneficiaries.channel")}: {beneficiary.channel}</p>
              <p>{lang === "fr" ? "Identifiant payout" : "Payout identifier"}: {maskAccount(beneficiary.account)}</p>
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              <button
                onClick={() => onToggleFavoriteBeneficiary(beneficiary.id)}
                className={`rounded-2xl px-3 py-2 text-xs ${beneficiary.favorite ? "border border-amber-400/20 bg-amber-400/10 text-amber-200" : "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"}`}
              >
                {beneficiary.favorite ? (lang === "fr" ? "Retirer favori" : "Unfavorite") : (lang === "fr" ? "Favori" : "Favorite")}
              </button>
              <button onClick={() => startEdit(beneficiary)} className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-3 py-2 text-xs text-blue-200 hover:bg-blue-400/15">
                {lang === "fr" ? "Modifier" : "Edit"}
              </button>
              <button
                onClick={() => {
                  const ok = window.confirm(lang === "fr" ? `Supprimer ${beneficiary.name} ?` : `Delete ${beneficiary.name}?`);
                  if (ok) onDeleteBeneficiary(beneficiary.id);
                }}
                className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs text-rose-200 hover:bg-rose-400/15"
              >
                {lang === "fr" ? "Supprimer" : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HistoryScreen({ lang, setCurrentScreen, setSelectedTransaction, transactionsData }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [corridorFilter, setCorridorFilter] = useState("all");
  const [referenceFilter, setReferenceFilter] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [specificDate, setSpecificDate] = useState("");

  const filteredTransactions = transactionsData.filter((tx) => {
    const matchesStatus = statusFilter === "all" ? true : tx.status === statusFilter;
    const matchesCorridor = corridorFilter === "all" ? true : tx.corridor === corridorFilter;
    const query = searchTerm.trim().toLowerCase();
    const referenceQuery = referenceFilter.trim().toLowerCase();
    const haystack = [tx.sender, tx.beneficiary, tx.method, tx.paymentSource].join(" ").toLowerCase();
    const matchesSearch = !query ? true : haystack.includes(query);
    const matchesReference = !referenceQuery ? true : String(tx.id || "").toLowerCase().includes(referenceQuery);

    const parsedCreatedAt = parseAuditTimestamp(tx.createdAt || tx.updatedAt || "");
    const createdMs = Number.isNaN(parsedCreatedAt) ? null : parsedCreatedAt;
    const ageMs = createdMs === null ? null : Math.max(Date.now() - createdMs, 0);
    const txDate = createdMs === null ? "" : new Date(createdMs).toISOString().slice(0, 10);

    const matchesRange = dateRange === "all"
      ? true
      : dateRange === "today"
        ? ageMs !== null && ageMs <= 24 * 60 * 60 * 1000
        : dateRange === "7d"
          ? ageMs !== null && ageMs <= 7 * 24 * 60 * 60 * 1000
          : ageMs !== null && ageMs <= 30 * 24 * 60 * 60 * 1000;

    const matchesSpecificDate = !specificDate ? true : txDate === specificDate;

    return matchesStatus && matchesCorridor && matchesSearch && matchesReference && matchesRange && matchesSpecificDate;
  });

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle
          eyebrow={getText(lang, "history.eyebrow")}
          title={getText(lang, "history.title")}
          text={getText(lang, "history.text")}
        />
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
          {filteredTransactions.length} {lang === "fr" ? "résultat(s)" : "result(s)"}
        </div>
      </div>

      <div className="mt-6 grid gap-3 xl:grid-cols-[1.1fr_1fr_220px_220px]">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-300">
          <Search className="h-4 w-4" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={lang === "fr" ? "Rechercher par expéditeur, bénéficiaire, mode..." : "Search by sender, beneficiary, method..."}
            className="w-full bg-transparent outline-none placeholder:text-slate-500"
          />
        </div>
        <input
          value={referenceFilter}
          onChange={(e) => setReferenceFilter(e.target.value)}
          placeholder={lang === "fr" ? "Filtrer par référence" : "Filter by reference"}
          className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500"
        />
        <select value={corridorFilter} onChange={(e) => setCorridorFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-200 outline-none">
          <option value="all">{lang === "fr" ? "Tous les corridors" : "All corridors"}</option>
          <option value="mauriceToMada">{getCorridorLabel(corridors.mauriceToMada, lang)}</option>
          <option value="madaToMaurice">{getCorridorLabel(corridors.madaToMaurice, lang)}</option>
        </select>
        <input
          type="date"
          value={specificDate}
          onChange={(e) => setSpecificDate(e.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-200 outline-none"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["all", "completed", "pending", "review"].map((key) => (
          <button
            key={key}
            onClick={() => setStatusFilter(key)}
            className={`rounded-2xl border px-4 py-3 text-sm transition ${statusFilter === key ? "bg-white text-slate-950" : "border-white/10 text-slate-300 hover:bg-white/10"}`}
          >
            {key === "all" ? (lang === "fr" ? "Tous" : "All") : getText(lang, `common.${key === "review" ? "review" : key}`)}
          </button>
        ))}
        {["all", "today", "7d", "30d"].map((key) => (
          <button
            key={key}
            onClick={() => setDateRange(key)}
            className={`rounded-2xl border px-4 py-3 text-sm transition ${dateRange === key ? "bg-white text-slate-950" : "border-white/10 text-slate-300 hover:bg-white/10"}`}
          >
            {key === "all" ? (lang === "fr" ? "Toutes les dates" : "All dates") : key === "today" ? (lang === "fr" ? "Aujourd’hui" : "Today") : key === "7d" ? (lang === "fr" ? "7 jours" : "7 days") : (lang === "fr" ? "30 jours" : "30 days")}
          </button>
        ))}
        {specificDate ? (
          <button onClick={() => setSpecificDate("")} className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200 hover:bg-rose-400/15">
            {lang === "fr" ? "Effacer la date" : "Clear date"}
          </button>
        ) : null}
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
        <div className="grid grid-cols-6 gap-4 border-b border-white/10 bg-slate-900/70 px-4 py-3 text-xs uppercase tracking-[0.2em] text-slate-400">
          <p>{getText(lang, "history.headers.ref")}</p>
          <p>{getText(lang, "history.headers.corridor")}</p>
          <p>{getText(lang, "history.headers.amount")}</p>
          <p>{getText(lang, "history.headers.status")}</p>
          <p>{getText(lang, "history.headers.time")}</p>
          <p>{getText(lang, "common.actions")}</p>
        </div>
        {filteredTransactions.length === 0 ? (
          <div className="px-4 py-5 text-sm text-slate-400">{lang === "fr" ? "Aucune transaction ne correspond à ces filtres." : "No transaction matches these filters."}</div>
        ) : filteredTransactions.map((tx) => (
          <div key={tx.id} className="grid grid-cols-1 gap-3 border-b border-white/10 bg-slate-950/30 px-4 py-4 text-sm text-slate-200 md:grid-cols-6 md:items-center">
            <p className="font-medium">{tx.id}</p>
            <p>{getCorridorLabel(corridors[tx.corridor], lang)}</p>
            <p>{formatMoney(tx.amountSent, tx.sendCurrency, lang)}</p>
            <p>
              <span className={`rounded-full border px-2.5 py-1 text-xs ${statusClasses(tx.status)}`}>{statusLabel(tx.status, lang)}</span>
            </p>
            <p className="text-slate-400">{tx.time}</p>
            <button
              onClick={() => {
                setSelectedTransaction(tx);
                setCurrentScreen("details");
              }}
              className="w-fit rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10"
            >
              {getText(lang, "common.viewDetails")}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function KycScreen({ lang }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <SectionTitle eyebrow={getText(lang, "kyc.eyebrow")} title={getText(lang, "kyc.title")} text={getText(lang, "kyc.text")} />

        <div className="mt-6 space-y-3">
          {kycSteps.map((step) => (
            <div key={step.titleFr} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${step.done ? "bg-emerald-400/15" : "bg-white/10"}`}>
                  <FileCheck className={`h-5 w-5 ${step.done ? "text-emerald-300" : "text-slate-400"}`} />
                </div>
                <div>
                  <p className="font-medium text-white">{lang === "fr" ? step.titleFr : step.titleEn}</p>
                  <p className="text-sm text-slate-400">{getText(lang, "kyc.docNeeded")}</p>
                </div>
              </div>
              <span className={`rounded-full border px-3 py-1 text-xs ${step.done ? "border-emerald-400/20 bg-emerald-400/15 text-emerald-300" : "border-white/10 bg-white/5 text-slate-300"}`}>
                {step.done ? getText(lang, "kyc.done") : getText(lang, "kyc.todo")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-amber-500/10 to-white/5 p-5">
        <p className="text-sm text-slate-400">{getText(lang, "kyc.level")}</p>
        <h3 className="mt-1 text-2xl font-semibold">Level 1</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{getText(lang, "kyc.sideText")}</p>
        <div className="mt-5 h-3 rounded-full bg-white/10">
          <div className="h-3 w-3/5 rounded-full bg-emerald-400" />
        </div>
        <p className="mt-2 text-xs text-slate-400">{getText(lang, "kyc.progress")}</p>
      </div>
    </div>
  );
}

function SecurityCenterScreen({
  lang,
  currentUser,
  sessionLocked,
  onLockSession,
  onUnlockSession,
  onStartMfa,
  auditEvents,
  mfaVerifiedAt,
  trustedDevice,
  trustedDevices,
  onRemoveTrustedDevice,
  onRemoveAllOtherTrustedDevices,
  onRestoreTrustedDevice,
}) {
  const [deviceFilter, setDeviceFilter] = useState("all");

  const cards = [
    [KeyRound, getText(lang, "security.accountShield"), getText(lang, "security.accountShieldText")],
    [ShieldCheck, getText(lang, "security.paymentShield"), getText(lang, "security.paymentShieldText")],
    [Database, getText(lang, "security.dataShield"), getText(lang, "security.dataShieldText")],
    [ShieldAlert, getText(lang, "security.opsShield"), getText(lang, "security.opsShieldText")],
  ];
  const controls = [
    getText(lang, "security.mfa"),
    getText(lang, "security.device"),
    getText(lang, "security.timeout"),
    getText(lang, "security.velocity"),
    getText(lang, "security.masked"),
    getText(lang, "security.audit"),
    getText(lang, "security.limits"),
    getText(lang, "security.adminRule"),
  ];
  const copy =
    lang === "fr"
      ? {
          auditTitle: "Journal d’audit récent",
          auditText: "Les actions sensibles sont enregistrées pour l’utilisateur et le back-office.",
          launch2fa: "Lancer un test 2FA",
          last2fa: "Dernière validation 2FA",
          never: "Aucune validation récente",
          personalView: "Vue activité du compte",
          adminView: "Vue consolidée utilisateur/admin",
          actor: "Acteur",
          target: "Cible",
        }
      : {
          auditTitle: "Recent audit trail",
          auditText: "Sensitive actions are recorded for the user side and the back office.",
          launch2fa: "Launch 2FA test",
          last2fa: "Last 2FA verification",
          never: "No recent verification",
          personalView: "Account activity view",
          adminView: "Consolidated user/admin view",
          actor: "Actor",
          target: "Target",
        };

  const visibleEvents = (
    currentUser?.role === "admin" || currentUser?.role === "compliance"
      ? auditEvents
      : auditEvents.filter((event) => event.actor === currentUser?.name)
  ).slice(0, 8);

  const filteredDevices = trustedDevices.filter((device) => {
    if (deviceFilter === "current") return device.current;
    if (deviceFilter === "removed") return device.status === "removed";
    return true;
  });

  const activeOtherDevicesCount = trustedDevices.filter((device) => !device.current && device.status !== "removed").length;

  const resultTone = (result) => {
    const value = String(result || "").toLowerCase();
    if (value.includes("success") || value.includes("completed")) return "border-emerald-400/20 bg-emerald-400/15 text-emerald-300";
    if (value.includes("failed") || value.includes("blocked") || value.includes("rejected")) return "border-rose-400/20 bg-rose-400/15 text-rose-300";
    return "border-amber-400/20 bg-amber-400/15 text-amber-300";
  };

  return (
    <div className="space-y-6">
      <SectionTitle eyebrow={getText(lang, "security.eyebrow")} title={getText(lang, "security.title")} text={getText(lang, "security.text")} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(([Icon, title, text]) => (
          <div key={title} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Icon className="h-5 w-5 text-emerald-300" />
            </div>
            <h4 className="text-lg font-semibold">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="grid gap-3 md:grid-cols-2">
            {controls.map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <p className="text-sm text-slate-200">{item}</p>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">{getText(lang, "security.on")}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 p-5">
            <p className="text-sm text-slate-400">{getText(lang, "security.sessionTitle")}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{getText(lang, "security.sessionText")}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
              <p className="text-sm text-slate-400">{getText(lang, "common.account")}</p>
              <p className="mt-1 font-semibold text-white">{currentUser?.name || "Guest"}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>{getText(lang, `profiles.${currentUser?.role || "personal"}`)}</span>
                {trustedDevice ? (
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-2.5 py-1 text-[11px] text-emerald-300">
                    {getText(lang, "common.trustedDevice")}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-xs text-slate-500">{getText(lang, "security.timeoutNotice")}</p>
            </div>
            {sessionLocked ? (
              <button onClick={onUnlockSession} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
                <Lock className="h-4 w-4" />
                {getText(lang, "common.unlock")}
              </button>
            ) : (
              <button onClick={onLockSession} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                <EyeOff className="h-4 w-4" />
                {getText(lang, "security.lockSession")}
              </button>
            )}
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{copy.last2fa}</p>
            <p className="mt-2 text-lg font-semibold text-white">{mfaVerifiedAt || copy.never}</p>
            <button onClick={onStartMfa} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
              <ShieldCheck className="h-4 w-4" />
              {copy.launch2fa}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-400">{getText(lang, "security.devicesTitle")}</p>
              <p className="mt-1 text-sm text-slate-300">{getText(lang, "security.devicesText")}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {trustedDevices.filter((device) => device.status !== "removed").length} {lang === "fr" ? "actif(s)" : "active"}
              </span>
              <button
                onClick={onRemoveAllOtherTrustedDevices}
                disabled={activeOtherDevicesCount === 0}
                className={`rounded-full px-3 py-1.5 text-xs ${activeOtherDevicesCount === 0 ? "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500" : "border border-rose-400/20 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15"}`}
              >
                {getText(lang, "security.removeAllOthers")}
              </button>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {[
              ["all", getText(lang, "security.filterAll")],
              ["current", getText(lang, "security.filterCurrent")],
              ["removed", getText(lang, "security.filterRemoved")],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setDeviceFilter(key)}
                className={`rounded-full px-3 py-1.5 text-xs transition ${deviceFilter === key ? "bg-white text-slate-950" : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredDevices.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-5 text-sm text-slate-400">
                {getText(lang, "security.emptyDevices")}
              </div>
            ) : (
              filteredDevices.map((device) => (
                <div key={device.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-white">{device.name}</p>
                      {device.current ? (
                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-2.5 py-1 text-[11px] text-emerald-300">
                          {getText(lang, "security.thisDevice")}
                        </span>
                      ) : null}
                      {device.status === "removed" ? (
                        <span className="rounded-full border border-rose-400/20 bg-rose-400/15 px-2.5 py-1 text-[11px] text-rose-300">
                          {getText(lang, "common.removed")}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-slate-300">{device.location}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {device.status === "removed" ? getText(lang, "security.removedAt") : getText(lang, "security.trustedSince")}: {device.status === "removed" ? device.removedAt : device.lastSeen}
                    </p>
                  </div>
                  {device.status !== "removed" ? (
                    <button
                      onClick={() => onRemoveTrustedDevice(device.id)}
                      disabled={device.current}
                      className={`rounded-2xl px-4 py-2.5 text-sm ${device.current ? "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500" : "border border-rose-400/20 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15"}`}
                    >
                      {getText(lang, "security.removeDevice")}
                    </button>
                  ) : (
                    <button
                      onClick={() => onRestoreTrustedDevice(device.id)}
                      className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-200 hover:bg-emerald-400/15"
                    >
                      {getText(lang, "security.restoreDevice")}
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-400">{copy.auditTitle}</p>
              <p className="mt-1 text-sm text-slate-300">{copy.auditText}</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              {currentUser?.role === "admin" || currentUser?.role === "compliance" ? copy.adminView : copy.personalView}
            </span>
          </div>

          <div className="space-y-3">
            {visibleEvents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-5 text-sm text-slate-400">
                {lang === "fr" ? "Aucune action récente à afficher." : "No recent actions to display."}
              </div>
            ) : (
              visibleEvents.map((event) => (
                <div key={event.id} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-white">{event.action}</p>
                        <span className={`rounded-full border px-2.5 py-1 text-xs ${resultTone(event.result)}`}>{event.result}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{copy.actor}: {event.actor} · {getText(lang, `profiles.${event.role}`)}</p>
                      <p className="mt-1 text-sm text-slate-400">{copy.target}: {event.target} · {event.channel}</p>
                    </div>
                    <p className="text-xs text-slate-500">{event.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AccessDeniedScreen({ lang, onBack }) {
  return (
    <div className="rounded-[32px] border border-rose-400/20 bg-gradient-to-br from-rose-400/10 to-slate-900/60 p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-rose-400/15">
          <ShieldAlert className="h-8 w-8 text-rose-300" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-rose-200">{getText(lang, "common.unauthorized")}</p>
          <h2 className="mt-2 text-3xl font-semibold">{getText(lang, "security.accessDeniedTitle")}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{getText(lang, "security.accessDeniedText")}</p>
          <button onClick={onBack} className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
            {getText(lang, "security.backSafe")}
          </button>
        </div>
      </div>
    </div>
  );
}

function SessionLockedOverlay({ lang, onUnlock }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/50">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-400/15">
            <Lock className="h-7 w-7 text-amber-300" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-amber-200">{getText(lang, "common.sessionLocked")}</p>
            <h3 className="mt-2 text-2xl font-semibold">{getText(lang, "security.sessionTitle")}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{getText(lang, "security.sessionText")}</p>
          </div>
        </div>
        <button onClick={onUnlock} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-950">
          <Lock className="h-4 w-4" />
          {getText(lang, "common.unlock")}
        </button>
      </div>
    </div>
  );
}

function AdminCaseCard({ item, lang, onAction, canApprove, transactionRecord }) {
  const [pendingAction, setPendingAction] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const actionCopy = lang === "fr"
    ? {
        title: "Validation admin",
        placeholder: "Ajouter une note interne avant confirmation...",
        confirm: "Confirmer l'action",
        cancel: "Annuler",
        approve: "Confirmer l’approbation",
        reject: "Confirmer le rejet",
        requestInfo: "Confirmer la demande d’infos",
      }
    : {
        title: "Admin validation",
        placeholder: "Add an internal note before confirmation...",
        confirm: "Confirm action",
        cancel: "Cancel",
        approve: "Confirm approval",
        reject: "Confirm rejection",
        requestInfo: "Confirm info request",
      };

  const pendingLabel = pendingAction ? actionCopy[pendingAction] : "";
  const linkedTransaction = item.type === "transaction" ? transactionRecord : null;
  const collectFlow = linkedTransaction ? isCollectFlow(linkedTransaction.corridor) : false;

  return (
    <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-white">{item.id}</p>
            <span className={`rounded-full border px-2.5 py-1 text-xs ${riskClasses(item.risk)}`}>{item.risk}</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{item.priority}</span>
          </div>
          <p className="mt-2 text-sm font-medium text-slate-100">{item.title}</p>
          <p className="mt-1 text-sm text-slate-400">{item.customer} · {item.amount}</p>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs ${statusClasses(item.status)}`}>{statusLabel(item.status, lang)}</span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
          <p className="text-sm text-slate-400">{getText(lang, "admin.notes")}</p>
          <p className="mt-2 text-sm text-slate-200">{item.note}</p>
          <p className="mt-3 text-xs text-slate-400">{getText(lang, "admin.assign")}: {item.assignedTo}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
          <p className="text-sm text-slate-400">{getText(lang, "admin.actionLog")}</p>
          <div className="mt-3 space-y-2 text-sm text-slate-200">
            <div className="flex items-center gap-2"><FileSearch className="h-4 w-4 text-blue-300" /> Screening triggered</div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-emerald-300" /> Customer contacted</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-amber-300" /> Review callback pending</div>
          </div>
        </div>
      </div>

      {linkedTransaction ? (
        <div className="mt-4 rounded-[24px] border border-blue-400/20 bg-blue-400/10 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">{collectFlow ? (lang === "fr" ? "Bloc de collecte à vérifier" : "Collection block to verify") : (lang === "fr" ? "Preuve client à vérifier" : "Customer proof to review")}</p>
              <p className="mt-1 text-xs text-blue-100">{linkedTransaction.id} · {linkedTransaction.sender} → {linkedTransaction.beneficiary}</p>
            </div>
            <span className={`rounded-full border px-2.5 py-1 text-xs ${statusClasses(linkedTransaction.status)}`}>{statusLabel(linkedTransaction.status, lang)}</span>
          </div>

          {collectFlow ? (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <ReadonlyAdminField label={lang === "fr" ? "Canal de collecte" : "Collection channel"} value={linkedTransaction.collectionChannel || "—"} lang={lang} muted />
              <ReadonlyAdminField label={lang === "fr" ? "Compte admin" : "Admin account"} value={linkedTransaction.collectionAccount || "—"} copyValue={linkedTransaction.collectionAccount || ""} lang={lang} muted />
              <ReadonlyAdminField label={lang === "fr" ? "Référence attendue" : "Expected reference"} value={linkedTransaction.collectionReference || linkedTransaction.id} copyValue={linkedTransaction.collectionReference || linkedTransaction.id} lang={lang} muted />
              <ReadonlyAdminField label={lang === "fr" ? "Statut collecte" : "Collection status"} value={linkedTransaction.collectionStatus || "pending"} lang={lang} muted />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div>
                  <p className="font-semibold text-white">{linkedTransaction.paymentProofName || (lang === "fr" ? "Preuve soumise" : "Proof submitted")}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {linkedTransaction.paymentProofType || (lang === "fr" ? "Type inconnu" : "Unknown type")}
                    {linkedTransaction.paymentProofSize ? ` · ${(linkedTransaction.paymentProofSize / 1024).toFixed(0)} KB` : ""}
                  </p>
                </div>
                {linkedTransaction.paymentProofPreview ? (
                  <a
                    href={linkedTransaction.paymentProofPreview}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-3 py-2 text-xs text-blue-100 hover:bg-blue-400/15"
                  >
                    {lang === "fr" ? "Ouvrir la preuve" : "Open proof"}
                  </a>
                ) : null}
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-300">
                {linkedTransaction.paymentNote || (lang === "fr" ? "Aucune note fournie par le client." : "No note provided by the customer.")}
              </div>

              {linkedTransaction.paymentProofPreview ? (
                linkedTransaction.paymentProofType?.startsWith("image/") ? (
                  <img
                    src={linkedTransaction.paymentProofPreview}
                    alt="admin-proof-preview"
                    className="max-h-[280px] w-full rounded-2xl border border-white/10 object-cover"
                  />
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-300">
                    {lang === "fr" ? "Aperçu direct non disponible pour ce format. Utilise le bouton ci-dessus pour ouvrir le fichier." : "Direct preview is not available for this file type. Use the button above to open the file."}
                  </div>
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-950/30 p-4 text-sm text-slate-400">
                  {lang === "fr" ? "Aucun aperçu disponible pour cette preuve." : "No preview available for this proof."}
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          disabled={!canApprove}
          onClick={() => setPendingAction("approve")}
          className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-sm ${canApprove ? "bg-emerald-400 text-slate-950" : "cursor-not-allowed bg-white/10 text-slate-500"}`}
        >
          <Check className="h-4 w-4" />
          {getText(lang, "common.approve")}
        </button>
        <button onClick={() => setPendingAction("requestInfo")} className="flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-200 hover:bg-white/10">
          <AlertTriangle className="h-4 w-4" />
          {getText(lang, "common.requestInfo")}
        </button>
        <button onClick={() => setPendingAction("reject")} className="flex items-center gap-2 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-2 text-sm text-rose-200 hover:bg-rose-400/15">
          <Ban className="h-4 w-4" />
          {getText(lang, "common.reject")}
        </button>
      </div>

      {pendingAction ? (
        <div className="mt-4 rounded-[24px] border border-blue-400/20 bg-blue-400/10 p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{actionCopy.title}</p>
              <p className="mt-1 text-xs text-blue-100">{pendingLabel}</p>
            </div>
            <button
              onClick={() => {
                setPendingAction("");
                setAdminNote("");
              }}
              className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/10"
            >
              {actionCopy.cancel}
            </button>
          </div>

          <textarea
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            placeholder={actionCopy.placeholder}
            className="mt-3 min-h-[96px] w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none focus:border-blue-400/60"
          />

          <button
            onClick={() => {
              onAction(item.id, pendingAction, adminNote);
              setPendingAction("");
              setAdminNote("");
            }}
            className="mt-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950"
          >
            {actionCopy.confirm}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function AdminScreen({ lang, currentUser, adminState, onAdminAction, auditEvents, pricingConfig, activeCorridors, liquidityPools, onPricingFieldChange, onPricingModeChange, onResetPricingPreset, onSavePricingSnapshot, pricingSnapshots, onApplyPricingSnapshot, onAdjustLiquidity, onRestoreLiquidity, adminSettings, onAdminSettingsChange, transactionsData }) {
  const [liquidityDrafts, setLiquidityDrafts] = useState({});
  const [liquidityNotes, setLiquidityNotes] = useState({});
  const [auditFilter, setAuditFilter] = useState("all");
  const [auditSearch, setAuditSearch] = useState("");
  const [auditDateRange, setAuditDateRange] = useState("30d");
  const [adminTab, setAdminTab] = useState("queue");
  const [queueSearch, setQueueSearch] = useState("");
  const [queueTypeFilter, setQueueTypeFilter] = useState("all");
  const [queueRiskFilter, setQueueRiskFilter] = useState("all");
  const [queueStatusFilter, setQueueStatusFilter] = useState("all");
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");
  const [userStatusFilter, setUserStatusFilter] = useState("all");

  const adminTabLabels = lang === "fr"
    ? { queue: "Validation", users: "Utilisateurs", liquidity: "Liquidité", pricing: "Pricing", settings: "Coordonnées", audit: "Audit" }
    : { queue: "Validation", users: "Users", liquidity: "Liquidity", pricing: "Pricing", settings: "Settings", audit: "Audit" };

  const cards = [
    [getText(lang, "admin.dayTransactions"), "128"],
    [getText(lang, "admin.reviewAccounts"), String(adminState.users.length)],
    [getText(lang, "admin.estimatedVolume"), "Rs 2.4M"],
    [getText(lang, "admin.completionRate"), "96.8%"],
  ];
  const canApprove = currentUser?.role === "admin" || currentUser?.role === "compliance";
  const queueFilterLabels = lang === "fr"
    ? {
        search: "Rechercher dans la file...",
        allTypes: "Tous les types",
        transaction: "Transactions",
        user: "Comptes",
        allRisk: "Tous les risques",
        allStatus: "Tous les statuts",
        all: "Tous",
        pending: "En attente",
        review: "En revue",
        completed: "Terminés",
        noQueue: "Aucun dossier pour ces filtres.",
        results: "résultat(s)",
        queueSummary: "Vue filtrée de la file manuelle",
      }
    : {
        search: "Search the queue...",
        allTypes: "All types",
        transaction: "Transactions",
        user: "Accounts",
        allRisk: "All risks",
        allStatus: "All statuses",
        all: "All",
        pending: "Pending",
        review: "In review",
        completed: "Completed",
        noQueue: "No case matches these filters.",
        results: "result(s)",
        queueSummary: "Filtered manual review queue",
      };

  const userFilterLabels = lang === "fr"
    ? {
        search: "Rechercher un utilisateur...",
        allRoles: "Tous les rôles",
        allStatuses: "Tous les états",
        noUsers: "Aucun utilisateur pour ces filtres.",
        visible: "visible(s)",
      }
    : {
        search: "Search a user...",
        allRoles: "All roles",
        allStatuses: "All statuses",
        noUsers: "No user matches these filters.",
        visible: "visible",
      };
  const copy =
    lang === "fr"
      ? {
          auditTitle: "Journal d’audit détaillé",
          auditText: "Historique des validations, blocages, connexions et opérations sensibles.",
          actor: "Acteur",
          target: "Cible",
        }
      : {
          auditTitle: "Detailed audit log",
          auditText: "History of approvals, blocks, logins and sensitive operations.",
          actor: "Actor",
          target: "Target",
        };

  const queueItems = [...adminState.transactions, ...adminState.users];
  const normalizedQueueSearch = queueSearch.trim().toLowerCase();
  const filteredQueueItems = queueItems.filter((item) => {
    const matchesType = queueTypeFilter === "all" ? true : item.type === queueTypeFilter;
    const matchesRisk = queueRiskFilter === "all" ? true : String(item.risk).toLowerCase() === queueRiskFilter.toLowerCase();
    const matchesStatus = queueStatusFilter === "all" ? true : item.status === queueStatusFilter;
    const haystack = [item.id, item.title, item.customer, item.note, item.assignedTo, item.amount].join(" ").toLowerCase();
    const matchesSearch = !normalizedQueueSearch ? true : haystack.includes(normalizedQueueSearch);
    return matchesType && matchesRisk && matchesStatus && matchesSearch;
  });

  const normalizedUserSearch = userSearch.trim().toLowerCase();
  const filteredUserDirectory = userDirectory.filter((user) => {
    const matchesRole = userRoleFilter === "all" ? true : user.role === userRoleFilter;
    const matchesStatus = userStatusFilter === "all" ? true : String(user.status).toLowerCase() === userStatusFilter.toLowerCase();
    const haystack = [user.id, user.name, user.role, user.kyc, user.status].join(" ").toLowerCase();
    const matchesSearch = !normalizedUserSearch ? true : haystack.includes(normalizedUserSearch);
    return matchesRole && matchesStatus && matchesSearch;
  });

  const queueStatusCounts = filteredQueueItems.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  const adminAuditEvents = auditEvents.filter((event) => ["admin", "compliance"].includes(event.role));
  const pricingLabels = lang === "fr"
    ? {
        title: "Pricing & liquidity",
        text: "Ajuste les taux, frais, minimum fee et seuils d’alerte sans modifier le code.",
        mode: "Mode",
        normal: "Normal",
        lowStock: "Stock faible",
        restock: "Restock cher",
        customerRate: "Customer rate",
        feePercent: "Fee %",
        minimumFee: "Minimum fee",
        warningThreshold: "Alerte liquidité %",
        corridorLiquidity: "Liquidité corridor",
        payoutBalance: "Solde payout total",
        resetPreset: "Reset to preset",
        saveSnapshot: "Save pricing snapshot",
        savedSnapshots: "Snapshots enregistrés",
        applySnapshot: "Appliquer",
        unsaved: "Modifications non enregistrées",
        differs: "Le pricing actuel est différent du preset actif.",
        presetAligned: "Le pricing suit exactement le preset actif.",
      }
    : {
        title: "Pricing & liquidity",
        text: "Adjust rates, fees, minimum fee and warning thresholds without editing the code.",
        mode: "Mode",
        normal: "Normal",
        lowStock: "Low stock",
        restock: "Expensive restock",
        customerRate: "Customer rate",
        feePercent: "Fee %",
        minimumFee: "Minimum fee",
        warningThreshold: "Liquidity alert %",
        corridorLiquidity: "Corridor liquidity",
        payoutBalance: "Total payout balance",
        resetPreset: "Reset to preset",
        saveSnapshot: "Save pricing snapshot",
        savedSnapshots: "Saved snapshots",
        applySnapshot: "Apply",
        unsaved: "Unsaved changes",
        differs: "Current pricing differs from the active preset.",
        presetAligned: "Current pricing matches the active preset.",
      };
  const pricingModeChips = [
    { key: "normal", label: pricingLabels.normal },
    { key: "lowStock", label: pricingLabels.lowStock },
    { key: "restock", label: pricingLabels.restock },
  ];
  const corridorLiquidityTotals = Object.keys(activeCorridors).reduce((acc, corridorKey) => {
    const config = activeCorridors[corridorKey];
    const total = Object.values(liquidityPools)
      .filter((entry) => entry.corridor === corridorKey)
      .reduce((sum, entry) => sum + Number(entry.available || 0), 0);
    acc[corridorKey] = { total, currency: config.receiveCurrency };
    return acc;
  }, {});

  const liquidityCopy = lang === "fr"
    ? {
        title: "Liquidité par canal",
        text: "Ajuste les soldes payout depuis l’admin pour refléter les disponibilités réelles.",
        available: "Disponible",
        updatedAt: "Mise à jour",
        maxSendable: "Max envoyable",
        add: "Ajouter",
        remove: "Retirer",
        customAmount: "Montant personnalisé",
        placeholder: "Entrer un montant",
        applyAdd: "Appliquer +",
        applyRemove: "Appliquer −",
        alertsTitle: "Alertes liquidité",
        alertsText: "Vue rapide des canaux à surveiller ou à réapprovisionner.",
        critical: "Critique",
        watch: "À surveiller",
        healthy: "Sain",
        noAlerts: "Aucune alerte critique pour le moment.",
        noteLabel: "Note admin",
        notePlaceholder: "Motif : restock, correction manuelle, erreur opérateur...",
        restoreChannel: "Restaurer initial",
        restoreCorridor: "Restaurer corridor",
        initialBalance: "Solde initial",
        channel: "Canal",
        actions: "Actions",
        manual: "Ajustement manuel",
        summary: "Résumé",
        noChannels: "Aucun canal disponible pour ce corridor.",
      }
    : {
        title: "Liquidity by channel",
        text: "Adjust payout balances from the admin side to reflect real availability.",
        available: "Available",
        updatedAt: "Updated",
        maxSendable: "Max sendable",
        add: "Add",
        remove: "Remove",
        customAmount: "Custom amount",
        placeholder: "Enter an amount",
        applyAdd: "Apply +",
        applyRemove: "Apply −",
        alertsTitle: "Liquidity alerts",
        alertsText: "Quick view of channels to monitor or restock.",
        critical: "Critical",
        watch: "Watch",
        healthy: "Healthy",
        noAlerts: "No critical alert right now.",
        noteLabel: "Admin note",
        notePlaceholder: "Reason: restock, manual correction, operator error...",
        restoreChannel: "Restore initial",
        restoreCorridor: "Restore corridor",
        initialBalance: "Initial balance",
        channel: "Channel",
        actions: "Actions",
        manual: "Manual adjustment",
        summary: "Summary",
        noChannels: "No channel available for this corridor.",
      };

  const liquidityAlertSummary = Object.keys(activeCorridors).flatMap((corridorKey) => {
    const corridorItem = activeCorridors[corridorKey];
    return Object.values(liquidityPools)
      .filter((entry) => entry.corridor === corridorKey)
      .map((entry) => ({
        corridorKey,
        corridorLabel: getCorridorLabel(corridorItem, lang),
        channel: entry.channel,
        currency: entry.payoutCurrency,
        available: entry.available,
        ...getLiquidityAlertMeta(corridorItem, entry, lang),
      }));
  });

  const criticalAlerts = liquidityAlertSummary.filter((item) => item.level === "critical");
  const watchAlerts = liquidityAlertSummary.filter((item) => item.level === "watch");
  const healthyChannels = liquidityAlertSummary.filter((item) => item.level === "ok");

  const auditFilterLabels = lang === "fr"
    ? { all: "Tous", liquidity: "Liquidité", pricing: "Pricing", security: "Sécurité", operations: "Opérations" }
    : { all: "All", liquidity: "Liquidity", pricing: "Pricing", security: "Security", operations: "Operations" };

  const auditDateRangeLabels = lang === "fr"
    ? { today: "Aujourd’hui", "7d": "7 jours", "30d": "30 jours" }
    : { today: "Today", "7d": "7 days", "30d": "30 days" };

  const auditExportLabels = lang === "fr"
    ? { csv: "Exporter CSV", txt: "Exporter TXT" }
    : { csv: "Export CSV", txt: "Export TXT" };

  const auditStatsLabels = lang === "fr"
    ? { events: "Événements", latest: "Dernier événement", dominant: "Catégorie dominante", none: "Aucune" }
    : { events: "Events", latest: "Latest event", dominant: "Dominant category", none: "None" };

  const normalizedAuditSearch = auditSearch.trim().toLowerCase();
  const nowMs = Date.now();
  const filteredAdminAuditEvents = adminAuditEvents.filter((event) => {
    const matchesFilter = auditFilter === "all" ? true : getAdminAuditCategory(event) === auditFilter;
    if (!matchesFilter) return false;

    const parsedEventMs = parseAuditTimestamp(event.time);
    const eventMs = Number.isNaN(parsedEventMs) ? nowMs : parsedEventMs;
    const ageMs = Math.max(nowMs - eventMs, 0);

    const matchesDate = auditDateRange === "today"
      ? ageMs <= 24 * 60 * 60 * 1000
      : auditDateRange === "7d"
        ? ageMs <= 7 * 24 * 60 * 60 * 1000
        : ageMs <= 30 * 24 * 60 * 60 * 1000;

    if (!matchesDate) return false;
    if (!normalizedAuditSearch) return true;

    const haystack = [event.action, event.actor, event.target, event.channel, event.result, event.time, getAdminAuditCategory(event)].join(" ").toLowerCase();
    return haystack.includes(normalizedAuditSearch);
  });

  const filteredAuditCategoryCounts = filteredAdminAuditEvents.reduce((acc, event) => {
    const key = getAdminAuditCategory(event);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const dominantAuditCategoryKey = Object.entries(filteredAuditCategoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
  const dominantAuditCategoryLabel = dominantAuditCategoryKey ? auditFilterLabels[dominantAuditCategoryKey] : auditStatsLabels.none;
  const latestFilteredAuditEvent = filteredAdminAuditEvents[0] || null;

  const resultTone = (result) => {
    const value = String(result || "").toLowerCase();
    if (value.includes("success") || value.includes("approved")) return "border-emerald-400/20 bg-emerald-400/15 text-emerald-300";
    if (value.includes("failed") || value.includes("blocked") || value.includes("rejected")) return "border-rose-400/20 bg-rose-400/15 text-rose-300";
    return "border-amber-400/20 bg-amber-400/15 text-amber-300";
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap gap-2">
          {[["queue", adminTabLabels.queue], ["users", adminTabLabels.users], ["liquidity", adminTabLabels.liquidity], ["pricing", adminTabLabels.pricing], ["settings", adminTabLabels.settings], ["audit", adminTabLabels.audit]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setAdminTab(key)}
              className={`rounded-full px-4 py-2 text-sm transition ${adminTab === key ? "bg-white text-slate-950" : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {adminTab === "queue" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <SectionTitle eyebrow={getText(lang, "admin.eyebrow")} title={getText(lang, "admin.title")} text={getText(lang, "admin.text")} />
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-sm text-slate-400">{getText(lang, "admin.queue")}</p>
                  <p className="mt-1 text-sm text-slate-300">{getText(lang, "admin.queueText")}</p>
                </div>

                <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-4">
                  <div className="grid gap-3 lg:grid-cols-[1.3fr_repeat(3,minmax(0,180px))]">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-300">
                      <Search className="h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={queueSearch}
                        onChange={(e) => setQueueSearch(e.target.value)}
                        placeholder={queueFilterLabels.search}
                        className="w-full bg-transparent outline-none placeholder:text-slate-500"
                      />
                    </div>
                    <select value={queueTypeFilter} onChange={(e) => setQueueTypeFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200 outline-none">
                      <option value="all">{queueFilterLabels.allTypes}</option>
                      <option value="transaction">{queueFilterLabels.transaction}</option>
                      <option value="user">{queueFilterLabels.user}</option>
                    </select>
                    <select value={queueRiskFilter} onChange={(e) => setQueueRiskFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200 outline-none">
                      <option value="all">{queueFilterLabels.allRisk}</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <select value={queueStatusFilter} onChange={(e) => setQueueStatusFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200 outline-none">
                      <option value="all">{queueFilterLabels.allStatus}</option>
                      <option value="pending">{queueFilterLabels.pending}</option>
                      <option value="review">{queueFilterLabels.review}</option>
                      <option value="completed">{queueFilterLabels.completed}</option>
                    </select>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl border border-white/10 bg-black/10 p-3">
                      <p className="text-xs text-slate-400">{queueFilterLabels.queueSummary}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{filteredQueueItems.length}</p>
                      <p className="mt-1 text-xs text-slate-500">{queueFilterLabels.results}</p>
                    </div>
                    <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3">
                      <p className="text-xs text-amber-200">{queueFilterLabels.pending}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{queueStatusCounts.pending || 0}</p>
                    </div>
                    <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 p-3">
                      <p className="text-xs text-blue-200">{queueFilterLabels.review}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{queueStatusCounts.review || 0}</p>
                    </div>
                    <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3">
                      <p className="text-xs text-emerald-200">{queueFilterLabels.completed}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{queueStatusCounts.completed || 0}</p>
                    </div>
                  </div>
                </div>

                {filteredQueueItems.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-5 text-sm text-slate-400">
                    {queueFilterLabels.noQueue}
                  </div>
                ) : filteredQueueItems.map((item) => {
                  const transactionRecord = item.type === "transaction" ? transactionsData.find((tx) => tx.id === item.id) || null : null;
                  return <AdminCaseCard key={item.id} item={item} lang={lang} onAction={onAdminAction} canApprove={canApprove} transactionRecord={transactionRecord} />;
                })}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 p-5">
              <p className="text-sm text-slate-400">{getText(lang, "admin.tools")}</p>
              <div className="mt-4 space-y-3">
                {[[ShieldCheck, getText(lang, "admin.verifyKyc")], [History, getText(lang, "admin.audit")], [Users, getText(lang, "admin.manageUsers")], [Building2, getText(lang, "admin.partners")]].map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-3">
                    <div className="rounded-xl bg-white/10 p-2"><Icon className="h-4 w-4 text-white" /></div>
                    <p className="text-sm text-slate-200">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {adminTab === "users" ? (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <SectionTitle eyebrow={getText(lang, "admin.usersTitle")} title={getText(lang, "admin.usersTitle")} text={getText(lang, "admin.usersText")} />
          <div className="mt-5 space-y-4">
            <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-4">
              <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(2,minmax(0,220px))]">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-300">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder={userFilterLabels.search}
                    className="w-full bg-transparent outline-none placeholder:text-slate-500"
                  />
                </div>
                <select value={userRoleFilter} onChange={(e) => setUserRoleFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200 outline-none">
                  <option value="all">{userFilterLabels.allRoles}</option>
                  <option value="personal">{getText(lang, "profiles.personal")}</option>
                  <option value="business">{getText(lang, "profiles.business")}</option>
                  <option value="admin">{getText(lang, "profiles.admin")}</option>
                  <option value="compliance">{getText(lang, "profiles.compliance")}</option>
                </select>
                <select value={userStatusFilter} onChange={(e) => setUserStatusFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200 outline-none">
                  <option value="all">{userFilterLabels.allStatuses}</option>
                  <option value="Verified">Verified</option>
                  <option value="Restricted">Restricted</option>
                  <option value="Pending docs">Pending docs</option>
                </select>
              </div>
              <p className="mt-3 text-xs text-slate-500">{filteredUserDirectory.length} {userFilterLabels.visible}</p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10">
              <div className="grid grid-cols-4 gap-4 border-b border-white/10 bg-slate-900/70 px-4 py-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                <p>ID</p>
                <p>Name</p>
                <p>{getText(lang, "common.role")}</p>
                <p>{getText(lang, "common.status")}</p>
              </div>
              {filteredUserDirectory.length === 0 ? (
                <div className="px-4 py-5 text-sm text-slate-400">{userFilterLabels.noUsers}</div>
              ) : filteredUserDirectory.map((user) => (
                <div key={user.id} className="grid grid-cols-1 gap-3 border-b border-white/10 bg-slate-950/30 px-4 py-4 text-sm text-slate-200 md:grid-cols-4 md:items-center">
                  <p className="font-medium">{user.id}</p>
                  <p>{user.name}</p>
                  <p>{getText(lang, `profiles.${user.role}`)}</p>
                  <p>{user.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {adminTab === "liquidity" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-slate-400">{liquidityCopy.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{liquidityCopy.text}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  {liquidityCopy.summary}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {Object.keys(activeCorridors).map((corridorKey) => {
                  const corridorItem = activeCorridors[corridorKey];
                  const entries = Object.values(liquidityPools).filter((entry) => entry.corridor === corridorKey);
                  const total = corridorLiquidityTotals[corridorKey];

                  return (
                    <div key={`liq-table-${corridorKey}`} className="rounded-[24px] border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-base font-semibold text-white">{getCorridorLabel(corridorItem, lang)}</p>
                          <button
                            onClick={() => onRestoreLiquidity(corridorKey, null, "Restore corridor preset")}
                            className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200 hover:bg-blue-400/15"
                          >
                            {liquidityCopy.restoreCorridor}
                          </button>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[360px]">
                          <div className="rounded-2xl border border-white/10 bg-black/10 px-3 py-2">
                            <p className="text-[11px] text-slate-400">{pricingLabels.payoutBalance}</p>
                            <p className="mt-1 text-sm font-semibold text-white">{formatMoney(total.total, total.currency, lang)}</p>
                          </div>
                          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-3 py-2">
                            <p className="text-[11px] text-rose-200">{liquidityCopy.critical}</p>
                            <p className="mt-1 text-sm font-semibold text-white">{entries.filter((entry) => getLiquidityAlertMeta(corridorItem, entry, lang).level === "critical").length}</p>
                          </div>
                          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 px-3 py-2">
                            <p className="text-[11px] text-amber-200">{liquidityCopy.watch}</p>
                            <p className="mt-1 text-sm font-semibold text-white">{entries.filter((entry) => getLiquidityAlertMeta(corridorItem, entry, lang).level === "watch").length}</p>
                          </div>
                        </div>
                      </div>

                      {entries.length === 0 ? (
                        <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-4 text-sm text-slate-400">
                          {liquidityCopy.noChannels}
                        </div>
                      ) : (
                        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
                          <div className="min-w-[1180px]">
                            <div className="grid grid-cols-[170px_150px_150px_160px_150px_220px_180px] gap-3 border-b border-white/10 bg-slate-950/70 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-slate-400">
                              <p>{liquidityCopy.channel}</p>
                              <p>{liquidityCopy.available}</p>
                              <p>{liquidityCopy.initialBalance}</p>
                              <p>{liquidityCopy.maxSendable}</p>
                              <p>{lang === "fr" ? "Statut" : "Status"}</p>
                              <p>{liquidityCopy.actions}</p>
                              <p>{liquidityCopy.manual}</p>
                            </div>

                            {entries.map((entry) => {
                              const liquidityStatus = getLiquidityStatusMeta(lang, entry.available, 0, pricingConfig[corridorKey]?.warningThresholdPercent || 25);
                              const alertMeta = getLiquidityAlertMeta(corridorItem, entry, lang);
                              const quickAmount = entry.payoutCurrency === "MGA" ? 500000 : 5000;
                              const maxSendable = computeMaxSendable(corridorItem, entry.available);
                              const initialBalance = getInitialLiquidityValue(corridorKey, entry.channel);
                              const draftKey = `${entry.corridor}::${entry.channel}`;
                              const manualAmount = Number(liquidityDrafts[draftKey] || 0);
                              const adminNote = String(liquidityNotes[draftKey] || "").trim();

                              return (
                                <div key={`${entry.corridor}-${entry.channel}`} className="grid grid-cols-[170px_150px_150px_160px_150px_220px_180px] gap-3 border-b border-white/10 bg-slate-950/30 px-4 py-4 text-sm text-slate-200 last:border-b-0">
                                  <div>
                                    <p className="font-semibold text-white">{entry.channel}</p>
                                    <p className="mt-2 text-xs text-slate-500">{liquidityCopy.updatedAt}: {entry.updatedAt}</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-white">{formatMoney(entry.available, entry.payoutCurrency, lang)}</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-white">{formatMoney(initialBalance, entry.payoutCurrency, lang)}</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-white">{formatMoney(maxSendable, corridorItem.sendCurrency, lang)}</p>
                                  </div>

                                  <div className="space-y-2">
                                    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] ${liquidityStatus.tone}`}>{liquidityStatus.label}</span>
                                    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] ${alertMeta.tone}`}>{alertMeta.label}</span>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="flex flex-wrap gap-2">
                                      <button
                                        onClick={() => {
                                          onAdjustLiquidity(corridorKey, entry.channel, entry.payoutCurrency, quickAmount, adminNote);
                                          if (adminNote) setLiquidityNotes((prev) => ({ ...prev, [draftKey]: "" }));
                                        }}
                                        className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200 hover:bg-emerald-400/15"
                                      >
                                        + {formatMoney(quickAmount, entry.payoutCurrency, lang)}
                                      </button>
                                      <button
                                        onClick={() => {
                                          onAdjustLiquidity(corridorKey, entry.channel, entry.payoutCurrency, -quickAmount, adminNote);
                                          if (adminNote) setLiquidityNotes((prev) => ({ ...prev, [draftKey]: "" }));
                                        }}
                                        className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-400/15"
                                      >
                                        − {formatMoney(quickAmount, entry.payoutCurrency, lang)}
                                      </button>
                                    </div>
                                    <button
                                      onClick={() => {
                                        onRestoreLiquidity(corridorKey, entry.channel, adminNote);
                                        setLiquidityNotes((prev) => ({ ...prev, [draftKey]: "" }));
                                      }}
                                      className="rounded-xl border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200 hover:bg-blue-400/15"
                                    >
                                      {liquidityCopy.restoreChannel}
                                    </button>
                                  </div>

                                  <div className="space-y-2">
                                    <input
                                      type="number"
                                      min="0"
                                      step="1"
                                      value={liquidityDrafts[draftKey] || ""}
                                      onChange={(e) => setLiquidityDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))}
                                      placeholder={`${liquidityCopy.placeholder} (${entry.payoutCurrency})`}
                                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white outline-none focus:border-emerald-400/60"
                                    />
                                    <input
                                      type="text"
                                      value={liquidityNotes[draftKey] || ""}
                                      onChange={(e) => setLiquidityNotes((prev) => ({ ...prev, [draftKey]: e.target.value }))}
                                      placeholder={liquidityCopy.noteLabel}
                                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white outline-none focus:border-blue-400/60"
                                    />
                                    <div className="grid grid-cols-2 gap-2">
                                      <button
                                        onClick={() => {
                                          if (!manualAmount) return;
                                          onAdjustLiquidity(corridorKey, entry.channel, entry.payoutCurrency, manualAmount, adminNote);
                                          setLiquidityDrafts((prev) => ({ ...prev, [draftKey]: "" }));
                                          setLiquidityNotes((prev) => ({ ...prev, [draftKey]: "" }));
                                        }}
                                        disabled={!manualAmount}
                                        className={`rounded-xl px-3 py-1.5 text-xs ${manualAmount ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/15" : "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500"}`}
                                      >
                                        {liquidityCopy.applyAdd}
                                      </button>
                                      <button
                                        onClick={() => {
                                          if (!manualAmount) return;
                                          onAdjustLiquidity(corridorKey, entry.channel, entry.payoutCurrency, -manualAmount, adminNote);
                                          setLiquidityDrafts((prev) => ({ ...prev, [draftKey]: "" }));
                                          setLiquidityNotes((prev) => ({ ...prev, [draftKey]: "" }));
                                        }}
                                        disabled={!manualAmount}
                                        className={`rounded-xl px-3 py-1.5 text-xs ${manualAmount ? "border border-rose-400/20 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15" : "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500"}`}
                                      >
                                        {liquidityCopy.applyRemove}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{liquidityCopy.alertsTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{liquidityCopy.alertsText}</p>
              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 p-4">
                  <p className="text-xs text-rose-200">{liquidityCopy.critical}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{criticalAlerts.length}</p>
                </div>
                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
                  <p className="text-xs text-amber-200">{liquidityCopy.watch}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{watchAlerts.length}</p>
                </div>
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                  <p className="text-xs text-emerald-200">{liquidityCopy.healthy}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{healthyChannels.length}</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {criticalAlerts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-4 text-sm text-slate-400">
                    {liquidityCopy.noAlerts}
                  </div>
                ) : (
                  criticalAlerts.map((item) => (
                    <div key={`alert-${item.corridorKey}-${item.channel}`} className="rounded-2xl border border-rose-400/20 bg-rose-400/10 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-white">{item.corridorLabel} · {item.channel}</p>
                          <p className="mt-1 text-xs text-slate-300">{item.message}</p>
                        </div>
                        <span className={`rounded-full border px-2.5 py-1 text-[11px] ${item.tone}`}>{item.label}</span>
                      </div>
                      <div className="mt-3 grid gap-2 text-xs text-slate-200">
                        <div>{liquidityCopy.available}: {formatMoney(item.available, item.currency, lang)}</div>
                        <div>{liquidityCopy.maxSendable}: {formatMoney(item.maxSendable, item.corridorKey === "mauriceToMada" ? "MUR" : "MGA", lang)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {adminTab === "pricing" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{pricingLabels.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{pricingLabels.text}</p>
              <div className="mt-4 space-y-4">
                {Object.keys(activeCorridors).map((corridorKey) => {
                  const corridorItem = activeCorridors[corridorKey];
                  const pricingItem = pricingConfig[corridorKey];
                  const totalLiquidity = corridorLiquidityTotals[corridorKey];
                  const pricingDirty = isPricingDifferentFromPreset(corridorKey, pricingItem);
                  return (
                    <div key={corridorKey} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-white">{getCorridorLabel(corridorItem, lang)}</p>
                          {pricingDirty ? <span className="rounded-full border border-amber-400/20 bg-amber-400/15 px-3 py-1 text-[11px] text-amber-300">{pricingLabels.unsaved}</span> : null}
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{pricingLabels.payoutBalance}: {formatMoney(totalLiquidity.total, totalLiquidity.currency, lang)}</span>
                      </div>
                      <div className={`mt-3 rounded-2xl border px-3 py-2 text-xs ${pricingDirty ? "border-amber-400/20 bg-amber-400/10 text-amber-200" : "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"}`}>{pricingDirty ? pricingLabels.differs : pricingLabels.presetAligned}</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {pricingModeChips.map((mode) => <button key={mode.key} onClick={() => onPricingModeChange(corridorKey, mode.key)} className={`rounded-full px-3 py-1.5 text-xs transition ${pricingItem.mode === mode.key ? "bg-white text-slate-950" : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>{mode.label}</button>)}
                      </div>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <label className="block text-xs text-slate-400"><span className="mb-2 block">{pricingLabels.customerRate}</span><input type="number" step={corridorKey === "mauriceToMada" ? "0.1" : "0.0001"} value={pricingItem.rate} onChange={(e) => onPricingFieldChange(corridorKey, "rate", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60" /></label>
                        <label className="block text-xs text-slate-400"><span className="mb-2 block">{pricingLabels.feePercent}</span><input type="number" step="0.1" value={pricingItem.feePercent} onChange={(e) => onPricingFieldChange(corridorKey, "feePercent", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60" /></label>
                        <label className="block text-xs text-slate-400"><span className="mb-2 block">{pricingLabels.minimumFee}</span><input type="number" step="1" value={pricingItem.minFee} onChange={(e) => onPricingFieldChange(corridorKey, "minFee", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60" /></label>
                        <label className="block text-xs text-slate-400"><span className="mb-2 block">{pricingLabels.warningThreshold}</span><input type="number" step="1" value={pricingItem.warningThresholdPercent} onChange={(e) => onPricingFieldChange(corridorKey, "warningThresholdPercent", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60" /></label>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button onClick={() => onResetPricingPreset(corridorKey)} className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/10">{pricingLabels.resetPreset}</button>
                        <button onClick={() => onSavePricingSnapshot(corridorKey)} className="rounded-2xl bg-white px-3 py-2 text-xs font-semibold text-slate-950">{pricingLabels.saveSnapshot}</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{pricingLabels.savedSnapshots}</p>
              <div className="mt-4 space-y-3">
                {pricingSnapshots.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-4 text-sm text-slate-400">{lang === "fr" ? "Aucun snapshot enregistré pour l’instant." : "No saved snapshots yet."}</div>
                ) : (
                  pricingSnapshots.map((snapshot) => (
                    <div key={snapshot.id} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div><p className="font-semibold text-white">{getCorridorLabel(activeCorridors[snapshot.corridorKey], lang)}</p><p className="mt-1 text-xs text-slate-400">{snapshot.savedAt}</p></div>
                        <button onClick={() => onApplyPricingSnapshot(snapshot.id)} className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-200 hover:bg-emerald-400/15">{pricingLabels.applySnapshot}</button>
                      </div>
                      <div className="mt-3 grid gap-2 text-xs text-slate-300 sm:grid-cols-2 xl:grid-cols-1">
                        <div>{pricingLabels.customerRate}: {snapshot.config.rate}</div>
                        <div>{pricingLabels.feePercent}: {snapshot.config.feePercent}</div>
                        <div>{pricingLabels.minimumFee}: {snapshot.config.minFee}</div>
                        <div>{pricingLabels.mode}: {snapshot.config.mode}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {adminTab === "settings" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <SectionTitle
                eyebrow={lang === "fr" ? "Coordonnées admin" : "Admin contact settings"}
                title={lang === "fr" ? "Informations utilisées dans les transactions" : "Information reused inside transactions"}
                text={lang === "fr" ? "Tous les numéros, comptes, adresses et emails affichés dans Envoyer, Checkout et les instructions de transaction sont centralisés ici." : "All phone numbers, accounts, addresses and emails displayed in Send, Checkout and transaction instructions are centralized here."}
              />

              <div className="mt-6 grid gap-6 xl:grid-cols-2">
                <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm font-semibold text-white">{lang === "fr" ? "Desk Maurice" : "Mauritius desk"}</p>
                  <div className="mt-4 grid gap-3">
                    <input value={adminSettings.mauritiusDesk.operator} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "operator", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Nom opérateur" : "Operator name"} />
                    <input value={adminSettings.mauritiusDesk.phone} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "phone", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Téléphone" : "Phone"} />
                    <input value={adminSettings.mauritiusDesk.whatsapp} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "whatsapp", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder="WhatsApp" />
                    <input value={adminSettings.mauritiusDesk.supportEmail} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "supportEmail", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Email support" : "Support email"} />
                    <input value={adminSettings.mauritiusDesk.juiceNumber} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "juiceNumber", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Numéro Juice admin" : "Admin Juice number"} />
                    <input value={adminSettings.mauritiusDesk.bankAccount} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "bankAccount", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Compte bancaire admin" : "Admin bank account"} />
                    <input value={adminSettings.mauritiusDesk.cashLocationFr} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "cashLocationFr", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Adresse cash (FR)" : "Cash address (FR)"} />
                    <input value={adminSettings.mauritiusDesk.cashLocationEn} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "cashLocationEn", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Adresse cash (EN)" : "Cash address (EN)"} />
                    <input value={adminSettings.mauritiusDesk.hoursFr} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "hoursFr", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Horaires FR" : "Hours FR"} />
                    <input value={adminSettings.mauritiusDesk.hoursEn} onChange={(e) => onAdminSettingsChange("mauritiusDesk", "hoursEn", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Horaires EN" : "Hours EN"} />
                  </div>
                </div>

                <div className="rounded-[26px] border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm font-semibold text-white">{lang === "fr" ? "Desk Madagascar" : "Madagascar desk"}</p>
                  <div className="mt-4 grid gap-3">
                    <input value={adminSettings.madaDesk.operator} onChange={(e) => onAdminSettingsChange("madaDesk", "operator", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Nom opérateur" : "Operator name"} />
                    <input value={adminSettings.madaDesk.phone} onChange={(e) => onAdminSettingsChange("madaDesk", "phone", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Téléphone" : "Phone"} />
                    <input value={adminSettings.madaDesk.whatsapp} onChange={(e) => onAdminSettingsChange("madaDesk", "whatsapp", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder="WhatsApp" />
                    <input value={adminSettings.madaDesk.supportEmail} onChange={(e) => onAdminSettingsChange("madaDesk", "supportEmail", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Email support MG" : "MG support email"} />
                    <input value={adminSettings.madaDesk.mvola} onChange={(e) => onAdminSettingsChange("madaDesk", "mvola", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder="mVola Admin" />
                    <input value={adminSettings.madaDesk.orange} onChange={(e) => onAdminSettingsChange("madaDesk", "orange", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder="Orange Money Admin" />
                    <input value={adminSettings.madaDesk.airtel} onChange={(e) => onAdminSettingsChange("madaDesk", "airtel", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder="Airtel Money Admin" />
                    <input value={adminSettings.madaDesk.bank} onChange={(e) => onAdminSettingsChange("madaDesk", "bank", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Compte banque admin" : "Admin bank account"} />
                    <input value={adminSettings.madaDesk.locationFr} onChange={(e) => onAdminSettingsChange("madaDesk", "locationFr", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Adresse FR" : "Address FR"} />
                    <input value={adminSettings.madaDesk.locationEn} onChange={(e) => onAdminSettingsChange("madaDesk", "locationEn", e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-blue-400/60" placeholder={lang === "fr" ? "Adresse EN" : "Address EN"} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{lang === "fr" ? "Conformité & support" : "Compliance & support"}</p>
              <div className="mt-4 space-y-3">
                <input value={adminSettings.compliance.email} onChange={(e) => onAdminSettingsChange("compliance", "email", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Email conformité" : "Compliance email"} />
                <input value={adminSettings.compliance.phone} onChange={(e) => onAdminSettingsChange("compliance", "phone", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-emerald-400/60" placeholder={lang === "fr" ? "Téléphone conformité" : "Compliance phone"} />
              </div>
              <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                {lang === "fr" ? "Ces champs alimentent directement les instructions affichées au client pendant la transaction." : "These fields directly feed the instructions shown to the customer during the transaction."}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {adminTab === "audit" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">{copy.auditTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{copy.auditText}</p>
              <div className="mt-4 flex flex-wrap gap-2">{["all", "liquidity", "pricing", "security", "operations"].map((key) => <button key={key} onClick={() => setAuditFilter(key)} className={`rounded-full px-3 py-1.5 text-xs transition ${auditFilter === key ? "bg-white text-slate-950" : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>{auditFilterLabels[key]}</button>)}</div>
              <div className="mt-4 flex flex-wrap gap-2">{["today", "7d", "30d"].map((key) => <button key={key} onClick={() => setAuditDateRange(key)} className={`rounded-full px-3 py-1.5 text-xs transition ${auditDateRange === key ? "bg-white text-slate-950" : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>{auditDateRangeLabels[key]}</button>)}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => exportAuditEventsAsCsv(filteredAdminAuditEvents, lang, auditFilter, auditDateRange)} className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200 hover:bg-emerald-400/15">{auditExportLabels.csv}</button>
                <button type="button" onClick={() => exportAuditEventsAsTxt(filteredAdminAuditEvents, lang, auditFilter, auditDateRange)} className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200 hover:bg-blue-400/15">{auditExportLabels.txt}</button>
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/40 p-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-300">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input type="text" value={auditSearch} onChange={(e) => setAuditSearch(e.target.value)} placeholder={lang === "fr" ? "Rechercher par acteur, note, canal, référence..." : "Search by actor, note, channel, reference..."} className="w-full bg-transparent outline-none placeholder:text-slate-500" />
                  {auditSearch ? <button type="button" onClick={() => setAuditSearch("")} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-white/10">{lang === "fr" ? "Effacer" : "Clear"}</button> : null}
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {filteredAdminAuditEvents.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-4 text-sm text-slate-400">{lang === "fr" ? "Aucun événement pour ce filtre." : "No event for this filter."}</div>
                ) : filteredAdminAuditEvents.map((event) => (
                  <div key={event.id} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-white">{event.action}</p>
                      <span className={`rounded-full border px-2.5 py-1 text-xs ${resultTone(event.result)}`}>{event.result}</span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">{auditFilterLabels[getAdminAuditCategory(event)]}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">{copy.actor}: {event.actor} · {event.channel}</p>
                    <p className="mt-1 text-sm text-slate-400">{copy.target}: {event.target}</p>
                    <p className="mt-2 text-xs text-slate-500">{event.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-xs text-slate-400">{auditStatsLabels.events}</p><p className="mt-2 text-2xl font-semibold text-white">{filteredAdminAuditEvents.length}</p></div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-xs text-slate-400">{auditStatsLabels.latest}</p><p className="mt-2 text-sm font-semibold text-white">{latestFilteredAuditEvent?.action || auditStatsLabels.none}</p><p className="mt-1 text-xs text-slate-500">{latestFilteredAuditEvent?.time || "—"}</p></div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-xs text-slate-400">{auditStatsLabels.dominant}</p><p className="mt-2 text-sm font-semibold text-white">{dominantAuditCategoryLabel}</p></div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TransactionDetailsScreen({ transaction, lang, setCurrentScreen, activeCorridors }) {
  if (!transaction) {
    return (
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
        <SectionTitle eyebrow={getText(lang, "details.eyebrow")} title={getText(lang, "nav.details")} text={getText(lang, "details.text")} />
        <button onClick={() => setCurrentScreen("history")} className="mt-6 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
          {getText(lang, "common.backToHistory")}
        </button>
      </div>
    );
  }

  const collectFlow = isCollectFlow(transaction.corridor);
  const corridorItem = activeCorridors?.[transaction.corridor] || corridors[transaction.corridor];
  const progressBadges = getPaymentProgressBadges(transaction, lang);
  const nextStep = getCustomerNextStep(transaction, lang);
  const pricingModeMeta = getPricingModeMeta(transaction.pricingMode || corridorItem.mode, lang);
  const timelineLabels = collectFlow
    ? {
        completed: lang === "fr" ? "Demande créée" : "Request created",
        pending: lang === "fr" ? "Collecte MGA" : "MGA collection",
        payout: lang === "fr" ? "Payout MUR" : "MUR payout",
        compliance: lang === "fr" ? "Validation admin" : "Admin validation",
      }
    : {
        completed: getText(lang, "details.completedStep"),
        pending: getText(lang, "details.pendingStep"),
        payout: getText(lang, "details.payoutStep"),
        compliance: getText(lang, "details.complianceStep"),
      };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionTitle eyebrow={getText(lang, "details.eyebrow")} title={transaction.id} text={collectFlow ? (lang === "fr" ? "Flux en deux jambes : collecte ariary vers l'admin, puis paiement séparé en roupies au bénéficiaire final." : "Two-leg flow: ariary collection to admin, then separate rupee payout to the final beneficiary.") : getText(lang, "details.text")} />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => safeCopyText(String(transaction.id || ""))} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
            {lang === "fr" ? "Copier la référence" : "Copy reference"}
          </button>
          <a href={getWhatsAppShareUrl(transaction, lang)} target="_blank" rel="noreferrer" className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100 hover:bg-emerald-400/15">
            {lang === "fr" ? "Partager sur WhatsApp" : "Share on WhatsApp"}
          </a>
          <button onClick={() => setCurrentScreen("history")} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
            {getText(lang, "common.backToHistory")}
          </button>
          <button onClick={() => downloadMiniReceipt(transaction, lang)} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">{lang === "fr" ? "Télécharger mini reçu" : "Download mini receipt"}</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {progressBadges.map((badge) => (
                <span key={badge.key} className={`rounded-full border px-3 py-1.5 text-xs ${badge.tone}`}>
                  {badge.label}
                </span>
              ))}
            </div>

            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{getText(lang, "details.transferSummary")}</p>
                <h3 className="text-2xl font-semibold">{getCorridorLabel(corridorItem, lang)}</h3>
              </div>
              <span className={`rounded-full border px-3 py-1.5 text-xs ${statusClasses(transaction.status)}`}>{statusLabel(transaction.status, lang)}</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                [getText(lang, "common.amount"), formatMoney(transaction.amountSent, transaction.sendCurrency, lang)],
                [getText(lang, "details.feeApplied"), formatMoney(transaction.fee, transaction.sendCurrency, lang)],
                [getText(lang, "details.netConverted"), formatMoney(transaction.netConverted, transaction.sendCurrency, lang)],
                [collectFlow ? (lang === "fr" ? "Payout final" : "Final payout") : getText(lang, "common.beneficiaryReceives"), formatMoney(transaction.amountReceived, transaction.receiveCurrency, lang)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-lg font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">{getText(lang, "details.participants")}</p>
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">{getText(lang, "common.sender")}</p>
                  <p className="mt-1 font-semibold text-white">{transaction.sender}</p>
                  <p className="mt-2 text-sm text-slate-300">{getText(lang, "details.senderContact")}: {transaction.senderContact}</p>
                </div>
                {collectFlow ? (
                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                    <p className="text-sm text-slate-400">{lang === "fr" ? "Compte de collecte admin" : "Admin collection account"}</p>
                    <p className="mt-1 font-semibold text-white">{transaction.collectionOperator || "MoriMada Admin Desk"}</p>
                    <p className="mt-2 text-sm text-slate-300">{transaction.collectionChannel} · {maskAccount(transaction.collectionAccount || "")}</p>
                    <p className="mt-2 text-xs text-slate-400">{lang === "fr" ? "Référence" : "Reference"}: {transaction.collectionReference || transaction.id}</p>
                  </div>
                ) : null}
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">{collectFlow ? (lang === "fr" ? "Bénéficiaire final à Maurice" : "Final beneficiary in Mauritius") : getText(lang, "common.beneficiary")}</p>
                  <p className="mt-1 font-semibold text-white">{transaction.beneficiary}</p>
                  <p className="mt-2 text-sm text-slate-300">{getText(lang, "details.beneficiaryContact")}: {transaction.beneficiaryContact}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-slate-400">{getText(lang, "details.financialBreakdown")}</p>
              <div className="mt-5 space-y-3 text-sm text-slate-200">
                <div className="flex items-center justify-between"><span>{getText(lang, "common.reference")}</span><span>{transaction.id}</span></div>
                <div className="flex items-center justify-between"><span>{lang === "fr" ? "Mode pricing utilisé" : "Pricing mode used"}</span><span className={`rounded-full border px-3 py-1 text-xs ${pricingModeMeta.tone}`}>{pricingModeMeta.label}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "common.rate")}</span><span>1 {transaction.sendCurrency} = {(transaction.rateUsed || corridorItem.rate).toFixed(transaction.receiveCurrency === "MUR" ? 4 : 2)} {transaction.receiveCurrency}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "details.createdAt")}</span><span>{transaction.createdAt}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "details.lastUpdate")}</span><span>{transaction.updatedAt}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "details.paymentSource")}</span><span>{transaction.paymentSource}</span></div>
                <div className="flex items-center justify-between"><span>{getText(lang, "details.destinationChannel")}</span><span>{transaction.method}</span></div>
                {!collectFlow ? <div className="flex items-center justify-between"><span>{lang === "fr" ? "Statut paiement admin" : "Admin payment status"}</span><span>{transaction.adminPaymentStatus === "approved" ? (lang === "fr" ? "Validé" : "Approved") : transaction.adminPaymentStatus === "rejected" ? (lang === "fr" ? "Rejeté" : "Rejected") : transaction.adminPaymentStatus === "info_requested" ? (lang === "fr" ? "Infos demandées" : "Info requested") : (lang === "fr" ? "En revue" : "In review")}</span></div> : null}
                {collectFlow ? <div className="flex items-center justify-between"><span>{lang === "fr" ? "Statut collecte MGA" : "MGA collection status"}</span><span>{transaction.collectionStatus || "pending"}</span></div> : null}
                {collectFlow ? <div className="flex items-center justify-between"><span>{lang === "fr" ? "Statut payout MUR" : "MUR payout status"}</span><span>{transaction.payoutStatus || "queued"}</span></div> : null}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">{getText(lang, "details.timeline")}</p>
            <div className="mt-5 space-y-3">
              {transaction.timeline.map((step) => (
                <div key={step.key} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${step.done ? "bg-emerald-400/15" : "bg-white/10"}`}>
                      {step.done ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : <Clock3 className="h-5 w-5 text-slate-400" />}
                    </div>
                    <p className="font-medium text-white">{timelineLabels[step.key]}</p>
                  </div>
                  <span className="text-sm text-slate-400">{step.at}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-400/10 to-blue-500/10 p-5">
            <div className={`mb-4 rounded-2xl border p-4 text-sm ${nextStep.tone}`}>
              <p className="font-semibold text-white">{nextStep.title}</p>
              <p className="mt-2 leading-6">{nextStep.text}</p>
              <p className="mt-2 text-xs text-slate-200">{nextStep.eta}</p>
            </div>
            <p className="text-sm text-slate-400">{getText(lang, "details.payout")}</p>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              {collectFlow ? (
                <>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-slate-400">{lang === "fr" ? "Collecte Ariary" : "Ariary collection"}</p><p className="mt-1 font-semibold">{transaction.collectionChannel}</p></div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-slate-400">{lang === "fr" ? "Compte admin" : "Admin account"}</p><p className="mt-1 font-semibold">{maskAccount(transaction.collectionAccount || "")}</p></div>
                </>
              ) : null}
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-slate-400">{getText(lang, "details.recipientAccount")}</p><p className="mt-1 font-semibold">{maskAccount(transaction.recipientAccount)}</p></div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-slate-400">{getText(lang, "common.method")}</p><p className="mt-1 font-semibold">{transaction.method}</p></div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <p className="text-slate-400">{lang === "fr" ? "Référence transaction" : "Transaction reference"}</p>
                <div className="mt-2 flex items-center gap-2">
                  <p className="font-semibold">{transaction.id}</p>
                  <QuickCopyButton value={transaction.id} lang={lang} />
                </div>
              </div>
              {!collectFlow ? (
                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
                  <p className="text-slate-400">{lang === "fr" ? "Preuve de paiement client" : "Customer payment proof"}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{transaction.paymentProofName || (lang === "fr" ? "Soumise" : "Submitted")}</p>
                      <p className="mt-1 text-xs text-slate-300">
                        {transaction.paymentProofType || (lang === "fr" ? "Type inconnu" : "Unknown type")}
                        {transaction.paymentProofSize ? ` · ${(transaction.paymentProofSize / 1024).toFixed(0)} KB` : ""}
                      </p>
                    </div>
                    {transaction.paymentProofPreview ? (
                      <a
                        href={transaction.paymentProofPreview}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-3 py-2 text-xs text-blue-100 hover:bg-blue-400/15"
                      >
                        {lang === "fr" ? "Ouvrir la preuve" : "Open proof"}
                      </a>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm text-slate-300">{transaction.paymentNote || (lang === "fr" ? "L’admin vérifie maintenant le paiement avant le payout bénéficiaire." : "The admin is now checking the payment before the beneficiary payout.")}</p>

                  {transaction.paymentProofPreview ? (
                    transaction.paymentProofType?.startsWith("image/") ? (
                      <img
                        src={transaction.paymentProofPreview}
                        alt="payment-proof-preview"
                        className="mt-4 max-h-[260px] w-full rounded-2xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 text-sm text-slate-300">
                        {lang === "fr" ? "Aperçu direct non disponible pour ce format. Utilise le bouton ci-dessus pour ouvrir le fichier." : "Direct preview is not available for this file type. Use the button above to open the file."}
                      </div>
                    )
                  ) : (
                    <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-slate-900/30 p-4 text-sm text-slate-400">
                      {lang === "fr" ? "Aucun aperçu disponible pour cette preuve." : "No preview available for this proof."}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">
                      {lang === "fr" ? "Preuve reçue" : "Proof received"}
                    </span>
                    <span className="rounded-full border border-blue-400/20 bg-blue-400/15 px-3 py-1 text-xs text-blue-300">
                      {lang === "fr" ? "Admin en vérification" : "Admin in review"}
                    </span>
                  </div>
                </div>
              ) : null}
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4"><p className="text-slate-400">{getText(lang, "details.sourceOfFunds")}</p><p className="mt-1 font-semibold">OK</p></div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">{getText(lang, "details.support")}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{getText(lang, "details.supportText")}</p>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
              <ReceiptText className="h-4 w-4" />
              {getText(lang, "details.raiseSupport")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileCard({ profileKey, lang, selected, onSelect }) {
  const profile = demoProfiles[profileKey];
  const Icon = roleIcon(profileKey);
  const textKey = `${profileKey}Text`;
  return (
    <button
      onClick={() => onSelect(profileKey)}
      className={`rounded-2xl border p-4 text-left transition ${selected ? "border-emerald-400/50 bg-emerald-400/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-white/10 p-2"><Icon className="h-4 w-4 text-white" /></div>
        <div>
          <p className="font-medium text-white">{getText(lang, `profiles.${profileKey}`)}</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">{getText(lang, `auth.${textKey}`)}</p>
        </div>
      </div>
    </button>
  );
}

function MfaModal({ open, lang, method, setMethod, code, setCode, error, onClose, onVerify, challenge }) {
  const copy =
    lang === "fr"
      ? {
          title: "Vérification à 2 facteurs",
          text: "Entre le code de démonstration pour compléter la vérification. Utilise 246810 ou 123456.",
          verify: "Vérifier le code",
          cancel: "Annuler",
          sms: "SMS",
          email: "Email",
          authenticator: "Authenticator",
          codeLabel: "Code à 6 chiffres",
          challengeLabel: "Contexte",
        }
      : {
          title: "Two-factor verification",
          text: "Enter the demo code to complete verification. Use 246810 or 123456.",
          verify: "Verify code",
          cancel: "Cancel",
          sms: "SMS",
          email: "Email",
          authenticator: "Authenticator",
          codeLabel: "6-digit code",
          challengeLabel: "Context",
        };

  const methods = [
    { key: "sms", label: copy.sms, icon: Smartphone },
    { key: "email", label: copy.email, icon: Mail },
    { key: "authenticator", label: copy.authenticator, icon: ShieldCheck },
  ];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="w-full max-w-lg rounded-[32px] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/50"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{copy.challengeLabel}</p>
                <h3 className="text-2xl font-semibold">{copy.title}</h3>
              </div>
              <button onClick={onClose} className="rounded-2xl border border-white/10 p-2 text-slate-300">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 p-4 text-sm text-blue-100">
              <p className="font-medium text-white">{challenge?.source === "login" ? "Login challenge" : "Step-up challenge"}</p>
              <p className="mt-1">{copy.text}</p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {methods.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => setMethod(item.key)}
                    className={`rounded-2xl border p-4 text-left transition ${method === item.key ? "border-emerald-400/50 bg-emerald-400/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                  >
                    <div className="mb-2 w-fit rounded-xl bg-white/10 p-2">
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-3">
              <label className="block text-sm text-slate-300">{copy.codeLabel}</label>
              <input
                value={code}
                maxLength={6}
                onChange={(e) => setCode(e.target.value.split("").filter((char) => char >= "0" && char <= "9").join("").slice(0, 6))}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 tracking-[0.4em] outline-none focus:border-emerald-400/60"
                placeholder="246810"
              />
              {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={onClose} className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                {copy.cancel}
              </button>
              <button onClick={onVerify} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
                <ShieldCheck className="h-4 w-4" />
                {copy.verify}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ForgotPasswordModal({
  open,
  lang,
  resetMethod,
  setResetMethod,
  resetIdentifier,
  setResetIdentifier,
  resetOtp,
  setResetOtp,
  newPasswordValue,
  setNewPasswordValue,
  confirmNewPassword,
  setConfirmNewPassword,
  forgotStep,
  forgotError,
  forgotSuccess,
  onClose,
  onSubmit,
  onBackToLogin,
}) {
  const copy =
    lang === "fr"
      ? {
          title: "Réinitialiser le mot de passe",
          step1Title: "Choisis comment récupérer l'accès",
          step1Text: "Entre l’email ou le numéro associé au compte. Un code de vérification sera envoyé en démo.",
          step2Title: "Entre le code reçu",
          step2Text: "Utilise le code démo 246810 pour continuer la réinitialisation.",
          step3Title: "Définis un nouveau mot de passe",
          step3Text: "Choisis un nouveau mot de passe puis confirme-le.",
          email: "Email",
          sms: "Téléphone",
          identifier: "Email ou numéro du compte",
          otp: "Code de vérification",
          newPassword: "Nouveau mot de passe",
          confirmPassword: "Confirmer le mot de passe",
          sendCode: "Envoyer le code",
          verifyCode: "Vérifier le code",
          resetNow: "Réinitialiser maintenant",
          backLogin: "Retour à la connexion",
          cancel: "Annuler",
        }
      : {
          title: "Reset password",
          step1Title: "Choose how to recover access",
          step1Text: "Enter the email or phone number linked to the account. A demo verification code will be sent.",
          step2Title: "Enter the received code",
          step2Text: "Use demo code 246810 to continue the reset flow.",
          step3Title: "Set a new password",
          step3Text: "Choose a new password and confirm it.",
          email: "Email",
          sms: "Phone",
          identifier: "Account email or number",
          otp: "Verification code",
          newPassword: "New password",
          confirmPassword: "Confirm password",
          sendCode: "Send code",
          verifyCode: "Verify code",
          resetNow: "Reset now",
          backLogin: "Back to login",
          cancel: "Cancel",
        };

  const stepTitle = forgotStep === 1 ? copy.step1Title : forgotStep === 2 ? copy.step2Title : copy.step3Title;
  const stepText = forgotStep === 1 ? copy.step1Text : forgotStep === 2 ? copy.step2Text : copy.step3Text;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="w-full max-w-lg rounded-[32px] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/50"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{copy.title}</p>
                <h3 className="text-2xl font-semibold">{stepTitle}</h3>
              </div>
              <button onClick={onClose} className="rounded-2xl border border-white/10 p-2 text-slate-300">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 p-4 text-sm text-blue-100">
              {stepText}
            </div>

            {forgotStep === 1 ? (
              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 p-1">
                  {[
                    { key: "email", label: copy.email },
                    { key: "sms", label: copy.sms },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setResetMethod(item.key)}
                      className={`rounded-2xl px-4 py-2.5 text-sm font-medium ${resetMethod === item.key ? "bg-white text-slate-950" : "text-slate-300"}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <input
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-emerald-400/60"
                  placeholder={copy.identifier}
                />
              </div>
            ) : null}

            {forgotStep === 2 ? (
              <div className="mt-5 space-y-4">
                <input
                  value={resetOtp}
                  maxLength={6}
                  onChange={(e) => setResetOtp(e.target.value.split("").filter((char) => char >= "0" && char <= "9").join("").slice(0, 6))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 tracking-[0.4em] outline-none focus:border-emerald-400/60"
                  placeholder="246810"
                />
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-400">
                  {lang === "fr" ? "Canal choisi" : "Selected channel"}: {resetMethod === "email" ? copy.email : copy.sms} · {resetIdentifier || "—"}
                </div>
              </div>
            ) : null}

            {forgotStep === 3 ? (
              <div className="mt-5 space-y-4">
                <input
                  type="password"
                  value={newPasswordValue}
                  onChange={(e) => setNewPasswordValue(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-emerald-400/60"
                  placeholder={copy.newPassword}
                />
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-emerald-400/60"
                  placeholder={copy.confirmPassword}
                />
              </div>
            ) : null}

            {forgotError ? <p className="mt-4 text-sm text-rose-300">{forgotError}</p> : null}
            {forgotSuccess ? <p className="mt-4 text-sm text-emerald-300">{forgotSuccess}</p> : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button onClick={forgotSuccess ? onBackToLogin : onClose} className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                {forgotSuccess ? copy.backLogin : copy.cancel}
              </button>
              {!forgotSuccess ? (
                <button onClick={onSubmit} className="w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">
                  {forgotStep === 1 ? copy.sendCode : forgotStep === 2 ? copy.verifyCode : copy.resetNow}
                </button>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function AuthModal({ open, onClose, authMode, setAuthMode, lang, selectedProfile, setSelectedProfile, onLogin, onOpenForgotPassword, rememberDevice, setRememberDevice }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="w-full max-w-2xl rounded-[32px] border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/50"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{getText(lang, "auth.access")}</p>
                <h3 className="text-2xl font-semibold">{authMode === "login" ? getText(lang, "auth.login") : getText(lang, "auth.register")}</h3>
              </div>
              <button onClick={onClose} className="rounded-2xl border border-white/10 p-2 text-slate-300">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 p-1">
              <button onClick={() => setAuthMode("login")} className={`rounded-2xl px-4 py-2.5 text-sm font-medium ${authMode === "login" ? "bg-white text-slate-950" : "text-slate-300"}`}>
                {getText(lang, "auth.login")}
              </button>
              <button onClick={() => setAuthMode("register")} className={`rounded-2xl px-4 py-2.5 text-sm font-medium ${authMode === "register" ? "bg-white text-slate-950" : "text-slate-300"}`}>
                {getText(lang, "auth.register")}
              </button>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-4">
                {authMode === "register" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" placeholder={getText(lang, "auth.firstName")} />
                    <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" placeholder={getText(lang, "auth.lastName")} />
                  </div>
                ) : null}
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" placeholder={getText(lang, "auth.email")} />
                {authMode === "register" ? <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none" placeholder={getText(lang, "auth.phone")} /> : null}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pr-12 outline-none"
                    placeholder={getText(lang, "auth.password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-slate-900" />
                    <span>{getText(lang, "auth.remember")}</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={() => setRememberDevice((prev) => !prev)}
                      className="h-4 w-4 rounded border-white/20 bg-slate-900"
                    />
                    <span>{getText(lang, "auth.rememberDevice")}</span>
                  </label>
                </div>
                <div className="flex items-center justify-end text-sm text-slate-400">
                  <button type="button" onClick={onOpenForgotPassword} className="text-blue-300 hover:text-blue-200">
                    {getText(lang, "auth.forgot")}
                  </button>
                </div>
                {authMode === "register" ? (
                  <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-100">{getText(lang, "auth.hint")}</div>
                ) : null}
                <button
                  onClick={() => onLogin(selectedProfile)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-slate-950"
                >
                  {authMode === "login" ? <Lock className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                  {authMode === "login" ? getText(lang, "auth.loginBtn") : getText(lang, "auth.registerBtn")}
                </button>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">{getText(lang, "auth.chooseProfile")}</p>
                <div className="mt-4 grid gap-3">
                  {Object.keys(demoProfiles).map((profileKey) => (
                    <ProfileCard key={profileKey} profileKey={profileKey} lang={lang} selected={selectedProfile === profileKey} onSelect={setSelectedProfile} />
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-blue-400/20 bg-blue-400/10 p-3 text-sm text-blue-100">
                  {getText(lang, "auth.demoAccess")}: {demoProfiles[selectedProfile].name}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function MoriMadaExchangeMVP() {
  const [currentScreen, setCurrentScreen] = useState("landing");
  const [openAuth, setOpenAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lang, setLang] = useState("fr");
  const [selectedProfile, setSelectedProfile] = useState("personal");
  const [currentUser, setCurrentUser] = useState(demoProfiles.personal);
  const [beneficiariesData, setBeneficiariesData] = useState(initialBeneficiaries);
  const [beneficiaryForm, setBeneficiaryForm] = useState({
    name: "",
    country: "Madagascar",
    channel: "Orange Money",
    phone: "",
    account: "",
  });
  const [beneficiaryFormErrors, setBeneficiaryFormErrors] = useState({});
  const [selectedTransaction, setSelectedTransaction] = useState(quickTransactions[0]);
  const [transactionsData, setTransactionsData] = useState(quickTransactions);
  const [lastSuccessTransaction, setLastSuccessTransaction] = useState(null);
  const [adminState, setAdminState] = useState(adminQueues);
  const [auditEvents, setAuditEvents] = useState(initialAuditEvents);
  const [sessionLocked, setSessionLocked] = useState(false);
  const [showAccessDenied, setShowAccessDenied] = useState(false);
  const [mfaChallenge, setMfaChallenge] = useState(null);
  const [mfaMethod, setMfaMethod] = useState("sms");
  const [mfaCode, setMfaCode] = useState("");
  const [mfaError, setMfaError] = useState("");
  const [mfaVerifiedAt, setMfaVerifiedAt] = useState("—");
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [resetMethod, setResetMethod] = useState("email");
  const [resetIdentifier, setResetIdentifier] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPasswordValue, setNewPasswordValue] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [forgotSuccess, setForgotSuccess] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [trustedDevice, setTrustedDevice] = useState(false);
  const [trustedDevices, setTrustedDevices] = useState(initialTrustedDevices);
  const [adminSettings, setAdminSettings] = useState(initialAdminSettings);
  const [liquidityPools, setLiquidityPools] = useState(initialLiquidityPools);
  const [pricingConfig, setPricingConfig] = useState(initialPricingControls);
  const [pricingSnapshots, setPricingSnapshots] = useState([]);
  const [savedRoutingPreferences, setSavedRoutingPreferences] = useState({
    personal: "recommended",
    business: "recommended",
    admin: "recommended",
    compliance: "recommended",
  });
  const activeCorridors = useMemo(() => buildCorridorConfigs(pricingConfig), [pricingConfig]);
  const [transferForm, setTransferForm] = useState({
    corridor: "mauriceToMada",
    amount: 1000,
    collectionMethod: "mVola Admin",
    beneficiaryMode: "regular",
    beneficiary: "Rasoa Rakoto",
    method: corridors.mauriceToMada.methods[0],
    paymentMethod: "juice",
    routingPriority: "recommended",
    autoApplyPriority: true,
    reference: "Support family",
    paymentConfirmed: false,
    paymentProofName: "",
    paymentProofPreview: "",
    paymentProofType: "",
    paymentProofSize: 0,
    paymentNote: "",
    irregularBeneficiary: {
      name: "",
      country: "Madagascar",
      channel: corridors.mauriceToMada.methods[0],
      phone: "",
      account: "",
    },
  });

  const addAuditEvent = ({ actor, role, action, target, result, channel }) => {
    setAuditEvents((prev) => [createAuditEvent({ actor, role, action, target, result, channel }), ...prev].slice(0, 80));
  };

  const navigateTo = (screen) => {
    if (!canAccessScreen(currentUser?.role, screen)) {
      if (currentUser) {
        addAuditEvent({
          actor: currentUser.name,
          role: currentUser.role,
          action: "Access denied",
          target: screen,
          result: "Blocked",
          channel: "UI",
        });
      }
      setShowAccessDenied(true);
      setCurrentScreen(firstAllowedScreen(currentUser?.role));
      return;
    }

    if (currentUser && screen !== currentScreen && ["security", "details", "admin", "history", "checkout", "success"].includes(screen)) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Screen opened",
        target: screen,
        result: "Success",
        channel: "UI",
      });
    }

    setShowAccessDenied(false);
    setCurrentScreen(screen);
  };

  const startMfaChallenge = (source = "security") => {
    if (!currentUser) return;
    const defaultMethod = currentUser.role === "admin" || currentUser.role === "compliance" ? "authenticator" : "sms";
    setMfaMethod(defaultMethod);
    setMfaCode("");
    setMfaError("");
    setMfaChallenge({
      source,
      nextScreen: source === "login" ? (currentUser.role === "admin" || currentUser.role === "compliance" ? "admin" : "dashboard") : currentScreen,
    });
    addAuditEvent({
      actor: currentUser.name,
      role: currentUser.role,
      action: "2FA challenge issued",
      target: source === "login" ? "Login" : "Security Center",
      result: "Pending",
      channel: defaultMethod,
    });
  };

  const handleConfirmPayment = () => {
    const generated = buildGeneratedTransaction(transferForm, beneficiariesData, lang, activeCorridors, adminSettings);
    const liquidityKey = getLiquidityKey(generated.corridor, generated.method);
    const now = new Date();
    const updatedAt = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    setLiquidityPools((prev) => ({
      ...prev,
      [liquidityKey]: {
        ...(prev[liquidityKey] || { corridor: generated.corridor, channel: generated.method, payoutCurrency: generated.receiveCurrency, available: 0 }),
        available: Math.max((prev[liquidityKey]?.available || 0) - generated.amountReceived, 0),
        updatedAt,
      },
    }));
    setTransactionsData((prev) => [generated, ...prev]);
    setAdminState((prev) => ({
      ...prev,
      transactions: [buildAdminQueueTransactionItem(generated, lang), ...prev.transactions.filter((item) => item.id !== generated.id)],
    }));
    setSelectedTransaction(generated);
    setLastSuccessTransaction(generated);
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Transfer created",
        target: generated.id,
        result: "Success",
        channel: transferForm.paymentMethod,
      });
    }
    navigateTo("success");
  };

  const handleTopUpLiquidity = (corridorKey, channel, payoutCurrency) => {
    const key = getLiquidityKey(corridorKey, channel);
    const increment = payoutCurrency === "MGA" ? 500000 : 5000;
    const now = new Date();
    const updatedAt = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    setLiquidityPools((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || { corridor: corridorKey, channel: normalizePayoutChannel(channel), payoutCurrency, available: 0 }),
        available: (prev[key]?.available || 0) + increment,
        updatedAt,
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Liquidity topped up",
        target: `${normalizePayoutChannel(channel)} · ${corridorKey}`,
        result: "Success",
        channel: payoutCurrency,
      });
    }
  };

  const handleAdjustLiquidity = (corridorKey, channel, payoutCurrency, delta, note = "") => {
    const key = getLiquidityKey(corridorKey, channel);
    const now = new Date();
    const updatedAt = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    setLiquidityPools((prev) => {
      const currentValue = Number(prev[key]?.available || 0);
      const nextValue = Math.max(currentValue + Number(delta || 0), 0);
      return {
        ...prev,
        [key]: {
          ...(prev[key] || { corridor: corridorKey, channel: normalizePayoutChannel(channel), payoutCurrency, available: 0 }),
          available: nextValue,
          updatedAt,
        },
      };
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: Number(delta) >= 0 ? "Liquidity increased" : "Liquidity reduced",
        target: `${normalizePayoutChannel(channel)} · ${corridorKey}${note ? ` · Note: ${note}` : ""}`,
        result: "Success",
        channel: payoutCurrency,
      });
    }
  };

  const handleRestoreLiquidity = (corridorKey, channel = null, note = "") => {
    const now = new Date();
    const updatedAt = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

    setLiquidityPools((prev) => {
      const next = { ...prev };
      const entriesToRestore = channel
        ? [normalizePayoutChannel(channel)]
        : Object.values(initialLiquidityPools)
            .filter((entry) => entry.corridor === corridorKey)
            .map((entry) => normalizePayoutChannel(entry.channel));

      entriesToRestore.forEach((entryChannel) => {
        const key = getLiquidityKey(corridorKey, entryChannel);
        const initialEntry = initialLiquidityPools[key];
        if (!initialEntry) return;
        next[key] = {
          ...initialEntry,
          updatedAt,
        };
      });

      return next;
    });

    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: channel ? "Liquidity restored" : "Corridor liquidity restored",
        target: channel ? `${normalizePayoutChannel(channel)} · ${corridorKey}${note ? ` · Note: ${note}` : ""}` : `${corridorKey}${note ? ` · Note: ${note}` : ""}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handlePricingFieldChange = (corridorKey, field, value) => {
    setPricingConfig((prev) => ({
      ...prev,
      [corridorKey]: {
        ...prev[corridorKey],
        [field]: Number(value),
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Pricing updated",
        target: `${corridorKey} · ${field}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handlePricingModeChange = (corridorKey, modeKey) => {
    const preset = pricingModePresets[corridorKey]?.[modeKey];
    if (!preset) return;
    setPricingConfig((prev) => ({
      ...prev,
      [corridorKey]: {
        ...prev[corridorKey],
        ...preset,
        mode: modeKey,
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Pricing mode changed",
        target: `${corridorKey} · ${modeKey}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handleResetPricingPreset = (corridorKey) => {
    const currentMode = pricingConfig[corridorKey]?.mode || "normal";
    const preset = pricingModePresets[corridorKey]?.[currentMode] || pricingModePresets[corridorKey]?.normal;
    if (!preset) return;
    setPricingConfig((prev) => ({
      ...prev,
      [corridorKey]: {
        ...prev[corridorKey],
        ...preset,
        mode: currentMode,
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Pricing reset to preset",
        target: `${corridorKey} · ${currentMode}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handleSavePricingSnapshot = (corridorKey) => {
    const now = new Date();
    const stamp = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    const snapshot = {
      id: `SNAP-${Date.now()}`,
      corridorKey,
      savedAt: stamp,
      config: { ...pricingConfig[corridorKey] },
    };
    setPricingSnapshots((prev) => [snapshot, ...prev].slice(0, 8));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Pricing snapshot saved",
        target: `${corridorKey} · ${pricingConfig[corridorKey]?.mode || "manual"}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handleApplyPricingSnapshot = (snapshotId) => {
    const snapshot = pricingSnapshots.find((item) => item.id === snapshotId);
    if (!snapshot) return;
    setPricingConfig((prev) => ({
      ...prev,
      [snapshot.corridorKey]: {
        ...prev[snapshot.corridorKey],
        ...snapshot.config,
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Pricing snapshot applied",
        target: `${snapshot.corridorKey} · ${snapshot.savedAt}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handleRoutingPriorityChange = (priority) => {
    setTransferForm((prev) => ({ ...prev, routingPriority: priority }));
    if (currentUser?.role) {
      setSavedRoutingPreferences((prev) => ({
        ...prev,
        [currentUser.role]: priority,
      }));
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Routing priority updated",
        target: priority,
        result: "Success",
        channel: "Transfer form",
      });
    }
  };

  const handleLogin = (profileKey) => {
    const user = demoProfiles[profileKey];
    setCurrentUser(user);
    setTrustedDevice(rememberDevice);
    if (rememberDevice) {
      setTrustedDevices((prev) => {
        const now = new Date();
        const stamp = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
        const next = prev.map((device, index) => ({
          ...device,
          current: index === 0,
          status: index === 0 ? "active" : device.status,
          removedAt: index === 0 ? "" : device.removedAt,
          lastSeen: index === 0 ? stamp : device.lastSeen,
        }));
        if (next.length === 0) {
          return [{ id: `DEV-${Date.now()}`, name: "Chrome · Windows 11", location: "Port Louis, Mauritius", lastSeen: stamp, current: true, status: "active", removedAt: "" }];
        }
        return next;
      });
    }
    setSessionLocked(false);
    setShowAccessDenied(false);
    setOpenAuth(false);
    setCurrentScreen("landing");
    const defaultMethod = user.role === "admin" || user.role === "compliance" ? "authenticator" : "sms";
    setMfaMethod(defaultMethod);
    setMfaCode("");
    setMfaError("");
    setMfaChallenge({
      source: "login",
      nextScreen: user.role === "admin" || user.role === "compliance" ? "admin" : "dashboard",
    });
    addAuditEvent({
      actor: user.name,
      role: user.role,
      action: "Login initiated",
      target: "2FA",
      result: "Pending",
      channel: defaultMethod,
    });
    if (rememberDevice) {
      addAuditEvent({
        actor: user.name,
        role: user.role,
        action: "Trusted device remembered",
        target: "Authentication",
        result: "Success",
        channel: "Device",
      });
    }
  };

  const handleVerifyMfa = () => {
    if (!currentUser || !mfaChallenge) return;
    const valid = ["246810", "123456"].includes(mfaCode.trim());
    if (!valid) {
      const message = lang === "fr" ? "Code invalide. Utilise 246810 pour la démo." : "Invalid code. Use 246810 for the demo.";
      setMfaError(message);
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "2FA verification",
        target: mfaChallenge.source === "login" ? "Login" : "Security Center",
        result: "Failed",
        channel: mfaMethod,
      });
      return;
    }

    const now = new Date();
    const stamp = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
    setMfaVerifiedAt(stamp);
    setMfaError("");
    setMfaCode("");
    addAuditEvent({
      actor: currentUser.name,
      role: currentUser.role,
      action: "2FA verification",
      target: mfaChallenge.source === "login" ? "Login" : "Security Center",
      result: "Success",
      channel: mfaMethod,
    });
    const nextScreen = mfaChallenge.nextScreen || "dashboard";
    setMfaChallenge(null);
    setCurrentScreen(nextScreen);
  };

  const handleCloseMfa = () => {
    if (currentUser && mfaChallenge) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "2FA challenge closed",
        target: mfaChallenge.source === "login" ? "Login" : "Security Center",
        result: "Cancelled",
        channel: mfaMethod,
      });
    }
    const wasLoginChallenge = mfaChallenge?.source === "login";
    setMfaChallenge(null);
    setMfaCode("");
    setMfaError("");
    if (wasLoginChallenge) {
      setCurrentUser(null);
      setCurrentScreen("landing");
    }
  };

  const openForgotPassword = () => {
    setForgotPasswordOpen(true);
    setForgotStep(1);
    setResetMethod("email");
    setResetIdentifier("");
    setResetOtp("");
    setNewPasswordValue("");
    setConfirmNewPassword("");
    setForgotError("");
    setForgotSuccess("");
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Password reset opened",
        target: "Authentication",
        result: "Pending",
        channel: "Web",
      });
    }
  };

  const closeForgotPassword = () => {
    setForgotPasswordOpen(false);
    setForgotError("");
    setForgotSuccess("");
  };

  const handleForgotPasswordSubmit = () => {
    if (forgotStep === 1) {
      if (!resetIdentifier.trim()) {
        setForgotError(lang === "fr" ? "Entre un email ou un numéro pour continuer." : "Enter an email or number to continue.");
        return;
      }
      setForgotError("");
      setForgotStep(2);
      return;
    }

    if (forgotStep === 2) {
      if (resetOtp.trim() !== "246810") {
        setForgotError(lang === "fr" ? "Code invalide. Utilise 246810 pour la démo." : "Invalid code. Use 246810 for the demo.");
        return;
      }
      setForgotError("");
      setForgotStep(3);
      return;
    }

    if (!newPasswordValue || !confirmNewPassword) {
      setForgotError(lang === "fr" ? "Entre et confirme le nouveau mot de passe." : "Enter and confirm the new password.");
      return;
    }
    if (newPasswordValue.length < 6) {
      setForgotError(lang === "fr" ? "Le nouveau mot de passe doit contenir au moins 6 caractères." : "The new password must contain at least 6 characters.");
      return;
    }
    if (newPasswordValue !== confirmNewPassword) {
      setForgotError(lang === "fr" ? "Les mots de passe ne correspondent pas." : "Passwords do not match.");
      return;
    }

    setForgotError("");
    setForgotSuccess(lang === "fr" ? "Mot de passe réinitialisé avec succès. Tu peux retourner à la connexion." : "Password reset successfully. You can return to login.");
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Password reset completed",
        target: "Authentication",
        result: "Success",
        channel: resetMethod,
      });
    }
  };

  const backForgotPasswordToLogin = () => {
    setForgotPasswordOpen(false);
    setOpenAuth(true);
    setAuthMode("login");
    setForgotStep(1);
    setForgotError("");
    setForgotSuccess("");
    setResetOtp("");
    setNewPasswordValue("");
    setConfirmNewPassword("");
  };

  const handleLogout = () => {
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Logout",
        target: "Session",
        result: "Success",
        channel: "Web",
      });
    }
    setCurrentUser(null);
    setTrustedDevice(false);
    setSessionLocked(false);
    setShowAccessDenied(false);
    setMfaChallenge(null);
    setCurrentScreen("landing");
  };

  const handleRemoveTrustedDevice = (deviceId) => {
    const removed = trustedDevices.find((device) => device.id === deviceId);
    if (!removed || removed.current || removed.status === "removed") return;
    const now = new Date();
    const stamp = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    setTrustedDevices((prev) => prev.map((device) => device.id === deviceId ? { ...device, status: "removed", removedAt: stamp, current: false } : device));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Trusted device removed",
        target: removed.name,
        result: "Success",
        channel: "Security Center",
      });
    }
  };

  const handleRemoveAllOtherTrustedDevices = () => {
    const removableDevices = trustedDevices.filter((device) => !device.current && device.status !== "removed");
    if (removableDevices.length === 0) return;
    const now = new Date();
    const stamp = `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    setTrustedDevices((prev) => prev.map((device) => (!device.current && device.status !== "removed") ? { ...device, status: "removed", removedAt: stamp } : device));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "All other trusted devices removed",
        target: `${removableDevices.length} device(s)` ,
        result: "Success",
        channel: "Security Center",
      });
    }
  };

  const handleRestoreTrustedDevice = (deviceId) => {
    const restored = trustedDevices.find((device) => device.id === deviceId);
    if (!restored || restored.status !== "removed") return;
    setTrustedDevices((prev) => prev.map((device) => device.id === deviceId ? { ...device, status: "active", removedAt: "", current: false } : device));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Trusted device restored",
        target: restored.name,
        result: "Success",
        channel: "Security Center",
      });
    }
  };

  const handleLockSession = () => {
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Session locked",
        target: "Security Center",
        result: "Success",
        channel: "Manual",
      });
    }
    setSessionLocked(true);
  };

  const handleUnlockSession = () => {
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Session unlocked",
        target: "Security Center",
        result: "Success",
        channel: "Web",
      });
    }
    setSessionLocked(false);
  };

  const handleAddBeneficiary = () => {
    const errors = {};

    if (!beneficiaryForm.name.trim()) {
      errors.name = lang === "fr" ? "Le nom est obligatoire." : "Name is required.";
    }

    const accountError = validatePayoutIdentifier(beneficiaryForm.channel, beneficiaryForm.account, lang);
    if (accountError) {
      errors.account = accountError;
    }

    if (Object.keys(errors).length > 0) {
      setBeneficiaryFormErrors(errors);
      return;
    }

    setBeneficiaryFormErrors({});
    const newItem = {
      id: `BEN-${Date.now()}`,
      name: beneficiaryForm.name.trim(),
      ...getCountryFields(beneficiaryForm.country || "Madagascar"),
      channel: beneficiaryForm.channel || "Orange Money",
      phone: beneficiaryForm.phone,
      account: beneficiaryForm.account || "Manual entry",
      badge: "recent",
      kind: "regular",
      favorite: false,
    };
    setBeneficiariesData((prev) => [newItem, ...prev]);
    setTransferForm((prev) => matchesDestinationCountry(newItem, prev.corridor)
      ? { ...prev, beneficiary: newItem.name, beneficiaryMode: "regular", method: newItem.channel || prev.method }
      : prev);
    setBeneficiaryForm({
      name: "",
      country: "Madagascar",
      channel: "Orange Money",
      phone: "",
      account: "",
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Beneficiary added",
        target: newItem.name,
        result: "Success",
        channel: "Profile",
      });
    }
  };

  const handleSaveIrregularBeneficiary = () => {
    const data = transferForm.irregularBeneficiary;

    if (!data.name?.trim()) return;
    if (validatePayoutIdentifier(data.channel || transferForm.method, data.account, lang)) return;

    const newItem = {
      id: `BEN-${Date.now()}`,
      name: data.name.trim(),
      ...getCountryFields(data.country || "Madagascar"),
      channel: data.channel || transferForm.method,
      phone: data.phone,
      account: data.account || "Manual entry",
      badge: "recent",
      kind: "regular",
      favorite: false,
    };

    setBeneficiariesData((prev) => [newItem, ...prev]);
    setTransferForm((prev) => ({
      ...prev,
      beneficiaryMode: "regular",
      beneficiary: newItem.name,
      method: newItem.channel || prev.method,
      irregularBeneficiary: {
        name: "",
        country: prev.corridor === "mauriceToMada" ? "Madagascar" : "Mauritius",
        channel: prev.method,
        phone: "",
        account: "",
      },
    }));

    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "One-off beneficiary saved",
        target: newItem.name,
        result: "Success",
        channel: "Transfer form",
      });
    }
  };

  const handleToggleFavoriteBeneficiary = (beneficiaryId) => {
    const beneficiary = beneficiariesData.find((item) => item.id === beneficiaryId);
    if (!beneficiary) return;
    setBeneficiariesData((prev) => prev.map((item) => item.id === beneficiaryId ? { ...item, favorite: !item.favorite } : item));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: beneficiary.favorite ? "Beneficiary unfavorited" : "Beneficiary favorited",
        target: beneficiary.name,
        result: "Success",
        channel: "Beneficiaries",
      });
    }
  };

  const handleDeleteBeneficiary = (beneficiaryId) => {
    const beneficiary = beneficiariesData.find((item) => item.id === beneficiaryId);
    if (!beneficiary) return;
    const nextBeneficiaries = beneficiariesData.filter((item) => item.id !== beneficiaryId);
    setBeneficiariesData(nextBeneficiaries);
    setTransferForm((prev) => {
      if (prev.beneficiary !== beneficiary.name) return prev;
      const fallback = nextBeneficiaries.find((item) => matchesDestinationCountry(item, prev.corridor)) || null;
      return {
        ...prev,
        beneficiary: fallback?.name || "",
        method: fallback?.channel || prev.method,
      };
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Beneficiary deleted",
        target: beneficiary.name,
        result: "Success",
        channel: "Beneficiaries",
      });
    }
  };

  const handleSaveBeneficiaryEdit = (beneficiaryId, payload) => {
    const existing = beneficiariesData.find((item) => item.id === beneficiaryId);
    if (!existing) return;
    const nextFields = {
      name: payload.name,
      ...getCountryFields(payload.country || existing.countryEn || "Madagascar"),
      channel: payload.channel,
      account: payload.account,
    };
    setBeneficiariesData((prev) => prev.map((item) => item.id === beneficiaryId ? { ...item, ...nextFields } : item));
    setTransferForm((prev) => {
      if (prev.beneficiary !== existing.name) return prev;
      const editedBeneficiary = { ...existing, ...nextFields };
      if (matchesDestinationCountry(editedBeneficiary, prev.corridor)) {
        return { ...prev, beneficiary: nextFields.name, method: nextFields.channel || prev.method };
      }
      const fallback = beneficiariesData.find((item) => item.id !== beneficiaryId && matchesDestinationCountry(item, prev.corridor)) || null;
      return {
        ...prev,
        beneficiary: fallback?.name || "",
        method: fallback?.channel || prev.method,
      };
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Beneficiary updated",
        target: `${existing.name} → ${nextFields.name}`,
        result: "Success",
        channel: "Beneficiaries",
      });
    }
  };

  const handlePaymentProofSelect = (file) => {
    if (!file) return;
    setTransferForm((prev) => {
      return {
        ...prev,
        paymentProofName: file.name,
        paymentProofPreview: URL.createObjectURL(file),
        paymentProofType: file.type || "",
        paymentProofSize: file.size || 0,
        paymentConfirmed: false,
      };
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Payment proof attached",
        target: file.name,
        result: "Success",
        channel: "Checkout",
      });
    }
  };

  const handleRemovePaymentProof = () => {
    setTransferForm((prev) => {
      return {
        ...prev,
        paymentProofName: "",
        paymentProofPreview: "",
        paymentProofType: "",
        paymentProofSize: 0,
        paymentConfirmed: false,
      };
    });
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Payment proof removed",
        target: "Checkout",
        result: "Success",
        channel: "Checkout",
      });
    }
  };

  const handleAdminSettingsChange = (section, field, value) => {
    setAdminSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: "Admin contact setting updated",
        target: `${section}.${field}`,
        result: "Success",
        channel: "Back-office",
      });
    }
  };

  const handleAdminAction = (id, action, adminNote = "") => {
    const nextStatus = action === "approve" ? "completed" : "review";
    const updateQueue = (items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              status: nextStatus,
              note: `${action === "approve"
                ? getText(lang, "admin.approveText")
                : action === "reject"
                  ? getText(lang, "admin.rejectText")
                  : getText(lang, "admin.requestInfoText")}${adminNote ? ` · ${adminNote}` : ""}`,
            }
          : item,
      );

    setAdminState((prev) => ({
      transactions: updateQueue(prev.transactions),
      users: updateQueue(prev.users),
    }));

    let updatedTransactionSnapshot = null;
    setTransactionsData((prev) => prev.map((tx) => {
      if (tx.id !== id) return tx;
      updatedTransactionSnapshot = syncTransactionWithAdminDecision(tx, action, adminNote, lang);
      return updatedTransactionSnapshot;
    }));

    setSelectedTransaction((prev) => {
      if (!prev || prev.id !== id) return prev;
      return updatedTransactionSnapshot || syncTransactionWithAdminDecision(prev, action, adminNote, lang);
    });

    setLastSuccessTransaction((prev) => {
      if (!prev || prev.id !== id) return prev;
      return updatedTransactionSnapshot || syncTransactionWithAdminDecision(prev, action, adminNote, lang);
    });

    if (currentUser) {
      addAuditEvent({
        actor: currentUser.name,
        role: currentUser.role,
        action: action === "approve" ? "Approval action" : action === "reject" ? "Reject action" : "Request info action",
        target: `${id}${adminNote ? ` · Note: ${adminNote}` : ""}`,
        result: action === "approve" ? "Approved" : action === "reject" ? "Rejected" : "Pending",
        channel: "Back-office",
      });
    }
  };

  useEffect(() => {
    if (!currentUser?.role) return;
    setTransferForm((prev) => ({
      ...prev,
      routingPriority: savedRoutingPreferences[currentUser.role] || "recommended",
    }));
  }, [currentUser, savedRoutingPreferences]);

  useEffect(() => {
    if (!currentUser) return undefined;
    let timeoutId;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setSessionLocked(true);
        setAuditEvents((prev) => [
          createAuditEvent({
            actor: currentUser.name,
            role: currentUser.role,
            action: "Session auto-lock",
            target: "Sensitive area",
            result: "Success",
            channel: "Timeout",
          }),
          ...prev,
        ].slice(0, 80));
      }, 90000);
    };

    const events = ["mousemove", "keydown", "click", "touchstart"];
    events.forEach((eventName) => window.addEventListener(eventName, resetTimer));
    resetTimer();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach((eventName) => window.removeEventListener(eventName, resetTimer));
    };
  }, [currentUser]);

  useEffect(() => {
    if (sessionLocked && sensitiveScreens.has(currentScreen)) {
      setCurrentScreen(firstAllowedScreen(currentUser?.role));
    }
  }, [sessionLocked, currentScreen, currentUser]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_22%),radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <TopNav
          setOpenAuth={setOpenAuth}
          setMobileMenu={setMobileMenu}
          currentScreen={currentScreen}
          navigateTo={navigateTo}
          lang={lang}
          setLang={setLang}
          currentUser={currentUser}
          onLogout={handleLogout}
          trustedDevice={trustedDevice}
        />

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hidden lg:block">
            <Sidebar currentScreen={currentScreen} navigateTo={navigateTo} lang={lang} currentUser={currentUser} />
          </div>

          <main className="space-y-6">
            {showAccessDenied ? <AccessDeniedScreen lang={lang} onBack={() => setShowAccessDenied(false)} /> : null}
            {currentScreen === "landing" && <Landing setCurrentScreen={navigateTo} setOpenAuth={setOpenAuth} lang={lang} />}
            {currentScreen === "dashboard" && <LiveDashboardScreen setCurrentScreen={navigateTo} lang={lang} setSelectedTransaction={setSelectedTransaction} currentUser={currentUser} transactionsData={transactionsData} />}
            {currentScreen === "send" && <SendMoneyScreen transferForm={transferForm} setTransferForm={setTransferForm} lang={lang} setCurrentScreen={navigateTo} beneficiariesData={beneficiariesData} onSaveIrregularBeneficiary={handleSaveIrregularBeneficiary} liquidityPools={liquidityPools} activeCorridors={activeCorridors} adminSettings={adminSettings} />}
            {currentScreen === "checkout" && <CheckoutScreen transferForm={transferForm} setTransferForm={setTransferForm} lang={lang} setCurrentScreen={navigateTo} onConfirmPayment={handleConfirmPayment} beneficiariesData={beneficiariesData} activeCorridors={activeCorridors} adminSettings={adminSettings} onPaymentProofSelect={handlePaymentProofSelect} onRemovePaymentProof={handleRemovePaymentProof} />}
            {currentScreen === "success" && <SuccessScreen transaction={lastSuccessTransaction} lang={lang} setCurrentScreen={navigateTo} setSelectedTransaction={setSelectedTransaction} />}
            {currentScreen === "beneficiaries" && <BeneficiariesScreen lang={lang} beneficiariesData={beneficiariesData} beneficiaryForm={beneficiaryForm} beneficiaryFormErrors={beneficiaryFormErrors} setBeneficiaryForm={setBeneficiaryForm} onAddBeneficiary={handleAddBeneficiary} onDeleteBeneficiary={handleDeleteBeneficiary} onToggleFavoriteBeneficiary={handleToggleFavoriteBeneficiary} onSaveBeneficiaryEdit={handleSaveBeneficiaryEdit} />}
            {currentScreen === "history" && <HistoryScreen lang={lang} setCurrentScreen={navigateTo} setSelectedTransaction={setSelectedTransaction} transactionsData={transactionsData} />}
            {currentScreen === "security" && (
              <SecurityCenterScreen
                lang={lang}
                currentUser={currentUser}
                sessionLocked={sessionLocked}
                onLockSession={handleLockSession}
                onUnlockSession={handleUnlockSession}
                onStartMfa={() => startMfaChallenge("security")}
                auditEvents={auditEvents}
                mfaVerifiedAt={mfaVerifiedAt}
                trustedDevice={trustedDevice}
                trustedDevices={trustedDevices}
                onRemoveTrustedDevice={handleRemoveTrustedDevice}
                onRemoveAllOtherTrustedDevices={handleRemoveAllOtherTrustedDevices}
                onRestoreTrustedDevice={handleRestoreTrustedDevice}
              />
            )}
            {currentScreen === "kyc" && <KycScreen lang={lang} />}
            {currentScreen === "admin" && <AdminScreen lang={lang} currentUser={currentUser} adminState={adminState} onAdminAction={handleAdminAction} auditEvents={auditEvents} pricingConfig={pricingConfig} activeCorridors={activeCorridors} liquidityPools={liquidityPools} onPricingFieldChange={handlePricingFieldChange} onPricingModeChange={handlePricingModeChange} onResetPricingPreset={handleResetPricingPreset} onSavePricingSnapshot={handleSavePricingSnapshot} pricingSnapshots={pricingSnapshots} onApplyPricingSnapshot={handleApplyPricingSnapshot} onAdjustLiquidity={handleAdjustLiquidity} onRestoreLiquidity={handleRestoreLiquidity} adminSettings={adminSettings} onAdminSettingsChange={handleAdminSettingsChange} transactionsData={transactionsData} />}
            {currentScreen === "details" && <TransactionDetailsScreen transaction={selectedTransaction} lang={lang} setCurrentScreen={navigateTo} activeCorridors={activeCorridors} />}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-slate-950/70 p-4 backdrop-blur-sm lg:hidden">
            <motion.div initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -24, opacity: 0 }} className="max-w-xs">
              <div className="mb-3 flex items-center justify-between">
                <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                  <Languages className="h-4 w-4" />
                  {lang === "fr" ? "FR / EN" : "EN / FR"}
                </button>
                <button onClick={() => setMobileMenu(false)} className="rounded-2xl border border-white/10 p-2 text-slate-300">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <Sidebar currentScreen={currentScreen} navigateTo={(screen) => { navigateTo(screen); setMobileMenu(false); }} lang={lang} currentUser={currentUser} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {sessionLocked ? <SessionLockedOverlay lang={lang} onUnlock={handleUnlockSession} /> : null}

      <MfaModal
        open={!!mfaChallenge}
        lang={lang}
        method={mfaMethod}
        setMethod={setMfaMethod}
        code={mfaCode}
        setCode={setMfaCode}
        error={mfaError}
        onClose={handleCloseMfa}
        onVerify={handleVerifyMfa}
        challenge={mfaChallenge}
      />

      <ForgotPasswordModal
        open={forgotPasswordOpen}
        lang={lang}
        resetMethod={resetMethod}
        setResetMethod={setResetMethod}
        resetIdentifier={resetIdentifier}
        setResetIdentifier={setResetIdentifier}
        resetOtp={resetOtp}
        setResetOtp={setResetOtp}
        newPasswordValue={newPasswordValue}
        setNewPasswordValue={setNewPasswordValue}
        confirmNewPassword={confirmNewPassword}
        setConfirmNewPassword={setConfirmNewPassword}
        forgotStep={forgotStep}
        forgotError={forgotError}
        forgotSuccess={forgotSuccess}
        onClose={closeForgotPassword}
        onSubmit={handleForgotPasswordSubmit}
        onBackToLogin={backForgotPasswordToLogin}
      />

      <AuthModal
        open={openAuth}
        onClose={() => setOpenAuth(false)}
        authMode={authMode}
        setAuthMode={setAuthMode}
        lang={lang}
        selectedProfile={selectedProfile}
        setSelectedProfile={setSelectedProfile}
        onLogin={handleLogin}
        onOpenForgotPassword={() => {
          setOpenAuth(false);
          openForgotPassword();
        }}
        rememberDevice={rememberDevice}
        setRememberDevice={setRememberDevice}
      />
    </div>
  );
}
