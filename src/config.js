// Birthday Surprise Website Configuration

export const CONFIG = {
  // 1. Core Profile Details
  name: "Shanmathi",
  nickname: "Sunshine", // Password to unlock the website (case-insensitive)
  birthdayDate: "June 21",

  // 2. Main Surprises & Story Details
  heroHeading: "To you, who shines a little brighter than everyone else ✨",
  heroGreeting: "Happy 20th Birthday, Shanmathi 🎂🌸",

  // Staggered traits displayed on Hero Section
  traits: [
    "Strong.",
    "Talented.",
    "Kind.",
    "Beautiful.",
    "Unstoppable."
  ],

  // 3. Personal Photo Story Gallery
  // ─────────────────────────────────────────────────────────────────────
  // HOW TO ADD YOUR OWN PHOTOS:
  //   1. Create a folder:  d:\deskk\samp\public\photos\
  //   2. Drop your images in there (e.g., photo1.jpg, photo2.jpg)
  //   3. Set `url` to "/photos/photo1.jpg"  ← uses the public folder
  //   4. Fill in your own `quote` and `tag` for each photo
  // ─────────────────────────────────────────────────────────────────────
  photos: [
    { id: 1, url: "/photos/photo11.jpg", tag: "Your Smile 🌸", quote: "Your smile isn't just polite — it's a whole mood: warm, real, and impossible to ignore.", rotation: -2 },
    { id: 2, url: "/photos/photo12.jpg", tag: "You, The Dreamer ✨", quote: "You carry your dreams quietly — and you chase them louder than anyone else in the room.", rotation: 3 },
    { id: 3, url: "/photos/photo13.jpg", tag: "You, Radiant 💛", quote: "Even on your worst days, you still outshine most people on their best.", rotation: -4 },
    { id: 4, url: "/photos/photo14.jpg", tag: "You, The Artist 🎨", quote: "You see color where others see grey — and you turn every blank space into something beautiful.", rotation: 2 },
    { id: 5, url: "/photos/photo15.jpg", tag: "You, Unstoppable 🏃‍♀️", quote: "You don't wait for the right moment — you create it, tie your laces, and go get it.", rotation: -1 },
    { id: 6, url: "/photos/photo16.jpg", tag: "You're Pure Gold ☀️", quote: "Not everyone is born with sunshine inside them — you are.", rotation: 4 },
  ],

  // 4. Surprise Letter Details
  letterHeading: "From My Heart to Yours 💌",
  letterContent: `Dear Shanmathi,

I know there are days that feel heavy — days when people walk away, when the world feels a little too quiet, and when the weight of it all settles on your shoulders. But I need you to hear this, and hear it clearly:

I will always be there for you. Always.

These are just the difficult days. The ones that every beautiful story has before the best chapters begin. And I promise you — our best chapters are still ahead. In two or three years, we are going to look back at this moment and smile at how far we've come together. Our great days are not lost. They are just waiting for us.

Don't carry the pain of people who chose to leave. That says everything about them, and nothing about your worth. You are the kind of person who is impossible to forget — and the ones who matter will never let go.

Whenever something feels too heavy to carry alone, please come to me. No problem is too big when we face it together. You don't have to figure everything out by yourself. That's what I'm here for.

And distance? Distance means nothing. You are not far from me — you are always living close to my heart. Every single day.

I am proud of you in ways I don't say often enough. Proud of your strength, your talent, your kindness, your courage. I am genuinely, deeply grateful that life gave me you — as my friend, as my person, as everything.

Happy Birthday, My Shanmathi. This is our season now.

With all my love, always,
Your Person 💛`,

  // 5. Quote Section Details
  quoteText: "Some people are remembered for what they do. Some people are remembered for how they make others feel. But You are both.",

  // 6. Sports & Skills Performance Indicators
  sports: {
    kindnessCourage: {
      name: "Speaking Kindly & Courageous 🗣️",
      description: "You speak with kindness, you face challenges bravely, and you always take care of me.",
      percent: 95
    },
    running: {
      name: "Running Races 🏃‍♀️",
      description: "You bring explosive energy and stamina — leaving doubts behind and sprinting forward with courage.",
      percent: 92
    },
    dedication: {
      name: "Unwavering Dedication 🌟",
      description: "Your consistent practice and early mornings show the daily discipline that builds greatness.",
      percent: 98
    },
    determination: {
      name: "Fierce Determination 🏆",
      description: "You have the mental strength to push through fatigue, overcome challenges, and cross every finish line.",
      percent: 96
    }
  },

  // 7. Tamil Kavithai Lines
  tamilPoem: [
    "ஓடிக் கொண்டே இருக்கும் கனவுகளுக்கும்",
    "உழைத்துக் கொண்டே இருக்கும் மனதுக்கும்",
    "ஒரு அழகான பெயர் இருந்தால்",
    "அது உன் பெயராக இருக்கும்...",
    "",
    "நட்சத்திரங்கள் வானத்தை அலங்கரிப்பது போல,",
    "உன் புன்னகை சுற்றியுள்ளவர்களின் மனதை அலங்கரிக்கிறது.",
    "",
    "உன் புன்னகை போல இனிமையும்,",
    "உன் மனம் போல தூய்மையும்,",
    "உன் வாழ்க்கை முழுவதும்",
    "மகிழ்ச்சியும் வளமும் நிரம்பியிருக்கட்டும்.",
    "",
    "இனிய பிறந்தநாள் வாழ்த்துக்கள்! 🌸❤️"
  ],

  // 8. Cinematic Video Section (uses local public video for easier deploy)
  // Recommended: keep the file in `public/videos/1016.mp4`
  videoUrl: "/videos/1016.mp4",
  videoPoster: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200",
  videos: [
    {
      id: 1,
      url: "/videos/VID_20260612_202612.mp4",
      poster: "/photos/Picsart_26-06-07_09-09-35-295.jpg",
    },
  ],

  // 9. Last Message Card Modal Message
  lastMessageText: "I think you're pretty awesome. Happy Birthday, Shanmathi!"
};
