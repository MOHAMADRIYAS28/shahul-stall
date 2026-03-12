import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "ta";

type TranslationSchema = {
  common: {
    shopName: string;
    shopTagline: string;
    login: string;
    callNow: string;
    orderViaWhatsApp: string;
    getDirections: string;
    cancel: string;
    languageAria: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    whyUs: string;
    gallery: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    whatsappMessage: string;
  };
  about: {
    sectionTitle: string;
    heading: string;
    description1: string;
    description2: string;
    yearsOfTrust: string;
    happyCustomers: string;
    hotelPartners: string;
    farmRaised: string;
  };
  products: {
    sectionTitle: string;
    heading: string;
    subtitle: string;
    goatName: string;
    goatDesc: string;
    beefName: string;
    beefDesc: string;
    milkName: string;
    milkDesc: string;
    gheeName?: string;
    gheeDesc?: string;
    picklesName?: string;
    picklesDesc?: string;
    picklesVarietiesTitle?: string;
    picklesVarieties?: Array<{
      name: string;
      price: number;
      unit: string;
    }>;
    powdersName?: string;
    powdersDesc?: string;
    powdersVarieties?: Array<{
      name: string;
      price: number;
      unit: string;
    }>;
    startingFromLabel?: string;
    varietyLabel?: string;
    selectVariantPlaceholder?: string;
    priceDetailsSoon?: string;
    perKg: string;
    perLiter: string;
    quantityKg: string;
    quantityLiter: string;
    order: string;
    bulkOrders: string;
    dialogDescription: string;
    quantity: string;
    enterQuantity: string;
    rate: string;
    total: string;
    paymentMethod: string;
    onlinePayment: string;
    codPayment: string;
    codAddressRequired: string;
    fullName: string;
    phoneNumber: string;
    line1: string;
    line2Optional: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    openingPayment: string;
    placingOrder: string;
    pay: string;
    placeCodOrder: string;
    toastAddressRequired: string;
    toastSaveAddressError: string;
    toastCreateOrderError: string;
    toastSaveItemError: string;
    toastOrderPlaced: string;
    toastSessionExpired: string;
    toastGatewayLoadError: string;
    toastCreateOnlineOrderError: string;
    toastVerifyFailed: string;
    toastPaymentSuccess: string;
    toastPaymentCancelled: string;
    toastInvalidKg: string;
    toastLoginRequired: string;
    toastInvalidTotal: string;
    toastSelectVariant?: string;
    whatsappNewCodOrder: string;
    whatsappOrderId: string;
    whatsappProduct: string;
    whatsappQuantity: string;
    whatsappTotal: string;
    whatsappCustomer: string;
    whatsappPhone: string;
    whatsappAddress: string;
    whatsappOrderMessage: string;
  };
  cart: {
    title: string;
    subtitle: string;
    empty: string;
    emptyCta: string;
    addToCart: string;
    addedToCart: string;
    viewCart: string;
    totalLabel: string;
    clearCart: string;
    checkout: string;
    checkoutOnline: string;
    checkoutCod: string;
    paymentMethodLabel: string;
    paymentOnline: string;
    paymentCod: string;
    note: string;
    remove: string;
    quantityLabel: string;
    itemCount: string;
    whatsappIntro: string;
    whatsappFooter: string;
    whatsappError: string;
  };
  whyUs: {
    sectionTitle: string;
    heading: string;
    ownFarmTitle: string;
    ownFarmDesc: string;
    noMiddlemenTitle: string;
    noMiddlemenDesc: string;
    freshCutTitle: string;
    freshCutDesc: string;
    hygienicTitle: string;
    hygienicDesc: string;
    fairPricingTitle: string;
    fairPricingDesc: string;
  };
  gallery: {
    sectionTitle: string;
    heading: string;
    altFarm: string;
    altShop: string;
    altMeat: string;
    altSheep: string;
    altCow: string;
    altPanoramic: string;
  };
  contact: {
    sectionTitle: string;
    heading: string;
    phone: string;
    whatsapp: string;
    chatOnWhatsApp: string;
    businessHours: string;
    monToSat: string;
    sunday: string;
    address: string;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    mapTitle: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    address: string;
    copyright: string;
  };
  profile: {
    loadError: string;
    saveError: string;
    saveSuccess: string;
    signOutSuccess: string;
    menuOpen: string;
    myProfile: string;
    signOut: string;
    profileTitle: string;
    profileDescription: string;
    fullName: string;
    phoneNumber: string;
    city: string;
    enterName: string;
    enterPhone: string;
    enterCity: string;
    saving: string;
    saveDetails: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    email: string;
    password: string;
    forgotPassword: string;
    signingIn: string;
    signIn: string;
    noAccount: string;
    createAccount: string;
    signupTitle: string;
    signupSubtitle: string;
    fullName: string;
    creatingAccount: string;
    alreadyAccount: string;
    signInLower: string;
    forgotTitle: string;
    forgotSubtitleDefault: string;
    forgotSubtitleSent: string;
    sending: string;
    sendResetLink: string;
    backToSignIn: string;
    resetTitle: string;
    resetSubtitle: string;
    checkingResetLink: string;
    invalidResetLink: string;
    requestNew: string;
    newPassword: string;
    updating: string;
    updatePassword: string;
    toastEnterEmail: string;
    toastInvalidCredentials: string;
    toastEmailNotConfirmed: string;
    toastLoginSuccess: string;
    toastSignupEmailRequired: string;
    toastSignupWait: string;
    toastSignupEmailConfirmEnabled: string;
    toastSignupCreatedSignedIn: string;
    toastSignupCreated: string;
    toastResetWait: string;
    toastResetSent: string;
    toastPasswordUpdated: string;
  };
  notFound: {
    message: string;
    backHome: string;
  };
};

const translations: Record<Language, TranslationSchema> = {
  en: {
    common: {
      shopName: "Uzhavan Thozhi",
      shopTagline: "",
      login: "Login",
      callNow: "Call Now",
      orderViaWhatsApp: "Order via WhatsApp",
      getDirections: "Get Directions",
      cancel: "Cancel",
      languageAria: "Change language",
    },
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      whyUs: "Why Us",
      gallery: "Gallery",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      badge: "Uzhavan Thozhi Since 1985",
      title: "Uzhavan Thozhi -",
      titleHighlight: "Trusted by Families, Powered by Farmers",
      subtitle:
        "A trusted farm in Colachel offering premium goat meat, beef, cow milk, and ghee with hygienic handling and honest quality.",
      whatsappMessage: "Hi, I want to know more about Uzhavan Thozhi farm products",
    },
    about: {
      sectionTitle: "Our Story",
      heading: "A Legacy of Farm-Fresh Quality",
      description1:
        "For over three decades, our family has been raising livestock on our own farms in the lush countryside near Colachel. What started as a small family venture has grown into one of the most trusted names for fresh mutton and beef in the region.",
      description2:
        "Every animal is raised with care, fed natural diets, and processed under strict hygienic conditions. We believe in no middlemen from our farm to your table, ensuring the freshest quality at fair prices. Hotels, restaurants, and families across Tamil Nadu trust us for their daily meat needs.",
      yearsOfTrust: "Years of Trust",
      happyCustomers: "Happy Customers",
      hotelPartners: "Hotel Partners",
      farmRaised: "Farm Raised",
    },
    products: {
      sectionTitle: "Our Products",
      heading: "Farm-Fresh Cuts, Daily",
      subtitle: "Hygienically cut and delivered fresh every morning from our own farm.",
      goatName: "Premium Goat Meat (Mutton)",
      goatDesc: "Tender, farm-raised goat meat. Perfect for biriyani, curry, and traditional preparations.",
      beefName: "Fresh Beef",
      beefDesc: "Premium quality beef from well-fed cattle. Ideal for stews, grills, and restaurant-grade dishes.",
      milkName: "Farm Fresh Cow Milk",
      milkDesc: "Pure farm-fresh cow milk, hygienically collected and delivered daily.",
      gheeName: "Pure Cow Ghee",
      gheeDesc: "Traditional farm-made cow ghee with rich aroma and premium quality. Ideal for cooking, sweets, and daily use.",
      picklesName: "Homemade Pickles",
      picklesDesc: "Traditional pickles available in meat and fruit varieties. Order with online payment or cash on delivery.",
      picklesVarietiesTitle: "Available varieties",
      picklesVarieties: [
        { name: "Mutton", price: 480, unit: "per kg" },
        { name: "Chicken", price: 360, unit: "per kg" },
        { name: "Beef", price: 340, unit: "per kg" },
        { name: "Mango", price: 220, unit: "per kg" },
        { name: "Gooseberry", price: 240, unit: "per kg" },
        { name: "Lemon", price: 200, unit: "per kg" },
        { name: "Citron", price: 230, unit: "per kg" },
        { name: "Garlic", price: 260, unit: "per kg" },
      ],
      powdersName: "Homemade Powders",
      powdersDesc: "Freshly prepared cooking powders for daily use. Order with online payment or cash on delivery.",
      powdersVarieties: [
        { name: "Sambar Powder", price: 180, unit: "per kg" },
        { name: "Idly Powder", price: 210, unit: "per kg" },
        { name: "Rasam Powder", price: 170, unit: "per kg" },
      ],
      startingFromLabel: "Starts from",
      varietyLabel: "Variety",
      selectVariantPlaceholder: "Select a variety",
      priceDetailsSoon: "Price details soon",
      perKg: "per kg",
      perLiter: "per liter",
      quantityKg: "Kilograms (kg)",
      quantityLiter: "Liters (L)",
      order: "Order",
      bulkOrders: "Bulk orders available for hotels & events",
      dialogDescription: "Select quantity and payment method to place your order.",
      quantity: "Quantity",
      enterQuantity: "Enter quantity",
      rate: "Rate",
      total: "Total",
      paymentMethod: "Payment Method",
      onlinePayment: "Online Payment",
      codPayment: "Cash on Delivery",
      codAddressRequired: "Delivery Address (Required for COD)",
      fullName: "Full Name",
      phoneNumber: "Phone Number",
      line1: "Address Line 1",
      line2Optional: "Address Line 2 (Optional)",
      city: "City",
      state: "State",
      postalCode: "Postal Code",
      country: "Country",
      openingPayment: "Opening payment...",
      placingOrder: "Placing order...",
      pay: "Pay",
      placeCodOrder: "Place COD Order",
      toastAddressRequired: "{field} is required for cash on delivery.",
      toastSaveAddressError: "Unable to save delivery address.",
      toastCreateOrderError: "Unable to create cash on delivery order.",
      toastSaveItemError: "Unable to save order item.",
      toastOrderPlaced: "Order placed! Pay {amount} on delivery.",
      toastSessionExpired: "Your session expired. Please log in again.",
      toastGatewayLoadError: "Unable to load payment gateway. Please try again.",
      toastCreateOnlineOrderError: "Unable to create order. Please try again.",
      toastVerifyFailed: "Payment verification failed.",
      toastPaymentSuccess: "Payment successful and verified. Your order is confirmed.",
      toastPaymentCancelled: "Payment cancelled.",
      toastInvalidKg: "Please enter a valid kilogram value.",
      toastLoginRequired: "Please log in before placing an order.",
      toastInvalidTotal: "Total amount must be greater than 0.",
      toastSelectVariant: "Please select a variety.",
      whatsappNewCodOrder: "New COD Order",
      whatsappOrderId: "Order ID",
      whatsappProduct: "Product",
      whatsappQuantity: "Quantity",
      whatsappTotal: "Total",
      whatsappCustomer: "Customer",
      whatsappPhone: "Phone",
      whatsappAddress: "Address",
      whatsappOrderMessage: "Hi, I want to place an order",
    },
    cart: {
      title: "Your Cart",
      subtitle: "Review selected items before sending your order.",
      empty: "Your cart is empty.",
      emptyCta: "Add products to the cart to order multiple items together.",
      addToCart: "Add to Cart",
      addedToCart: "Added to cart",
      viewCart: "View Cart",
      totalLabel: "Cart Total",
      clearCart: "Clear Cart",
      checkout: "Send Cart via WhatsApp",
      checkoutOnline: "Pay Online",
      checkoutCod: "Cash on Delivery",
      paymentMethodLabel: "Choose payment method",
      paymentOnline: "Online Payment",
      paymentCod: "Cash on Delivery",
      note: "We will confirm availability, final pricing, and delivery slots after you share this cart on WhatsApp.",
      remove: "Remove",
      quantityLabel: "Quantity",
      itemCount: "{count} items",
      whatsappIntro: "New multi-item order",
      whatsappFooter: "Please confirm availability and the final total.",
      whatsappError: "Unable to open WhatsApp. Please try again.",
    },
    whyUs: {
      sectionTitle: "Why Choose Us",
      heading: "The Uzhavan Thozhi Difference",
      ownFarmTitle: "Own Farm Supply",
      ownFarmDesc: "All livestock raised on our own farm, no outsourcing.",
      noMiddlemenTitle: "No Middlemen",
      noMiddlemenDesc: "Direct farm-to-table supply chain keeps quality high and prices fair.",
      freshCutTitle: "Fresh Daily Cut",
      freshCutDesc: "All meat is freshly cut every morning for maximum freshness.",
      hygienicTitle: "Hygienic Handling",
      hygienicDesc: "Strict hygiene standards from processing to delivery.",
      fairPricingTitle: "Fair Pricing",
      fairPricingDesc: "Honest pricing without hidden charges. Bulk discounts available.",
    },
    gallery: {
      sectionTitle: "Gallery",
      heading: "From Our Farm to Your Table",
      altFarm: "Our farm with grazing livestock",
      altShop: "Clean and hygienic shop interior",
      altMeat: "Fresh premium meat cuts display",
      altSheep: "Healthy sheep at our farm",
      altCow: "Well-fed cattle on farmland",
      altPanoramic: "Panoramic view of our farm",
    },
    contact: {
      sectionTitle: "Contact Us",
      heading: "Visit Us or Place Your Order",
      phone: "Phone",
      whatsapp: "WhatsApp",
      chatOnWhatsApp: "Chat on WhatsApp",
      businessHours: "Business Hours",
      monToSat: "Monday - Saturday: 6:00 AM - 8:00 PM",
      sunday: "Sunday: 6:00 AM - 1:00 PM",
      address: "Address",
      addressLine1: "Uzhavan Thozhi,",
      addressLine2: "Colachel Market, Colachel,",
      addressLine3: "Kanyakumari District, Tamil Nadu, India",
      mapTitle: "Uzhavan Thozhi location on Google Maps",
    },
    footer: {
      description:
        "Premium farm-fresh mutton and beef from our own farm. Trusted by families and hotels across Tamil Nadu since 1985.",
      quickLinks: "Quick Links",
      address: "Address",
      copyright: "All rights reserved.",
    },
    profile: {
      loadError: "Unable to load profile details.",
      saveError: "Unable to save profile.",
      saveSuccess: "Profile details saved.",
      signOutSuccess: "Signed out successfully.",
      menuOpen: "Open profile menu",
      myProfile: "My Profile",
      signOut: "Sign Out",
      profileTitle: "My Profile",
      profileDescription: "Update your profile details. These are saved to your account.",
      fullName: "Full Name",
      phoneNumber: "Phone Number",
      city: "City",
      enterName: "Enter your name",
      enterPhone: "Enter phone number",
      enterCity: "Enter city",
      saving: "Saving...",
      saveDetails: "Save Details",
    },
    auth: {
      loginTitle: "Welcome Back",
      loginSubtitle: "Sign in to your account",
      email: "Email",
      password: "Password",
      forgotPassword: "Forgot password?",
      signingIn: "Signing in...",
      signIn: "Sign In",
      noAccount: "Don't have an account?",
      createAccount: "Create account",
      signupTitle: "Create Account",
      signupSubtitle: "Join our community",
      fullName: "Full Name",
      creatingAccount: "Creating account...",
      alreadyAccount: "Already have an account?",
      signInLower: "Sign in",
      forgotTitle: "Forgot Password",
      forgotSubtitleDefault: "Enter your email to receive a password reset link.",
      forgotSubtitleSent: "Check your email for a reset link.",
      sending: "Sending...",
      sendResetLink: "Send Reset Link",
      backToSignIn: "Back to Sign In",
      resetTitle: "Reset Password",
      resetSubtitle: "Enter your new password below.",
      checkingResetLink: "Verifying your reset link...",
      invalidResetLink: "Invalid or expired reset link.",
      requestNew: "Request a new one",
      newPassword: "New Password",
      updating: "Updating...",
      updatePassword: "Update Password",
      toastEnterEmail: "Please enter your email.",
      toastInvalidCredentials: "Invalid email or password.",
      toastEmailNotConfirmed: "Your account is not confirmed. Confirm it once in Supabase Users, or create a new account.",
      toastLoginSuccess: "Logged in successfully!",
      toastSignupEmailRequired: "Please enter your email.",
      toastSignupWait: "Please wait {seconds}s before creating another account.",
      toastSignupEmailConfirmEnabled:
        "Signup failed: email confirmations are enabled in Supabase. Disable confirm email and try again.",
      toastSignupCreatedSignedIn: "Account created and signed in.",
      toastSignupCreated: "Account created! You can sign in now.",
      toastResetWait: "Please wait {seconds}s before requesting another reset email.",
      toastResetSent: "Reset link sent! Check your email.",
      toastPasswordUpdated: "Password updated successfully!",
    },
    notFound: {
      message: "Oops! Page not found",
      backHome: "Return to Home",
    },
  },
  ta: {
    common: {
      shopName: "Uzhavan Thozhi",
      shopTagline: "",
      login: "உள்நுழை",
      callNow: "இப்போது அழைக்கவும்",
      orderViaWhatsApp: "WhatsApp மூலம் ஆர்டர் செய்யவும்",
      getDirections: "வழிகாட்டி",
      cancel: "ரத்து",
      languageAria: "மொழியை மாற்றவும்",
    },
    nav: {
      home: "முகப்பு",
      about: "எங்களை பற்றி",
      products: "பொருட்கள்",
      whyUs: "ஏன் நாம்",
      gallery: "புகைப்படங்கள்",
      contact: "தொடர்பு",
      openMenu: "மெனுவை திறக்கவும்",
      closeMenu: "மெனுவை மூடவும்",
    },
    hero: {
      badge: "1985 முதல் உழவந்தோழி",
      title: "உழவந்தோழி -",
      titleHighlight: "எங்கள் நிலத்திலிருந்து பசுமையாக",
      subtitle:
        "கொலச்சலில் உள்ள எங்கள் நம்பகமான பண்ணையிலிருந்து உயர்தர ஆட்டு இறைச்சி, பீஃப், பசு பால் மற்றும் பசு நெய் சுத்தமாக தயாரித்து வழங்கப்படுகிறது.",
      whatsappMessage: "வணக்கம், உழவந்தோழி பண்ணை தயாரிப்புகள் பற்றி தெரிந்துகொள்ள விரும்புகிறேன்",
    },
    about: {
      sectionTitle: "எங்கள் கதை",
      heading: "பண்ணை பசுமை தரத்தின் பாரம்பரியம்",
      description1:
        "முப்பது ஆண்டுகளுக்கும் மேலாக சாஹுல் ஹமீத் குடும்பம் கொலச்சல் அருகிலுள்ள பசுமையான கிராமப்புறப் பண்ணைகளில் கால்நடைகளை வளர்த்து வருகிறது. சிறிய குடும்ப முயற்சியாக தொடங்கியது இன்று இந்தப் பகுதியின் நம்பகமான மட்டன் மற்றும் பீஃப் பெயராக உயர்ந்துள்ளது.",
      description2:
        "ஒவ்வொரு மிருகமும் அக்கறையுடன் வளர்க்கப்பட்டு, இயற்கை உணவுகள் கொடுக்கப்பட்டு, கடுமையான சுகாதார முறையில் தயாரிக்கப்படுகிறது. எங்கள் பண்ணையிலிருந்து உங்கள் சமையலறை வரை இடைநிலையில்லா விநியோகம். அதனால் புதிய தரமும் நியாயமான விலையும் உறுதி. தமிழ்நாடு முழுவதும் ஹோட்டல்கள், உணவகங்கள், குடும்பங்கள் தினசரி எங்களை நம்புகின்றனர்.",
      yearsOfTrust: "ஆண்டுகள் நம்பிக்கை",
      happyCustomers: "மகிழ்ச்சியான வாடிக்கையாளர்கள்",
      hotelPartners: "ஹோட்டல் கூட்டாளர்கள்",
      farmRaised: "பண்ணை வளர்ப்பு",
    },
    products: {
      sectionTitle: "எங்கள் பொருட்கள்",
      heading: "தினசரி பசுமையான இறைச்சி வெட்டுகள்",
      subtitle: "ஒவ்வொரு காலையும் எங்கள் பண்ணையிலிருந்து சுத்தமாக வெட்டி வழங்கப்படுகிறது.",
      goatName: "உயர்தர ஆட்டு இறைச்சி (மட்டன்)",
      goatDesc: "மென்மையான பண்ணை வளர்ப்பு ஆட்டு இறைச்சி. பிரியாணி, குழம்பு மற்றும் பாரம்பரிய உணவுகளுக்கு சிறப்பு.",
      beefName: "புதிய பீஃப்",
      beefDesc: "நன்றாக வளர்க்கப்பட்ட மாடுகளிலிருந்து உயர்தர பீஃப். ஸ்ட்யூ, கிரில் மற்றும் ஹோட்டல் தர உணவுகளுக்கு உகந்தது.",
      milkName: "பண்ணை பசு பால்",
      milkDesc: "சுத்தமாக சேகரிக்கப்பட்ட தூய பண்ணை பசு பால், தினசரி விநியோகம்.",
      gheeName: "பசு நெய்",
      gheeDesc: "பாரம்பரிய முறையில் தயாரிக்கப்பட்ட நறுமணம் மிக்க உயர்தர பசு நெய். சமையல், இனிப்பு மற்றும் தினசரி பயன்பாட்டிற்கு ஏற்றது.",
      perKg: "கிலோக்கு",
      perLiter: "லிட்டருக்கு",
      quantityKg: "கிலோ (kg)",
      quantityLiter: "லிட்டர் (L)",
      order: "ஆர்டர்",
      bulkOrders: "ஹோட்டல்கள் மற்றும் நிகழ்வுகளுக்கு பெரிய அளவு ஆர்டர்கள் கிடைக்கும்",
      dialogDescription: "உங்கள் ஆர்டரை இட அளவு மற்றும் கட்டண முறையை தேர்ந்தெடுக்கவும்.",
      quantity: "அளவு",
      enterQuantity: "அளவை உள்ளிடவும்",
      rate: "விலை",
      total: "மொத்தம்",
      paymentMethod: "கட்டண முறை",
      onlinePayment: "ஆன்லைன் கட்டணம்",
      codPayment: "பெறும் போது பணம்",
      codAddressRequired: "டெலிவரி முகவரி (CODக்கு அவசியம்)",
      fullName: "முழு பெயர்",
      phoneNumber: "தொலைபேசி எண்",
      line1: "முகவரி வரி 1",
      line2Optional: "முகவரி வரி 2 (விருப்பம்)",
      city: "நகரம்",
      state: "மாநிலம்",
      postalCode: "அஞ்சல் குறியீடு",
      country: "நாடு",
      openingPayment: "கட்டணப் பக்கம் திறக்கப்படுகிறது...",
      placingOrder: "ஆர்டர் செய்யப்படுகிறது...",
      pay: "செலுத்த",
      placeCodOrder: "COD ஆர்டர் செய்யவும்",
      toastAddressRequired: "CODக்கு {field} அவசியம்.",
      toastSaveAddressError: "டெலிவரி முகவரியை சேமிக்க முடியவில்லை.",
      toastCreateOrderError: "COD ஆர்டரை உருவாக்க முடியவில்லை.",
      toastSaveItemError: "ஆர்டர் விவரத்தை சேமிக்க முடியவில்லை.",
      toastOrderPlaced: "ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது! டெலிவரியின் போது {amount} செலுத்தவும்.",
      toastSessionExpired: "உங்கள் அமர்வு முடிந்தது. மீண்டும் உள்நுழையவும்.",
      toastGatewayLoadError: "கட்டண கேட்வே ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      toastCreateOnlineOrderError: "ஆன்லைன் ஆர்டர் உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      toastVerifyFailed: "கட்டண சரிபார்ப்பு தோல்வி.",
      toastPaymentSuccess: "கட்டணம் வெற்றி, உங்கள் ஆர்டர் உறுதிசெய்யப்பட்டது.",
      toastPaymentCancelled: "கட்டணம் ரத்து செய்யப்பட்டது.",
      toastInvalidKg: "சரியான கிலோ அளவை உள்ளிடவும்.",
      toastLoginRequired: "ஆர்டர் செய்ய முன் உள்நுழையவும்.",
      toastInvalidTotal: "மொத்த தொகை 0-ஐ விட அதிகமாக இருக்க வேண்டும்.",
      whatsappNewCodOrder: "புதிய COD ஆர்டர்",
      whatsappOrderId: "ஆர்டர் ஐடி",
      whatsappProduct: "பொருள்",
      whatsappQuantity: "அளவு",
      whatsappTotal: "மொத்தம்",
      whatsappCustomer: "வாடிக்கையாளர்",
      whatsappPhone: "தொலைபேசி",
      whatsappAddress: "முகவரி",
      whatsappOrderMessage: "வணக்கம், புதிதாக இறைச்சி ஆர்டர் செய்ய விரும்புகிறேன்",
    },
    cart: {
      title: "உங்கள் வண்டி",
      subtitle: "ஆர்டர் அனுப்புவதற்கு முன் சேர்த்த பொருட்களைப் பாருங்கள்.",
      empty: "உங்கள் வண்டியில் எதுவும் இல்லை.",
      emptyCta: "ஒரே நேரத்தில் பல பொருட்களை ஆர்டர் செய்ய வண்டியில் சேர்.",
      addToCart: "வண்டியில் சேர்",
      addedToCart: "வண்டியில் சேர்க்கப்பட்டது",
      viewCart: "வண்டியை காண்",
      totalLabel: "வண்டி மொத்தம்",
      clearCart: "வண்டியை காலி செய்",
      checkout: "WhatsApp மூலம் வண்டியை அனுப்பு",
      checkoutOnline: "ஆன்லைன் கட்டணம்",
      checkoutCod: "டெலிவரியில் பணம்",
      paymentMethodLabel: "கட்டணம் செலுத்தும் முறையை தேர்வு செய்க",
      paymentOnline: "ஆன்லைன் கட்டணம்",
      paymentCod: "டெலிவரியில் பணம்",
      note: "WhatsApp-ல் இந்த வண்டியை பகிர்ந்ததும் கிடைப்பது, விலை, டெலிவரி நேரம் உறுதிப்படுத்தப்படும்.",
      remove: "அகற்று",
      quantityLabel: "அளவு",
      itemCount: "{count} பொருட்கள்",
      whatsappIntro: "புதிய பல பொருள் ஆர்டர்",
      whatsappFooter: "கிடைப்பது மற்றும் இறுதி மொத்தத்தை உறுதிப்படுத்தவும்.",
      whatsappError: "WhatsApp திறக்க இயலவில்லை. மீண்டும் முயற்சிக்கவும்.",
    },
    whyUs: {
      sectionTitle: "ஏன் எங்களை தேர்வு செய்ய வேண்டும்",
      heading: "சாஹுல் ஹமீத் தர வேறுபாடு",
      ownFarmTitle: "சொந்த பண்ணை விநியோகம்",
      ownFarmDesc: "எல்லா கால்நடைகளும் எங்கள் சொந்த பண்ணை வளர்ப்பு. அவுட்சோர்ஸ் இல்லை.",
      noMiddlemenTitle: "இடைநிலையர் இல்லை",
      noMiddlemenDesc: "பண்ணையிலிருந்து நேரடி விநியோகம் மூலம் தரமும் விலையும் நியாயம்.",
      freshCutTitle: "தினசரி புது வெட்டு",
      freshCutDesc: "அதிகபட்ச பசுமைக்காக ஒவ்வொரு காலையும் புது வெட்டு.",
      hygienicTitle: "சுகாதார கையாளல்",
      hygienicDesc: "தயாரிப்பில் இருந்து விநியோகம் வரை கடுமையான சுகாதார தரநிலைகள்.",
      fairPricingTitle: "நியாயமான விலை",
      fairPricingDesc: "மறைவு கட்டணமின்றி நேர்மையான விலை. பெரிய ஆர்டர்களுக்கு தள்ளுபடி உள்ளது.",
    },
    gallery: {
      sectionTitle: "புகைப்படங்கள்",
      heading: "எங்கள் பண்ணையிலிருந்து உங்கள் சமையலறை வரை",
      altFarm: "மேயும் கால்நடைகளுடன் எங்கள் பண்ணை",
      altShop: "சுத்தமான மற்றும் சுகாதாரமான கடை உள் அமைப்பு",
      altMeat: "புதிய உயர்தர இறைச்சி வெட்டுகள்",
      altSheep: "எங்கள் பண்ணையில் ஆரோக்கியமான ஆடுகள்",
      altCow: "பண்ணையில் நன்றாக வளர்க்கப்பட்ட மாடுகள்",
      altPanoramic: "எங்கள் பண்ணையின் பரந்த காட்சி",
    },
    contact: {
      sectionTitle: "எங்களை தொடர்பு கொள்ளுங்கள்",
      heading: "வருகையிடுங்கள் அல்லது ஆர்டர் செய்யுங்கள்",
      phone: "தொலைபேசி",
      whatsapp: "WhatsApp",
      chatOnWhatsApp: "WhatsAppல் உரையாட",
      businessHours: "வணிக நேரம்",
      monToSat: "திங்கள் - சனி: காலை 6:00 - இரவு 8:00",
      sunday: "ஞாயிறு: காலை 6:00 - மதியம் 1:00",
      address: "முகவரி",
      addressLine1: "சாஹுல் ஹமீத் மட்டன் கடை,",
      addressLine2: "கொலச்சல் மார்க்கெட், கொலச்சல்,",
      addressLine3: "கன்னியாகுமரி மாவட்டம், தமிழ்நாடு, இந்தியா",
      mapTitle: "Google Mapsல் சாஹுல் ஹமீத் மட்டன் கடை இருப்பிடம்",
    },
    footer: {
      description:
        "எங்கள் சொந்த பண்ணையிலிருந்து உயர்தர பசுமையான மட்டன் மற்றும் பீஃப். 1985 முதல் தமிழ்நாடு முழுவதும் குடும்பங்களும் ஹோட்டல்களும் நம்பும் தரம்.",
      quickLinks: "விரைவு இணைப்புகள்",
      address: "முகவரி",
      copyright: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
    profile: {
      loadError: "ப்ரொஃபைல் விவரங்களை ஏற்ற முடியவில்லை.",
      saveError: "ப்ரொஃபைலை சேமிக்க முடியவில்லை.",
      saveSuccess: "ப்ரொஃபைல் விவரங்கள் சேமிக்கப்பட்டது.",
      signOutSuccess: "வெற்றிகரமாக வெளியேறியது.",
      menuOpen: "ப்ரொஃபைல் மெனுவை திறக்கவும்",
      myProfile: "என் ப்ரொஃபைல்",
      signOut: "வெளியேறு",
      profileTitle: "என் ப்ரொஃபைல்",
      profileDescription: "உங்கள் ப்ரொஃபைல் விவரங்களை புதுப்பிக்கவும். இவை உங்கள் கணக்கில் சேமிக்கப்படும்.",
      fullName: "முழு பெயர்",
      phoneNumber: "தொலைபேசி எண்",
      city: "நகரம்",
      enterName: "உங்கள் பெயரை உள்ளிடவும்",
      enterPhone: "தொலைபேசி எண்ணை உள்ளிடவும்",
      enterCity: "நகரத்தை உள்ளிடவும்",
      saving: "சேமிக்கப்படுகிறது...",
      saveDetails: "விவரங்களை சேமிக்கவும்",
    },
    auth: {
      loginTitle: "மீண்டும் வருக",
      loginSubtitle: "உங்கள் கணக்கில் உள்நுழைக",
      email: "மின்னஞ்சல்",
      password: "கடவுச்சொல்",
      forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
      signingIn: "உள்நுழைகிறது...",
      signIn: "உள்நுழை",
      noAccount: "கணக்கு இல்லையா?",
      createAccount: "கணக்கு உருவாக்கு",
      signupTitle: "கணக்கு உருவாக்கு",
      signupSubtitle: "எங்கள் சமூகத்தில் சேருங்கள்",
      fullName: "முழு பெயர்",
      creatingAccount: "கணக்கு உருவாக்கப்படுகிறது...",
      alreadyAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
      signInLower: "உள்நுழை",
      forgotTitle: "கடவுச்சொல் மறந்துவிட்டதா",
      forgotSubtitleDefault: "கடவுச்சொல் மீட்டமைப்பு இணைப்பைப் பெற உங்கள் மின்னஞ்சலை உள்ளிடவும்.",
      forgotSubtitleSent: "மீட்டமைப்பு இணைப்புக்கு உங்கள் மின்னஞ்சலை பார்க்கவும்.",
      sending: "அனுப்பப்படுகிறது...",
      sendResetLink: "மீட்டமைப்பு இணைப்பை அனுப்பு",
      backToSignIn: "மீண்டும் உள்நுழை",
      resetTitle: "கடவுச்சொல் மாற்றம்",
      resetSubtitle: "புதிய கடவுச்சொல்லை உள்ளிடவும்.",
      checkingResetLink: "மீட்டமைப்பு இணைப்பைச் சரிபார்த்து வருகிறது...",
      invalidResetLink: "தவறான அல்லது காலாவதியான மீட்டமைப்பு இணைப்பு.",
      requestNew: "புதியதை கோரவும்",
      newPassword: "புதிய கடவுச்சொல்",
      updating: "புதுப்பிக்கப்படுகிறது...",
      updatePassword: "கடவுச்சொல் புதுப்பிக்கவும்",
      toastEnterEmail: "உங்கள் மின்னஞ்சலை உள்ளிடவும்.",
      toastInvalidCredentials: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.",
      toastEmailNotConfirmed:
        "உங்கள் கணக்கு இன்னும் உறுதிப்படுத்தப்படவில்லை. Supabase Usersல் ஒருமுறை உறுதிப்படுத்தவும் அல்லது புதிய கணக்கு உருவாக்கவும்.",
      toastLoginSuccess: "வெற்றிகரமாக உள்நுழைந்தீர்கள்!",
      toastSignupEmailRequired: "உங்கள் மின்னஞ்சலை உள்ளிடவும்.",
      toastSignupWait: "புதிய கணக்கு உருவாக்க {seconds} வினாடிகள் காத்திருக்கவும்.",
      toastSignupEmailConfirmEnabled:
        "Signup தோல்வி: Supabaseல் மின்னஞ்சல் உறுதிப்படுத்தல் இயக்கப்பட்டுள்ளது. அதை நிறுத்தி மீண்டும் முயற்சிக்கவும்.",
      toastSignupCreatedSignedIn: "கணக்கு உருவாக்கப்பட்டு உள்நுழைந்துவிட்டீர்கள்.",
      toastSignupCreated: "கணக்கு உருவாக்கப்பட்டது! இப்போது உள்நுழையலாம்.",
      toastResetWait: "மற்றொரு மீட்டமைப்பு மின்னஞ்சலுக்கு முன் {seconds} வினாடிகள் காத்திருக்கவும்.",
      toastResetSent: "மீட்டமைப்பு இணைப்பு அனுப்பப்பட்டது! உங்கள் மின்னஞ்சலை பார்க்கவும்.",
      toastPasswordUpdated: "கடவுச்சொல் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!",
    },
    notFound: {
      message: "அப்ப்ஸ்! பக்கம் கிடைக்கவில்லை",
      backHome: "முகப்பிற்கு திரும்பு",
    },
  },
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationSchema;
};

const LANGUAGE_STORAGE_KEY = "site_language";

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "en" || saved === "ta") {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language === "ta" ? "ta" : "en";
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
