/* =====================================================================
   SITE SETTINGS – fill these in; anything left empty stays hidden.
   ===================================================================== */
window.SITE_CONFIG = {
  // Email shown for suggestions and in the privacy policy (e.g. "info@portugaltravelroutes.com").
  // While empty, the "Send a suggestion" button is hidden.
  contactEmail: "portugaltravelroutes@gmail.com",

  // Suggestion box in the footer: only the text is sent, to the contact email, through Web3Forms
  // (https://web3forms.com). Create a free access key there with the contact email and paste it here.
  // Empty = the box is hidden.
  suggestionsKey: "27767048-9a10-4500-a503-c5da1c491222",

  // Social network pages (full links). Only the ones filled in are shown.
  social: {
    instagram: "https://www.instagram.com/portugaltravelroutes/",
    facebook: "https://www.facebook.com/people/Portugal-Travel-Routes/61596763993825/",
    linkedin: "",
    pinterest: "",
    youtube: "",
    tiktok: ""
  },

  // Affiliate links. Paste the link format given by each programme.
  // Use {q} for the place being searched (e.g. "Lisboa, Portugal")
  // or {url} for a Booking.com search page (for networks such as CJ that wrap a destination link).
  //   Booking direct example:  "https://www.booking.com/searchresults.html?ss={q}&aid=1234567"
  //   CJ deep link example:     "https://www.dpbolvw.net/click-PUBLISHERID-ADID?url={url}"
  // While empty, the buttons are hidden.
  affiliates: {
    booking: "",
    activities: "",   // e.g. GetYourGuide: "https://www.getyourguide.com/s/?q={q}&partner_id=XXXXXXX"
    carRental: ""
  }
};
