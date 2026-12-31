import { addDays, fasting } from "@/data/holidays";

/**
 * The seven devotionals for the Week of Prayer & Fasting, on /fasting and /fasting/day-1 to day-7
 * (John's request, 2026-12-30). The words are John's devotionals, in his voice and at his length (redone 2026-12-31): the
 * lines that are his alone stand nearly as he wrote them, the rest are rephrased. Themes and readings are in data/holidays.ts (fasting.plan). Verses are NIV, checked 2026-12-30.
 */
export type Devotional = {
  /** The one question for the day. */
  ask: string;
  verse: { text: string; ref: string };
  body: string[];
  prayer: string;
};

const words: Devotional[] = [
  {
    ask: "What are you thankful for today?",
    verse: { text: "Our Father in heaven, hallowed be your name.", ref: "Matthew 6:9" },
    body: [
      "This week, we’re setting aside time as a church family to pray and fast together. We don’t have to have it all figured out or feel a certain way to begin. We’re simply coming to God, asking him to meet us, shape us, and lead us in the year ahead. Whatever he does with Aesthetic, we want to be people who are close to him.",
      "This week is all about seeking God, and talking to him is one of the best ways we can do that. When the disciples wanted to learn how to pray, Jesus gave them the words we now call the Lord’s Prayer (Matthew 6:9-13). We’re going to let it guide our own prayers all week.",
      "It opens with “Our Father in heaven, hallowed be your name” (Matthew 6:9). Before anything else, Jesus looks up. God is our Father, and every good thing in our lives is a gift from him. Maybe you’ve worked really hard to get where you are. Even then, God was the one giving you every breath along the way (Isaiah 42:5).",
      "Your life is a gift. Are you thankful for it? We’ll ask God for what we need later this week. Today, let’s thank him for everything we already have.",
      "Thank him for whatever comes to mind: your family, your friends, your home, your job, your car, your food, your clothes, your health.",
      "You may not feel thankful when you start, and that’s okay. Keep saying thank you. The more you say it, the more you’ll notice, and before long you may feel like the luckiest person you know!",
    ],
    prayer: "Father, thank you. I’m so grateful for my life, and for everything you’re doing in me and through me. Thank you for my family, my friends, and every person you’ve sent to keep me going. Your mercies are new every morning, so today I get a fresh start and a second chance. Open my eyes to all the good you have given me. In Jesus’ name, amen.",
  },
  {
    ask: "What are you asking God to do for the people around you?",
    verse: { text: "Your kingdom come.", ref: "Matthew 6:10" },
    body: [
      "The next line of the Lord’s Prayer is short: “Your kingdom come” (Matthew 6:10). It’s only three words, and they carry so much weight.",
      "Jesus is teaching us to ask for heaven to show up here, in our world. Heaven has no division, so let’s ask for peace in our nation. Heaven has no fighting, so let’s ask for unity in our church. Heaven has no sickness, so let’s ask for healing and good health for our families.",
      "When we pray like this, we’re interceding. We’re standing before God for the people we love. Let’s do that today.",
      "What do you want God to do for your family and friends?",
      "What do you want him to do in Aesthetic?",
      "What do you want him to do in Austin?",
      "We want to see heaven more crowded! One of the most practical things we can do about that is pray: God, let your kingdom come in Austin, as it is in heaven.",
    ],
    prayer: "Father, I know prayer is powerful, and I know you listen when I pray. So I’m asking boldly: bring your kingdom into my home. Bless my family and everyone I live with: my spouse, my kids, my parents, my roommates. Bring us together, and fill our home with joy and laughter. Bring your kingdom into our church too. Let every person who walks into Aesthetic feel welcome. Let people come as they are, and keep bringing the prodigals home. In Jesus’ name, amen.",
  },
  {
    ask: "Do you trust God’s way over your own?",
    verse: { text: "Your will be done, on earth as it is in heaven.", ref: "Matthew 6:10" },
    body: [
      "Next in the prayer comes surrender: “Your kingdom come, your will be done, on earth as it is in heaven” (Matthew 6:10).",
      "We’ve thanked God for what he’s given us, and we’ve prayed for our friends and family. Now it’s time to open our hands and trust him with our day. Do you believe God made you with a purpose? Do you believe his plan beats anything you could come up with yourself?",
      "It’s easy to say yes. But if we’re honest, it can be a challenge to really believe it, especially in a difficult season. God’s way can be confusing, and he tells us so himself:",
      "“For my thoughts are not your thoughts, neither are your ways my ways,” declares the Lord. “As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts” (Isaiah 55:8-9).",
      "So we can stop trying to figure God out. He asks us to trust him as a loving Father who wants the best for us. Today, open up your hands when you pray, as a sign of surrender.",
    ],
    prayer: "Father, I trust you. You love me and you want what’s best for me, so thank you. I don’t always understand, but your ways are higher than mine. Today I’m surrendering to you. Lead me and I’ll follow, because you know exactly where I need to go. You are such a good God. In Jesus’ name, amen.",
  },
  {
    ask: "What do you need from God today?",
    verse: { text: "Give us today our daily bread.", ref: "Matthew 6:11" },
    body: [
      "Now Jesus prays, “Give us today our daily bread” (Matthew 6:11).",
      "Daily bread is everything we need to make it through today. And notice the word daily. How often should we ask? Every day! A lot of us would love to ask for a week or a month of bread at a time and have it covered. But God is inviting us to talk with him every single day.",
      "God already knows what you need, and he still loves it when you come and talk to him about it. If you’re a parent, you get this. Most of the time you know what your kids need before they say anything. But when they come to you and ask for help, it’s special. You grow closer, because you can see that they trust you.",
      "So what daily bread do you need today? An open door at work? A promotion? More patience with someone? A relationship to be mended?",
      "Nothing is too big to ask God for, and nothing is too small. So ask!",
    ],
    prayer: "Father, you are a good God, and you keep your promise to provide. You already know what I need, and you love it when I ask. So today I’m asking for favor at work. Keep opening the right doors, and help me walk through them. Give me good, quality time with my family and friends. And keep me and everyone I love healthy. In Jesus’ name, amen.",
  },
  {
    ask: "What do you need to turn from?",
    verse: { text: "And forgive us our debts, as we also have forgiven our debtors.", ref: "Matthew 6:12" },
    body: [
      "Seeking God means getting honest about what’s gotten in the way. That’s what repentance is. It’s a word many of us would rather avoid, but it’s right there in the next line of the prayer: “Forgive us our debts” (Matthew 6:12).",
      "To repent is to turn around. We stop going the way we shouldn’t have gone, and we get back on the right path. If that sounds scary, remember that Jesus has already paid the price for every sin: “God made him who had no sin to be sin for us, so that in him we might become the righteousness of God” (2 Corinthians 5:21).",
      "That’s why we can be honest with God about where we fall short, without being afraid. Hebrews says, “Let us then approach God’s throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need” (Hebrews 4:16).",
      "So what’s on your heart to confess? Where are you falling short right now? Take that to God today. Name it, turn away from it, and choose a real step that will keep you from going back.",
      "Jesus connects this to how we treat others: “Forgive us our debts, as we also have forgiven our debtors” (Matthew 6:12). Receiving God’s forgiveness and offering it to others go together.",
      "Forgiveness isn’t easy, especially when someone has really hurt us, but it is one of the most freeing things you can do. As you receive grace from God, ask whether there is someone you need to extend it to. If someone comes to mind, pray for them today, asking God to bless them. And if it’s safe, consider one small step toward making things right.",
    ],
    prayer: "Father, thank you for being so patient with me. I keep falling short, and you still aren’t done with me. Today I’m here to repent. I confess the places where I’ve left the path you have for me, and I don’t want to hold on to them anymore. Thank you for a fresh start today. And as I receive your forgiveness, help me to forgive others the way you’ve forgiven me. Let’s walk forward together. In Jesus’ name, amen.",
  },
  {
    ask: "What do you want to see God accomplish in your life this year?",
    verse: { text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", ref: "Matthew 7:7" },
    body: [
      "At Aesthetic, we want to help everyone live with purpose. The first step is to know where you’re going. That’s the big question we are trying to answer this week. Did you know God wants to help you answer it? God wants to dream with you!",
      "Matthew 7:7 says, “Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.” What are you asking God for this year?",
      "We don’t always know how or when he’ll answer, but we can trust that our Father is good and that he hears us.",
      "If we’re honest, sometimes we don’t pray as much as we could because we’re not sure God will answer. Most of us start out believing he can do anything. Then we get let down, or we walk through some tough times, and it gets harder to dream with him. But we’re called to keep dreaming!",
      "What if 2027 is the year we get our hopes up again? What if we start believing that God really can heal, move, and change lives? And as we come to the end of this week, what if we kept fasting and praying like God still does miracles?",
      "In Ephesians 3, Paul kneels down and prays for the people he loves. Look at how he finishes: “Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us” (Ephesians 3:20). Paul went through trial after trial, and he never stopped believing that. We believe that for Aesthetic too. God can do more here than we could ever dream!",
      "So, what do you want God to do in your life in 2027? A new career? Healthier relationships? A fresh vision for your future? Are your goals God-sized? The beauty of dreaming with God is that you won’t be tempted to take any credit; when it comes to pass, all the glory will go to God.",
      "Spend the next few minutes inviting God into that question. Don’t let this be another year where you just try to make it through on your own. Decide right now to surrender this year to God and trust him with what’s next.",
    ],
    prayer: "Father, thank you for another day and another year. Grow my faith. I want to believe you can do immeasurably more than I could ever think or imagine, and that you’re big enough for all of it. Help me to be excited and expectant for what you are about to do, and let me see how loving you are all year long. In Jesus’ name, amen.",
  },
  {
    ask: "What’s standing between you and the full life God has for you?",
    verse: { text: "Everyone who hears these words of mine and puts them into practice is like a wise man who built his house on the rock.", ref: "Matthew 7:24" },
    body: [
      "Congratulations, you made it to Day 7! That’s a big deal, and you should be proud. By now you’ve seen for yourself what prayer and fasting can do.",
      "Our goal this week was to give the rest of your year a firm foundation. Paul never said to pray for seven days each January. He said to “pray continually” (1 Thessalonians 5:17).",
      "Before you break your fast, look ahead to the months in front of you. Here’s how Jesus ended the Sermon on the Mount:",
      "“Therefore everyone who hears these words of mine and puts them into practice is like a wise man who built his house on the rock. The rain came down, the streams rose, and the winds blew and beat against that house; yet it did not fall, because it had its foundation on the rock. But everyone who hears these words of mine and does not put them into practice is like a foolish man who built his house on sand. The rain came down, the streams rose, and the winds blew and beat against that house, and it fell with a great crash” (Matthew 7:24-27).",
      "If we want to see these dreams come to pass, we have to keep praying and keep fasting. We also need to take an honest look at our lives and let go of whatever doesn’t belong on God’s firm foundation.",
      "What’s one thing keeping you from God’s best right now? What’s shaking your foundation? It might be a relationship that you know is hurting you. It might be a habit or an addiction that has to go. It might be a lie you’ve believed, or a mindset you’re ready to leave behind.",
      "God has even more for you! Double down this year, and be ready for all of it.",
    ],
    prayer: "Father, you did so many amazing things this week, and I’m thankful for every one. Thank you for a fresh start, and thank you that you’re only getting started. Help me put prayer first all year long. My plans are yours, and I’m excited to see the MORE you have for me! In Jesus’ name, amen.",
  },
];

/** Everything a page needs for one day: the plan (theme, reading, thing to do), its date and its words. */
export const devotionals = fasting.plan.map((p, i) => ({
  ...p, ...words[i], n: i + 1, slug: `day-${i + 1}`, href: `/fasting/day-${i + 1}`, date: addDays(fasting.from, i),
}));

export const dayPart = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", ...o });

/** The credit the NIV asks for wherever it is quoted. */
export const nivCredit =
  "Scripture quotations taken from the Holy Bible, New International Version®, NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide.";
