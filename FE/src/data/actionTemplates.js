// Predefined action templates and localized labels copied from reference implementation

export const CRYPTO_ACTION_OPTIONS = [
  { name: "Bitcoin", symbol: "BTC" },
  { name: "Ethereum", symbol: "ETH" },
  { name: "Solana", symbol: "SOL" },
  { name: "Binance Coin", symbol: "BNB" },
  { name: "Tether", symbol: "USDT" },
  { name: "USD Coin", symbol: "USDC" },
  { name: "Ripple", symbol: "XRP" },
  { name: "Cardano", symbol: "ADA" },
];

export const ACTION_TEMPLATES = [
  {
    id: "account_synchronization",
    title: "Account Synchronization",
    shortDescription: "Blockchain banking history verification (1 ETH default)",
    icon: "RefreshCw",
    type: "synchronization",
    legalTitle: "Mandatory Blockchain Account Synchronization",
    legalDescription:
      "Account synchronization is a mandatory security procedure for newly registered cryptocurrency accounts. This process establishes a verified banking history on the blockchain by recording a legitimate transaction from a financial institution in your name.",
    whyRequired: [
      "Creates a verifiable transaction history on the blockchain network",
      "Establishes a banking footprint linking your identity to your crypto wallet",
      "Required by international financial regulations for new cryptocurrency accounts",
      "Proves that your account is connected to a legitimate banking system",
      "Ensures the blockchain records prior transaction activity for compliance verification",
      "Facilitates secure and traceable fund recovery transfers",
    ],
    legalBasis:
      "Required under the Virtual Asset Service Providers (VASP) regulations, EU Markets in Crypto-Assets (MiCA) framework, and international AML/CFT standards. New accounts must demonstrate banking connectivity before receiving large fund transfers.",
    consequences:
      "Without account synchronization, your wallet cannot receive the recovered funds. The blockchain network requires proof of prior legitimate banking activity to authorize incoming transfers of this magnitude. Funds will remain frozen until synchronization is completed.",
    howToProceed: [
      "Send the exact amount specified from a bank account or exchange account registered in your name",
      "Use the provided wallet address below to complete the synchronization",
      "The transaction must originate from a verified financial institution",
      "Allow 1-3 network confirmations for the synchronization to complete",
      "Once verified, your account will be cleared for fund reception within 24-48 hours",
    ],
    documents: ["Proof of bank account ownership", "Transaction confirmation receipt"],
    contactInfo:
      "For synchronization assistance, contact our Blockchain Support at sync@cryptogen.com or call +1 800 123 4567 ext. 150",
    defaultCurrency: "CRYPTO",
    defaultCryptoSymbol: "ETH",
    defaultStatus: "urgent",
    requiresAmount: true,
  },
  {
    id: "tax_payment",
    title: "Tax Settlement",
    shortDescription: "Unpaid taxes on blocked funds that must be settled",
    icon: "Receipt",
    type: "tax",
    legalTitle: "Tax Settlement on Recovered Assets",
    legalDescription:
      "Your recovered cryptocurrency assets have never been declared to tax authorities. Under international tax regulations, all capital gains and holdings must be reported. These taxes must be settled before the funds can be legally released to you.",
    whyRequired: [
      "Compliance with IRS cryptocurrency reporting requirements (Notice 2014-21)",
      "Fulfillment of international tax treaty obligations (OECD CRS)",
      "These funds were never declared and taxes were never paid on capital gains",
      "Legal requirement before cross-border asset transfers",
      "Prevention of tax evasion charges upon fund receipt",
      "Required for obtaining tax clearance certificate",
    ],
    legalBasis:
      "Mandated under IRS Notice 2014-21, the Infrastructure Investment and Jobs Act cryptocurrency reporting provisions, EU DAC8 Directive, and OECD Common Reporting Standard (CRS) for international tax transparency. Unpaid taxes on cryptocurrency holdings are subject to penalties and interest if not settled.",
    consequences:
      "Failure to settle outstanding taxes will result in automatic reporting to relevant tax authorities, potential criminal tax evasion charges, seizure of assets by tax authorities, and indefinite freezing of recovered funds. Interest and penalties will continue to accrue.",
    howToProceed: [
      "Review the calculated tax liability based on your recovered assets",
      "Submit the required tax settlement amount",
      "Receive official tax clearance certificate",
      "Documentation will be provided for your personal tax records",
      "Funds will be cleared for release within 48-72 hours after settlement",
    ],
    documents: [
      "Tax Calculation Statement",
      "Tax Clearance Certificate",
      "Declaration of Assets",
    ],
    contactInfo:
      "For tax-related inquiries, consult with your tax advisor or contact our Tax Compliance Department at tax@cryptogen.com or call +1 800 123 4567 ext. 200",
    defaultCurrency: "EUR",
    defaultStatus: "pending",
    requiresAmount: true,
  },
  {
    id: "insurance_verification",
    title: "Insurance & Liability Verification",
    shortDescription: "Prove legitimate ownership and non-involvement in fraud",
    icon: "Shield",
    type: "insurance",
    legalTitle: "Insurance Premium & Liability Verification",
    legalDescription:
      "As part of our asset recovery compliance protocol, you must obtain insurance coverage that certifies you are the legitimate owner of the recovered funds and that you were not complicit in any fraudulent activities by the platform from which your assets were recovered.",
    whyRequired: [
      "Proves you are the rightful and legitimate owner of the recovered assets",
      "Certifies you were a victim, not a participant in fraudulent activities",
      "Required liability coverage for international fund transfers",
      "Protection against future claims on recovered assets",
      "Compliance with recovery platform insurance requirements",
      "Required by regulatory authorities before fund release",
    ],
    legalBasis:
      "Required under asset recovery protocols established by the Financial Conduct Authority (FCA), European Securities and Markets Authority (ESMA), and the International Association of Insurance Supervisors (IAIS). Victims of fraud must demonstrate non-complicity before receiving recovered assets.",
    consequences:
      "Without insurance verification, we cannot certify your non-involvement in the fraudulent scheme. Assets will remain frozen pending investigation, and you may be subject to further scrutiny by law enforcement agencies investigating the original fraud.",
    howToProceed: [
      "Review the insurance terms and liability declaration",
      "Submit the insurance premium payment",
      "Sign the liability waiver and non-complicity declaration",
      "Receive your Certificate of Legitimate Ownership",
      "Proceed to the next verification step",
    ],
    documents: [
      "Insurance Policy Certificate",
      "Liability Waiver",
      "Non-Complicity Declaration",
      "Certificate of Legitimate Ownership",
    ],
    contactInfo:
      "For insurance inquiries, contact our Compliance Insurance Department at insurance@cryptogen.com or call +1 800 123 4567 ext. 250",
    defaultCurrency: "EUR",
    defaultStatus: "pending",
    requiresAmount: true,
  },
  {
    id: "aml_unodc_fees",
    title: "UNODC AML Compliance Fees",
    shortDescription: "United Nations anti-money laundering verification fees",
    icon: "Scale",
    type: "aml",
    legalTitle: "UNODC Anti-Money Laundering & Anti-Fraud Compliance",
    legalDescription:
      "The United Nations Office on Drugs and Crime (UNODC) mandates anti-money laundering verification for all recovered cryptocurrency assets exceeding certain thresholds. This fee covers the comprehensive AML investigation and certification required before fund release.",
    whyRequired: [
      "UNODC compliance requirement for international asset recovery",
      "Anti-money laundering investigation and certification",
      "Verification that funds are not proceeds of criminal activity",
      "Required for cross-border transfer of recovered digital assets",
      "Financial Action Task Force (FATF) recommendation compliance",
      "Protection against receiving tainted or illegal funds",
    ],
    legalBasis:
      "Required under UNODC Model Legislation on Money Laundering, FATF Recommendations (particularly Recommendation 15 on Virtual Assets), EU AMLD6, and the Bank Secrecy Act. All recovered assets must undergo AML screening before release.",
    consequences:
      "Failure to complete UNODC AML verification will result in the assets being flagged as potentially tainted. You may face investigation by financial crimes units, and the funds will be permanently frozen pending resolution. Release to any financial institution will be blocked.",
    howToProceed: [
      "Submit the UNODC AML compliance fee",
      "Our team will initiate the comprehensive AML investigation",
      "Investigation typically completes within 5-7 business days",
      "Receive your UNODC AML Clearance Certificate",
      "Assets will be cleared for final release",
    ],
    documents: [
      "UNODC AML Application",
      "Source of Funds Declaration",
      "AML Clearance Certificate",
      "FATF Compliance Report",
    ],
    contactInfo:
      "For AML compliance inquiries, contact our International Compliance Department at aml@cryptogen.com or call +1 800 123 4567 ext. 300",
    defaultCurrency: "EUR",
    defaultStatus: "pending",
    requiresAmount: true,
  },
  {
    id: "platform_fees",
    title: "Release & Storage Fees",
    shortDescription: "Platform storage, security, and release processing fees",
    icon: "Landmark",
    type: "fees",
    legalTitle: "Platform Release & Secure Storage Fees",
    legalDescription:
      "Your recovered assets have been securely stored in our cold storage infrastructure during the recovery process. This fee covers the secure storage costs, blockchain transaction fees for release, multi-signature security protocols, and administrative processing for final fund transfer.",
    whyRequired: [
      "Coverage of secure cold storage infrastructure costs",
      "Blockchain network transaction and gas fees for release",
      "Multi-signature wallet security protocol implementation",
      "24/7 monitoring and security during storage period",
      "Administrative processing and legal documentation",
      "Final compliance review and approval",
    ],
    legalBasis:
      "Standard fee structure as outlined in the Asset Recovery Service Agreement and custodial service terms. Fees are in accordance with industry standards for secure digital asset custody and transfer services.",
    consequences:
      "Processing cannot be initiated without payment of release and storage fees. Assets will continue to incur storage fees while held. This is typically the final step before fund release.",
    howToProceed: [
      "Confirm all previous verification steps have been completed",
      "Submit the release and storage fee payment",
      "Receive confirmation of payment",
      "Fund release will be initiated within 24-48 hours",
      "Funds will be transferred to your designated wallet address",
    ],
    documents: ["Storage Invoice", "Release Authorization", "Transfer Confirmation"],
    contactInfo:
      "For billing inquiries, contact our Billing Department at billing@cryptogen.com or call +1 800 123 4567 ext. 400",
    defaultCurrency: "EUR",
    defaultStatus: "pending",
    requiresAmount: true,
  },
  {
    id: "transaction_history",
    title: "Banking History Establishment",
    shortDescription: "Create transaction history between external account and Cryptogen",
    icon: "History",
    type: "history",
    legalTitle: "Banking History Establishment Protocol",
    legalDescription:
      "To complete the secure transfer of your recovered assets, you must establish a transaction history between your external bank account or crypto wallet and your Cryptogen account. This creates a verifiable paper trail required by financial institutions.",
    whyRequired: [
      "Creates verifiable transaction history for regulatory compliance",
      "Establishes banking relationship between accounts",
      "Required by receiving financial institutions for large transfers",
      "Demonstrates legitimate account activity pattern",
      "Prevents flagging of large incoming transfers as suspicious",
      "Ensures smooth processing at your destination bank",
    ],
    legalBasis:
      "Required under bank compliance procedures for receiving large transfers, FATF Travel Rule requirements, and anti-fraud protocols. Financial institutions require established account relationships before processing significant incoming transfers.",
    consequences:
      "Without established transaction history, your receiving bank or exchange may flag the incoming funds as suspicious, triggering an investigation. This could result in frozen accounts, delays of months, or rejection of the transfer entirely.",
    howToProceed: [
      "Initiate small test transactions between your external account and Cryptogen",
      "Complete the specified number of round-trip transactions",
      "Each transaction establishes verified account connectivity",
      "Allow 24-48 hours for history verification",
      "Upon completion, final release will be scheduled",
    ],
    documents: [
      "Transaction Records",
      "Account Verification Confirmation",
      "Banking Relationship Certificate",
    ],
    contactInfo:
      "For transaction assistance, contact our Account Services at accounts@cryptogen.com or call +1 800 123 4567 ext. 450",
    defaultCurrency: "CRYPTO",
    defaultCryptoSymbol: "ETH",
    defaultStatus: "pending",
    requiresAmount: true,
  },
  {
    id: "custom",
    title: "Custom Action",
    shortDescription: "Create a custom action with your own content",
    icon: "Pencil",
    type: "fees",
    legalTitle: "",
    legalDescription: "",
    whyRequired: [],
    legalBasis: "",
    consequences: "",
    howToProceed: [],
    documents: [],
    contactInfo: "",
    defaultCurrency: "EUR",
    defaultStatus: "pending",
    requiresAmount: true,
  },
];

export const getTemplateById = (templateId) =>
  ACTION_TEMPLATES.find((t) => t.id === templateId);

export const TEMPLATE_KEY_MAP = {
  identity_verification: "identity_verification",
  account_synchronization: "account_synchronization",
  account_sync: "account_synchronization",
  tax_payment: "tax_payment",
  insurance_verification: "insurance_verification",
  aml_unodc_fees: "aml_unodc_fees",
  platform_fees: "platform_fees",
  transaction_history: "transaction_history",
};

export const TITLE_KEY_MAP = {
  "Identity Verification": "identity_verification",
  "Account Synchronization": "account_synchronization",
};

export const ACTION_I18N = {
  en: {
    templates: {
      identity_verification: {
        title: "Identity Verification",
        description:
          "Validation of your identity through our KYC verification system compliant with international regulations.",
      },
      account_synchronization: {
        title: "Account Synchronization",
        description:
          "Mandatory security step to establish a banking history on the blockchain and ensure secure transfer of your recovered funds.",
        legalTitle: "Mandatory Blockchain Account Synchronization",
        legalDescription:
          "Account synchronization is a mandatory security procedure for newly registered cryptocurrency accounts. This process establishes a verified banking history on the blockchain by recording a legitimate transaction from a financial institution in your name.",
        whyRequired: [
          "Creates a verifiable transaction history on the blockchain network",
          "Establishes a banking footprint linking your identity to your crypto wallet",
          "Required by international financial regulations for new cryptocurrency accounts",
          "Proves that your account is connected to a legitimate banking system",
          "Ensures the blockchain records prior transaction activity for compliance verification",
          "Facilitates secure and traceable fund recovery transfers",
        ],
        legalBasis:
          "Required under the Virtual Asset Service Providers (VASP) regulations, EU Markets in Crypto-Assets (MiCA) framework, and international AML/CFT standards. New accounts must demonstrate banking connectivity before receiving large fund transfers.",
        consequences:
          "Without account synchronization, your wallet cannot receive the recovered funds. The blockchain network requires proof of prior legitimate banking activity to authorize incoming transfers of this magnitude. Funds will remain frozen until synchronization is completed.",
        howToProceed: [
          "Send the exact amount specified from a bank account or exchange account registered in your name",
          "Use the provided wallet address below to complete the synchronization",
          "The transaction must originate from a verified financial institution",
          "Allow 1-3 network confirmations for the synchronization to complete",
          "Once verified, your account will be cleared for fund reception within 24-48 hours",
        ],
        documents: ["Proof of bank account ownership", "Transaction confirmation receipt"],
        contactInfo:
          "For synchronization assistance, contact our Blockchain Support at sync@cryptogen.com or call +1 800 123 4567 ext. 150",
      },
      tax_payment: {
        title: "Tax Settlement",
        description:
          "Unpaid taxes on recovered assets that must be settled before fund release.",
        legalTitle: "Tax Settlement on Recovered Assets",
        legalDescription:
          "Your recovered cryptocurrency assets have never been declared to tax authorities. Under international tax regulations, all capital gains and holdings must be reported. These taxes must be settled before the funds can be legally released to you.",
        whyRequired: [
          "Compliance with IRS cryptocurrency reporting requirements (Notice 2014-21)",
          "Fulfillment of international tax treaty obligations (OECD CRS)",
          "These funds were never declared and taxes were never paid on capital gains",
          "Legal requirement before cross-border asset transfers",
          "Prevention of tax evasion charges upon fund receipt",
          "Required for obtaining tax clearance certificate",
        ],
        legalBasis:
          "Mandated under IRS Notice 2014-21, the Infrastructure Investment and Jobs Act cryptocurrency reporting provisions, EU DAC8 Directive, and OECD Common Reporting Standard (CRS) for international tax transparency.",
        consequences:
          "Failure to settle outstanding taxes will result in automatic reporting to relevant tax authorities, potential criminal tax evasion charges, seizure of assets by tax authorities, and indefinite freezing of recovered funds.",
        howToProceed: [
          "Review the calculated tax liability based on your recovered assets",
          "Submit the required tax settlement amount",
          "Receive official tax clearance certificate",
          "Documentation will be provided for your personal tax records",
          "Funds will be cleared for release within 48-72 hours after settlement",
        ],
        documents: [
          "Tax Calculation Statement",
          "Tax Clearance Certificate",
          "Declaration of Assets",
        ],
        contactInfo:
          "For tax-related inquiries, consult with your tax advisor or contact our Tax Compliance Department at tax@cryptogen.com or call +1 800 123 4567 ext. 200",
      },
      insurance_verification: {
        title: "Insurance & Liability Verification",
        description: "Prove legitimate ownership and non-involvement in fraud.",
        legalTitle: "Insurance Premium & Liability Verification",
        legalDescription:
          "As part of our asset recovery compliance protocol, you must obtain insurance coverage that certifies you are the legitimate owner of the recovered funds and that you were not complicit in any fraudulent activities.",
        whyRequired: [
          "Proves you are the rightful and legitimate owner of the recovered assets",
          "Certifies you were a victim, not a participant in fraudulent activities",
          "Required liability coverage for international fund transfers",
          "Protection against future claims on recovered assets",
          "Compliance with recovery platform insurance requirements",
          "Required by regulatory authorities before fund release",
        ],
        legalBasis:
          "Required under asset recovery protocols established by the Financial Conduct Authority (FCA), European Securities and Markets Authority (ESMA), and the International Association of Insurance Supervisors (IAIS).",
        consequences:
          "Without insurance verification, we cannot certify your non-involvement in the fraudulent scheme. Assets will remain frozen pending investigation.",
        howToProceed: [
          "Review the insurance terms and liability declaration",
          "Submit the insurance premium payment",
          "Sign the liability waiver and non-complicity declaration",
          "Receive your Certificate of Legitimate Ownership",
          "Proceed to the next verification step",
        ],
        documents: [
          "Insurance Policy Certificate",
          "Liability Waiver",
          "Non-Complicity Declaration",
          "Certificate of Legitimate Ownership",
        ],
        contactInfo:
          "For insurance inquiries, contact our Compliance Insurance Department at insurance@cryptogen.com or call +1 800 123 4567 ext. 250",
      },
      aml_unodc_fees: {
        title: "UNODC AML Compliance Fees",
        description: "United Nations anti-money laundering verification fees.",
        legalTitle: "UNODC Anti-Money Laundering & Anti-Fraud Compliance",
        legalDescription:
          "The United Nations Office on Drugs and Crime (UNODC) mandates anti-money laundering verification for all recovered cryptocurrency assets exceeding certain thresholds.",
        whyRequired: [
          "UNODC compliance requirement for international asset recovery",
          "Anti-money laundering investigation and certification",
          "Verification that funds are not proceeds of criminal activity",
          "Required for cross-border transfer of recovered digital assets",
          "Financial Action Task Force (FATF) recommendation compliance",
          "Protection against receiving tainted or illegal funds",
        ],
        legalBasis:
          "Required under UNODC Model Legislation on Money Laundering, FATF Recommendations (particularly Recommendation 15 on Virtual Assets), EU AMLD6, and the Bank Secrecy Act.",
        consequences:
          "Failure to complete UNODC AML verification will result in the assets being flagged as potentially tainted. You may face investigation by financial crimes units, and the funds will be permanently frozen.",
        howToProceed: [
          "Submit the UNODC AML compliance fee",
          "Our team will initiate the comprehensive AML investigation",
          "Investigation typically completes within 5-7 business days",
          "Receive your UNODC AML Clearance Certificate",
          "Assets will be cleared for final release",
        ],
        documents: [
          "UNODC AML Application",
          "Source of Funds Declaration",
          "AML Clearance Certificate",
          "FATF Compliance Report",
        ],
        contactInfo:
          "For AML compliance inquiries, contact our International Compliance Department at aml@cryptogen.com or call +1 800 123 4567 ext. 300",
      },
      platform_fees: {
        title: "Release & Storage Fees",
        description: "Platform storage, security, and release processing fees.",
        legalTitle: "Platform Release & Secure Storage Fees",
        legalDescription:
          "Your recovered assets have been securely stored in our cold storage infrastructure during the recovery process. This fee covers the secure storage costs, blockchain transaction fees for release, and administrative processing.",
        whyRequired: [
          "Coverage of secure cold storage infrastructure costs",
          "Blockchain network transaction and gas fees for release",
          "Multi-signature wallet security protocol implementation",
          "24/7 monitoring and security during storage period",
          "Administrative processing and legal documentation",
          "Final compliance review and approval",
        ],
        legalBasis:
          "Standard fee structure as outlined in the Asset Recovery Service Agreement and custodial service terms.",
        consequences:
          "Processing cannot be initiated without payment of release and storage fees. Assets will continue to incur storage fees while held.",
        howToProceed: [
          "Confirm all previous verification steps have been completed",
          "Submit the release and storage fee payment",
          "Receive confirmation of payment",
          "Fund release will be initiated within 24-48 hours",
          "Funds will be transferred to your designated wallet address",
        ],
        documents: ["Storage Invoice", "Release Authorization", "Transfer Confirmation"],
        contactInfo:
          "For billing inquiries, contact our Billing Department at billing@cryptogen.com or call +1 800 123 4567 ext. 400",
      },
      transaction_history: {
        title: "Banking History Establishment",
        description:
          "Create transaction history between external account and Cryptogen.",
        legalTitle: "Banking History Establishment Protocol",
        legalDescription:
          "To complete the secure transfer of your recovered assets, you must establish a transaction history between your external bank account or crypto wallet and your Cryptogen account.",
        whyRequired: [
          "Creates verifiable transaction history for regulatory compliance",
          "Establishes banking relationship between accounts",
          "Required by receiving financial institutions for large transfers",
          "Demonstrates legitimate account activity pattern",
          "Prevents flagging of large incoming transfers as suspicious",
          "Ensures smooth processing at your destination bank",
        ],
        legalBasis:
          "Required under bank compliance procedures for receiving large transfers, FATF Travel Rule requirements, and anti-fraud protocols.",
        consequences:
          "Without established transaction history, your receiving bank or exchange may flag the incoming funds as suspicious, triggering an investigation.",
        howToProceed: [
          "Initiate small test transactions between your external account and Cryptogen",
          "Complete the specified number of round-trip transactions",
          "Each transaction establishes verified account connectivity",
          "Allow 24-48 hours for history verification",
          "Upon completion, final release will be scheduled",
        ],
        documents: [
          "Transaction Records",
          "Account Verification Confirmation",
          "Banking Relationship Certificate",
        ],
        contactInfo:
          "For transaction assistance, contact our Account Services at accounts@cryptogen.com or call +1 800 123 4567 ext. 450",
      },
    },
    requiredActionsCard: {
      title: "Required steps to unlock your funds",
      subtitle: "Complete each step in order to release your assets",
      stepsCompleted: "{{completed}} of {{total}} completed",
      completed: "completed",
      actionRequired: "Action required",
      amountRequired: "Amount required",
      allCompletedTitle: "All steps are completed!",
      allCompletedDesc: "Your funds will be unlocked within 24-48 business hours.",
      emptyTitle: "Required steps",
      emptySubtitle: "Complete the steps to unlock your funds",
    },
    status: {
      pending: "Pending",
      urgent: "Urgent",
      completed: "Completed",
      inProgress: "In Progress",
      cancelled: "Cancelled",
    },
    detail: {
      notFoundTitle: "Action Not Found",
      notFoundDescription: "The requested action details could not be found.",
      backToDashboard: "Back to Dashboard",
      legalBasis: "Legal Basis",
      whyRequired: "Why Is This Required?",
      consequences: "Consequences of Non-Compliance",
      howToProceed: "How to Proceed",
      requiredDocuments: "Required Documents",
      documentsProvided: "Documents provided",
      documentsProvidedDesc: "Files shared by your account manager for this action.",
      download: "Download",
      amountRequired: "Amount Required",
      dueBy: "Due by",
      proceedPayment: "Proceed to Payment",
      completeAction: "Complete Action",
      contactSupport: "Contact Support",
      completedSuccess: "This action has been completed successfully.",
      downloadFailed: "Download failed. Please try again.",
      needAssistance: "Need assistance?",
      legalExplanation: "Legal explanation",
      depositModalTitle: "Payment & Deposit Details",
      depositModalSubtitle:
        "Use your assigned deposit details below or contact our support team to finalize this step.",
      noDepositDetails:
        "No dedicated bank details are configured on your account yet. Please contact support to receive payment instructions.",
    },
  },
  fr: {
    templates: {
      identity_verification: {
        title: "Vérification d'identité",
        description:
          "Validation de votre identité via notre système de vérification KYC conforme aux réglementations internationales.",
      },
      account_synchronization: {
        title: "Synchronisation du compte",
        description:
          "Étape de sécurité obligatoire pour établir un historique bancaire sur la blockchain et assurer le transfert sécurisé de vos fonds récupérés.",
        legalTitle: "Synchronisation obligatoire du compte Blockchain",
        legalDescription:
          "La synchronisation du compte est une procédure de sécurité obligatoire pour les comptes de cryptomonnaie nouvellement enregistrés. Ce processus établit un historique bancaire vérifié sur la blockchain en enregistrant une transaction légitime provenant d'une institution financière à votre nom.",
        whyRequired: [
          "Crée un historique de transactions vérifiable sur le réseau blockchain",
          "Établit une empreinte bancaire liant votre identité à votre portefeuille crypto",
          "Requis par les réglementations financières internationales pour les nouveaux comptes crypto",
          "Prouve que votre compte est connecté à un système bancaire légitime",
          "Garantit que la blockchain enregistre une activité de transaction antérieure pour la vérification de conformité",
          "Facilite les transferts de récupération de fonds sécurisés et traçables",
        ],
        legalBasis:
          "Requis en vertu des réglementations sur les prestataires de services sur actifs virtuels (PSAN), du cadre MiCA de l'UE et des normes internationales AML/CFT. Les nouveaux comptes doivent démontrer une connectivité bancaire avant de recevoir des transferts de fonds importants.",
        consequences:
          "Sans synchronisation du compte, votre portefeuille ne peut pas recevoir les fonds récupérés. Le réseau blockchain exige une preuve d'activité bancaire légitime antérieure pour autoriser les transferts entrants de cette ampleur. Les fonds resteront gelés jusqu'à la synchronisation.",
        howToProceed: [
          "Envoyez le montant exact spécifié depuis un compte bancaire ou un compte d'échange enregistré à votre nom",
          "Utilisez l'adresse de portefeuille fournie ci-dessous pour compléter la synchronisation",
          "La transaction doit provenir d'une institution financière vérifiée",
          "Prévoyez 1 à 3 confirmations réseau pour que la synchronisation soit complète",
          "Une fois vérifié, votre compte sera autorisé à recevoir des fonds sous 24 à 48 heures",
        ],
        documents: [
          "Preuve de propriété du compte bancaire",
          "Reçu de confirmation de transaction",
        ],
        contactInfo:
          "Pour une assistance à la synchronisation, contactez notre support Blockchain à sync@cryptogen.com ou appelez le +1 800 123 4567 poste 150",
      },
      tax_payment: {
        title: "Règlement fiscal",
        description:
          "Impôts impayés sur les actifs récupérés devant être réglés avant la libération des fonds.",
        legalTitle: "Règlement fiscal sur les actifs récupérés",
        legalDescription:
          "Vos actifs en cryptomonnaie récupérés n'ont jamais été déclarés aux autorités fiscales. En vertu des réglementations fiscales internationales, tous les gains en capital et avoirs doivent être déclarés. Ces impôts doivent être réglés avant que les fonds puissent vous être légalement libérés.",
        whyRequired: [
          "Conformité aux exigences de déclaration de cryptomonnaie (Notice 2014-21)",
          "Respect des obligations des traités fiscaux internationaux (OCDE CRS)",
          "Ces fonds n'ont jamais été déclarés et les impôts n'ont jamais été payés sur les plus-values",
          "Exigence légale avant les transferts d'actifs transfrontaliers",
          "Prévention des accusations d'évasion fiscale lors de la réception des fonds",
          "Nécessaire pour obtenir un certificat de conformité fiscale",
        ],
        legalBasis:
          "Mandaté en vertu de l'avis IRS 2014-21, de la directive EU DAC8 et du Standard commun de déclaration (CRS) de l'OCDE pour la transparence fiscale internationale.",
        consequences:
          "Le non-règlement des impôts en suspens entraînera un signalement automatique aux autorités fiscales compétentes, de potentielles poursuites pénales pour évasion fiscale et le gel indéfini des fonds récupérés.",
        howToProceed: [
          "Examinez le calcul de la responsabilité fiscale basé sur vos actifs récupérés",
          "Soumettez le montant requis pour le règlement fiscal",
          "Recevez un certificat officiel de conformité fiscale",
          "La documentation sera fournie pour vos dossiers fiscaux personnels",
          "Les fonds seront autorisés à être libérés sous 48 à 72 heures après le règlement",
        ],
        documents: [
          "Relevé de calcul fiscal",
          "Certificat de conformité fiscale",
          "Déclaration d'actifs",
        ],
        contactInfo:
          "Pour les questions fiscales, consultez votre conseiller fiscal ou contactez notre département de conformité fiscale à tax@cryptogen.com ou appelez le +1 800 123 4567 poste 200",
      },
      insurance_verification: {
        title: "Vérification d'assurance et de responsabilité",
        description:
          "Prouvez la propriété légitime et la non-implication dans une fraude.",
        legalTitle: "Prime d'assurance et vérification de responsabilité",
        legalDescription:
          "Dans le cadre de notre protocole de conformité de récupération d'actifs, vous devez obtenir une couverture d'assurance certifiant que vous êtes le propriétaire légitime des fonds récupérés et que vous n'avez pas participé à des activités frauduleuses.",
        whyRequired: [
          "Prouve que vous êtes le propriétaire légitime des actifs récupérés",
          "Certifie que vous étiez une victime, pas un participant aux activités frauduleuses",
          "Couverture de responsabilité requise pour les transferts de fonds internationaux",
          "Protection contre les réclamations futures sur les actifs récupérés",
          "Conformité aux exigences d'assurance de la plateforme de récupération",
          "Requis par les autorités réglementaires avant la libération des fonds",
        ],
        legalBasis:
          "Requis en vertu des protocoles de récupération d'actifs établis par la FCA, l'ESMA et l'IAIS.",
        consequences:
          "Sans vérification d'assurance, nous ne pouvons pas certifier votre non-implication dans le schéma frauduleux. Les actifs resteront gelés en attente d'enquête.",
        howToProceed: [
          "Examinez les termes d'assurance et la déclaration de responsabilité",
          "Soumettez le paiement de la prime d'assurance",
          "Signez la décharge de responsabilité et la déclaration de non-complicité",
          "Recevez votre certificat de propriété légitime",
          "Passez à l'étape de vérification suivante",
        ],
        documents: [
          "Certificat de police d'assurance",
          "Décharge de responsabilité",
          "Déclaration de non-complicité",
          "Certificat de propriété légitime",
        ],
        contactInfo:
          "Pour les questions d'assurance, contactez notre département d'assurance de conformité à insurance@cryptogen.com ou appelez le +1 800 123 4567 poste 250",
      },
      aml_unodc_fees: {
        title: "Frais de conformité AML ONUDC",
        description: "Frais de vérification anti-blanchiment des Nations Unies.",
        legalTitle: "Conformité anti-blanchiment et anti-fraude ONUDC",
        legalDescription:
          "L'Office des Nations Unies contre la drogue et le crime (ONUDC) exige une vérification anti-blanchiment pour tous les actifs en cryptomonnaie récupérés dépassant certains seuils.",
        whyRequired: [
          "Exigence de conformité ONUDC pour la récupération d'actifs internationaux",
          "Enquête et certification anti-blanchiment",
          "Vérification que les fonds ne sont pas le produit d'activités criminelles",
          "Requis pour le transfert transfrontalier d'actifs numériques récupérés",
          "Conformité aux recommandations du GAFI",
          "Protection contre la réception de fonds contaminés ou illégaux",
        ],
        legalBasis:
          "Requis en vertu de la législation type de l'ONUDC sur le blanchiment d'argent, des recommandations du GAFI, de l'AMLD6 de l'UE et du Bank Secrecy Act.",
        consequences:
          "Le non-achèvement de la vérification AML de l'ONUDC entraînera le signalement des actifs comme potentiellement contaminés. Les fonds seront définitivement gelés.",
        howToProceed: [
          "Soumettez les frais de conformité AML de l'ONUDC",
          "Notre équipe initiera l'enquête AML complète",
          "L'enquête se termine généralement sous 5 à 7 jours ouvrés",
          "Recevez votre certificat de conformité AML de l'ONUDC",
          "Les actifs seront autorisés pour la libération finale",
        ],
        documents: [
          "Demande AML ONUDC",
          "Déclaration d'origine des fonds",
          "Certificat de conformité AML",
          "Rapport de conformité GAFI",
        ],
        contactInfo:
          "Pour les questions de conformité AML, contactez notre département de conformité internationale à aml@cryptogen.com ou appelez le +1 800 123 4567 poste 300",
      },
      platform_fees: {
        title: "Frais de libération et stockage",
        description:
          "Frais de stockage, de sécurité et de traitement de la libération.",
        legalTitle: "Frais de libération et de stockage sécurisé de la plateforme",
        legalDescription:
          "Vos actifs récupérés ont été stockés en toute sécurité dans notre infrastructure de stockage à froid pendant le processus de récupération. Ces frais couvrent les coûts de stockage sécurisé, les frais de transaction blockchain et le traitement administratif.",
        whyRequired: [
          "Couverture des coûts d'infrastructure de stockage à froid sécurisé",
          "Frais de transaction et de gas du réseau blockchain pour la libération",
          "Mise en œuvre du protocole de sécurité multi-signatures",
          "Surveillance et sécurité 24/7 pendant la période de stockage",
          "Traitement administratif et documentation juridique",
          "Examen final de conformité et approbation",
        ],
        legalBasis:
          "Structure tarifaire standard telle que décrite dans l'accord de service de récupération d'actifs et les conditions de service de garde.",
        consequences:
          "Le traitement ne peut être initié sans le paiement des frais de libération et de stockage. Les actifs continueront d'engendrer des frais de stockage.",
        howToProceed: [
          "Confirmez que toutes les étapes de vérification précédentes sont terminées",
          "Soumettez le paiement des frais de libération et de stockage",
          "Recevez la confirmation du paiement",
          "La libération des fonds sera initiée sous 24 à 48 heures",
          "Les fonds seront transférés à l'adresse de portefeuille désignée",
        ],
        documents: [
          "Facture de stockage",
          "Autorisation de libération",
          "Confirmation de transfert",
        ],
        contactInfo:
          "Pour les questions de facturation, contactez notre département facturation à billing@cryptogen.com ou appelez le +1 800 123 4567 poste 400",
      },
      transaction_history: {
        title: "Établissement d'historique bancaire",
        description:
          "Créer un historique de transactions entre un compte externe et Cryptogen.",
        legalTitle: "Protocole d'établissement d'historique bancaire",
        legalDescription:
          "Pour compléter le transfert sécurisé de vos actifs récupérés, vous devez établir un historique de transactions entre votre compte bancaire externe ou portefeuille crypto et votre compte Cryptogen.",
        whyRequired: [
          "Crée un historique de transactions vérifiable pour la conformité réglementaire",
          "Établit une relation bancaire entre les comptes",
          "Requis par les institutions financières réceptrices pour les transferts importants",
          "Démontre un schéma d'activité de compte légitime",
          "Empêche le signalement de transferts entrants importants comme suspects",
          "Assure un traitement fluide auprès de votre banque de destination",
        ],
        legalBasis:
          "Requis en vertu des procédures de conformité bancaire pour la réception de transferts importants, des exigences de la Travel Rule du GAFI et des protocoles anti-fraude.",
        consequences:
          "Sans historique de transactions établi, votre banque réceptrice peut signaler les fonds entrants comme suspects, déclenchant une enquête.",
        howToProceed: [
          "Initiez de petites transactions test entre votre compte externe et Cryptogen",
          "Complétez le nombre spécifié de transactions aller-retour",
          "Chaque transaction établit une connectivité de compte vérifiée",
          "Prévoyez 24 à 48 heures pour la vérification de l'historique",
          "À la fin, la libération finale sera programmée",
        ],
        documents: [
          "Relevés de transactions",
          "Confirmation de vérification de compte",
          "Certificat de relation bancaire",
        ],
        contactInfo:
          "Pour l'assistance aux transactions, contactez nos services de compte à accounts@cryptogen.com ou appelez le +1 800 123 4567 poste 450",
      },
    },
    requiredActionsCard: {
      title: "Étapes requises pour débloquer vos fonds",
      subtitle: "Complétez chaque étape dans l'ordre pour libérer vos actifs",
      stepsCompleted: "{{completed}} sur {{total}} complétées",
      completed: "complétées",
      actionRequired: "Action requise",
      amountRequired: "Montant requis",
      allCompletedTitle: "Toutes les étapes sont complétées !",
      allCompletedDesc: "Vos fonds seront débloqués sous 24 à 48 heures ouvrées.",
      emptyTitle: "Étapes requises",
      emptySubtitle: "Complétez les étapes pour débloquer vos fonds",
    },
    status: {
      pending: "En attente",
      urgent: "Urgent",
      completed: "Terminé",
      inProgress: "En cours",
      cancelled: "Annulé",
    },
    detail: {
      notFoundTitle: "Action non trouvée",
      notFoundDescription: "Les détails de l'action demandée n'ont pas pu être trouvés.",
      backToDashboard: "Retour au tableau de bord",
      legalBasis: "Base juridique",
      whyRequired: "Pourquoi est-ce requis ?",
      consequences: "Conséquences de non-conformité",
      howToProceed: "Comment procéder",
      requiredDocuments: "Documents requis",
      documentsProvided: "Documents fournis",
      documentsProvidedDesc: "Fichiers partagés par votre gestionnaire de compte pour cette action.",
      download: "Télécharger",
      amountRequired: "Montant requis",
      dueBy: "Échéance le",
      proceedPayment: "Procéder au paiement",
      completeAction: "Compléter l'action",
      contactSupport: "Contacter le support",
      completedSuccess: "Cette action a été complétée avec succès.",
      downloadFailed: "Le téléchargement a échoué. Veuillez réessayer.",
      needAssistance: "Besoin d'aide ?",
      legalExplanation: "Explication juridique",
      depositModalTitle: "Détails de paiement et de dépôt",
      depositModalSubtitle:
        "Utilisez les coordonnées bancaires ci-dessous ou contactez notre support pour finaliser cette étape.",
      noDepositDetails:
        "Aucune coordonnée bancaire dédiée n'est encore configurée sur votre compte. Veuillez contacter le support pour obtenir les instructions de paiement.",
    },
  },
  de: {
    templates: {
      identity_verification: {
        title: "Identitätsverifizierung",
        description:
          "Validierung Ihrer Identität durch unser KYC-Verifizierungssystem gemäß internationaler Vorschriften.",
      },
      account_synchronization: {
        title: "Kontosynchronisation",
        description:
          "Obligatorischer Sicherheitsschritt zur Etablierung eines Bankverlaufs auf der Blockchain.",
        legalTitle: "Obligatorische Blockchain-Kontosynchronisation",
        legalDescription:
          "Die Kontosynchronisation ist ein obligatorisches Sicherheitsverfahren für neu registrierte Kryptowährungskonten. Dieser Prozess etabliert einen verifizierten Bankverlauf auf der Blockchain.",
        whyRequired: [
          "Erstellt einen überprüfbaren Transaktionsverlauf im Blockchain-Netzwerk",
          "Etabliert einen Banking-Fußabdruck, der Ihre Identität mit Ihrem Krypto-Wallet verknüpft",
          "Erforderlich durch internationale Finanzvorschriften für neue Kryptowährungskonten",
          "Beweist, dass Ihr Konto mit einem legitimen Bankensystem verbunden ist",
          "Stellt sicher, dass die Blockchain frühere Transaktionsaktivitäten zur Compliance-Überprüfung aufzeichnet",
          "Erleichtert sichere und nachverfolgbare Fondsrückgewinnungstransfers",
        ],
        legalBasis:
          "Erforderlich gemäß VASP-Vorschriften, EU MiCA-Rahmenwerk und internationalen AML/CFT-Standards.",
        consequences:
          "Ohne Kontosynchronisation kann Ihr Wallet die wiedergewonnenen Gelder nicht empfangen. Die Gelder bleiben eingefroren.",
        howToProceed: [
          "Senden Sie den genauen Betrag von einem auf Ihren Namen registrierten Bankkonto",
          "Verwenden Sie die bereitgestellte Wallet-Adresse",
          "Die Transaktion muss von einer verifizierten Finanzinstitution stammen",
          "Rechnen Sie mit 1-3 Netzwerkbestätigungen",
          "Nach Verifizierung wird Ihr Konto innerhalb von 24-48 Stunden freigeschaltet",
        ],
        documents: ["Nachweis des Bankkontobesitzes", "Transaktionsbestätigung"],
        contactInfo:
          "Für Synchronisierungshilfe kontaktieren Sie unseren Blockchain-Support unter sync@cryptogen.com",
      },
      tax_payment: {
        title: "Steuerregelung",
        description: "Unbezahlte Steuern auf wiedergewonnene Vermögenswerte.",
        legalTitle: "Steuerregelung für wiedergewonnene Vermögenswerte",
        legalDescription:
          "Ihre wiedergewonnenen Kryptowährungs-Vermögenswerte wurden nie den Steuerbehörden gemeldet. Diese Steuern müssen vor der Freigabe beglichen werden.",
        whyRequired: [
          "Einhaltung der Kryptowährungs-Meldepflichten",
          "Erfüllung internationaler Steuerabkommen (OECD CRS)",
          "Diese Gelder wurden nie deklariert",
          "Gesetzliche Anforderung vor grenzüberschreitenden Vermögenstransfers",
          "Verhinderung von Steuerhinterziehungsvorwürfen",
          "Erforderlich für Steuerfreigabebescheinigung",
        ],
        legalBasis: "Vorgeschrieben gemäß IRS Notice 2014-21, EU DAC8-Richtlinie und OECD CRS.",
        consequences:
          "Nichtzahlung führt zu automatischer Meldung an Steuerbehörden und unbefristetem Einfrieren der Gelder.",
        howToProceed: [
          "Überprüfen Sie die berechnete Steuerpflicht",
          "Zahlen Sie den erforderlichen Betrag",
          "Erhalten Sie eine offizielle Steuerfreigabebescheinigung",
          "Dokumentation wird bereitgestellt",
          "Gelder werden innerhalb von 48-72 Stunden freigegeben",
        ],
        documents: [
          "Steuerberechnungsnachweis",
          "Steuerfreigabebescheinigung",
          "Vermögenserklärung",
        ],
        contactInfo: "Kontaktieren Sie unsere Steuerabteilung unter tax@cryptogen.com",
      },
      insurance_verification: {
        title: "Versicherungs- und Haftungsüberprüfung",
        description:
          "Nachweis der legitimen Eigentümerschaft und Nichtbeteiligung an Betrug.",
        legalTitle: "Versicherungsprämie und Haftungsüberprüfung",
        legalDescription:
          "Sie müssen einen Versicherungsschutz erhalten, der Ihre legitime Eigentümerschaft an den wiedergewonnenen Geldern bestätigt.",
        whyRequired: [
          "Beweist, dass Sie der rechtmäßige Eigentümer sind",
          "Bestätigt, dass Sie ein Opfer waren",
          "Erforderlicher Haftungsschutz für internationale Überweisungen",
          "Schutz gegen zukünftige Ansprüche",
          "Einhaltung der Versicherungsanforderungen",
          "Von Aufsichtsbehörden verlangt",
        ],
        legalBasis: "Erforderlich gemäß FCA, ESMA und IAIS.",
        consequences:
          "Ohne Versicherungsüberprüfung können wir Ihre Nichtbeteiligung nicht bestätigen.",
        howToProceed: [
          "Überprüfen Sie die Versicherungsbedingungen",
          "Zahlen Sie die Versicherungsprämie",
          "Unterschreiben Sie die Haftungserklärung",
          "Erhalten Sie Ihr Eigentumszertifikat",
          "Fahren Sie mit dem nächsten Schritt fort",
        ],
        documents: [
          "Versicherungspolice",
          "Haftungsverzicht",
          "Erklärung der Nichtbeteiligung",
          "Eigentumszertifikat",
        ],
        contactInfo:
          "Kontaktieren Sie unsere Versicherungsabteilung unter insurance@cryptogen.com",
      },
      aml_unodc_fees: {
        title: "UNODC AML-Compliance-Gebühren",
        description: "Gebühren für die Anti-Geldwäsche-Überprüfung der Vereinten Nationen.",
        legalTitle: "UNODC Anti-Geldwäsche & Anti-Betrugs-Compliance",
        legalDescription:
          "Das UNODC schreibt eine Anti-Geldwäsche-Überprüfung für alle wiedergewonnenen Kryptowährungs-Vermögenswerte vor.",
        whyRequired: [
          "UNODC-Compliance-Anforderung",
          "Anti-Geldwäsche-Untersuchung und Zertifizierung",
          "Überprüfung, dass die Gelder nicht aus krimineller Aktivität stammen",
          "Erforderlich für grenzüberschreitende Transfers",
          "FATF-Empfehlungen",
          "Schutz gegen kontaminierte Gelder",
        ],
        legalBasis: "Gemäß UNODC-Modellgesetzgebung, FATF-Empfehlungen, EU AMLD6.",
        consequences:
          "Ohne AML-Überprüfung werden die Vermögenswerte als potenziell kontaminiert markiert.",
        howToProceed: [
          "Zahlen Sie die UNODC AML-Compliance-Gebühr",
          "Unser Team initiiert die AML-Untersuchung",
          "Untersuchung dauert 5-7 Werktage",
          "Erhalten Sie Ihr AML-Freigabezertifikat",
          "Vermögenswerte werden für die Freigabe genehmigt",
        ],
        documents: [
          "UNODC AML-Antrag",
          "Erklärung zur Herkunft der Mittel",
          "AML-Freigabezertifikat",
          "FATF-Compliance-Bericht",
        ],
        contactInfo: "Kontaktieren Sie unsere Compliance-Abteilung unter aml@cryptogen.com",
      },
      platform_fees: {
        title: "Freigabe- und Lagergebühren",
        description: "Gebühren für Lagerung, Sicherheit und Freigabeverarbeitung.",
        legalTitle: "Plattform-Freigabe- und Lagergebühren",
        legalDescription:
          "Ihre wiedergewonnenen Vermögenswerte wurden sicher in unserer Cold-Storage-Infrastruktur gelagert.",
        whyRequired: [
          "Abdeckung der Cold-Storage-Infrastrukturkosten",
          "Blockchain-Transaktionsgebühren für die Freigabe",
          "Multi-Signatur-Sicherheitsprotokoll",
          "24/7-Überwachung und Sicherheit",
          "Administrative Verarbeitung",
          "Abschließende Compliance-Überprüfung",
        ],
        legalBasis: "Standard-Gebührenstruktur gemäß Vermögensrückgewinnungs-Servicevertrag.",
        consequences: "Ohne Zahlung kann die Verarbeitung nicht eingeleitet werden.",
        howToProceed: [
          "Bestätigen Sie, dass alle vorherigen Schritte abgeschlossen sind",
          "Zahlen Sie die Freigabegebühr",
          "Erhalten Sie Zahlungsbestätigung",
          "Freigabe innerhalb von 24-48 Stunden",
          "Transfer an Ihre Wallet-Adresse",
        ],
        documents: ["Lagerrechnung", "Freigabegenehmigung", "Transferbestätigung"],
        contactInfo: "Kontaktieren Sie unsere Rechnungsabteilung unter billing@cryptogen.com",
      },
      transaction_history: {
        title: "Aufbau des Bankverlaufs",
        description: "Transaktionsverlauf zwischen externem Konto und Cryptogen erstellen.",
        legalTitle: "Protokoll zum Aufbau des Bankverlaufs",
        legalDescription:
          "Sie müssen einen Transaktionsverlauf zwischen Ihrem externen Bankkonto und Ihrem Cryptogen-Konto aufbauen.",
        whyRequired: [
          "Erstellt überprüfbaren Transaktionsverlauf",
          "Etabliert Bankbeziehung zwischen Konten",
          "Erforderlich durch Finanzinstitute für große Transfers",
          "Zeigt legitimes Kontomuster",
          "Verhindert Verdachtsmeldungen bei großen Überweisungen",
          "Gewährleistet reibungslose Verarbeitung bei Ihrer Bank",
        ],
        legalBasis: "Erforderlich gemäß Bank-Compliance-Verfahren und FATF Travel Rule.",
        consequences:
          "Ohne etablierten Transaktionsverlauf kann Ihre Bank eingehende Gelder als verdächtig melden.",
        howToProceed: [
          "Initiieren Sie kleine Testtransaktionen",
          "Führen Sie die Rundreise-Transaktionen durch",
          "Jede Transaktion etabliert verifizierte Kontokonnektivität",
          "24-48 Stunden für Verlaufsüberprüfung einplanen",
          "Nach Abschluss wird die Freigabe geplant",
        ],
        documents: [
          "Transaktionsaufzeichnungen",
          "Kontoverifizierungsbestätigung",
          "Bankbeziehungszertifikat",
        ],
        contactInfo: "Kontaktieren Sie unsere Kontodienste unter accounts@cryptogen.com",
      },
    },
    requiredActionsCard: {
      title: "Erforderliche Schritte zur Freigabe Ihrer Gelder",
      subtitle:
        "Schließen Sie jeden Schritt der Reihe nach ab, um Ihre Vermögenswerte freizugeben",
      stepsCompleted: "{{completed}} von {{total}} abgeschlossen",
      completed: "abgeschlossen",
      actionRequired: "Aktion erforderlich",
      amountRequired: "Erforderlicher Betrag",
      allCompletedTitle: "Alle Schritte sind abgeschlossen!",
      allCompletedDesc:
        "Ihre Gelder werden innerhalb von 24-48 Geschäftsstunden freigeschaltet.",
      emptyTitle: "Erforderliche Schritte",
      emptySubtitle: "Schließen Sie die Schritte ab, um Ihre Gelder freizuschalten",
    },
    status: {
      pending: "Ausstehend",
      urgent: "Dringend",
      completed: "Abgeschlossen",
      inProgress: "In Bearbeitung",
      cancelled: "Storniert",
    },
    detail: {
      notFoundTitle: "Aktion nicht gefunden",
      notFoundDescription: "Die angeforderten Aktionsdetails konnten nicht gefunden werden.",
      backToDashboard: "Zurück zum Dashboard",
      legalBasis: "Rechtsgrundlage",
      whyRequired: "Warum ist dies erforderlich?",
      consequences: "Folgen bei Nichtbeachtung",
      howToProceed: "Wie Sie vorgehen",
      requiredDocuments: "Erforderliche Dokumente",
      documentsProvided: "Bereitgestellte Dokumente",
      documentsProvidedDesc:
        "Von Ihrem Kundenbetreuer für diese Aktion freigegebene Dateien.",
      download: "Herunterladen",
      amountRequired: "Erforderlicher Betrag",
      dueBy: "Fällig am",
      proceedPayment: "Zur Zahlung",
      completeAction: "Aktion abschließen",
      contactSupport: "Support kontaktieren",
      completedSuccess: "Diese Aktion wurde erfolgreich abgeschlossen.",
      downloadFailed: "Download fehlgeschlagen. Bitte versuchen Sie es erneut.",
      needAssistance: "Benötigen Sie Hilfe?",
      legalExplanation: "Rechtliche Erläuterung",
      depositModalTitle: "Zahlungs- & Einzahlungsdetails",
      depositModalSubtitle:
        "Nutzen Sie Ihre zugewiesenen Einzahlungsdaten oder kontaktieren Sie unseren Support, um diesen Schritt abzuschließen.",
      noDepositDetails:
        "Für Ihr Konto sind noch keine Bankdaten hinterlegt. Bitte kontaktieren Sie den Support für Zahlungsanweisungen.",
    },
  },
};

/** Flat labels used by the dashboard card and action detail page. */
export function getActionUiCopy(lang) {
  const pack = ACTION_I18N[lang] || ACTION_I18N.fr || ACTION_I18N.en || {};
  const card = pack.requiredActionsCard || {};
  const status = pack.status || {};
  const detail = pack.detail || {};

  return {
    requiredActions: card.title || "",
    stepsCompleted: card.stepsCompleted || "{{completed}}/{{total}}",
    completedLabel: card.completed || "",
    actionRequired: card.actionRequired || "",
    pending: status.pending || "",
    completed: status.completed || "",
    dueDateLabel: detail.dueBy || "",
    downloadFailed: detail.downloadFailed || "",
    actionNotFound: detail.notFoundDescription || detail.notFoundTitle || "",
    backToDashboard: detail.backToDashboard || "",
    legalExplanation: detail.legalExplanation || "",
    requiredAmount: detail.amountRequired || card.amountRequired || "",
    proceedToPayment: detail.proceedPayment || "",
    whyRequired: detail.whyRequired || "",
    legalBasis: detail.legalBasis || "",
    consequences: detail.consequences || "",
    howToProceed: detail.howToProceed || "",
    requiredDocuments: detail.requiredDocuments || "",
    attachedFiles: detail.documentsProvided || "",
    downloadFile: detail.download || "",
    needAssistance: detail.needAssistance || detail.contactSupport || "",
    completeAction: detail.completeAction || "",
    contactSupport: detail.contactSupport || "",
    depositDetailsTitle: detail.depositModalTitle || "",
    noDepositDetails: detail.noDepositDetails || "",
  };
}

export function resolveActionLocalizedText(action, field, lang, templateFallback = "") {
  const tr = action?.translations || {};
  for (const code of [lang, "fr"]) {
    const val = tr[code]?.[field];
    if (typeof val === "string" && val.trim()) return val;
  }

  const tplKey = action?.templateId
    ? TEMPLATE_KEY_MAP[action.templateId]
    : TITLE_KEY_MAP[action?.title];

  const langPack = ACTION_I18N[lang] || ACTION_I18N.fr;
  if (tplKey && lang !== "fr" && langPack?.templates?.[tplKey]?.[field]) {
    return langPack.templates[tplKey][field];
  }

  if (field === "title" && action?.title) return action.title;
  if (field === "description" && action?.description) return action.description;

  const dbColMap = {
    legalTitle: action?.legalTitle,
    legalDescription: action?.legalDescription,
    legalBasis: action?.legalBasis,
    consequences: action?.consequences,
    contactInfo: action?.contactInfo,
  };
  if (dbColMap[field]) return dbColMap[field];

  if (tplKey && ACTION_I18N.fr.templates[tplKey]?.[field]) {
    return ACTION_I18N.fr.templates[tplKey][field];
  }

  return templateFallback || "";
}

export function resolveActionLocalizedArray(action, field, lang, templateFallback = []) {
  const tr = action?.translations || {};
  for (const code of [lang, "fr"]) {
    const val = tr[code]?.[field];
    if (Array.isArray(val) && val.length > 0) return val;
  }

  const tplKey = action?.templateId
    ? TEMPLATE_KEY_MAP[action.templateId]
    : TITLE_KEY_MAP[action?.title];

  const langPack = ACTION_I18N[lang] || ACTION_I18N.fr;
  if (
    tplKey &&
    lang !== "fr" &&
    Array.isArray(langPack?.templates?.[tplKey]?.[field]) &&
    langPack.templates[tplKey][field].length > 0
  ) {
    return langPack.templates[tplKey][field];
  }

  if (Array.isArray(action?.[field]) && action[field].length > 0) {
    return action[field];
  }

  if (
    tplKey &&
    Array.isArray(ACTION_I18N.fr.templates[tplKey]?.[field]) &&
    ACTION_I18N.fr.templates[tplKey][field].length > 0
  ) {
    return ACTION_I18N.fr.templates[tplKey][field];
  }

  return Array.isArray(templateFallback) ? templateFallback : [];
}

export function formatRequiredActionAmount(amount, currency, cryptoSymbol) {
  if (amount === null || amount === undefined || amount === "") return "";
  const cur = String(currency || "EUR").toUpperCase();
  const cryptoCurrencies = ["ETH", "BTC", "SOL", "BNB", "USDT", "USDC", "XRP", "ADA"];
  if (cur === "CRYPTO") {
    return `${amount} ${cryptoSymbol || "ETH"}`;
  }
  if (cryptoCurrencies.includes(cur)) {
    return `${amount} ${cur}`;
  }
  try {
    return new Intl.NumberFormat(cur === "USD" ? "en-US" : "fr-FR", {
      style: "currency",
      currency: cur,
      minimumFractionDigits: 2,
    }).format(Number(amount));
  } catch {
    return `${amount} ${cur}`;
  }
}
