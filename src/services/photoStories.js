// Library of unique, charming, and diverse photo stories and captions
// Ensures no two photos have the same message, title, or emoji!

export const UNIQUE_PHOTO_STORIES = [
  {
    title: "The Day We Couldn't Stop Laughing",
    caption: "Some memories are stamped into the heart forever. This was one of those days where my stomach literally hurt from laughing so hard with you.",
    tag: "Pure Joy",
    emoji: "😂"
  },
  {
    title: "Proof That You Make Everything Better",
    caption: "No matter how ordinary the day started, your chaotic good energy and radiant smile turned it into an unforgettable adventure.",
    tag: "Iconic Energy",
    emoji: "✨"
  },
  {
    title: "Effortlessly Stunning (As Always)",
    caption: "Not to be dramatic, but this photo belongs in a world-class art gallery under the category 'Priceless Masterpieces'.",
    tag: "10/10 Look",
    emoji: "📸"
  },
  {
    title: "Late Nights & Deep Dreams",
    caption: "Here is to the quiet moments, deep late-night talks, whispered secrets, and all the wild dreams we are going to conquer together.",
    tag: "Soul Moments",
    emoji: "🌙"
  },
  {
    title: "The Ultimate Partner in Crime",
    caption: "Life is simply 100x more fun, colorful, and thrilling with you by my side. Thanks for being the best kind of trouble.",
    tag: "Ride or Die",
    emoji: "🚀"
  },
  {
    title: "Golden Hour with a Golden Heart",
    caption: "The sunlight was trying its best, but honestly, nobody was looking at the sunset when you were in the frame.",
    tag: "Radiant",
    emoji: "🌅"
  },
  {
    title: "Unapologetically Yourself",
    caption: "The world has eight billion people, but there is only one of you. Never stop being the fierce, loving, one-of-a-kind soul you are.",
    tag: "One of a Kind",
    emoji: "👑"
  },
  {
    title: "Another Chapter in Our Story",
    caption: "Looking back at this moment makes me so grateful that the universe crossed our paths. Here is to making a million more memories.",
    tag: "Forever Bond",
    emoji: "💖"
  },
  {
    title: "Chief Happiness Officer",
    caption: "Whenever you enter a room, the whole atmosphere instantly upgrades. You bring a warmth that words honestly can't describe.",
    tag: "Pure Sunshine",
    emoji: "☀️"
  },
  {
    title: "Unfiltered, Real & Magical",
    caption: "Zero filters needed. Just raw happiness, true friendship, and a frozen second of time that I will treasure for decades.",
    tag: "Authentic Vibe",
    emoji: "💫"
  },
  {
    title: "The Architect of Good Times",
    caption: "You have this rare superpower of making everyone around you feel valued, loved, and ready to take on the world.",
    tag: "Superpower",
    emoji: "🦸"
  },
  {
    title: "Forever Young & Unstoppable",
    caption: "Another year wiser, bolder, and more magnetic than ever. Keep shining, keep thriving, and never look back!",
    tag: "Milestone",
    emoji: "🥂"
  }
];

export function getStoryForPhoto(photo, index) {
  const fallbackStory = UNIQUE_PHOTO_STORIES[index % UNIQUE_PHOTO_STORIES.length];

  // If photo has custom title or caption, use it; otherwise use the unique fallback title
  const title = (photo.caption && photo.caption.trim()) || photo.title || fallbackStory.title;

  // CRITICAL FIX: If photo has custom story text, use it! Otherwise use the unique fallback caption
  // NEVER use a single generic repeating string!
  const caption = (photo.storyText && photo.storyText.trim()) || photo.story || photo.description || fallbackStory.caption;

  const tag = photo.tag || fallbackStory.tag || `Memory #${index + 1}`;
  const emoji = photo.emoji || fallbackStory.emoji || "✨";

  return {
    title,
    caption,
    tag,
    emoji
  };
}
