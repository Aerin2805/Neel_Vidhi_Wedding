/*
 * All editable invitation details live here.
 * Replace the three placeholders below before sharing the invitation.
 */
const CONFIG = {
  // Placeholder: replace with your music file. Missing audio fails silently and never blocks loading.
  MUSIC_URL: "https://example.com/music.mp3",
  // Demo map link for ઊનાવા દેશની વાડી.
  MAP_UNAVA: "https://maps.google.com/?q=Unava+Deshni+Wadi+Unjha",
  // Demo map link for રમણવાડી.
  MAP_RAMANWADI: "https://maps.google.com/?q=Ramanwadi+Unjha",

  // Studio credit and enquiry links in the footer. Empty fields stay hidden; website links get UTM tracking.
  studio: {
    name: "AEREMI DIGITAL", credit: "Digital invitation crafted by",
    // Demo website: replace with the real company link once live. Add an Instagram handle later to show that button.
    url: "https://aeremi-digital.example.com", whatsapp: "+919409245810", instagram: "",
    enquiry: "આવું ડિજિટલ આમંત્રણ બનાવવા સંપર્ક કરો",
    whatsappMessage: "Hi AEREMI DIGITAL, I saw the Neel & Vidhi wedding invitation and would like a digital invitation.",
    campaign: "neel-vidhi-wedding",
    labels: { website: "વેબસાઇટ", whatsapp: "વૉટ્સઍપ", instagram: "Instagram" }
  },

  couple: {
    groom: "ચિ. નીલ", bride: "ચિ. વિધી", groomShort: "નીલ", brideShort: "વિધી",
    groomParents: ["પટેલ રમેશભાઈ રામજીભાઈ નુંગરા", "પટેલ નીતાબેન રમેશભાઈ નુંગરા"],
    brideParents: ["પટેલ રાકેશભાઈ શંકરલાલ અલોડિયા", "પટેલ સંગીતાબેન"]
  },
  kuldevi: "શ્રી ઉમિયા માતાજી", ishtdev: "શ્રી સ્વામિનારાયણ ભગવાન",
  invocations: ["|| શ્રી ગણેશાય નમઃ ||", "|| શ્રી ઉમિયા માતાય નમઃ ||"],
  guruInvocation: "|| જય ગુરુદેવ ||",
  invite: "કુળદેવી શ્રી ઉમિયા માતાજી અને ઈષ્ટદેવ શ્રી સ્વામિનારાયણ ભગવાનની અસીમ કૃપાથી અમારા સુપુત્ર ચિ. નીલ ના શુભ લગ્ન ચિ. વિધી સાથે નિરધાર્યા છે. તો આ શુભ પ્રસંગે પધારવા હાર્દિક નિમંત્રણ છે.",

  hosts: ["પટેલ રમેશભાઈ રામજીભાઈ નુંગરા", "પટેલ નીતાબેન રમેશભાઈ નુંગરા"],
  hostAddress: "લક્ષ્મીનગર સોસાયટી, દુધલીની દેશ, ઊંઝા",
  phone: "9427040571",
  whatsapp: "919427040571",
  whatsappMessage: "નમસ્તે, ચિ. નીલ અને ચિ. વિધીના શુભ લગ્નનું આમંત્રણ મળ્યું. હાર્દિક શુભેચ્છાઓ!",
  snehadhin: ["પટેલ રામજીભાઈ જીવરામદાસ નુંગરા", "પટેલ હીરાબેન રામજીભાઈ નુંગરા", "સમસ્ત પરિવાર"],
  pratishthan: ["પટેલ રમેશકુમાર રામજીભાઈ ની કું.", "પટેલ મોહિનકુમાર સુરેશભાઈ"],
  pratishthanAddress: "બી-૧૧૫ ગોળાઈ વિભાગ, ગંજબજાર, ઊંઝા",
  closing: "સ્નેહાધિન – નુંગરા પરિવાર, ઊંઝા",

  wedding: { date: "2027-02-02", day: "મંગળવાર", target: "2027-02-02T13:30:00+05:30" },

  venues: {
    unava: { name: "ઊનાવા દેશની વાડી", address: "ઊનાવા દેશની વાડી, ઊંઝા", occasions: "હસ્ત મેળાપ / લગ્ન સ્થળ · મંગળવાર, બપોરે ૧:૩૦ કલાકે" },
    ramanwadi: { name: "રમણવાડી", address: "રમણવાડી, ગામ તળાવ વાળી પઢારી, ઊંઝા", occasions: "ગણેશ માટલીનો ભોજન સમારંભ, ભોજન સમારંભ અને સત્કાર સમારંભ" }
  },

  // The "આમંત્રિત:" line is shown only when invitee is filled (functions 2, 4, 5, 6 and reception).
  functions: [
    { name: "ગણેશ સ્થાપન / ગોળ લેવાનું", scene: "sthapan", day: "સોમવાર", date: "2027-02-01", time: "સવારે ૯:૦૦ કલાકે", start: "09:00", end: "10:00", place: "ઊંઝા" },
    { name: "ગણેશ માટલીનો ભોજન સમારંભ", scene: "matli", day: "સોમવાર", date: "2027-02-01", time: "સવારે ૧૧:૦૦ કલાકે", start: "11:00", end: "13:00", place: "રમણવાડી, ગામ તળાવ વાળી પઢારી, ઊંઝા", invitee: "" },
    { name: "લગ્ન ગીતો ગાવાનું", scene: "geet", day: "સોમવાર", date: "2027-02-01", time: "રાત્રે ૮:૦૦ કલાકે", start: "20:00", end: "22:00", place: "ઊંઝા" },
    { name: "જાન પ્રસ્થાન", scene: "jaan", day: "મંગળવાર", date: "2027-02-02", time: "સવારે ૧૧:૧૫ કલાકે", start: "11:15", end: "12:15", place: "લક્ષ્મીનગર, દુધલીની દેશ, ઊંઝા", invitee: "" },
    { name: "હસ્ત મેળાપ / લગ્ન સ્થળ", scene: "hastmelap", day: "મંગળવાર", date: "2027-02-02", time: "બપોરે ૧:૩૦ કલાકે", start: "13:30", end: "15:30", place: "ઊનાવા દેશની વાડી, ઊંઝા", invitee: "" },
    { name: "ભોજન સમારંભ", scene: "bhojan", day: "મંગળવાર", date: "2027-02-02", time: "સાંજે ૬:૦૦ કલાકે", start: "18:00", end: "20:00", place: "રમણવાડી, ગામ તળાવ વાળી પઢારી, ઊંઝા", invitee: "" }
  ],
  reception: { name: "સત્કાર સમારંભ", day: "શુક્રવાર", date: "2027-02-05", time: "સવારે ૧૧:૦૦ કલાકે", start: "11:00", end: "14:00", place: "રમણવાડી, દુધલીની દેશ, ઊંઝા", invitee: "" },

  gurudev: {
    title: "ગુરુદેવના આશીર્વાદ સહ",
    line: "પરમ પૂજ્ય ગુરુદેવ શ્રી શ્રી રવિશંકરજીની કૃપાછાયામાં",
    wish: "નવદંપતીનું જીવન પ્રેમ, શ્રદ્ધા અને શાંતિના પ્રકાશથી સદા ઝળહળતું રહે"
  },

  labels: {
    loading: "શુભ આરંભ…", open: "પુસ્તક ખોલવા ટેપ કરો", families: "સાથે તેમના પરિવારો",
    son: "સુપુત્ર", daughter: "સુપુત્રી", wedding: "શુભ લગ્ન", saveDate: "તારીખ યાદ રાખો",
    calendar: "કેલેન્ડરમાં ઉમેરો", scroll: "આગળ જુઓ", pull: "તારીખ ખોલો",
    musicPlay: "સંગીત શરૂ કરો", musicPause: "સંગીત વિરામ", musicUnavailable: "સંગીત ઉપલબ્ધ નથી",
    days: "દિવસ", hours: "કલાક", minutes: "મિનિટ", seconds: "સેકન્ડ", arrived: "શુભ લગ્નનો દિવસ આવી ગયો છે",
    calendarDone: "કેલેન્ડર તૈયાર છે", calendarError: "ફરી પ્રયત્ન કરો",
    festivitiesKicker: "મંગળ ઉત્સવ", festivities: "શુભ પ્રસંગો", swipe: "આગળ-પાછળ સરકાવો",
    event: "પ્રસંગ", dayDate: "દિવસ અને તારીખ", time: "સમય", place: "સ્થળ", invitee: "આમંત્રિત",
    receptionKicker: "સહર્ષ આમંત્રણ", pratishthan: "પ્રતિષ્ઠાન",
    locationKicker: "આપના આગમન માટે", location: "સ્થળ", venueChoice: "સ્થળ પસંદ કરો", mapStart: "લક્ષ્મીનગર",
    openMap: "નકશો ખોલો", directions: "દિશા મેળવો", copyAddress: "સરનામું કૉપિ કરો", copied: "સરનામું કૉપિ થયું", copyFailed: "કૉપિ ન થયું, ફરી પ્રયત્ન કરો",
    awaiting: "તમારી હાજરીની અમે આતુરતાથી રાહ જોઈએ છીએ", snehadhin: "સ્નેહાધિન", nimantrak: "નિમંત્રક",
    phonePrefix: "મો.", call: "કૉલ કરો", whatsapp: "વૉટ્સઍપ",
    themeDark: "રાત્રિ થીમ ચાલુ કરો", themeLight: "દિવસ થીમ ચાલુ કરો",
    countdownTitle: "શુભ ઘડીને બાકી"
  }
};
