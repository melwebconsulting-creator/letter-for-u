export const MEDIA_ASSETS = {
  backgroundSong: './assets/aistudio/elysianlyricsss_-_7584950093523062034_8695c66e.mp4',
  childhoodPhoto: './assets/aistudio/179459974_147782227296966_3632465041429827485_n_5f200ab7.jpg',
  videoSilentBattles:
    './assets/aistudio/Sending_virtual_hugs_to_everyone_fighting_their_silent_battles._You_re_not_alone._cc034475.mp4',
  videoYoullBeOkay: './assets/aistudio/you_ll_be_okay_1d3a1e71.mp4',
  videoLetItOut: './assets/aistudio/Let_it_out_and_move_forward_6161077c.mp4',
  videoCuteThoughts: './assets/aistudio/I_think_it_s_cute_thoughts_b38912d8.mp4',
} as const;

export const OPENING_CONTENT = {
  websiteTitle: 'A little something for you, Ireneo!',
  smallHeading: 'To My Greatest Friend!',
  mainHeading: 'Merry Christmas, Ren! And an early Happy New Year!',
  ctaPrimary: 'Take your time to read it.',
  ctaSecondary: 'Play Look After You',
  paragraphs: [
    "Since you've made a website for me, why not make one for you too? HAHAHA.",
    "I know life has been so draining lately, and grabe ka strong nimo, Ireneo! But I just wanted to let you know and remind you that you don't always have to be strong. Okay ra jud kaayo nga maka-feel tag kakapoy. Sometimes, we just need to take a break and accept that there will be days when things don't go as planned.",
    'Ayaw kalimot ug amping sa imong kaugalingon, ha? I hope you give yourself the same kindness and understanding that you give to other people. You deserve to rest, to be happy, and to experience good things, too.',
    "I know what you've been going through, and thank you for sharing those things with me and for trusting me. I hope this little website reminds you that someone appreciates you and is wishing you nothing but good things.",
    'So, this Christmas, I hope you find little reasons to smile, moments of peace, and people who make life a little lighter.',
    'Merry Christmas, Ren! And advance Happy New Year! Amping kanunay!',
  ],
};

export const ENVELOPE_CONTENT = {
  sectionHeading: 'A little note from me to you!',
  recipient: 'To Ireneo Troyo',
  hint: 'i-open ren kay makuratan ka HAHAHAHAHAAHA char.',
  instruction: 'Click the wax seal to open your letter.',
  letterDate: 'December 20, 2026',
  letterHeading: 'Basaha Ni Kay Libre Ra Ni',
  salutation: 'Dear Ireneo,',
  paragraphs: [
    'As Christmas approaches, I wanted to make something a little different for you. Instead of sending an ordinary greeting, I wanted to create something that you could open and remember.',
    'Aha man ko magsugod? haha bitaw.',
    "Funny how life works, no? HAHAHA. We've known each other since Grade 10, and if you still remember, naa koy crush nimo ato nga time. And the funny thing is, kabalo jud ka ana! 😭",
    "Then after Grade 10, you told me nga makakita ra kog lain nga crush, and eventually, we lost contact. Four years have passed, and honestly, I thought that was just how things would stay.",
    "But who would've thought nga ikaw pa diay ang unang mo-chat balik? HAHAHA. I still remember how surprised I was when you contacted me during my second year in college. I really wasn't expecting that at all!",
    "I'm also thankful that I finally got to hear your side of the story and understand what really happened back then and why you left. It was something I never expected we'd get to talk about again after all those years.",
    "It's funny how someone from your past can suddenly find their way back into your life. A lot of things have changed since Grade 10, but I'm glad we got the chance to reconnect and get to know each other again.",
    "And you know what's funny? It's been around four years since we last saw each other, and until now, wala pa gihapon ta nagkita balik! HAHAHA. Hopefully, we finally get to find time to meet soon!",
  ],
  closingLine: 'I hate you, but not hating you!',
  signature: 'Emelyn',
  additionalInstruction: 'Could you please scroll slowly as I have a few little surprises tucked inside.',
};

export interface PolaroidItem {
  id: string;
  src: string;
  kind: 'video' | 'photo' | 'song';
  caption: string;
  subCaption: string;
  rotation: number;
  sticker: 'moon' | 'star';
  duration?: string;
}

export const GALLERY_CONTENT = {
  sectionHeading: 'Take time to watch each video.',
  subtitle:
    "A collection of words to remind you that brighter days are coming. Bisan usahay lisod ang tanan, ayaw kawad-i ug paglaom. You've made it through so many days you thought you couldn't handle. So, keep going, Ren. Proud kaayo jud ko nimo!",
  polaroids: [
    {
      id: 'worth-loving',
      src: MEDIA_ASSETS.videoCuteThoughts,
      kind: 'video',
      caption: 'You deserve a kind world',
      subCaption: "I hope the world admires you as much as I do, so you'll see that every piece of you is worth loving.",
      rotation: -2.6,
      sticker: 'moon',
      duration: '0:07',
    },
    {
      id: 'little-ireneo',
      src: MEDIA_ASSETS.childhoodPhoto,
      kind: 'photo',
      caption: "To little Ireneo, look how far you've come! Amping always!",
      subCaption: 'That cute dimple and warm smile — still the same kind soul today.',
      rotation: 1.6,
      sticker: 'star',
    },
    {
      id: 'let-it-out',
      src: MEDIA_ASSETS.videoLetItOut,
      kind: 'video',
      caption: "don't hide your pain",
      subCaption: "It's okay to cry when you don't know how to handle things right now. Tomorrow is another day.",
      rotation: -1.8,
      sticker: 'moon',
      duration: '0:09',
    },
    {
      id: 'youll-be-okay',
      src: MEDIA_ASSETS.videoYoullBeOkay,
      kind: 'video',
      caption: "you'll be okay, just pray and pray",
      subCaption: "You're strong, you know that right? You're going to get through this. Here's a hug <3",
      rotation: 2.2,
      sticker: 'moon',
      duration: '0:16',
    },
    {
      id: 'silent-battles',
      src: MEDIA_ASSETS.videoSilentBattles,
      kind: 'video',
      caption: 'Sending virtual hugs to you!',
      subCaption: "You're not alone in your silent battles. Proud of you for surviving every single day.",
      rotation: -1.9,
      sticker: 'moon',
      duration: '0:15',
    },
  ] as PolaroidItem[],
  songItem: {
    id: 'look-after-you',
    src: MEDIA_ASSETS.backgroundSong,
    kind: 'song',
    caption: 'Look After You — The Fray',
    subCaption: 'The song playing softly in the background while you read this.',
    rotation: 0,
    sticker: 'star',
    duration: '4:24',
  } as PolaroidItem,
};

export type SurpriseKind = 'ornament' | 'gift' | 'star';
export type SurpriseEmotion = 'heart' | 'sparkle' | 'balloons' | 'glow';

export interface SurpriseNote {
  id: string;
  order: number;
  kind: SurpriseKind;
  emotion: SurpriseEmotion;
  shortLabel: string;
  label: string;
  title: string;
  message: string;
  closingWhisper: string;
  color?: 'gold' | 'crimson' | 'emerald' | 'pearl';
  x?: number;
  y?: number;
}

export const SURPRISES_CONTENT = {
  sectionHeading: 'A little surprise for you, Ren. Hope you will like it.',
  instruction:
    'Could you please click the glowing ornaments on the tree, unwrap the velvet gift box, and tap the twinkling stars for hidden notes.',
  items: [
    {
      id: 'ornament-1',
      order: 1,
      kind: 'ornament',
      emotion: 'heart',
      shortLabel: 'Rest',
      label: 'Rest ornament near the top',
      title: 'You do not always have to be strong',
      message:
        "I know life has been exhausting lately, and you keep carrying everything with so much quiet strength. Please remember that it is okay to feel tired, to slow down, and to put everything down for a little while. Even the strongest hearts deserve a soft place to rest.",
      closingWhisper: 'Please rest whenever your heart feels heavy.',
      color: 'gold',
      x: 185,
      y: 162,
    },
    {
      id: 'ornament-2',
      order: 2,
      kind: 'ornament',
      emotion: 'sparkle',
      shortLabel: 'Gr. 10',
      label: 'Grade 10 ornament on the left',
      title: 'Where our story started',
      message:
        "Whenever I look back to Grade 10, I still smile and laugh about how I had a crush on you and you actually knew the whole time. Back then I thought we would just become distant memories after you told me I would find someone else. Funny how life saved a better chapter for later.",
      closingWhisper: 'Some people were never meant to stay strangers.',
      color: 'crimson',
      x: 138,
      y: 238,
    },
    {
      id: 'ornament-3',
      order: 3,
      kind: 'ornament',
      emotion: 'heart',
      shortLabel: 'Return',
      label: 'Return ornament on the right',
      title: 'The message I never expected',
      message:
        "Four quiet years passed, and I truly thought our paths had gone their separate ways forever. Then out of nowhere, during my second year in college, you were the one who reached out first. I still remember how genuinely surprised and glad my heart felt that day.",
      closingWhisper: 'Thank you for finding your way back.',
      color: 'pearl',
      x: 232,
      y: 244,
    },
    {
      id: 'ornament-4',
      order: 4,
      kind: 'ornament',
      emotion: 'glow',
      shortLabel: 'Story',
      label: 'Story ornament on the left',
      title: 'Thank you for trusting me',
      message:
        "Hearing your side of the story and finally understanding what really happened back then meant more to me than you realize. Thank you for opening up, for letting me know what you have been going through, and for trusting me with pieces of your life you could have kept hidden.",
      closingWhisper: 'Your feelings and your story always matter.',
      color: 'emerald',
      x: 108,
      y: 332,
    },
    {
      id: 'ornament-5',
      order: 5,
      kind: 'ornament',
      emotion: 'heart',
      shortLabel: 'Dimple',
      label: 'Dimple ornament in the center',
      title: 'Look at little Ireneo',
      message:
        "Every time the world feels cold or unfair, I hope you remember that smiling kid with the dimple. He deserves peace. He deserves gentle mornings, honest laughter, and a life that finally feels as kind to him as he has been to everyone else.",
      closingWhisper: 'Be gentle with the kid who grew up to survive so much.',
      color: 'gold',
      x: 186,
      y: 338,
    },
    {
      id: 'ornament-6',
      order: 6,
      kind: 'ornament',
      emotion: 'sparkle',
      shortLabel: '4 Years',
      label: 'Four years ornament on the right',
      title: 'Four years and still hoping',
      message:
        "It still amazes me that it has been around four years since we last saw each other in person, and yet we still found our way back into real conversations. I truly hope we finally find the time to meet again soon, laugh without a screen between us, and catch up properly.",
      closingWhisper: 'Until our paths finally cross in person again.',
      color: 'crimson',
      x: 264,
      y: 336,
    },
    {
      id: 'velvet-gift',
      order: 7,
      kind: 'gift',
      emotion: 'balloons',
      shortLabel: 'Open Me',
      label: 'Big velvet gift box next to the tree',
      title: 'My real wish wrapped just for you',
      message:
        "Since you made a website for me, I wanted to give you something you could hold onto on your quietest nights. If I could truly wrap one gift inside this velvet box for you this Christmas, it would be deep peace of mind, restful sleep, lighter days, and the certainty that you are never walking through life alone. You deserve to be loved, appreciated, and celebrated in ways that make your eyes tear up for happy reasons.",
      closingWhisper: 'Here is to softer days, real smiles, and beautiful beginnings ahead.',
    },
    {
      id: 'star-1',
      order: 8,
      kind: 'star',
      emotion: 'glow',
      shortLabel: 'Kindness',
      label: 'Twinkling star on the left sky',
      title: 'Give that kindness back to yourself',
      message:
        "You have a rare way of being understanding and kind to the people around you, even on days when you are quietly hurting inside. This Christmas, please save some of that exact same patience and tenderness for yourself. You deserve good things too.",
      closingWhisper: 'Take care of yourself the way you care for others.',
    },
    {
      id: 'star-2',
      order: 9,
      kind: 'star',
      emotion: 'heart',
      shortLabel: 'Proud',
      label: 'Tree-topper star',
      title: 'I am so proud of you',
      message:
        "You have made it through so many days you once thought you could not handle. Even when everything felt heavy and uncertain, you kept showing up and kept moving forward. Please never forget that someone sees how hard you try — and is endlessly proud of you.",
      closingWhisper: 'Brighter days are already making their way to you.',
    },
    {
      id: 'star-3',
      order: 10,
      kind: 'star',
      emotion: 'heart',
      shortLabel: 'Always',
      label: 'Twinkling star on the right sky',
      title: 'I hate you, but not hating you',
      message:
        "A lot has changed since Grade 10, and we both grew into completely different people. Yet I am so grateful we got to know each other all over again. No matter how busy life gets, I hope this little site reminds you that someone appreciates you deeply and is always wishing you nothing but peace and happiness.",
      closingWhisper: 'Merry Christmas and an early Happy New Year, Ren.',
    },
  ] as SurpriseNote[],
};

export const NEW_YEAR_CONTENT = {
  sectionKicker: 'A LITTLE NOTE BEFORE THE NEW YEAR',
  transitionHeading: 'Before the Year Ends...',
  letterHeading: 'Until the Stars Align Again',
  mainHeading: 'Merry Christmas & Happy New Year 2027!',
  message:
    'Thank you for being part of my year. I hope life gives you countless reasons to smile. Always take care of yourself, and may beautiful things find their way to you.',
  signatureIntro: 'With love and warm wishes,',
  signature: 'Emelyn',
};

export const FINALE_CONTENT = {
  fireworksButton: 'Launch Fireworks',
  shootingStarButton: 'Send a Shooting Star',
  instruction: 'Tip: Click anywhere in the midnight sky to launch a firework.',
  finalTitle: 'A little something for you, Ireneo!',
  replayButton: 'Replay from Top',
};
