import { addDays, fasting } from "@/data/holidays";

/**
 * The seven devotionals for the Week of Prayer & Fasting, on /fasting and /fasting/day-1 to day-7
 * (John's request, 2026-12-30). The words are John's devotionals, reworded for the site with the user's OK: same points,
 * scriptures and prayers. Themes and readings are in data/holidays.ts (fasting.plan). Verses are NIV, checked 2026-12-30.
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
    ask: "What has God given you that you can thank him for today?",
    verse: { text: "Our Father in heaven, hallowed be your name.", ref: "Matthew 6:9" },
    body: [
      "For the next seven days, our church is praying and fasting together. You don’t need a plan, and you don’t need to feel ready. We are coming to God as we are and asking him to meet us, change us and show us the way through 2027. Whatever comes next for Aesthetic, we want to stay close to him.",
      "The simplest way to look for God is to talk to him. His disciples once asked Jesus how to do that, and he answered with the words we now call the Lord’s Prayer. It will be our guide this week.",
      "Look at where he starts: with a Father in heaven. Every good thing we have comes from him. Maybe you worked hard for the life you have now. Even so, Isaiah says God is the one who gives breath to his people (Isaiah 42:5), and you were breathing the whole time.",
      "So before we ask for anything, we are giving a full day to thank you. Name whatever comes to mind: the people you love, the place you sleep, your work, your last meal, the clothes you have on.",
      "It may feel forced for the first minute. Keep going. The list gets longer as you say it, and somewhere along the way you start to mean it.",
    ],
    prayer: "Father, I’m grateful to be alive, and for what you are already doing in me this year. Thank you for the family and friends who have helped me keep going. Your mercy is new this morning, so I get to begin again. Open my eyes today to how much you have given me. In Jesus’ name, amen.",
  },
  {
    ask: "Who needs God’s help today?",
    verse: { text: "Your kingdom come.", ref: "Matthew 6:10" },
    body: [
      "Three small words come next in the Lord’s Prayer, and they ask for a lot. Jesus is teaching us to pray that life here would look more like life in heaven.",
      "Think about what heaven doesn’t have. Nobody is divided there, so we can pray for peace in our country. Nobody is fighting, so we can pray for a united church. Nobody is sick, so we can ask God to heal the people in our own families.",
      "Praying for someone else like this is called interceding, and today it’s our whole assignment.",
      "Start with the people closest to you. What would you love God to do for them? Then pray for Aesthetic. Then pray for the city outside your door.",
      "We want more people in Austin to know Jesus, and one very practical way to help is to ask: God, let your kingdom come here too.",
    ],
    prayer: "Father, you hear me when I pray, so I’m asking boldly. Let your kingdom come under my own roof. Bless the people I live with and the people I love. Bring us together, and fill the place with joy and a lot of laughing. Let your kingdom come at Aesthetic. Make everyone who walks in feel welcome, just as they are, and keep bringing your sons and daughters home. In Jesus’ name, amen.",
  },
  {
    ask: "Do you believe God’s way is better than yours?",
    verse: { text: "Your will be done, on earth as it is in heaven.", ref: "Matthew 6:10" },
    body: [
      "You have said thank you, and you have prayed for the people you love. Now the prayer turns to you, and to letting go.",
      "Does God have a purpose for your life? Is it better than the one you would have planned? Most of us would say yes without stopping to think. It’s harder to mean it in a rough season, when what God is doing makes no sense from where you stand.",
      "He told us it would be like that: “As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts” (Isaiah 55:9).",
      "You don’t have to work God out. You are asked to trust him, as a Father who loves you and wants good things for you.",
      "Try praying with your palms open today. It’s a simple way to tell God that the day is his.",
    ],
    prayer: "Father, I trust you. You love me, and you want good for me. I don’t always understand what you are doing, but you can see further than I can. So today is yours. Go ahead of me and I will follow, because you know the way to where I need to be. Thank you for being good. In Jesus’ name, amen.",
  },
  {
    ask: "What do you need from God today?",
    verse: { text: "Give us today our daily bread.", ref: "Matthew 6:11" },
    body: [
      "Daily bread means whatever it takes to get through the next twenty-four hours. And it is daily. Plenty of us would happily order a month of bread at once and be done with it. Jesus teaches us to come back every morning, because prayer is a conversation that keeps going.",
      "God already knows what you need, and he still loves to hear it from you. Parents get this. You can often see what your child needs before they say a word, but when they come and ask, something grows between you. They came because they trust you.",
      "So what is your bread today? It might be an open door at work, or a raise. It might be patience with one particular person, or a friendship that needs repair.",
      "No request is too large for God, and none is too small to bring up. Ask him.",
    ],
    prayer: "Father, you are good, and you promise to provide. You know my needs already, and you like it when I ask, so I’m asking. Help me at work today, and open the doors that are right for me. Give me unhurried time with my family and friends. Keep all of us healthy. In Jesus’ name, amen.",
  },
  {
    ask: "What do you need to turn away from?",
    verse: { text: "And forgive us our debts, as we also have forgiven our debtors.", ref: "Matthew 6:12" },
    body: [
      "If we want to be close to God, we have to be honest about the things we have let come between us. The Bible’s word for that is repent. A lot of us would rather skip it.",
      "The word means turning around. You see that you took a wrong road, and you head back to the right one. That can sound frightening until you remember that Jesus has already paid for every sin: “God made him who had no sin to be sin for us, so that in him we might become the righteousness of God” (2 Corinthians 5:21).",
      "Because of the cross, you can bring God your worst and not be afraid. Hebrews tells us to come to his throne “with confidence, so that we may receive mercy and find grace to help us in our time of need” (Hebrews 4:16).",
      "Where have you been slipping? Tell God about it today. Then choose one real step that will make it harder to go back.",
      "Jesus ties this to the way we treat each other. We are forgiven, and we forgive. That is hard when the hurt is deep, and it can also set you free. If a person comes to mind, ask God to bless them. If it is safe, think about one small move toward peace.",
    ],
    prayer: "Father, you have been so patient with me. I keep getting things wrong, and you haven’t given up on me. Today I’m turning around. I confess the places where I wandered off your path, and I don’t want to carry them with me anymore. Thank you for a clean start. You have forgiven me, so help me forgive other people the same way. Lead me on from here. In Jesus’ name, amen.",
  },
  {
    ask: "What are you hoping God will do in 2027?",
    verse: { text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", ref: "Matthew 7:7" },
    body: [
      "We want everyone at Aesthetic to live with purpose, and it helps to know where you’re headed. God wants to be part of that conversation. He wants to dream about this year with you.",
      "So what are you asking him for? We can’t tell you when the answer will come, or what it will look like. We do know that he is a good Father and that he is listening.",
      "Some of us pray less than we used to because, deep down, we stopped expecting an answer. Most people start out sure that God can do anything. Then life lets them down a few times, and hoping starts to feel risky.",
      "What if we let ourselves hope again this year? What if we believed God still heals and still changes people, and kept praying and fasting that way after this week is over?",
      "Paul had every reason to give up. He suffered a great deal, and he still got on his knees for his friends and praised the God “who is able to do immeasurably more than all we ask or imagine” (Ephesians 3:20). We believe that about Aesthetic too.",
      "Maybe it’s a new job, a healthier relationship or a clear picture of what comes next. Is it big enough to need God? Those are good dreams to have, because when they happen, everyone knows who to thank. Take a few minutes with him now, and don’t try to get through this year alone.",
    ],
    prayer: "Father, thank you for today, and for a whole new year. Make my faith bigger. I want to be sure that you can do far more than I know how to picture. Help me look forward to what comes next, and let me see your love up close. In Jesus’ name, amen.",
  },
  {
    ask: "What is keeping you from the full life God has for you?",
    verse: { text: "Everyone who hears these words of mine and puts them into practice is like a wise man who built his house on the rock.", ref: "Matthew 7:24" },
    body: [
      "You made it to Day 7. Well done. That took something, and we hope you have seen what prayer and fasting can do.",
      "This week was meant to be something solid to build 2027 on. Paul never told anyone to pray for one week each January. He said to “pray continually” (1 Thessalonians 5:17).",
      "Before you break your fast, think about the months ahead. Jesus closed the Sermon on the Mount with two builders. One built on rock and the other on sand. The same rain and wind hit both houses, and only the one on the rock was still standing. The wise builder was the person who heard what Jesus said and did it.",
      "If you want to see the things you prayed for this week, keep praying and keep fasting. Take an honest look at your life as well, and clear out whatever doesn’t belong on that rock.",
      "What is making the ground shake under you? It could be a relationship you know is hurting you. It could be a habit or an addiction, or a lie about yourself that you have believed for years. Name one, and give it to God today.",
      "There is more ahead of you than behind you. Go into this year ready for it.",
    ],
    prayer: "Father, you have done so much in me these seven days, and I’m grateful. Thank you for a new beginning, and that this is only the start. Help me keep prayer first when the week is over. My plans for this year are yours. I can’t wait to see how much more there is. In Jesus’ name, amen.",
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
