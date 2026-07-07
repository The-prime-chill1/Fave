// ────────────────────────────────────────────────────────────────
// data.js — single source of truth for Fave
// Edit copy, photos, and dates here. Nothing else needs to change.
// ────────────────────────────────────────────────────────────────

export const creator = 'Chill'
export const heroine = {
  favor: 'Favor',
  fave: 'Fave',
  full: 'Anjolaoluwa',
  meaning: "God's wealth. My treasure.",
}

// When the story began — shown as a small detail on Memory Lane
export const originStory = 'It started in December. One conversation, and I already knew.'

// Chill's WhatsApp — a message opens here the moment she says yes.
// Country code included, no leading "+" (required format for wa.me links).
export const creatorWhatsApp = '2349137632195'

// The exact emotional-core lines. Used verbatim across the app.
export const lines = {
  flowersOpening: "Flowers... to the girl of my dream 🌸",
  wordsCantExplain: "Words can't explain how much I love you",
  cherished: "I cherished you more than you'll ever know",
  everyFlower: "Every flower I saw reminded me of you",
  favoriteThought: "You are my favorite thought",
}

// Hero background image for Page 1 (last photo provided)
export const heroImage = '/assets/photos/photo-08-hero.jpg'

// Memory Lane cards — Page 2
export const memories = [
  { id: 'm1', src: '/assets/photos/photo-01.jpg', caption: 'Quiet mornings', date: 'Lagos' },
  { id: 'm2', src: '/assets/photos/photo-02.jpg', caption: 'Golden hour, crossing the road', date: 'Somewhere in between' },
  { id: 'm3', src: '/assets/photos/photo-03.jpg', caption: 'That white dress day', date: 'Home' },
  { id: 'm4', src: '/assets/photos/photo-04.jpg', caption: 'The laugh I fell for', date: 'Campus' },
  { id: 'm5', src: '/assets/photos/photo-05.jpg', caption: 'Every little detail', date: 'A Sunday' },
  { id: 'm6', src: '/assets/photos/photo-06.jpg', caption: 'Sitting on the crossing', date: 'Just us' },
  { id: 'm7', src: '/assets/photos/photo-07.jpg', caption: 'Pink and easy', date: 'A good day' },
]

// Photo / video montage — Page 4
export const montagePhotos = memories.map((m) => m.src)
export const montageVideos = [
  '/assets/videos/video-01.mp4',
  '/assets/videos/video-02.mp4',
  '/assets/videos/video-05.mp4',
  '/assets/videos/video-03.mp4',
  '/assets/videos/video-06.mp4',
  '/assets/videos/video-04.mp4',
]

// Celebration gallery — Page 6
export const celebrationPhotos = [
  '/assets/photos/photo-08-hero.jpg',
  '/assets/photos/photo-03.jpg',
  '/assets/photos/photo-05.jpg',
  '/assets/photos/photo-06.jpg',
]
export const celebrationVideo = '/assets/videos/video-06.mp4'

// The love letter — Page 3
export const loveLetter = `To the Love of My Life, Anjolaoluwa

My Dearest Love,

If love had a face, it would look like you.

Before you came into my life, I thought I understood what happiness meant. I thought I knew what it felt like to dream, to hope, to love. But then you arrived, and I realized I had only been living in the shadows of what life could truly be.

You didn't just enter my world.

You became my world.

You have a way of making my loudest thoughts become quiet. You calm storms you never even knew I was fighting. Your smile reaches places in my heart that no one else has ever touched, and somehow, just knowing that you exist makes this world feel like a better place.

Sometimes I wonder what I did to deserve someone like you.

Someone whose heart is so gentle. Someone whose soul shines so brightly. Someone whose love makes ordinary days feel like miracles.

If I had one lifetime, I would spend it learning every little thing about you.

If I had a thousand lifetimes, I would spend every single one searching for you... and I would still choose you, every single time.

You are the first person I think about when I wake up and the last thought I hold before I fall asleep. Even in the busiest moments of my day, my heart somehow finds its way back to you.

You have become my favorite prayer.

The most beautiful chapter of my story.

The home my heart never knew it was searching for.

There are days when I look at you and wonder how someone can be so effortlessly beautiful — not just in appearance, but in spirit. Your kindness, your laughter, your strength, your imperfections... every part of you is a masterpiece that I never grow tired of admiring.

I don't promise that life will always be easy.

I don't promise there will never be storms.

But I promise this:

When the world becomes too heavy, let me carry it with you.
When your faith feels weak, I'll believe for both of us.
When tears fill your eyes, my shoulder will always be waiting.
When you forget how amazing you are, I'll spend every day reminding you.

And when time leaves its fingerprints on our faces and our hair turns silver, I will still look at you with the same wonder I feel today.

Because my love for you isn't built on moments.

It is built on forever.

If one day my voice grows quiet and these words are all that remain, I hope you read them and smile.

I hope you remember that somewhere in this vast universe, there is a man whose heart chose you completely.

Not because you were perfect.

Not because life was easy.

But because you are you.

And to me... that has always been more than enough.

Thank you for loving me.

Thank you for believing in me.

Thank you for becoming the greatest blessing my heart has ever known.

No matter where life takes us. No matter how many years pass. No matter what tomorrow brings.

You will always be my safest place.
My greatest adventure.
My answered prayer.
My once-in-a-lifetime love.

And if I could make one wish before my story ends, it would simply be this: that every heartbeat I have left will spend its time reminding you of one truth —

You are loved beyond words. Beyond time. Beyond distance. Beyond every star in the sky.

Forever and Always,
— Chill ❤️`

// Her reply — shown on the celebration page, and sent to WhatsApp on "yes"
export const herAnswer = `Yes, Mi Amor...

Yes.

I choose you. I see you, I value you, and I feel truly loved by you.

Thank you for your patience, your belief in us, and for making me feel safe. You’ve been my smile on hard days and my reminder that I’m never alone.

I’m here to walk beside you—through wins, through exhaustion, through everything. I don’t know what tomorrow holds, but I know I want you in it.

So here’s my whole heart and my biggest smile: Yes, I’ll be your girlfriend. I love you.

This is our story’s beginning, and I can’t wait for every chapter we’ll write. Let’s make it amazing. ❤️

`

// Memory Lane bento grid — Page 2 (redesigned, light glass theme)
export const bentoMemories = [
  {
    id: 'spark',
    size: 'large',
    image: '/assets/photos/photo-03.jpg',
    date: 'December',
    title: 'The First Spark',
    body: 'When the world stood still and I realized you were the one I had been praying for.',
  },
  {
    id: 'letters',
    size: 'side',
    icon: 'auto_stories',
    archive: 'Archive #001',
    title: 'Midnight Letters',
    body: 'Your words became my sanctuary, every letter a heartbeat I kept close to my soul.',
  },
  {
    id: 'promise',
    size: 'small',
    image: '/assets/photos/photo-05.jpg',
    title: 'The Promise',
  },
  {
    id: 'note',
    size: 'wide',
    avatar: '/assets/photos/photo-07.jpg',
    title: 'A note from then...',
    body: "I looked at you today and realized that 'wealth' isn't what we have in the bank, it's the peace I feel when you smile. You are truly God's wealth in my life.",
  },
]

// "NO" button escalation copy — Page 5
export const noEscalation = [
  { text: 'Are you sure? 😢', effect: 'wilt' },
  { text: "Really? You're breaking my heart 💔", effect: 'petals' },
  { text: 'Please, Fave... I love you 🥺', effect: 'fade' },
  { text: "Okay... I'll wait forever ❤️", effect: 'convert' },
]

export const audio = {
  ambient: '/assets/audio/piano-ambient.mp3',
  swell: '/assets/audio/swell.mp3',
  joyful: '/assets/audio/joyful.mp3',
}
