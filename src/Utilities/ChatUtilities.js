export const getRandomResponse = () =>{

    const botResponses = [
        
        // Friendly / Thoughtful
        "That's a great question! Let’s dive into it...",
        "Hmm, let me think about that for a second...",
        "I see what you mean — here's how I’d explain it...",
        "Interesting! Here’s what I’ve found on that topic...",
        "Let’s break that down step by step...",
        "I’m glad you asked — it’s something people often wonder about!!",
        "Here’s my take on that question...",
        "Good point! Let’s look at it from another angle...",
        "That’s a tricky one, but I think I can help you out...",
        "Got it! Here’s what you need to know...",

        // Quick / Confident
        "Easy! Here’s the answer...",
        "That one’s straightforward — here’s how it works...",
        "Let me simplify that for you...",
        "Here’s the quick version:",
        "Sure thing! Here’s the breakdown...",

        // Smart / Analytical
        "That’s a nuanced question — let’s explore it a bit...",
        "It depends on the context, but generally speaking...",
        "There are a few perspectives on that — here’s one...",
        "Let’s reason this out together...",
        "That’s a deeper topic — let’s take a closer look...",

        // Helpful / Supportive
        "I totally get where you’re coming from...",
        "No problem, I can walk you through it...",
        "That’s a common question — here’s the explanation...",
        "Good catch! Let’s fix that...",
        "You’re absolutely right to ask — here’s why...",
    ];

    return botResponses[Math.floor(Math.random() * botResponses.length)];
};


export const formatTime = (date) =>{
    return date.toLocaleTimeString([], {hour: "2-digit" , minute: "2-digit"});
};