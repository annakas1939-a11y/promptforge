const STORAGE_KEYS = {
    history: "promptHistory",
    favorites: "favoritePrompts",
    theme: "theme"
};

const PLACEHOLDER_TEXT = "Sinu prompt ilmub siia...";
const HISTORY_LIMIT = 8;

let promptHistory = readStoredArray(STORAGE_KEYS.history);
let favoritePrompts = readStoredArray(STORAGE_KEYS.favorites);

const styleTexts = {
    cinematic: {
        en: "cinematic lighting, dramatic shadows, moody atmosphere",
        et: "kinolik valgus, dramaatilised varjud, sünge atmosfäär"
    },
    minimalist: {
        en: "minimalist, clean composition, elegant details",
        et: "minimalistlik, puhas kompositsioon, elegantsed detailid"
    },
    blackwhite: {
        en: "black and white, high contrast, artistic photography",
        et: "mustvalge, kõrge kontrastsus, kunstiline fotograafia"
    },
    cozy: {
        en: "soft warm lighting, cozy atmosphere, inviting mood",
        et: "pehme soe valgus, hubane atmosfäär, kutsuv meeleolu"
    },
    futuristic: {
        en: "futuristic, neon glow, sci-fi aesthetic",
        et: "futuristlik, neoonvalgus, ulmeline stiil"
    },
    clear: {
        en: "clear, simple, easy to understand",
        et: "selge, lihtne, kergesti arusaadav"
    },
    professional: {
        en: "professional, structured, polished tone",
        et: "professionaalne, struktureeritud, viimistletud toon"
    },
    friendly: {
        en: "friendly, warm, approachable tone",
        et: "sõbralik, soe, lihtsasti mõistetav toon"
    },
    educational: {
        en: "educational, explanatory, beginner-friendly",
        et: "õpetlik, selgitav, algajasõbralik"
    },
    stepbystep: {
        en: "step-by-step, practical, easy to follow",
        et: "samm-sammult, praktiline, lihtne järgida"
    },
    persuasive: {
        en: "persuasive, engaging, conversion-focused",
        et: "veenvalt kirjutatud, kaasahaarav, tegevusele suunav"
    },
    technical: {
        en: "technical, precise, detailed, expert-level",
        et: "tehniline, täpne, detailne, eksperditasemel"
    },
    creative: {
        en: "creative, original, imaginative",
        et: "loov, originaalne, kujutlusvõimeline"
    }
};

const subjectTexts = {
    workspace: {
        en: "workspace with laptop",
        et: "sülearvutiga töökoht"
    },
    dog: {
        en: "dog resting peacefully",
        et: "rahulikult puhkav koer"
    },
    city: {
        en: "modern city at night",
        et: "moodne linn öösel"
    },
    learning: {
        en: "person learning on computer",
        et: "inimene arvuti taga õppimas"
    },
    coffee: {
        en: "coffee cup next to laptop on desk",
        et: "kohvitass laual sülearvuti kõrval"
    },
    cat: {
        en: "cat sitting by the window",
        et: "kass akna juures istumas"
    },
    nature: {
        en: "beautiful nature landscape",
        et: "kaunis loodusmaastik"
    },
    forest: {
        en: "mysterious forest path",
        et: "salapärane metsarada"
    },
    car: {
        en: "modern car on a city street",
        et: "moodne auto linnatänaval"
    },
    robot: {
        en: "friendly robot in a futuristic room",
        et: "sõbralik robot futuristlikus ruumis"
    },
    food: {
        en: "delicious food on a clean table",
        et: "maitsev toit puhtal laual"
    },
    house: {
        en: "modern house with warm lights",
        et: "moodne maja sooja valgusega"
    },
    travel: {
        en: "traveler looking at a mountain view",
        et: "rändur mäevaadet vaatamas"
    },
    gaming: {
        en: "gaming setup with colorful lights",
        et: "värviliste tuledega mänguriseadistus"
    },
    fashion: {
        en: "fashion portrait with elegant styling",
        et: "moeportree elegantse stiiliga"
    }
};

const presetTemplates = {
    cinematicPortrait: {
        style: "cinematic",
        promptType: "image",
        en: {
            subject: "woman portrait in dramatic light",
            details: "sharp facial detail, soft shadows, cinematic mood, realistic skin texture"
        },
        et: {
            subject: "naise portree dramaatilises valguses",
            details: "teravad näodetailid, pehmed varjud, kinolik meeleolu, realistlik nahatekstuur"
        }
    },
    cozyWorkspace: {
        style: "cozy",
        promptType: "image",
        en: {
            subject: "cozy workspace with laptop and coffee",
            details: "warm ambient light, minimalist desk, peaceful atmosphere, clean composition"
        },
        et: {
            subject: "hubane töökoht sülearvuti ja kohviga",
            details: "soe taustvalgus, minimalistlik laud, rahulik atmosfäär, puhas kompositsioon"
        }
    },
    youtubeGaming: {
        style: "futuristic",
        promptType: "thumbnail",
        en: {
            subject: "gaming setup with neon lights",
            details: "high contrast, dramatic energy, bold focal point, modern esports vibe"
        },
        et: {
            subject: "neoonvalgusega mänguriseadistus",
            details: "kõrge kontrastsus, dramaatiline energia, tugev fookuspunkt, moodne e-spordi stiil"
        }
    },
    startupLogo: {
        style: "minimalist",
        promptType: "logo",
        en: {
            subject: "modern tech startup brand",
            details: "clean lines, memorable shape, professional branding, simple vector aesthetic"
        },
        et: {
            subject: "moodne tehnoloogia idufirma bränd",
            details: "puhtad jooned, meeldejääv kuju, professionaalne bränding, lihtne vektorgraafiline stiil"
        }
    },
    dreamyBlog: {
        style: "blackwhite",
        promptType: "blog",
        en: {
            subject: "dreamy travel story cover image",
            details: "soft atmosphere, editorial layout, artistic mood, elegant visual balance"
        },
        et: {
            subject: "unistav reisiloo päisepilt",
            details: "pehme atmosfäär, editorial-paigutus, kunstiline meeleolu, elegantne visuaalne tasakaal"
        }
    },
    epicVideo: {
        style: "cinematic",
        promptType: "video",
        en: {
            subject: "hero walking through a ruined city",
            details: "dynamic motion, atmospheric smoke, dramatic scale, immersive storytelling"
        },
        et: {
            subject: "kangelane varemetes linnas kõndimas",
            details: "dünaamiline liikumine, atmosfääriline suits, dramaatiline mõõde, kaasahaarav jutustamine"
        }
    }
};

const randomIdeas = {
    en: [
        "black cat on a rainy street",
        "abandoned library with golden light",
        "woman walking in futuristic city",
        "tiny cabin in snowy forest",
        "retro computer desk at night",
        "peaceful dog by fireplace",
        "mysterious alley with neon reflections",
        "cozy reading corner with plants",
        "dramatic mountain road in fog",
        "astronaut relaxing in a cafe"
    ],
    et: [
        "must kass vihmasel tänaval",
        "mahajäetud raamatukogu kuldse valgusega",
        "naine futuristlikus linnas jalutamas",
        "väike majake lumises metsas",
        "retro arvutilaud öösel",
        "rahulik koer kamina ees",
        "salapärane neoonpeegeldustega tänav",
        "hubane lugemisnurk taimedega",
        "udune mägitee dramaatilise meeleoluga",
        "astronaut kohvikus lõõgastumas"
    ]
};

const randomDetails = {
    en: [
        "soft fog",
        "dramatic shadows",
        "warm ambient light",
        "reflective pavement",
        "high contrast",
        "minimal composition",
        "cinematic mood",
        "ultra realistic textures",
        "dreamy atmosphere",
        "clean background"
    ],
    et: [
        "pehme udu",
        "dramaatilised varjud",
        "soe taustvalgus",
        "peegeldav tänavapind",
        "kõrge kontrastsus",
        "minimalistlik kompositsioon",
        "kinolik meeleolu",
        "ülirealistlikud tekstuurid",
        "unistav atmosfäär",
        "puhas taust"
    ]
};

const improveDetails = {
    image: {
        en: "better lighting, richer detail, improved composition, realistic textures, polished visual style",
        et: "parem valgus, rikkalikum detail, parem kompositsioon, realistlikud tekstuurid, viimistletud visuaalne stiil"
    },
    logo: {
        en: "clean branding, strong visual identity, simple memorable shape, modern professional look",
        et: "puhas bränding, tugev visuaalne identiteet, lihtne meeldejääv kuju, modernne professionaalne välimus"
    },
    blog: {
        en: "editorial style, balanced layout, visually engaging atmosphere, polished header image look",
        et: "editorial-stiil, tasakaalustatud paigutus, visuaalselt köitev atmosfäär, viimistletud päisepildi ilme"
    },
    thumbnail: {
        en: "high contrast, eye-catching composition, strong focal point, click-worthy visual energy",
        et: "kõrge kontrastsus, pilkupüüdev kompositsioon, tugev fookuspunkt, klikke toov visuaalne energia"
    },
    music: {
        en: "strong mood, emotional layering, immersive atmosphere, modern production quality",
        et: "tugev meeleolu, emotsionaalne kihilisus, kaasahaarav atmosfäär, modernne produktsioonikvaliteet"
    },
    video: {
        en: "cinematic framing, dynamic motion, atmospheric storytelling, visually rich scene design",
        et: "kinolik kadreering, dünaamiline liikumine, atmosfääriline jutustamine, visuaalselt rikkalik stseenikujundus"
    },
    text: {
        en: "clear structure, stronger examples, practical takeaways, polished wording",
        et: "selge struktuur, tugevamad näited, praktilised järeldused, viimistletud sõnastus"
    },
    lesson: {
        en: "step-by-step explanation, beginner-friendly examples, short recap, practical exercise",
        et: "samm-sammuline selgitus, algajasõbralikud näited, lühike kokkuvõte, praktiline harjutus"
    },
    business: {
        en: "clear audience, stronger benefits, persuasive call to action, professional tone",
        et: "selge sihtgrupp, tugevamad kasud, veenev üleskutse, professionaalne toon"
    },
    code: {
        en: "clear steps, example code, edge cases, common mistakes to avoid",
        et: "selged sammud, näidiskood, erijuhud, levinud vead mida vältida"
    },
    school: {
        en: "simple language, clear structure, examples, conclusion, source ideas",
        et: "lihtne keel, selge ülesehitus, näited, kokkuvõte, allikate ideed"
    }
};

const promptBuilders = {
    en: {
        image: ({ subject, style, details }) => joinParts([subject, style, details, "ultra detailed, realistic, professional composition, 4k, no text"]),
        logo: ({ subject, style, details }) => joinParts([`Create a clean professional logo based on ${subject}`, style, details, "minimalist branding, centered composition, vector style, plain background, no mockup, no watermark"]),
        blog: ({ subject, style, details }) => joinParts([`Create a blog header image about ${subject}`, style, details, "visually appealing, modern editorial style, high quality, wide composition, no text"]),
        thumbnail: ({ subject, style, details }) => joinParts([`Create a YouTube thumbnail about ${subject}`, style, details, "eye-catching, dramatic composition, high contrast, designed for clicks, no text"]),
        music: ({ subject, style, details }) => joinParts([`Create a music track inspired by ${subject}`, `with a ${style} feeling`, details ? `including ${details}` : "", "emotional depth, immersive atmosphere, modern production"]),
        video: ({ subject, style, details }) => joinParts([`Create a cinematic video scene featuring ${subject}`, style, details, "dynamic camera movement, atmospheric visuals, immersive storytelling, high production quality"]),
        text: ({ subject, style, details }) => sentencePrompt(`Write a text about ${subject} in a ${style} style`, details, "Make it well structured, useful, and easy to read."),
        lesson: ({ subject, style, details }) => sentencePrompt(`Create a beginner-friendly lesson about ${subject} in a ${style} style`, details, "Explain it step by step with examples and a short summary."),
        business: ({ subject, style, details }) => sentencePrompt(`Create a business or marketing text about ${subject} in a ${style} style`, details, "Focus on value, target audience, benefits, and a clear call to action."),
        code: ({ subject, style, details }) => sentencePrompt(`Explain or solve a coding/IT task about ${subject} in a ${style} style`, details, "Provide clear steps, example code if needed, and explain mistakes to avoid."),
        school: ({ subject, style, details }) => sentencePrompt(`Help create a school assignment about ${subject} in a ${style} style`, details, "Use clear structure, simple language, examples, and a conclusion.")
    },
    et: {
        image: ({ subject, style, details }) => joinParts([subject, style, details, "ülidetailne, realistlik, professionaalne kompositsioon, 4k, ilma tekstita"]),
        logo: ({ subject, style, details }) => joinParts([`Loo puhas professionaalne logo teemal ${subject}`, style, details, "minimalistlik bränding, keskne kompositsioon, vektorgraafika stiil, puhas taust, ilma mockupita, ilma vesimärgita"]),
        blog: ({ subject, style, details }) => joinParts([`Loo blogi päisepilt teemal ${subject}`, style, details, "visuaalselt mõjuv, modernne editorial-stiil, kõrge kvaliteet, lai kompositsioon, ilma tekstita"]),
        thumbnail: ({ subject, style, details }) => joinParts([`Loo YouTube'i thumbnail teemal ${subject}`, style, details, "pilkupüüdev, dramaatiline kompositsioon, kõrge kontrastsus, klikke toov, ilma tekstita"]),
        music: ({ subject, style, details }) => joinParts([`Loo muusikapala, mis on inspireeritud teemast ${subject}`, `tunnetusega ${style}`, details ? `sisaldades elemente nagu ${details}` : "", "emotsionaalne sügavus, kaasahaarav atmosfäär, modernne produktsioon"]),
        video: ({ subject, style, details }) => joinParts([`Loo kinolik videostseen, kus on kujutatud ${subject}`, style, details, "dünaamiline kaameraliikumine, atmosfäärilised visuaalid, kaasahaarav jutustamine, kõrge produktsioonikvaliteet"]),
        text: ({ subject, style, details }) => sentencePrompt(`Kirjuta tekst teemal ${subject}, stiilis: ${style}`, details, "Tee tekst hästi struktureeritud, kasulik ja lihtsasti loetav.", "sisaldades"),
        lesson: ({ subject, style, details }) => sentencePrompt(`Loo algajasõbralik õpetus teemal ${subject}, stiilis: ${style}`, details, "Selgita samm-sammult, too näiteid ja lisa lühike kokkuvõte.", "sisaldades"),
        business: ({ subject, style, details }) => sentencePrompt(`Loo äri- või turundustekst teemal ${subject}, stiilis: ${style}`, details, "Keskendu väärtusele, sihtgrupile, kasudele ja selgele üleskutsele.", "sisaldades"),
        code: ({ subject, style, details }) => sentencePrompt(`Selgita või lahenda koodi/IT ülesanne teemal ${subject}, stiilis: ${style}`, details, "Anna selged sammud, vajadusel näidiskood ja selgita levinud vigu.", "sisaldades"),
        school: ({ subject, style, details }) => sentencePrompt(`Aita koostada kooliülesanne teemal ${subject}, stiilis: ${style}`, details, "Kasuta selget ülesehitust, lihtsat keelt, näiteid ja kokkuvõtet.", "sisaldades")
    }
};

function readStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function getElement(id) {
    return document.getElementById(id);
}

function getLanguage() {
    return getElement("language")?.value || "en";
}

function getFormState() {
    const language = getLanguage();
    const styleKey = getElement("style").value;
    const subjectKey = getElement("subject").value;
    const customSubject = getElement("customSubject").value.trim();
    const selectedSubject = subjectTexts[subjectKey]?.[language] || "";

    return {
        language,
        styleKey,
        promptType: getElement("promptType").value,
        subject: customSubject || selectedSubject || getDefaultSubject(language),
        details: getElement("details").value.trim(),
        style: styleTexts[styleKey]?.[language] || styleTexts.clear[language]
    };
}

function getDefaultSubject(language) {
    return language === "et" ? "huvitav visuaalne stseen" : "interesting visual scene";
}

function joinParts(parts) {
    return parts.filter(Boolean).join(", ");
}

function sentencePrompt(base, details, closingSentence, detailsIntro = "including") {
    const detailsPart = details ? `, ${detailsIntro} ${details}` : "";
    return `${base}${detailsPart}. ${closingSentence}`;
}

function buildPrompt(state) {
    const builder = promptBuilders[state.language]?.[state.promptType] || promptBuilders.en.image;
    return builder({
        subject: state.subject,
        style: state.style,
        details: state.details
    });
}

function generatePrompt(isLivePreview = false, options = {}) {
    const state = getFormState();
    const previousPrompt = getCurrentPrompt();
    const prompt = buildPrompt(state);

    getElement("output").innerText = prompt;
    generateSuggestions(state.subject, state.language);
    updatePromptScore(prompt, state.language);

    if (options.updateComparison !== false && previousPrompt !== prompt) {
        updateComparison(previousPrompt || "-", prompt);
    }

    if (!isLivePreview) {
        saveToHistory(prompt);
        setStatus(state.language === "et" ? "Prompt genereeritud." : "Prompt generated.", "success");
    }

    return prompt;
}

function buildEnglishPrompt(promptType, finalSubject, styleText, details) {
    return promptBuilders.en[promptType]({
        subject: finalSubject,
        style: styleText,
        details
    });
}

function buildEstonianPrompt(promptType, finalSubject, styleText, details) {
    return promptBuilders.et[promptType]({
        subject: finalSubject,
        style: styleText,
        details
    });
}

function updatePromptScore(prompt, language) {
    const lowerPrompt = prompt.toLowerCase();
    const commaCount = (prompt.match(/,/g) || []).length;
    const strongWords = language === "et"
        ? ["kinolik", "realistlik", "professionaalne", "detail", "atmosfäär", "kompositsioon", "kõrge kontrastsus", "kaasahaarav", "dünaamiline"]
        : ["cinematic", "realistic", "professional", "detailed", "atmosphere", "composition", "high contrast", "immersive", "dynamic"];

    let score = 0;

    if (prompt.length > 40) score += 20;
    if (prompt.length > 80) score += 15;
    if (prompt.length > 120) score += 10;

    score += Math.min(commaCount * 5, 20);

    strongWords.forEach((word) => {
        if (lowerPrompt.includes(word)) score += 5;
    });

    score = Math.min(score, 100);

    const scoreText = getScoreText(score, language);
    const scoreFill = getElement("scoreFill");

    scoreFill.style.width = `${score}%`;
    scoreFill.style.background = scoreText.color;

    getElement("scoreLabel").innerText = language === "et"
        ? `Prompti skoor: ${score}/100 (${scoreText.label})`
        : `Prompt score: ${score}/100 (${scoreText.label})`;
}

function getScoreText(score, language) {
    if (score < 40) {
        return { label: language === "et" ? "Nõrk" : "Weak", color: "#d84a4a" };
    }

    if (score < 70) {
        return { label: language === "et" ? "Keskmine" : "Okay", color: "#d98a18" };
    }

    return { label: language === "et" ? "Tugev" : "Strong", color: "#27b277" };
}

function generateRandomIdea() {
    const language = getLanguage();
    const styleKeys = Object.keys(styleTexts);

    getElement("style").value = getRandomItem(styleKeys);
    getElement("customSubject").value = getRandomItem(randomIdeas[language]);
    getElement("details").value = getRandomItem(randomDetails[language]);
    getElement("presetTemplate").value = "";

    generatePrompt();
}

function getRandomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function applyTemplate() {
    const templateKey = getElement("presetTemplate").value;
    const language = getLanguage();
    const template = presetTemplates[templateKey];

    if (!template) return;

    getElement("style").value = template.style;
    getElement("promptType").value = template.promptType;
    getElement("customSubject").value = template[language].subject;
    getElement("details").value = template[language].details;

    generatePrompt();
    setStatus(language === "et" ? "Valmismall rakendatud." : "Template applied.", "success");
}

function improvePrompt() {
    const state = getFormState();
    const detailsInput = getElement("details");
    const beforePrompt = getCurrentPrompt() || buildPrompt(state);
    const smartDetails = improveDetails[state.promptType]?.[state.language] || improveDetails.text[state.language];

    detailsInput.value = state.details ? `${state.details}, ${smartDetails}` : smartDetails;

    const afterPrompt = generatePrompt(false, { updateComparison: false });
    updateComparison(beforePrompt, afterPrompt);

    setStatus(state.language === "et" ? "Prompti kirjeldust parandati." : "Prompt details improved.", "success");
}

function generateSuggestions(baseSubject, language) {
    const suggestionsList = getElement("suggestionsList");
    const promptType = getElement("promptType").value;

    if (!suggestionsList) return;

    const suggestions = getSuggestions(baseSubject, language, promptType);
    suggestionsList.innerHTML = "";

    suggestions.forEach((suggestion) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "suggestion-item";
        item.innerText = suggestion;

        item.addEventListener("click", () => {
            getElement("customSubject").value = suggestion;
            getElement("details").value = "";
            getElement("presetTemplate").value = "";

            generatePrompt();
            setStatus(language === "et" ? "Soovitus valitud." : "Suggestion selected.", "success");
        });

        suggestionsList.appendChild(item);
    });
}

function getSuggestions(baseSubject, language, promptType) {
    const general = {
        et: [
            `${baseSubject}, kinolik valgus, pehmed varjud, realistlikud detailid`,
            `${baseSubject}, kõrge kontrastsus, tugev fookuspunkt, professionaalne kompositsioon`,
            `${baseSubject}, hubane atmosfäär, soe valgus, viimistletud visuaalne stiil`
        ],
        en: [
            `${baseSubject}, cinematic lighting, soft shadows, realistic details`,
            `${baseSubject}, high contrast, strong focal point, professional composition`,
            `${baseSubject}, cozy atmosphere, warm light, polished visual style`
        ]
    };

    const byType = {
        logo: {
            et: [
                `${baseSubject}, minimalistlik logo, puhtad jooned, tugev brändiidentiteet`,
                `${baseSubject}, modernne vektorgraafika, lihtne kuju, professionaalne bränding`,
                `${baseSubject}, elegantne logo, meeldejääv sümbol, puhas taust`
            ],
            en: [
                `${baseSubject}, minimalist logo, clean lines, strong brand identity`,
                `${baseSubject}, modern vector design, simple shape, professional branding`,
                `${baseSubject}, elegant logo, memorable symbol, plain background`
            ]
        },
        music: {
            et: [
                `${baseSubject}, emotsionaalne meloodia, modernne produktsioon, kaasahaarav atmosfäär`,
                `${baseSubject}, energiline rütm, sügav bass, meeldejääv refrään`,
                `${baseSubject}, unistav meeleolu, pehmed süntesaatorid, filmilik kõlapilt`
            ],
            en: [
                `${baseSubject}, emotional melody, modern production, immersive atmosphere`,
                `${baseSubject}, energetic rhythm, deep bass, memorable hook`,
                `${baseSubject}, dreamy mood, soft synths, cinematic soundscape`
            ]
        }
    };

    return byType[promptType]?.[language] || general[language];
}

function copyPrompt() {
    const text = getCurrentPrompt();

    if (!text) {
        setStatus(getLanguage() === "et" ? "Kõigepealt genereeri prompt." : "Generate a prompt first.", "info");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => setStatus(getLanguage() === "et" ? "Prompt kopeeritud." : "Prompt copied.", "success"))
        .catch(() => setStatus(getLanguage() === "et" ? "Kopeerimine ebaõnnestus." : "Copy failed.", "error"));
}

function getCurrentPrompt() {
    const text = getElement("output")?.innerText.trim() || "";
    return text === PLACEHOLDER_TEXT ? "" : text;
}

function setStatus(message, type = "info") {
    const statusElement = getElement("status");

    if (statusElement) {
        statusElement.innerText = message;
    }

    showToast(message, type);
}

function saveToHistory(prompt) {
    if (!prompt || promptHistory[0] === prompt) return;

    promptHistory = [prompt, ...promptHistory.filter((item) => item !== prompt)].slice(0, HISTORY_LIMIT);
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(promptHistory));
    renderHistory();
}

function renderHistory() {
    const historyList = getElement("historyList");
    const language = getLanguage();

    historyList.innerHTML = "";

    promptHistory.forEach((item) => {
        const li = document.createElement("li");
        const promptText = document.createElement("div");

        promptText.className = "prompt-text";
        promptText.tabIndex = 0;
        promptText.innerText = item;
        promptText.addEventListener("click", () => copyStoredPrompt(item, language, "history"));
        promptText.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") copyStoredPrompt(item, language, "history");
        });

        li.appendChild(promptText);
        historyList.appendChild(li);
    });

    filterPrompts();
}

function clearHistory() {
    const language = getLanguage();

    promptHistory = [];
    localStorage.removeItem(STORAGE_KEYS.history);
    renderHistory();

    setStatus(language === "et" ? "Ajalugu kustutatud." : "History cleared.", "success");
}

function saveFavorite() {
    const currentPrompt = getCurrentPrompt();
    const language = getLanguage();

    if (!currentPrompt) {
        setStatus(language === "et" ? "Kõigepealt genereeri prompt." : "Generate a prompt first.", "info");
        return;
    }

    if (favoritePrompts.includes(currentPrompt)) {
        setStatus(language === "et" ? "See prompt on juba lemmikutes." : "This prompt is already in favorites.", "info");
        return;
    }

    favoritePrompts.unshift(currentPrompt);
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoritePrompts));
    renderFavorites();

    setStatus(language === "et" ? "Prompt salvestati lemmikutesse." : "Prompt saved to favorites.", "success");
}

function renderFavorites() {
    const favoritesList = getElement("favoritesList");
    const language = getLanguage();

    favoritesList.innerHTML = "";

    favoritePrompts.forEach((item, index) => {
        const li = document.createElement("li");
        const promptText = document.createElement("div");
        const removeBtn = document.createElement("button");

        promptText.className = "prompt-text";
        promptText.tabIndex = 0;
        promptText.innerText = item;
        promptText.addEventListener("click", () => copyStoredPrompt(item, language, "favorite"));
        promptText.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") copyStoredPrompt(item, language, "favorite");
        });

        removeBtn.className = "remove-btn";
        removeBtn.type = "button";
        removeBtn.innerText = language === "et" ? "Eemalda" : "Remove";
        removeBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            removeFavorite(index);
        });

        li.appendChild(promptText);
        li.appendChild(removeBtn);
        favoritesList.appendChild(li);
    });

    filterPrompts();
}

function copyStoredPrompt(item, language, source) {
    const successText = {
        history: language === "et" ? "Ajaloo prompt kopeeritud." : "History prompt copied.",
        favorite: language === "et" ? "Lemmik prompt kopeeritud." : "Favorite prompt copied."
    };

    navigator.clipboard.writeText(item)
        .then(() => setStatus(successText[source], "success"))
        .catch(() => setStatus(language === "et" ? "Kopeerimine ebaõnnestus." : "Copy failed.", "error"));
}

function removeFavorite(index) {
    const language = getLanguage();

    favoritePrompts.splice(index, 1);
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoritePrompts));
    renderFavorites();

    setStatus(language === "et" ? "Lemmik eemaldatud." : "Favorite removed.", "success");
}

function exportFavorites() {
    const language = getLanguage();

    if (favoritePrompts.length === 0) {
        setStatus(language === "et" ? "Lemmikuid ei ole, mida eksportida." : "No favorites to export.", "info");
        return;
    }

    const content = favoritePrompts.join("\n\n----------------------\n\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = language === "et" ? "lemmik-promptid.txt" : "favorite-prompts.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setStatus(language === "et" ? "Lemmikud eksporditi TXT faili." : "Favorites exported to TXT file.", "success");
}

function showTab(tabName) {
    const isHistory = tabName === "history";
    const tabButtons = document.querySelectorAll(".tab-btn");

    getElement("historyTab").classList.toggle("active", isHistory);
    getElement("favoritesTab").classList.toggle("active", !isHistory);

    tabButtons.forEach((button, index) => {
        const active = isHistory ? index === 0 : index === 1;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
    });
}

function filterPrompts() {
    const searchValue = (getElement("searchInput")?.value || "").toLowerCase();
    const items = document.querySelectorAll("#historyList li, #favoritesList li");

    items.forEach((item) => {
        item.style.display = item.innerText.toLowerCase().includes(searchValue) ? "" : "none";
    });
}

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const language = getLanguage();
    const currentTheme = document.body.classList.contains("light-mode") ? "light" : "dark";

    localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
    updateThemeButtonText();

    setStatus(
        language === "et"
            ? `Teema vahetatud: ${currentTheme === "light" ? "hele" : "tume"}`
            : `Theme changed: ${currentTheme}`,
        "success"
    );
}

function applySavedTheme() {
    if (localStorage.getItem(STORAGE_KEYS.theme) === "light") {
        document.body.classList.add("light-mode");
    }

    updateThemeButtonText();
}

function updateThemeButtonText() {
    const button = getElement("themeToggleBtn");
    const language = getLanguage();
    const isLightMode = document.body.classList.contains("light-mode");

    if (!button) return;

    button.innerText = language === "et"
        ? (isLightMode ? "Lülita tume režiim" : "Lülita hele režiim")
        : (isLightMode ? "Switch to dark mode" : "Switch to light mode");
}

function showToast(message, type = "info") {
    const toast = getElement("toast");

    if (!toast) return;

    toast.className = type;
    toast.innerText = message;
    window.clearTimeout(toast.hideTimeout);

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    toast.hideTimeout = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

function updateComparison(beforeText, afterText) {
    getElement("beforeOutput").innerText = beforeText || "-";
    getElement("afterOutput").innerText = afterText || "-";
}

function setupLivePreview() {
    ["style", "subject", "customSubject", "details", "promptType", "language"].forEach((id) => {
        const element = getElement(id);
        if (!element) return;

        element.addEventListener("input", () => generatePrompt(true));
        element.addEventListener("change", () => {
            if (id === "language") {
                renderHistory();
                renderFavorites();
                updateThemeButtonText();
            }

            generatePrompt(true);
        });
    });
}

function openTool(url) {
    window.open(url, "_blank", "noopener,noreferrer");
}

applySavedTheme();
renderHistory();
renderFavorites();
setupLivePreview();
