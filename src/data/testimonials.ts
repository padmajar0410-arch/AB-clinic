export interface GoogleReviewItem {
  id: string;
  patientName: string;
  initials: string;
  quote: string;
  rating: number;
  source: "Google";
}

export const googleReviewSummary = {
  averageRating: "5.0",
  totalReviewsText: "107 Google Reviews",
  platform: "Google",
};

export const googleReviewsData: GoogleReviewItem[] = [
  {
    id: "google-gautam-g",
    patientName: "Gautam G",
    initials: "GG",
    quote:
      "I had a very good experience with Dr. Yashika during my root canal treatment. She was professional, caring, and explained the treatment process clearly, which made me feel comfortable and confident throughout the procedure. The hospital was also well-maintained, clean, and hygienic, with a welcoming atmosphere and helpful staff. I would definitely recommend Dr. Abhishek and Dr. Yashika and the hospital to anyone looking for quality dental care.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-vaseem-a",
    patientName: "Vaseem A",
    initials: "VA",
    quote:
      "I had been experiencing tooth pain in my root canal-treated teeth and was searching for a good dentist. Fortunately, I found AB Dental Hospital, HBR Layout, and had a very good experience with Dr. Abhishek. He is extremely friendly, knowledgeable, and patient. He explained the treatment clearly and performed laser treatment for my root canal. Even during the crown (cap) measurement and fitting, his attention to detail was excellent.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-shalu-s",
    patientName: "Shalu S",
    initials: "SS",
    quote:
      "At the AB Dental Hospital, Dr. Abhishek provided exceptional care during my treatment. He extracted my tooth with utmost precision and ensured I was comfortable throughout the process. What impressed me most was his proactive approach—he identified potential issues with the other tooth and treated them in advance, preventing future problems. Thank you, Dr. Abhishek, for your expert treatment and for helping me overcome my fear of visiting the dentist.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-samia-s",
    patientName: "Samia S",
    initials: "SS",
    quote:
      "I had a really great experience at this dental hospital. The staff are incredibly kind, patient, and welcoming, which made the entire visit very comfortable. What I appreciated the most is that they are available for longer hours, making it much easier to schedule appointments without feeling rushed. The team was attentive, professional, and took the time to ensure everything was explained clearly.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-sara-t",
    patientName: "Sara T",
    initials: "ST",
    quote:
      "I recently visited the dental clinic for a teeth cleaning appointment. At first, I was a little nervous, the dentist explained why cleaning is important for healthy gums. There was slight sensitivity, but the procedure was quick and painless. The clinic was very hygienic, and they used sterilized instruments. After the treatment, my teeth felt cleaner, and I learned proper brushing and flossing habits.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-shaik-s",
    patientName: "Shaik S",
    initials: "SS",
    quote:
      "AB dental clinic is the best in town as I have done my root canal from Dr Abhishek who is very professional and friendly doctor. I'm extremely satisfied with the treatment done to me, the clinic is well maintained with cleanness and hygiene. The staff here is also co-operative and professional. They provide me high quality care.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-vaibhav-g",
    patientName: "Vaibhav G",
    initials: "VG",
    quote:
      "I had a great experience at AB Dental Clinic, HBR Layout. I visited for Root Canal Treatment (RCT), and the overall experience was smooth and comfortable. The clinic is clean and well-maintained, and the staff is friendly and welcoming. The dental care was professional, and the treatment process was explained clearly.",
    rating: 5,
    source: "Google",
  },
  {
    id: "google-siddiqa-t",
    patientName: "Siddiqa T",
    initials: "ST",
    quote:
      "I have recently visited the dental hospital. I was having a teeth pain. Dr Abhishek is a good doctor he explained everything in a detailed manner about the treatment and started the treatment without any pain and procedure was good. I suggest everyone to visit the dental hospital and the treatment was painless. I really thank Dr Abhishek from bottom of my heart.",
    rating: 5,
    source: "Google",
  },
];
