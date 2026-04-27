export const LANGUAGE_STORAGE_KEY = "halolwork_language";

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "uz", label: "O'zbek (Lotin)" },
  { code: "uz-Cyrl", label: "Узбек (Кирилл)" },
  { code: "ru", label: "Русский" },
] as const;

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export type TranslationKey =
  | "feed"
  | "workers"
  | "jobs"
  | "postJob"
  | "createVerification"
  | "requestDemo"
  | "getStarted"
  | "scanToVerify"
  | "confirmCompletedWork"
  | "secure"
  | "trusted"
  | "realtime"
  | "reliable"
  | "pricing"
  | "commonDescription"
  | "commonAll"
  | "commonCancel"
  | "commonClose"
  | "landingTagline"
  | "landingHeadline"
  | "landingDescription"
  | "landingLaunchVerification"
  | "landingWatchWalkthrough"
  | "landingMarketplacePulse"
  | "landingLive"
  | "landingPulseItem1"
  | "landingPulseItem2"
  | "landingPulseItem3"
  | "landingPulseItem4"
  | "landingWorkersStat"
  | "landingJobsPostedStat"
  | "landingQrVerificationsStat"
  | "landingIn3Steps"
  | "landingStep1"
  | "landingStep2"
  | "landingStep3"
  | "onboardingTitle"
  | "onboardingSubtitle"
  | "onboardingMasterTitle"
  | "onboardingMasterDescription"
  | "onboardingClientTitle"
  | "onboardingClientDescription"
  | "feedTitle"
  | "feedSubtitle"
  | "feedCreatePost"
  | "feedLoadError"
  | "feedTrustPrefix"
  | "feedWorkPreview"
  | "feedVerifiedJobs"
  | "feedNew"
  | "feedNewProfile"
  | "feedPrice"
  | "feedContact"
  | "feedVerifyWork"
  | "feedCreateTitle"
  | "feedCreateSubtitle"
  | "feedFieldWorkTitle"
  | "feedFieldSkill"
  | "feedFieldCity"
  | "feedFieldPrice"
  | "feedFieldWorkerName"
  | "feedFieldContactInfo"
  | "feedFieldImageUrlOptional"
  | "feedDescriptionPlaceholder"
  | "feedPublishPost"
  | "feedSuccessCreated"
  | "feedGoToFeed"
  | "feedPublishError"
  | "workersTitle"
  | "workersSubtitle"
  | "workersLoadError"
  | "workersFilterSkill"
  | "workersFilterCity"
  | "workersVerifiedJobs"
  | "workersPrice"
  | "workersViewProfile"
  | "workersNoMatches"
  | "workersCreateTitle"
  | "workersCreateSubtitle"
  | "workersFieldFullName"
  | "workersFieldSkill"
  | "workersFieldCity"
  | "workersFieldContact"
  | "workersFieldPriceHour"
  | "workersFieldPriceDay"
  | "workersFieldBio"
  | "workersBioPlaceholder"
  | "workersSaveProfile"
  | "workersCreateSuccess"
  | "workersCreateError"
  | "jobsTitle"
  | "jobsSubtitle"
  | "jobsLoadError"
  | "jobsUnknownDate"
  | "jobsContact"
  | "jobsCreated"
  | "jobsApplyRespond"
  | "jobsEmpty"
  | "jobsLoadingDetails"
  | "jobsNotFound"
  | "jobsMissingMessage"
  | "jobsBack"
  | "jobsContactInfo"
  | "jobsCreatedShort"
  | "jobsApplications"
  | "jobsNoApplications"
  | "jobsPhoneTelegram"
  | "jobsEstimatedTime"
  | "jobsApplied"
  | "jobsCreateQrVerification"
  | "postJobTitle"
  | "postJobSubtitle"
  | "postJobFieldJobTitle"
  | "postJobFieldCategory"
  | "postJobFieldCity"
  | "postJobFieldBudget"
  | "postJobDescriptionPlaceholder"
  | "postJobFieldContactInfo"
  | "postJobContactPlaceholder"
  | "postJobPublish"
  | "postJobSuccess"
  | "postJobViewJobs"
  | "postJobAnother"
  | "postJobError"
  | "jobsApplyTitle"
  | "jobsApplyFor"
  | "jobsApplyFieldWorkerName"
  | "jobsApplyWorkerPlaceholder"
  | "jobsApplyFieldPhone"
  | "jobsApplyPhonePlaceholder"
  | "jobsApplyFieldProposedPrice"
  | "jobsApplyPricePlaceholder"
  | "jobsApplyFieldEstimatedTime"
  | "jobsApplyTimePlaceholder"
  | "jobsApplyFieldMessage"
  | "jobsApplyMessagePlaceholder"
  | "jobsApplySend"
  | "jobsApplyError"
  | "jobsApplyMissingMessage"
  | "verifyTitle"
  | "verifySubtitle"
  | "verifyLoadingData"
  | "verifyNotFound"
  | "verifyNotFoundMessage"
  | "verifyTokenLabel"
  | "verifyCompletedSaved"
  | "verifySuspiciousSaved"
  | "verifyUpdated"
  | "verifyUpdateError"
  | "verifyWorkerName"
  | "verifyClientName"
  | "verifyCompletedWorkTitle"
  | "verifyJobTitle"
  | "verifyCity"
  | "verifyAmountPaid"
  | "verifyNotes"
  | "verifyConfirmCompleted"
  | "verifyFlagSuspicious"
  | "verifyNotConnected"
  | "verifyNotProvided"
  | "verifyNoNotes"
  | "verifyStatusPending"
  | "verifyStatusCompleted"
  | "verifyStatusSuspicious"
  | "pricingTitle"
  | "pricingSubtitle"
  | "pricingPopular"
  | "pricingChoosePlan"
  | "pricingCurrentPlan"
  | "planFreeName"
  | "planProName"
  | "planBusinessName"
  | "planFeatureCreateProfile"
  | "planFeatureViewJobs"
  | "planFeatureThreeQr"
  | "planFeatureUnlimitedPosts"
  | "planFeatureUnlimitedQr"
  | "planFeatureHigherVisibility"
  | "planFeatureTrustBadge"
  | "planFeatureForTeams"
  | "planFeatureMultipleWorkers"
  | "planFeatureAdvancedAnalytics"
  | "planFeaturePriorityVerification"
  | "cvEncryptedSafe"
  | "cvHalolworkVerified"
  | "cvInstantConfirmation"
  | "cvRecordStored"
  | "cvTrustSignals"
  | "cvPoweredBy"
  | "cvSubtitle"
  | "cvJobIdOptional"
  | "cvApplicationIdOptional"
  | "cvWorkerNameOptional"
  | "cvClientNameOptional"
  | "cvWorkTitleOptional"
  | "cvOfferTitleOptional"
  | "cvAgencyNameOptional"
  | "cvCityOptional"
  | "cvContactInfoOptional"
  | "cvAmountPaidOptional"
  | "cvNotes"
  | "cvNotesPlaceholder"
  | "cvGenerateLink"
  | "cvGeneratedOutput"
  | "cvOutputHelp"
  | "cvVerificationLink"
  | "cvNoVerificationYet"
  | "cvLoadingForm"
  | "cvFreeUsage"
  | "cvUnlimitedUsage"
  | "cvLimitReached";

export const DEFAULT_LANGUAGE: AppLanguage = "en";

export const translations: Record<AppLanguage, Record<TranslationKey, string>> = {
  en: {
    feed: "Feed",
    workers: "Workers",
    jobs: "Jobs",
    postJob: "Post Job",
    createVerification: "Create Verification",
    requestDemo: "Request Demo",
    getStarted: "Get Started",
    scanToVerify: "Scan to Verify",
    confirmCompletedWork: "Confirm completed work with one secure QR scan.",
    secure: "Secure",
    trusted: "Trusted",
    realtime: "Real-time",
    reliable: "Reliable",
    pricing: "Pricing",
    commonDescription: "Description",
    commonAll: "All",
    commonCancel: "Cancel",
    commonClose: "Close",
    landingTagline: "Social marketplace for trusted local work",
    landingHeadline: "Find trusted local masters. Verify real work with one QR scan.",
    landingDescription:
      "HalolWork connects house owners with electricians, plumbers, builders, and repair masters - with proof-based profiles, job posts, and QR-verified completed work.",
    landingLaunchVerification: "Launch Verification",
    landingWatchWalkthrough: "Watch 45s Walkthrough",
    landingMarketplacePulse: "Marketplace Pulse",
    landingLive: "Live",
    landingPulseItem1: "Plumber request posted in Tashkent",
    landingPulseItem2: "Kitchen rewiring work verified by QR",
    landingPulseItem3: "Painter profile reached 50 verified jobs",
    landingPulseItem4: "Roof repair emergency matched in 6 minutes",
    landingWorkersStat: "Workers",
    landingJobsPostedStat: "Jobs Posted",
    landingQrVerificationsStat: "QR Verifications",
    landingIn3Steps: "HalolWork in 3 Steps",
    landingStep1:
      "1. House owners post job requests and discover local masters by skill and city.",
    landingStep2:
      "2. Workers showcase completed projects with photo-based profile posts.",
    landingStep3:
      "3. Completed work is verified by QR scan, boosting trust score with proof.",
    onboardingTitle: "Choose how you use HalolWork",
    onboardingSubtitle: "Select your role to personalize your first steps.",
    onboardingMasterTitle: "I am a Master",
    onboardingMasterDescription:
      "Create your professional profile, showcase completed work, and get discovered by local house owners.",
    onboardingClientTitle: "I need a Master",
    onboardingClientDescription:
      "Post your job request, connect with trusted local workers, and verify completed work with QR confirmation.",
    feedTitle: "Work Feed",
    feedSubtitle: "Instagram-style completed work posts from verified local masters.",
    feedCreatePost: "Create Post",
    feedLoadError: "Could not load saved posts right now.",
    feedTrustPrefix: "Trust",
    feedWorkPreview: "Work Preview",
    feedVerifiedJobs: "Verified jobs",
    feedNew: "New",
    feedNewProfile: "New profile",
    feedPrice: "Price",
    feedContact: "Contact",
    feedVerifyWork: "Verify Work",
    feedCreateTitle: "Create Portfolio Post",
    feedCreateSubtitle: "Share completed work like Instagram and grow trust in HalolWork.",
    feedFieldWorkTitle: "Work title",
    feedFieldSkill: "Category / Skill",
    feedFieldCity: "City",
    feedFieldPrice: "Price",
    feedFieldWorkerName: "Worker name",
    feedFieldContactInfo: "Contact info",
    feedFieldImageUrlOptional: "Image URL (optional)",
    feedDescriptionPlaceholder: "Describe the completed work",
    feedPublishPost: "Publish Post",
    feedSuccessCreated: "Work post created successfully.",
    feedGoToFeed: "Go to Feed",
    feedPublishError: "Could not publish post right now. Please try again.",
    workersTitle: "Worker Directory",
    workersSubtitle: "Find local masters by skill and city with transparent trust and pricing.",
    workersLoadError: "Could not load saved workers right now.",
    workersFilterSkill: "Filter by skill",
    workersFilterCity: "Filter by city",
    workersVerifiedJobs: "Verified jobs",
    workersPrice: "Price",
    workersViewProfile: "View Profile",
    workersNoMatches: "No workers matched the selected filters.",
    workersCreateTitle: "Create Your Master Profile",
    workersCreateSubtitle: "Add your details so clients can find and trust your work.",
    workersFieldFullName: "Full name",
    workersFieldSkill: "Skill",
    workersFieldCity: "City",
    workersFieldContact: "Phone / Telegram",
    workersFieldPriceHour: "Price per hour",
    workersFieldPriceDay: "Price per day",
    workersFieldBio: "Short bio",
    workersBioPlaceholder: "Describe your services and experience",
    workersSaveProfile: "Save Profile",
    workersCreateSuccess: "Profile created successfully. Redirecting to workers...",
    workersCreateError: "Could not save profile right now. Please try again.",
    jobsTitle: "Job Requests",
    jobsSubtitle: "Browse open client requests from HalolWork marketplace.",
    jobsLoadError: "Could not load saved jobs right now.",
    jobsUnknownDate: "Unknown date",
    jobsContact: "Contact",
    jobsCreated: "Created",
    jobsApplyRespond: "Apply / Respond",
    jobsEmpty: "No job requests yet.",
    jobsLoadingDetails: "Loading job details...",
    jobsNotFound: "Job not found",
    jobsMissingMessage: "The job you opened does not exist.",
    jobsBack: "Back to Jobs",
    jobsContactInfo: "Contact info",
    jobsCreatedShort: "Created",
    jobsApplications: "Applications",
    jobsNoApplications: "No applications yet for this job.",
    jobsPhoneTelegram: "Phone/Telegram",
    jobsEstimatedTime: "Estimated time",
    jobsApplied: "Applied",
    jobsCreateQrVerification: "Create QR Verification",
    postJobTitle: "Post a Job Request",
    postJobSubtitle: "House owners and employers can publish jobs to reach local masters.",
    postJobFieldJobTitle: "Job title",
    postJobFieldCategory: "Category",
    postJobFieldCity: "City",
    postJobFieldBudget: "Budget",
    postJobDescriptionPlaceholder: "Describe required work details",
    postJobFieldContactInfo: "Contact info",
    postJobContactPlaceholder: "Phone, Telegram, or other contact",
    postJobPublish: "Publish Job Request",
    postJobSuccess: "Job request posted successfully.",
    postJobViewJobs: "View Jobs",
    postJobAnother: "Post Another Job",
    postJobError: "Could not publish job request right now. Please try again.",
    jobsApplyTitle: "Apply / Respond",
    jobsApplyFor: "Send your offer for:",
    jobsApplyFieldWorkerName: "Worker name",
    jobsApplyWorkerPlaceholder: "Your full name",
    jobsApplyFieldPhone: "Phone/Telegram",
    jobsApplyPhonePlaceholder: "+998 90 ... or @username",
    jobsApplyFieldProposedPrice: "Proposed price",
    jobsApplyPricePlaceholder: "Example: $110",
    jobsApplyFieldEstimatedTime: "Estimated time",
    jobsApplyTimePlaceholder: "Example: 2 days",
    jobsApplyFieldMessage: "Message",
    jobsApplyMessagePlaceholder: "Describe your experience and what is included in your offer",
    jobsApplySend: "Send Application",
    jobsApplyError: "Could not send application right now. Please try again.",
    jobsApplyMissingMessage: "This job is missing, so an application cannot be submitted.",
    verifyTitle: "Completed Work Verification",
    verifySubtitle: "Confirm or flag completed work to protect trust in HalolWork.",
    verifyLoadingData: "Loading verification data...",
    verifyNotFound: "Verification not found for this token.",
    verifyNotFoundMessage: "It may be expired or was created in another browser or device.",
    verifyTokenLabel: "Token",
    verifyCompletedSaved:
      "Completed confirmation saved. Verification status is now completed and worker stats were updated when possible.",
    verifySuspiciousSaved: "Suspicious flag saved for this verification.",
    verifyUpdated: "Verification updated.",
    verifyUpdateError: "Could not update verification status right now.",
    verifyWorkerName: "Worker name",
    verifyClientName: "Client name",
    verifyCompletedWorkTitle: "Completed work title",
    verifyJobTitle: "Job title",
    verifyCity: "City",
    verifyAmountPaid: "Amount paid",
    verifyNotes: "Notes",
    verifyConfirmCompleted: "Confirm as Completed",
    verifyFlagSuspicious: "Flag as Suspicious",
    verifyNotConnected: "Not connected",
    verifyNotProvided: "Not provided",
    verifyNoNotes: "No notes added",
    verifyStatusPending: "Pending",
    verifyStatusCompleted: "Completed",
    verifyStatusSuspicious: "Suspicious",
    pricingTitle: "Subscription Plans",
    pricingSubtitle: "Choose the plan that matches your growth stage.",
    pricingPopular: "Popular",
    pricingChoosePlan: "Choose Plan",
    pricingCurrentPlan: "Current Plan",
    planFreeName: "Free",
    planProName: "Pro Master",
    planBusinessName: "Business",
    planFeatureCreateProfile: "Create profile",
    planFeatureViewJobs: "View jobs",
    planFeatureThreeQr: "3 QR verifications per month",
    planFeatureUnlimitedPosts: "Unlimited posts",
    planFeatureUnlimitedQr: "Unlimited QR verifications",
    planFeatureHigherVisibility: "Higher visibility",
    planFeatureTrustBadge: "Trust badge",
    planFeatureForTeams: "For teams/agencies",
    planFeatureMultipleWorkers: "Multiple workers",
    planFeatureAdvancedAnalytics: "Advanced analytics",
    planFeaturePriorityVerification: "Priority verification",
    cvEncryptedSafe: "Encrypted & Safe",
    cvHalolworkVerified: "HalolWork Verified",
    cvInstantConfirmation: "Instant Confirmation",
    cvRecordStored: "Record Stored",
    cvTrustSignals: "Trust Signals",
    cvPoweredBy: "Powered by HalolWork",
    cvSubtitle: "Generate a secure link and QR code to confirm completed work.",
    cvJobIdOptional: "Job ID (optional)",
    cvApplicationIdOptional: "Application ID (optional)",
    cvWorkerNameOptional: "Worker name (optional)",
    cvClientNameOptional: "Client name (optional)",
    cvWorkTitleOptional: "Completed work title (optional)",
    cvOfferTitleOptional: "Work title (standalone optional)",
    cvAgencyNameOptional: "Worker display name (standalone optional)",
    cvCityOptional: "City (optional)",
    cvContactInfoOptional: "Contact info (optional)",
    cvAmountPaidOptional: "Amount paid (optional)",
    cvNotes: "Notes",
    cvNotesPlaceholder: "What was completed, timeline, and quality notes...",
    cvGenerateLink: "Generate Verification Link",
    cvGeneratedOutput: "Generated Output",
    cvOutputHelp: "Your verification link and QR code will appear here after submit.",
    cvVerificationLink: "Verification link",
    cvNoVerificationYet: "No verification created yet.",
    cvLoadingForm: "Loading verification form...",
    cvFreeUsage: "Free plan: {count} / 3 QR verifications used this month",
    cvUnlimitedUsage: "{plan} plan: unlimited QR verifications",
    cvLimitReached:
      "Free plan limit reached: 3/3 QR verifications this month. Upgrade your plan to continue.",
  },
  uz: {
    feed: "Lenta",
    workers: "Ustalar",
    jobs: "Ishlar",
    postJob: "Ish joylash",
    createVerification: "Tasdiqlash yaratish",
    requestDemo: "Demo so'rash",
    getStarted: "Boshlash",
    scanToVerify: "Tasdiqlash uchun skaner qiling",
    confirmCompletedWork: "Bajarilgan ishni bitta xavfsiz QR skan bilan tasdiqlang.",
    secure: "Xavfsiz",
    trusted: "Ishonchli",
    realtime: "Real vaqt",
    reliable: "Barqaror",
    pricing: "Narxlar",
    commonDescription: "Tavsif",
    commonAll: "Barchasi",
    commonCancel: "Bekor qilish",
    commonClose: "Yopish",
    landingTagline: "Ishonchli mahalliy ishlar uchun ijtimoiy bozor",
    landingHeadline: "Ishonchli mahalliy ustalarni toping. Bitta QR skan bilan ishni tasdiqlang.",
    landingDescription:
      "HalolWork uy egalari va elektrik, santexnik, quruvchi hamda ta'mirlash ustalarini proof-asosidagi profil, ish e'lonlari va QR tasdiqlari bilan bog'laydi.",
    landingLaunchVerification: "Tasdiqlashni boshlash",
    landingWatchWalkthrough: "45 soniyalik tanishtiruv",
    landingMarketplacePulse: "Bozor holati",
    landingLive: "Jonli",
    landingPulseItem1: "Toshkentda santexnik so'rovi joylandi",
    landingPulseItem2: "Oshxona elektr ishlari QR bilan tasdiqlandi",
    landingPulseItem3: "Bo'yoqchi profili 50 ta tasdiqlangan ishga yetdi",
    landingPulseItem4: "Tom ta'miri shoshilinch ishi 6 daqiqada topildi",
    landingWorkersStat: "Ustalar",
    landingJobsPostedStat: "Joylangan ishlar",
    landingQrVerificationsStat: "QR tasdiqlar",
    landingIn3Steps: "HalolWork 3 bosqichda",
    landingStep1: "1. Uy egalari ish so'rovi joylaydi va mahorat hamda shahar bo'yicha usta topadi.",
    landingStep2: "2. Ustalar tugallangan ishlarini profil postlari orqali ko'rsatadi.",
    landingStep3: "3. Tugallangan ish QR orqali tasdiqlanib, ishonch reytingi oshadi.",
    onboardingTitle: "HalolWork'dan qanday foydalanishni tanlang",
    onboardingSubtitle: "Birinchi qadamlaringizni moslash uchun rolingizni tanlang.",
    onboardingMasterTitle: "Men ustaman",
    onboardingMasterDescription:
      "Professional profilingizni yarating, ishlaringizni ko'rsating va mahalliy mijozlarga ko'rining.",
    onboardingClientTitle: "Menga usta kerak",
    onboardingClientDescription:
      "Ish so'rovi joylang, ishonchli ustalar bilan bog'laning va QR tasdiqlashdan foydalaning.",
    feedTitle: "Ishlar lentasi",
    feedSubtitle: "Tasdiqlangan mahalliy ustalarning Instagram uslubidagi postlari.",
    feedCreatePost: "Post yaratish",
    feedLoadError: "Saqlangan postlarni hozir yuklab bo'lmadi.",
    feedTrustPrefix: "Ishonch",
    feedWorkPreview: "Ish ko'rinishi",
    feedVerifiedJobs: "Tasdiqlangan ishlar",
    feedNew: "Yangi",
    feedNewProfile: "Yangi profil",
    feedPrice: "Narx",
    feedContact: "Bog'lanish",
    feedVerifyWork: "Ishni tasdiqlash",
    feedCreateTitle: "Portfolio posti yaratish",
    feedCreateSubtitle: "Instagram uslubida tugallangan ishni ulashing va ishonchni oshiring.",
    feedFieldWorkTitle: "Ish nomi",
    feedFieldSkill: "Kategoriya / Ko'nikma",
    feedFieldCity: "Shahar",
    feedFieldPrice: "Narx",
    feedFieldWorkerName: "Usta ismi",
    feedFieldContactInfo: "Aloqa ma'lumoti",
    feedFieldImageUrlOptional: "Rasm URL (ixtiyoriy)",
    feedDescriptionPlaceholder: "Tugallangan ishni tavsiflang",
    feedPublishPost: "Postni joylash",
    feedSuccessCreated: "Ish posti muvaffaqiyatli yaratildi.",
    feedGoToFeed: "Lentaga o'tish",
    feedPublishError: "Postni hozir joylab bo'lmadi. Iltimos, qayta urinib ko'ring.",
    workersTitle: "Ustalar katalogi",
    workersSubtitle: "Mahalliy ustalarni mahorat va shahar bo'yicha toping.",
    workersLoadError: "Saqlangan ustalarni hozir yuklab bo'lmadi.",
    workersFilterSkill: "Mahorat bo'yicha filtrlash",
    workersFilterCity: "Shahar bo'yicha filtrlash",
    workersVerifiedJobs: "Tasdiqlangan ishlar",
    workersPrice: "Narx",
    workersViewProfile: "Profilni ko'rish",
    workersNoMatches: "Tanlangan filtrlar bo'yicha usta topilmadi.",
    workersCreateTitle: "Usta profilingizni yarating",
    workersCreateSubtitle: "Mijozlar sizni topishi va ishonishi uchun ma'lumot qo'shing.",
    workersFieldFullName: "To'liq ism",
    workersFieldSkill: "Mahorat",
    workersFieldCity: "Shahar",
    workersFieldContact: "Telefon / Telegram",
    workersFieldPriceHour: "Soatlik narx",
    workersFieldPriceDay: "Kunlik narx",
    workersFieldBio: "Qisqa bio",
    workersBioPlaceholder: "Xizmatlaringiz va tajribangizni yozing",
    workersSaveProfile: "Profilni saqlash",
    workersCreateSuccess: "Profil muvaffaqiyatli yaratildi. Ustalar sahifasiga o'tilmoqda...",
    workersCreateError: "Profilni hozir saqlab bo'lmadi. Iltimos, qayta urinib ko'ring.",
    jobsTitle: "Ish so'rovlari",
    jobsSubtitle: "HalolWork bozoridagi ochiq mijoz so'rovlarini ko'ring.",
    jobsLoadError: "Saqlangan ishlarni hozir yuklab bo'lmadi.",
    jobsUnknownDate: "Noma'lum sana",
    jobsContact: "Aloqa",
    jobsCreated: "Yaratilgan",
    jobsApplyRespond: "Ariza / Javob",
    jobsEmpty: "Hozircha ish so'rovlari yo'q.",
    jobsLoadingDetails: "Ish tafsilotlari yuklanmoqda...",
    jobsNotFound: "Ish topilmadi",
    jobsMissingMessage: "Siz ochgan ish mavjud emas.",
    jobsBack: "Ishlarga qaytish",
    jobsContactInfo: "Aloqa ma'lumoti",
    jobsCreatedShort: "Yaratilgan",
    jobsApplications: "Arizalar",
    jobsNoApplications: "Bu ish uchun hali arizalar yo'q.",
    jobsPhoneTelegram: "Telefon/Telegram",
    jobsEstimatedTime: "Taxminiy muddat",
    jobsApplied: "Ariza topshirilgan",
    jobsCreateQrVerification: "QR tasdiq yaratish",
    postJobTitle: "Ish so'rovi joylash",
    postJobSubtitle: "Uy egalari va ish beruvchilar mahalliy ustalarni topish uchun ish joylaydi.",
    postJobFieldJobTitle: "Ish nomi",
    postJobFieldCategory: "Kategoriya",
    postJobFieldCity: "Shahar",
    postJobFieldBudget: "Byudjet",
    postJobDescriptionPlaceholder: "Kerakli ish tafsilotlarini yozing",
    postJobFieldContactInfo: "Aloqa ma'lumoti",
    postJobContactPlaceholder: "Telefon, Telegram yoki boshqa aloqa",
    postJobPublish: "Ish so'rovini joylash",
    postJobSuccess: "Ish so'rovi muvaffaqiyatli joylandi.",
    postJobViewJobs: "Ishlarni ko'rish",
    postJobAnother: "Yana ish joylash",
    postJobError: "Ish so'rovini hozir joylab bo'lmadi. Iltimos, qayta urinib ko'ring.",
    jobsApplyTitle: "Ariza / Javob",
    jobsApplyFor: "Quyidagi ish uchun taklif yuboring:",
    jobsApplyFieldWorkerName: "Usta ismi",
    jobsApplyWorkerPlaceholder: "To'liq ismingiz",
    jobsApplyFieldPhone: "Telefon/Telegram",
    jobsApplyPhonePlaceholder: "+998 90 ... yoki @username",
    jobsApplyFieldProposedPrice: "Taklif narxi",
    jobsApplyPricePlaceholder: "Masalan: 1 200 000 so'm",
    jobsApplyFieldEstimatedTime: "Taxminiy muddat",
    jobsApplyTimePlaceholder: "Masalan: 2 kun",
    jobsApplyFieldMessage: "Xabar",
    jobsApplyMessagePlaceholder: "Tajriba va taklifga nimalar kirishini yozing",
    jobsApplySend: "Ariza yuborish",
    jobsApplyError: "Arizani hozir yuborib bo'lmadi. Iltimos, qayta urinib ko'ring.",
    jobsApplyMissingMessage: "Bu ish mavjud emas, shu sabab ariza yuborib bo'lmaydi.",
    verifyTitle: "Bajarilgan ishni tasdiqlash",
    verifySubtitle: "HalolWork ishonchini himoya qilish uchun ishni tasdiqlang yoki belgilang.",
    verifyLoadingData: "Tasdiqlash ma'lumotlari yuklanmoqda...",
    verifyNotFound: "Bu token uchun tasdiqlash topilmadi.",
    verifyNotFoundMessage: "U eskirgan bo'lishi yoki boshqa qurilmada yaratilgan bo'lishi mumkin.",
    verifyTokenLabel: "Token",
    verifyCompletedSaved:
      "Tasdiqlash saqlandi. Holat completed bo'ldi va imkon bo'lsa usta statistikasi yangilandi.",
    verifySuspiciousSaved: "Bu tasdiqlash uchun shubhali bayroq saqlandi.",
    verifyUpdated: "Tasdiqlash yangilandi.",
    verifyUpdateError: "Tasdiqlash holatini hozir yangilab bo'lmadi.",
    verifyWorkerName: "Usta ismi",
    verifyClientName: "Mijoz ismi",
    verifyCompletedWorkTitle: "Bajarilgan ish nomi",
    verifyJobTitle: "Ish nomi",
    verifyCity: "Shahar",
    verifyAmountPaid: "To'langan summa",
    verifyNotes: "Izohlar",
    verifyConfirmCompleted: "Bajarilgan deb tasdiqlash",
    verifyFlagSuspicious: "Shubhali deb belgilash",
    verifyNotConnected: "Ulanmagan",
    verifyNotProvided: "Kiritilmagan",
    verifyNoNotes: "Izoh qo'shilmagan",
    verifyStatusPending: "Kutilmoqda",
    verifyStatusCompleted: "Tasdiqlandi",
    verifyStatusSuspicious: "Shubhali",
    pricingTitle: "Obuna rejalari",
    pricingSubtitle: "O'sish bosqichingizga mos rejani tanlang.",
    pricingPopular: "Ommabop",
    pricingChoosePlan: "Rejani tanlash",
    pricingCurrentPlan: "Joriy reja",
    planFreeName: "Bepul",
    planProName: "Pro Master",
    planBusinessName: "Business",
    planFeatureCreateProfile: "Profil yaratish",
    planFeatureViewJobs: "Ishlarni ko'rish",
    planFeatureThreeQr: "Oyiga 3 ta QR tasdiqlash",
    planFeatureUnlimitedPosts: "Cheksiz postlar",
    planFeatureUnlimitedQr: "Cheksiz QR tasdiqlash",
    planFeatureHigherVisibility: "Yuqori ko'rinish",
    planFeatureTrustBadge: "Ishonch belgisi",
    planFeatureForTeams: "Jamoalar/agentliklar uchun",
    planFeatureMultipleWorkers: "Bir nechta ishchi",
    planFeatureAdvancedAnalytics: "Kengaytirilgan analitika",
    planFeaturePriorityVerification: "Ustuvor tasdiqlash",
    cvEncryptedSafe: "Shifrlangan va xavfsiz",
    cvHalolworkVerified: "HalolWork tasdiqlagan",
    cvInstantConfirmation: "Bir zumda tasdiq",
    cvRecordStored: "Yozuv saqlanadi",
    cvTrustSignals: "Ishonch signallari",
    cvPoweredBy: "HalolWork tomonidan ishlaydi",
    cvSubtitle: "Bajarilgan ishni tasdiqlash uchun xavfsiz havola va QR kod yarating.",
    cvJobIdOptional: "Ish ID (ixtiyoriy)",
    cvApplicationIdOptional: "Ariza ID (ixtiyoriy)",
    cvWorkerNameOptional: "Usta ismi (ixtiyoriy)",
    cvClientNameOptional: "Mijoz ismi (ixtiyoriy)",
    cvWorkTitleOptional: "Bajarilgan ish nomi (ixtiyoriy)",
    cvOfferTitleOptional: "Ish nomi (alohida, ixtiyoriy)",
    cvAgencyNameOptional: "Usta ko'rinadigan nomi (alohida, ixtiyoriy)",
    cvCityOptional: "Shahar (ixtiyoriy)",
    cvContactInfoOptional: "Aloqa ma'lumoti (ixtiyoriy)",
    cvAmountPaidOptional: "To'langan summa (ixtiyoriy)",
    cvNotes: "Izohlar",
    cvNotesPlaceholder: "Nima bajarildi, muddat va sifat bo'yicha izohlarni yozing...",
    cvGenerateLink: "Tasdiqlash havolasini yaratish",
    cvGeneratedOutput: "Yaratilgan natija",
    cvOutputHelp: "Jo'natgandan so'ng tasdiqlash havolasi va QR kod shu yerda chiqadi.",
    cvVerificationLink: "Tasdiqlash havolasi",
    cvNoVerificationYet: "Hali tasdiqlash yaratilmagan.",
    cvLoadingForm: "Tasdiqlash formasi yuklanmoqda...",
    cvFreeUsage: "Bepul reja: bu oy {count} / 3 QR tasdiq ishlatildi",
    cvUnlimitedUsage: "{plan} rejasi: cheksiz QR tasdiq",
    cvLimitReached: "Bepul reja limiti tugadi: bu oy 3/3 QR tasdiq ishlatildi. Davom etish uchun rejangizni yangilang.",
  },
  "uz-Cyrl": {
    feed: "Лента",
    workers: "Усталар",
    jobs: "Ишлар",
    postJob: "Иш жойлаш",
    createVerification: "Тасдиқ яратиш",
    requestDemo: "Демо сўраш",
    getStarted: "Бошлаш",
    scanToVerify: "Тасдиқлаш учун сканер қилинг",
    confirmCompletedWork: "Бажарилган ишни битта хавфсиз QR скан билан тасдиқланг.",
    secure: "Хавфсиз",
    trusted: "Ишончли",
    realtime: "Реал вақт",
    reliable: "Барқарор",
    pricing: "Нархлар",
    commonDescription: "Тавсиф",
    commonAll: "Барчаси",
    commonCancel: "Бекор қилиш",
    commonClose: "Ёпиш",
    landingTagline: "Ишончли маҳаллий ишлар учун ижтимоий бозор",
    landingHeadline: "Ишончли маҳаллий усталарни топинг. Битта QR скан билан ишни тасдиқланг.",
    landingDescription:
      "HalolWork уй эгалари ва усталарни профил, иш эълонлари ва QR тасдиқлар орқали боғлайди.",
    landingLaunchVerification: "Тасдиқлашни бошлаш",
    landingWatchWalkthrough: "45 сониялик таништирув",
    landingMarketplacePulse: "Бозор ҳолати",
    landingLive: "Жонли",
    landingPulseItem1: "Тошкентда сантехник сўрови жойланди",
    landingPulseItem2: "Ошхона электр ишлари QR билан тасдиқланди",
    landingPulseItem3: "Бўёқчи профили 50 та тасдиқланган ишга етди",
    landingPulseItem4: "Том таъмири шошилинч иши 6 дақиқада топилди",
    landingWorkersStat: "Усталар",
    landingJobsPostedStat: "Жойланган ишлар",
    landingQrVerificationsStat: "QR тасдиқлар",
    landingIn3Steps: "HalolWork 3 босқичда",
    landingStep1: "1. Уй эгалари иш сўровини жойлайди ва уста топади.",
    landingStep2: "2. Усталар тугалланган ишларни постлар орқали кўрсатади.",
    landingStep3: "3. Тугалланган иш QR орқали тасдиқланиб, ишонч рейтинги ошади.",
    onboardingTitle: "HalolWork'дан қандай фойдаланишни танланг",
    onboardingSubtitle: "Биринчи қадамларингизни мослаш учун ролингизни танланг.",
    onboardingMasterTitle: "Мен устаман",
    onboardingMasterDescription: "Профилингизни яратинг ва ишларнингизни кўрсатинг.",
    onboardingClientTitle: "Менга уста керак",
    onboardingClientDescription: "Иш сўровини жойланг ва QR тасдиқдан фойдаланинг.",
    feedTitle: "Ишлар лентаси",
    feedSubtitle: "Тасдиқланган маҳаллий усталарнинг постлари.",
    feedCreatePost: "Пост яратиш",
    feedLoadError: "Сақланган постларни ҳозир юклаб бўлмади.",
    feedTrustPrefix: "Ишонч",
    feedWorkPreview: "Иш кўриниши",
    feedVerifiedJobs: "Тасдиқланган ишлар",
    feedNew: "Янги",
    feedNewProfile: "Янги профил",
    feedPrice: "Нарх",
    feedContact: "Боғланиш",
    feedVerifyWork: "Ишни тасдиқлаш",
    feedCreateTitle: "Портфолио пости яратиш",
    feedCreateSubtitle: "Тугалланган ишни улашинг ва ишончни оширинг.",
    feedFieldWorkTitle: "Иш номи",
    feedFieldSkill: "Категория / Кўникма",
    feedFieldCity: "Шаҳар",
    feedFieldPrice: "Нарх",
    feedFieldWorkerName: "Уста исми",
    feedFieldContactInfo: "Алоқа маълумоти",
    feedFieldImageUrlOptional: "Расм URL (ихтиёрий)",
    feedDescriptionPlaceholder: "Тугалланган ишни тавсифланг",
    feedPublishPost: "Постни жойлаш",
    feedSuccessCreated: "Иш пости муваффақиятли яратилди.",
    feedGoToFeed: "Лентага ўтиш",
    feedPublishError: "Постни ҳозир жойлаб бўлмади. Илтимос, қайта уриниб кўринг.",
    workersTitle: "Усталар каталоги",
    workersSubtitle: "Маҳаллий усталарни маҳорат ва шаҳар бўйича топинг.",
    workersLoadError: "Сақланган усталарни ҳозир юклаб бўлмади.",
    workersFilterSkill: "Маҳорат бўйича фильтр",
    workersFilterCity: "Шаҳар бўйича фильтр",
    workersVerifiedJobs: "Тасдиқланган ишлар",
    workersPrice: "Нарх",
    workersViewProfile: "Профилни кўриш",
    workersNoMatches: "Танланган фильтр бўйича уста топилмади.",
    workersCreateTitle: "Уста профилини яратинг",
    workersCreateSubtitle: "Мижозлар сизни топиши учун маълумот қўшинг.",
    workersFieldFullName: "Тўлиқ исм",
    workersFieldSkill: "Маҳорат",
    workersFieldCity: "Шаҳар",
    workersFieldContact: "Телефон / Telegram",
    workersFieldPriceHour: "Соатлик нарх",
    workersFieldPriceDay: "Кунлик нарх",
    workersFieldBio: "Қисқа био",
    workersBioPlaceholder: "Хизмат ва тажрибангизни ёзинг",
    workersSaveProfile: "Профилни сақлаш",
    workersCreateSuccess: "Профил яратилди. Усталар саҳифасига ўтилмоқда...",
    workersCreateError: "Профилни ҳозир сақлаб бўлмади. Илтимос, қайта урининг.",
    jobsTitle: "Иш сўровлари",
    jobsSubtitle: "HalolWork бозоридаги очиқ мижоз сўровларини кўринг.",
    jobsLoadError: "Сақланган ишларни ҳозир юклаб бўлмади.",
    jobsUnknownDate: "Номаълум сана",
    jobsContact: "Алоқа",
    jobsCreated: "Яратилган",
    jobsApplyRespond: "Ариза / Жавоб",
    jobsEmpty: "Ҳозирча иш сўровлари йўқ.",
    jobsLoadingDetails: "Иш тафсилотлари юкланмоқда...",
    jobsNotFound: "Иш топилмади",
    jobsMissingMessage: "Сиз очган иш мавжуд эмас.",
    jobsBack: "Ишларга қайтиш",
    jobsContactInfo: "Алоқа маълумоти",
    jobsCreatedShort: "Яратилган",
    jobsApplications: "Аризалар",
    jobsNoApplications: "Бу иш учун ҳали аризалар йўқ.",
    jobsPhoneTelegram: "Телефон/Telegram",
    jobsEstimatedTime: "Тахминий муддат",
    jobsApplied: "Ариза топширилган",
    jobsCreateQrVerification: "QR тасдиқ яратиш",
    postJobTitle: "Иш сўрови жойлаш",
    postJobSubtitle: "Иш берувчилар маҳаллий усталарга етиб бориши учун иш жойлайди.",
    postJobFieldJobTitle: "Иш номи",
    postJobFieldCategory: "Категория",
    postJobFieldCity: "Шаҳар",
    postJobFieldBudget: "Бюджет",
    postJobDescriptionPlaceholder: "Керакли иш тафсилотларини ёзинг",
    postJobFieldContactInfo: "Алоқа маълумоти",
    postJobContactPlaceholder: "Телефон, Telegram ёки бошқа алоқа",
    postJobPublish: "Иш сўровини жойлаш",
    postJobSuccess: "Иш сўрови муваффақиятли жойланди.",
    postJobViewJobs: "Ишларни кўриш",
    postJobAnother: "Яна иш жойлаш",
    postJobError: "Иш сўровини ҳозир жойлаб бўлмади. Илтимос, қайта урининг.",
    jobsApplyTitle: "Ариза / Жавоб",
    jobsApplyFor: "Қуйидаги иш учун таклиф юборинг:",
    jobsApplyFieldWorkerName: "Уста исми",
    jobsApplyWorkerPlaceholder: "Тўлиқ исмингиз",
    jobsApplyFieldPhone: "Телефон/Telegram",
    jobsApplyPhonePlaceholder: "+998 90 ... ёки @username",
    jobsApplyFieldProposedPrice: "Таклиф нархи",
    jobsApplyPricePlaceholder: "Масалан: 1 200 000 сўм",
    jobsApplyFieldEstimatedTime: "Тахминий муддат",
    jobsApplyTimePlaceholder: "Масалан: 2 кун",
    jobsApplyFieldMessage: "Хабар",
    jobsApplyMessagePlaceholder: "Тажриба ва таклифингиз ҳақида ёзинг",
    jobsApplySend: "Ариза юбориш",
    jobsApplyError: "Аризани ҳозир юбориб бўлмади. Илтимос, қайта урининг.",
    jobsApplyMissingMessage: "Бу иш мавжуд эмас, шу сабаб ариза юбориб бўлмайди.",
    verifyTitle: "Бажарилган ишни тасдиқлаш",
    verifySubtitle: "Ишончни ҳимоя қилиш учун ишни тасдиқланг ёки белгиланг.",
    verifyLoadingData: "Тасдиқлаш маълумотлари юкланмоқда...",
    verifyNotFound: "Бу токен учун тасдиқлаш топилмади.",
    verifyNotFoundMessage: "У эскирган бўлиши ёки бошқа қурилмада яратилган бўлиши мумкин.",
    verifyTokenLabel: "Токен",
    verifyCompletedSaved: "Тасдиқлаш сақланди. Ҳолат completed бўлди.",
    verifySuspiciousSaved: "Бу тасдиқлаш учун шубҳали байроқ сақланди.",
    verifyUpdated: "Тасдиқлаш янгиланди.",
    verifyUpdateError: "Тасдиқлаш ҳолатини ҳозир янгилаб бўлмади.",
    verifyWorkerName: "Уста исми",
    verifyClientName: "Мижоз исми",
    verifyCompletedWorkTitle: "Бажарилган иш номи",
    verifyJobTitle: "Иш номи",
    verifyCity: "Шаҳар",
    verifyAmountPaid: "Тўланган сумма",
    verifyNotes: "Изоҳлар",
    verifyConfirmCompleted: "Бажарилган деб тасдиқлаш",
    verifyFlagSuspicious: "Шубҳали деб белгилаш",
    verifyNotConnected: "Уланмаган",
    verifyNotProvided: "Киритилмаган",
    verifyNoNotes: "Изоҳ қўшилмаган",
    verifyStatusPending: "Кутилмоқда",
    verifyStatusCompleted: "Тасдиқланди",
    verifyStatusSuspicious: "Шубҳали",
    pricingTitle: "Обуна режалари",
    pricingSubtitle: "Ўсиш босқичингизга мос режани танланг.",
    pricingPopular: "Оммабоп",
    pricingChoosePlan: "Режани танлаш",
    pricingCurrentPlan: "Жорий режа",
    planFreeName: "Бепул",
    planProName: "Pro Master",
    planBusinessName: "Business",
    planFeatureCreateProfile: "Профил яратиш",
    planFeatureViewJobs: "Ишларни кўриш",
    planFeatureThreeQr: "Ойига 3 та QR тасдиқлаш",
    planFeatureUnlimitedPosts: "Чексиз постлар",
    planFeatureUnlimitedQr: "Чексиз QR тасдиқлаш",
    planFeatureHigherVisibility: "Юқори кўриниш",
    planFeatureTrustBadge: "Ишонч белгиси",
    planFeatureForTeams: "Жамоалар/агентликлар учун",
    planFeatureMultipleWorkers: "Бир нечта ишчи",
    planFeatureAdvancedAnalytics: "Кенгайтирилган аналитика",
    planFeaturePriorityVerification: "Устувор тасдиқлаш",
    cvEncryptedSafe: "Шифрланган ва хавфсиз",
    cvHalolworkVerified: "HalolWork тасдиқлаган",
    cvInstantConfirmation: "Бир зумда тасдиқ",
    cvRecordStored: "Ёзув сақланади",
    cvTrustSignals: "Ишонч сигналлари",
    cvPoweredBy: "HalolWork томонидан ишлайди",
    cvSubtitle: "Бажарилган ишни тасдиқлаш учун хавфсиз ҳавола ва QR код яратинг.",
    cvJobIdOptional: "Иш ID (ихтиёрий)",
    cvApplicationIdOptional: "Ариза ID (ихтиёрий)",
    cvWorkerNameOptional: "Уста исми (ихтиёрий)",
    cvClientNameOptional: "Мижоз исми (ихтиёрий)",
    cvWorkTitleOptional: "Бажарилган иш номи (ихтиёрий)",
    cvOfferTitleOptional: "Иш номи (алоҳида, ихтиёрий)",
    cvAgencyNameOptional: "Уста кўринадиган номи (алоҳида, ихтиёрий)",
    cvCityOptional: "Шаҳар (ихтиёрий)",
    cvContactInfoOptional: "Алоқа маълумоти (ихтиёрий)",
    cvAmountPaidOptional: "Тўланган сумма (ихтиёрий)",
    cvNotes: "Изоҳлар",
    cvNotesPlaceholder: "Нима бажарилди, муддат ва сифат ҳақида ёзинг...",
    cvGenerateLink: "Тасдиқлаш ҳаволасини яратиш",
    cvGeneratedOutput: "Яратилган натижа",
    cvOutputHelp: "Юборилгандан сўнг ҳавола ва QR код шу ерда чиқади.",
    cvVerificationLink: "Тасдиқлаш ҳаволаси",
    cvNoVerificationYet: "Ҳали тасдиқлаш яратилмаган.",
    cvLoadingForm: "Тасдиқлаш формаси юкланмоқда...",
    cvFreeUsage: "Бепул режа: бу ой {count} / 3 QR тасдиқ ишлатилди",
    cvUnlimitedUsage: "{plan} режаси: чексиз QR тасдиқ",
    cvLimitReached: "Бепул режа лимити тугади: бу ой 3/3 QR тасдиқ ишлатилди. Давом этиш учун режани янгиланг.",
  },
  ru: {
    feed: "Лента",
    workers: "Исполнители",
    jobs: "Заказы",
    postJob: "Разместить заказ",
    createVerification: "Создать верификацию",
    requestDemo: "Запросить демо",
    getStarted: "Начать",
    scanToVerify: "Сканируйте для проверки",
    confirmCompletedWork: "Подтвердите выполненную работу одним безопасным QR-сканом.",
    secure: "Безопасно",
    trusted: "Надежно",
    realtime: "В реальном времени",
    reliable: "Стабильно",
    pricing: "Тарифы",
    commonDescription: "Описание",
    commonAll: "Все",
    commonCancel: "Отмена",
    commonClose: "Закрыть",
    landingTagline: "Социальный маркетплейс для надежной локальной работы",
    landingHeadline: "Найдите надежных местных мастеров. Подтвердите работу одним QR-сканом.",
    landingDescription:
      "HalolWork связывает заказчиков с мастерами через профили с доказательствами, заказы и QR-подтверждение выполненных работ.",
    landingLaunchVerification: "Запустить верификацию",
    landingWatchWalkthrough: "Смотреть обзор 45с",
    landingMarketplacePulse: "Пульс маркетплейса",
    landingLive: "Онлайн",
    landingPulseItem1: "Запрос на сантехника опубликован в Ташкенте",
    landingPulseItem2: "Электрика кухни подтверждена по QR",
    landingPulseItem3: "Профиль маляра достиг 50 подтвержденных работ",
    landingPulseItem4: "Срочный ремонт крыши закрыт за 6 минут",
    landingWorkersStat: "Исполнители",
    landingJobsPostedStat: "Заказы",
    landingQrVerificationsStat: "QR-верификации",
    landingIn3Steps: "HalolWork в 3 шага",
    landingStep1: "1. Заказчики публикуют заявки и находят мастеров по навыку и городу.",
    landingStep2: "2. Мастера показывают завершенные проекты через посты профиля.",
    landingStep3: "3. Выполненные работы подтверждаются QR, повышая уровень доверия.",
    onboardingTitle: "Выберите, как вы используете HalolWork",
    onboardingSubtitle: "Выберите роль, чтобы персонализировать первые шаги.",
    onboardingMasterTitle: "Я мастер",
    onboardingMasterDescription:
      "Создайте профессиональный профиль, покажите выполненные работы и находите клиентов.",
    onboardingClientTitle: "Мне нужен мастер",
    onboardingClientDescription:
      "Опубликуйте заказ, свяжитесь с проверенными исполнителями и подтверждайте результат по QR.",
    feedTitle: "Лента работ",
    feedSubtitle: "Посты о выполненных работах от проверенных мастеров.",
    feedCreatePost: "Создать пост",
    feedLoadError: "Не удалось загрузить сохраненные посты.",
    feedTrustPrefix: "Доверие",
    feedWorkPreview: "Превью работы",
    feedVerifiedJobs: "Подтвержденные работы",
    feedNew: "Новый",
    feedNewProfile: "Новый профиль",
    feedPrice: "Цена",
    feedContact: "Связаться",
    feedVerifyWork: "Проверить работу",
    feedCreateTitle: "Создать пост портфолио",
    feedCreateSubtitle: "Публикуйте завершенные работы и повышайте доверие в HalolWork.",
    feedFieldWorkTitle: "Название работы",
    feedFieldSkill: "Категория / Навык",
    feedFieldCity: "Город",
    feedFieldPrice: "Цена",
    feedFieldWorkerName: "Имя мастера",
    feedFieldContactInfo: "Контакты",
    feedFieldImageUrlOptional: "URL изображения (необязательно)",
    feedDescriptionPlaceholder: "Опишите выполненную работу",
    feedPublishPost: "Опубликовать пост",
    feedSuccessCreated: "Пост о работе успешно создан.",
    feedGoToFeed: "Перейти в ленту",
    feedPublishError: "Не удалось опубликовать пост. Попробуйте снова.",
    workersTitle: "Каталог мастеров",
    workersSubtitle: "Найдите местных мастеров по навыку и городу.",
    workersLoadError: "Не удалось загрузить сохраненных мастеров.",
    workersFilterSkill: "Фильтр по навыку",
    workersFilterCity: "Фильтр по городу",
    workersVerifiedJobs: "Подтвержденные работы",
    workersPrice: "Цена",
    workersViewProfile: "Смотреть профиль",
    workersNoMatches: "По выбранным фильтрам мастера не найдены.",
    workersCreateTitle: "Создайте профиль мастера",
    workersCreateSubtitle: "Добавьте данные, чтобы клиенты могли найти и доверять вам.",
    workersFieldFullName: "Полное имя",
    workersFieldSkill: "Навык",
    workersFieldCity: "Город",
    workersFieldContact: "Телефон / Telegram",
    workersFieldPriceHour: "Цена за час",
    workersFieldPriceDay: "Цена за день",
    workersFieldBio: "Кратко о себе",
    workersBioPlaceholder: "Опишите услуги и опыт",
    workersSaveProfile: "Сохранить профиль",
    workersCreateSuccess: "Профиль создан. Переходим к списку мастеров...",
    workersCreateError: "Не удалось сохранить профиль. Попробуйте снова.",
    jobsTitle: "Запросы на работу",
    jobsSubtitle: "Просматривайте открытые клиентские запросы на HalolWork.",
    jobsLoadError: "Не удалось загрузить сохраненные заказы.",
    jobsUnknownDate: "Неизвестная дата",
    jobsContact: "Контакт",
    jobsCreated: "Создано",
    jobsApplyRespond: "Откликнуться",
    jobsEmpty: "Пока нет запросов.",
    jobsLoadingDetails: "Загрузка деталей заказа...",
    jobsNotFound: "Заказ не найден",
    jobsMissingMessage: "Открытый вами заказ не существует.",
    jobsBack: "Назад к заказам",
    jobsContactInfo: "Контакты",
    jobsCreatedShort: "Создано",
    jobsApplications: "Отклики",
    jobsNoApplications: "Пока нет откликов по этому заказу.",
    jobsPhoneTelegram: "Телефон/Telegram",
    jobsEstimatedTime: "Срок",
    jobsApplied: "Отклик",
    jobsCreateQrVerification: "Создать QR-верификацию",
    postJobTitle: "Разместить запрос",
    postJobSubtitle: "Заказчики могут публиковать заказы для местных мастеров.",
    postJobFieldJobTitle: "Название заказа",
    postJobFieldCategory: "Категория",
    postJobFieldCity: "Город",
    postJobFieldBudget: "Бюджет",
    postJobDescriptionPlaceholder: "Опишите детали необходимой работы",
    postJobFieldContactInfo: "Контакты",
    postJobContactPlaceholder: "Телефон, Telegram или другой контакт",
    postJobPublish: "Опубликовать запрос",
    postJobSuccess: "Запрос успешно опубликован.",
    postJobViewJobs: "Смотреть заказы",
    postJobAnother: "Опубликовать еще",
    postJobError: "Не удалось опубликовать запрос. Попробуйте снова.",
    jobsApplyTitle: "Откликнуться",
    jobsApplyFor: "Отправьте предложение для:",
    jobsApplyFieldWorkerName: "Имя мастера",
    jobsApplyWorkerPlaceholder: "Ваше полное имя",
    jobsApplyFieldPhone: "Телефон/Telegram",
    jobsApplyPhonePlaceholder: "+998 90 ... или @username",
    jobsApplyFieldProposedPrice: "Предложенная цена",
    jobsApplyPricePlaceholder: "Например: 1 200 000 сум",
    jobsApplyFieldEstimatedTime: "Оценка срока",
    jobsApplyTimePlaceholder: "Например: 2 дня",
    jobsApplyFieldMessage: "Сообщение",
    jobsApplyMessagePlaceholder: "Опишите опыт и что входит в ваше предложение",
    jobsApplySend: "Отправить отклик",
    jobsApplyError: "Не удалось отправить отклик. Попробуйте снова.",
    jobsApplyMissingMessage: "Этот заказ отсутствует, отправка отклика невозможна.",
    verifyTitle: "Проверка выполненной работы",
    verifySubtitle: "Подтвердите или отметьте работу, чтобы защитить доверие в HalolWork.",
    verifyLoadingData: "Загрузка данных верификации...",
    verifyNotFound: "Верификация для этого токена не найдена.",
    verifyNotFoundMessage: "Возможно, срок действия истек или она создана на другом устройстве.",
    verifyTokenLabel: "Токен",
    verifyCompletedSaved:
      "Подтверждение сохранено. Статус стал completed, статистика мастера обновлена при возможности.",
    verifySuspiciousSaved: "Флаг подозрительности сохранен.",
    verifyUpdated: "Верификация обновлена.",
    verifyUpdateError: "Не удалось обновить статус верификации.",
    verifyWorkerName: "Имя мастера",
    verifyClientName: "Имя клиента",
    verifyCompletedWorkTitle: "Название выполненной работы",
    verifyJobTitle: "Название заказа",
    verifyCity: "Город",
    verifyAmountPaid: "Оплаченная сумма",
    verifyNotes: "Примечания",
    verifyConfirmCompleted: "Подтвердить выполнение",
    verifyFlagSuspicious: "Отметить как подозрительное",
    verifyNotConnected: "Не связано",
    verifyNotProvided: "Не указано",
    verifyNoNotes: "Примечаний нет",
    verifyStatusPending: "Ожидание",
    verifyStatusCompleted: "Подтверждено",
    verifyStatusSuspicious: "Подозрительно",
    pricingTitle: "Тарифные планы",
    pricingSubtitle: "Выберите тариф под ваш этап роста.",
    pricingPopular: "Популярный",
    pricingChoosePlan: "Выбрать план",
    pricingCurrentPlan: "Текущий план",
    planFreeName: "Бесплатный",
    planProName: "Pro Master",
    planBusinessName: "Business",
    planFeatureCreateProfile: "Создать профиль",
    planFeatureViewJobs: "Просматривать заказы",
    planFeatureThreeQr: "3 QR-верификации в месяц",
    planFeatureUnlimitedPosts: "Неограниченные публикации",
    planFeatureUnlimitedQr: "Неограниченные QR-верификации",
    planFeatureHigherVisibility: "Повышенная видимость",
    planFeatureTrustBadge: "Значок доверия",
    planFeatureForTeams: "Для команд и агентств",
    planFeatureMultipleWorkers: "Несколько сотрудников",
    planFeatureAdvancedAnalytics: "Расширенная аналитика",
    planFeaturePriorityVerification: "Приоритетная верификация",
    cvEncryptedSafe: "Шифрование и безопасность",
    cvHalolworkVerified: "Проверено HalolWork",
    cvInstantConfirmation: "Мгновенное подтверждение",
    cvRecordStored: "Запись сохраняется",
    cvTrustSignals: "Сигналы доверия",
    cvPoweredBy: "Работает на HalolWork",
    cvSubtitle: "Создайте безопасную ссылку и QR-код для подтверждения выполненной работы.",
    cvJobIdOptional: "ID заказа (необязательно)",
    cvApplicationIdOptional: "ID отклика (необязательно)",
    cvWorkerNameOptional: "Имя мастера (необязательно)",
    cvClientNameOptional: "Имя клиента (необязательно)",
    cvWorkTitleOptional: "Название выполненной работы (необязательно)",
    cvOfferTitleOptional: "Название работы (отдельно, необязательно)",
    cvAgencyNameOptional: "Публичное имя мастера (отдельно, необязательно)",
    cvCityOptional: "Город (необязательно)",
    cvContactInfoOptional: "Контакты (необязательно)",
    cvAmountPaidOptional: "Оплаченная сумма (необязательно)",
    cvNotes: "Примечания",
    cvNotesPlaceholder: "Что выполнено, сроки и заметки по качеству...",
    cvGenerateLink: "Сгенерировать ссылку верификации",
    cvGeneratedOutput: "Сгенерированный результат",
    cvOutputHelp: "После отправки здесь появятся ссылка и QR-код.",
    cvVerificationLink: "Ссылка верификации",
    cvNoVerificationYet: "Верификация еще не создана.",
    cvLoadingForm: "Загрузка формы верификации...",
    cvFreeUsage: "Бесплатный план: использовано {count} / 3 QR-верификации в этом месяце",
    cvUnlimitedUsage: "План {plan}: неограниченные QR-верификации",
    cvLimitReached: "Лимит бесплатного плана достигнут: 3/3 QR в этом месяце. Обновите план, чтобы продолжить.",
  },
};

export function isSupportedLanguage(value: string): value is AppLanguage {
  return SUPPORTED_LANGUAGES.some((language) => language.code === value);
}

export function resolveLanguage(value: string | null | undefined): AppLanguage {
  if (!value) return DEFAULT_LANGUAGE;
  return isSupportedLanguage(value) ? value : DEFAULT_LANGUAGE;
}
