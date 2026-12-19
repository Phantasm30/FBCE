// ==UserScript==
// @name         FBCE Nabi ver 2.5 (LCE)
// @namespace    https://www.bondageprojects.com/
// @version      2.5.2
// @description  Nabi expression and activity definitions for Liko Club Extensions
// @author       Sidious / LCE port
// @match        https://bondageprojects.elementfx.com/*
// @match        https://www.bondageprojects.elementfx.com/*
// @match        https://bondage-europe.com/*
// @match        https://www.bondage-europe.com/*
// @match        http://localhost:*/*
// @grant        none
// @run-at       document-end
// @inject-into  page
// ==/UserScript==

/* eslint-disable camelcase */

(async function () {
    "use strict";

    const w = window;
    const INSTALL_FLAG = "__FBCE_NABI_LCE_V252_INSTALLED__";

    if (w[INSTALL_FLAG]) {
        console.info("[FBCE Nabi LCE] 이미 적용되어 있어 중복 실행을 건너뜁니다.");
        return;
    }

    if (typeof w.ChatRoomCharacter === "undefined") {
        console.warn("[FBCE Nabi LCE] Bondage Club을 찾지 못했습니다. 초기화를 건너뜁니다.");
        return;
    }

    // 원본의 각성도 단계 데이터는 의도적으로 빈 객체다. LCE 기본 단계를 유지하지 않는다.
    const NabiArousalExpressionStages = {};

    // 아래 이벤트 데이터는 사용자가 제공한 FBCE Nabi ver 2.5 원본을 그대로 옮겼다.
    const NabiEventExpressions = {
        PostOrgasm: {
            Type: "PostOrgasm",
            Duration: 18500,
            Expression: {
                Blush: [
                    { Expression: "Extreme", Duration: 5000 },
                    { ExpressionModifier: -1, Duration: 13500 }
                ],
                Eyes: [
                    { Expression: "Closed", Duration: 8500 },
                    { Expression: "Heart", Duration: 10000 },
                ],
                Eyes2: [
                    { Expression: "Closed", Duration: 7500 },
                    { Expression: "Heart", Duration: 11000 },
                ],
                Mouth: [
                    { Expression: "Ahegao", Duration: 4000 },
                    { Expression: "Moan", Duration: 4000 },
                    { Expression: "HalfOpen", Duration: 3000 },
                    { Expression: "LipBite", Duration: 7000, },
                ],
                Fluids: [
                    { Expression: "DroolMessy", Duration: 5000 },
                    { Expression: "DroolSides", Duration: 3000 },
                    { Expression: "DroolLow", Duration: 8500, },
                ],
                Eyebrows: [
                    { Expression: "Soft", Duration: 18500 },
                ],
            },
        },
        Pout: {
            Type: "Pout",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Pout", Duration: -1 }],
                Eyes: [{ Expression: "Dazed", Duration: -1 }],
                Eyes2: [{ Expression: "Dazed", Duration: -1 }],
                Eyebrows: [{ Expression: "Harsh", Duration: -1 }],
            },
        },
        ResetBrows: {
            Type: "ResetBrows",
            Duration: -1,
            Expression: {
                Eyebrows: [{ Expression: null, Duration: -1 }],
            },
        },
        RaiseBrows: {
            Type: "RaiseBrows",
            Duration: -1,
            Expression: {
                Eyebrows: [{ Expression: "Raised", Duration: -1 }],
            },
        },
        Confused: {
            Type: "Confused",
            Duration: -1,
            Expression: {
                Eyebrows: [{ Expression: "OneRaised", Duration: -1 }],
            },
        },
        Smirk: {
            Type: "Smirk",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Smirk", Duration: -1 }],
            },
        },
        Wink: {
            Type: "Wink",
            Duration: 1500,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: 1500 }],
            },
        },
        Laugh: {
            Type: "Laugh",
            Duration: 8000,
            Expression: {
                Mouth: [
                    { Expression: "Laughing", Duration: 1000 },
                    { Expression: "Grin", Duration: 200 },
                    { Expression: "Laughing", Duration: 1000 },
                    { Expression: "Happy", Duration: 200 },
                    { Expression: "Laughing", Duration: 800 },
                    { Expression: "Grin", Duration: 400 },
                    { Expression: "Laughing", Duration: 800 },
                    { Expression: "Happy", Duration: 400 },
                    { Expression: "Laughing", Duration: 600 },
                    { Expression: "Grin", Duration: 600 },
                    { Expression: "Laughing", Duration: 600 },
                    { Expression: "Happy", Duration: 600 },
                    { Expression: "Laughing", Duration: 200 },
                    { Expression: "Grin", Duration: 200 },
                    { Expression: "Laughing", Duration: 200 },
                    { Expression: "Happy", Duration: 200 },
                ],
            },
        },
        Giggle: {
            Type: "Giggle",
            Duration: 4000,
            Expression: {
                Mouth: [
                    { Expression: "Laughing", Duration: 800 },
                    { Expression: "Grin", Duration: 200 },
                    { Expression: "Laughing", Duration: 700 },
                    { Expression: "Happy", Duration: 200 },
                    { Expression: "Laughing", Duration: 600 },
                    { Expression: "Grin", Duration: 200 },
                    { Expression: "Laughing", Duration: 500 },
                    { Expression: "Grin", Duration: 200 },
                    { Expression: "Laughing", Duration: 400 },
                    { Expression: "Happy", Duration: 200 },
                ],
            },
        },
        Chuckle: {
            Type: "Chuckle",
            Duration: 4000,
            Expression: {
                Mouth: [{ Expression: "Grin", Duration: 4000 }],
            },
        },
        Cuddle: {
            Type: "Cuddle",
            Duration: 1,
            Expression: {
            },
        },
        Smile: {
            Type: "Smile",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Grin", Duration: -1 }],
            },
        },
        Blink: {
            Type: "Blink",
            Duration: 200,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: 200 }],
                Eyes2: [{ Expression: "Closed", Duration: 200 }],
            },
        },
        Grin: {
            Type: "Grin",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Horny", Duration: -1 }],
                Eyes2: [{ Expression: "Horny", Duration: -1 }],
                Mouth: [{ Expression: "Grin", Duration: -1 }],
            },
        },
        Hug: {
            Type: "Hug",
            Duration: 10000,
            Priority: 150,
            Expression: {
                Eyes: [{ Expression: "Daydream", Duration: 5000 }],
                Eyes2: [{ Expression: "Daydream", Duration: 5000 }],
            },
        },
        Blush: {
            Type: "Blush",
            Duration: 10000,
            Expression: {
                Blush: [{ ExpressionModifier: 1, Duration: 10000 }],
            },
        },
        BlushAndCloseEye: {
            Type: "Blush",
            Duration: -1,
            Expression: {
                Blush: [{ ExpressionModifier: 1, Duration: -1 }],
                Eyes: [{ Expression: "Closed", Duration: -1 }],
                Eyes2: [{ Expression: "Closed", Duration: -1 }]
            },
        },
        Choke: {
            Type: "Choke",
            Duration: 4000,
            Priority: 150,
            Expression: {
                Blush: [{ ExpressionModifier: 3, Duration: 4000 }],
                Eyes: [
                    { Expression: "VeryLewd", Duration: 3000 },
                    { Expression: "Sad", Duration: 1000 },
                ],
                Eyes2: [
                    { Expression: "VeryLewd", Duration: 3000 },
                    { Expression: "Sad", Duration: 1000 },
                ],
                Eyebrows: [{ Expression: "Harsh", Duration: 4000 }],
            },
        },
        Stimulated: {
            Type: "Stimulated",
            Duration: 5000,
            Priority: 400,
            Expression: {
                Blush: [{ ExpressionModifier: 2, Duration: 5000 }],
                Eyes: [
                    { Expression: "VeryLewd", Duration: 4000 },
                    { Expression: "Sad", Duration: 1000 },
                ],
                Eyes2: [
                    { Expression: "VeryLewd", Duration: 4000 },
                    { Expression: "Sad", Duration: 1000 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: 5000 }],
            },
        },
        StimulatedLong: {
            Type: "StimulatedLong",
            Duration: -1,
            Expression: {
                Blush: [{ ExpressionModifier: 1, Duration: -1 }],
                Eyes: [
                    { Expression: "LewdHeart", Duration: 2800 },
                    { Expression: "Closed", Duration: 200 },
                    { Expression: "Heart", Duration: 7000 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyes2: [
                    { Expression: "LewdHeart", Duration: 500 },
                    { Expression: "Closed", Duration: 9500 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Mouth: [
                    { Expression: "LipBite", Duration: 5000 },
                    { Expression: "Frown", Duration: -1 },
                ],
                Fluids: [{ Expression: "DroolLow", Duration: -1 }],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
            },
        },
        Shock: {
            Type: "Shock",
            Duration: 15000,
            Priority: 1000,
            Expression: {
                Blush: [{ ExpressionModifier: 5, Duration: 15000 }],
                Eyes: [
                    { Expression: "Dizzy", Duration: 1000 },
                    { Expression: "Scared", Duration: 8000 },
                    { Expression: "Surprised", Duration: 7000 },
                ],
                Eyes2: [
                    { Expression: "Dizzy", Duration: 1000 },
                    { Expression: "Scared", Duration: 8000 },
                    { Expression: "Surprised", Duration: 7000 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: 15000 }],
                Mouth: [{ Expression: "Pained", Duration: 15000 }],
            },
        },
        Hit: {
            Type: "Hit",
            Duration: 7000,
            Priority: 500,
            Expression: {
                Blush: [{ Expression: "VeryHigh", Duration: 7000 }],
                Eyes: [
                    { Expression: "Daydream", Duration: 1000 },
                    { Expression: "Closed", Duration: 3000 },
                    { Expression: "Daydream", Duration: 3000 },
                ],
                Eyes2: [
                    { Expression: "Daydream", Duration: 1000 },
                    { Expression: "Closed", Duration: 3000 },
                    { Expression: "Daydream", Duration: 3000 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: 7000 }],
            },
        },
        Spank: {
            Type: "Spank",
            Duration: 3000,
            Priority: 300,
            Expression: {
                Eyes: [{ Expression: "LewdHeart", Duration: 3000 }],
                Eyes2: [{ Expression: "LewdHeart", Duration: 3000 }],
                Eyebrows: [{ Expression: "Soft", Duration: 3000 }],
            },
        },
        Kiss: {
            Type: "Kiss",
            Duration: 2000,
            Priority: 200,
            Expression: {
                Mouth: [{ Expression: "HalfOpen", Duration: 2000 }],
            },
        },
        KissOnLips: {
            Type: "KissOnLips",
            Duration: 2000,
            Priority: 200,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: 2000 }],
                Eyes2: [{ Expression: "Closed", Duration: 2000 }],
                Mouth: [{ Expression: "HalfOpen", Duration: 2000 }],
                Blush: [
                    { Skip: true, Duration: 1000 },
                    { ExpressionModifier: 1, Duration: 1000 },
                ],
            },
        },
        LongKiss: {
            Type: "LongKiss",
            Duration: 4000,
            Priority: 200,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: 4000 }],
                Eyes2: [{ Expression: "Closed", Duration: 4000 }],
                Mouth: [{ Expression: "Open", Duration: 4000 }],
                Blush: [
                    { Skip: true, Duration: 1000 },
                    { ExpressionModifier: 1, Duration: 1000 },
                    { ExpressionModifier: 1, Duration: 2000 },
                ],
            },
        },
        Disoriented: {
            Type: "Disoriented",
            Duration: 8000,
            Priority: 250,
            Expression: {
                Eyes: [{ Expression: "Dizzy", Duration: 8000 }],
                Eyes2: [{ Expression: "Dizzy", Duration: 8000 }],
                Eyebrows: [{ Expression: "Raised", Duration: 8000 }],
                Blush: [{ ExpressionModifier: 1, Duration: 8000 }],
            },
        },
        Angry: {
            Type: "Angry",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Angry", Duration: -1 }],
                Eyes: [{ Expression: "Angry", Duration: -1 }],
                Eyes2: [{ Expression: "Angry", Duration: -1 }],
                Eyebrows: [{ Expression: "Angry", Duration: -1 }],
            },
        },
        Sad: {
            Type: "Sad",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Frown", Duration: -1 }],
                Eyes: [{ Expression: "Shy", Duration: -1 }],
                Eyes2: [{ Expression: "Shy", Duration: -1 }],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
            },
        },
        Worried: {
            Type: "Worried",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Surprised", Duration: -1 }],
                Eyes2: [{ Expression: "Surprised", Duration: -1 }],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
            },
        },
        Distressed: {
            Type: "Distressed",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Scared", Duration: -1 }],
                Eyes2: [{ Expression: "Scared", Duration: -1 }],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
                Mouth: [{ Expression: "Angry", Duration: -1 }],
            },
        },
        Reset: {
            Type: "Reset",
        },
        Cry: {
            Type: "Cry",
            Duration: -1,
            Expression: {
                Drool: [{ Expression: "TearsMedium", Duration: -1 }],
            },
        },
        DroolReset: {
            Type: "DroolReset",
            Duration: -1,
            Expression: {
                Fluids: [{ Expression: null, Duration: -1 }],
            },
        },
        DroolSides: {
            Type: "DroolSides",
            Duration: -1,
            Expression: {
                Fluids: [{ Expression: "DroolSides", Duration: -1 }],
            },
        },
        BareTeeth: {
            Type: "BareTeeth",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Angry", Duration: -1 }],
            },
        },
        Happy: {
            Type: "Happy",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Happy", Duration: -1 }],
            },
        },
        Frown: {
            Type: "Frown",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Frown", Duration: -1 }],
            },
        },
        Glare: {
            Type: "Glare",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Angry", Duration: -1 }],
                Eyes2: [{ Expression: "Angry", Duration: -1 }],
                Eyebrows: [{ Expression: "Harsh", Duration: -1 }],
            },
        },
        NarrowEyes: {
            Type: "NarrowEyes",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Horny", Duration: -1 }],
                Eyes2: [{ Expression: "Horny", Duration: -1 }],
            },
        },
        OpenEyes: {
            Type: "OpenEyes",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: null, Duration: -1 }],
                Eyes2: [{ Expression: null, Duration: -1 }],
            },
        },
        CloseEyes: {
            Type: "CloseEyes",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: -1 }],
                Eyes2: [{ Expression: "Closed", Duration: -1 }],
            },
        },
        CloseMouth: {
            Type: "CloseMouth",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: null, Duration: -1 }],
            },
        },
        OpenMouth: {
            Type: "OpenMouth",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Moan", Duration: -1 }],
            },
        },
        LipBite: {
            Type: "LipBite",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "LipBite", Duration: -1 }],
            },
        },
        Lick: {
            Type: "Lick",
            Duration: 4000,
            Priority: 200,
            Expression: {
                Mouth: [{ Expression: "Ahegao", Duration: 2000 }],
                Blush: [{ ExpressionModifier: 1, Duration: 4000 }],
            },
        },
        GagInflate: {
            Type: "GagInflate",
            Duration: 4000,
            Priority: 400,
            Expression: {
                Eyes: [{ Expression: "Lewd", Duration: 4000 }],
                Eyes2: [{ Expression: "Lewd", Duration: 4000 }],
                Blush: [{ ExpressionModifier: 1, Duration: -1 }],
            },
        },
        Iced: {
            Type: "Iced",
            Duration: 4000,
            Priority: 500,
            Expression: {
                Eyes: [
                    { Expression: "Surprised", Duration: 3000 },
                    { Expression: null, Duration: 1000 },
                ],
                Eyes2: [
                    { Expression: "Surprised", Duration: 3000 },
                    { Expression: null, Duration: 1000 },
                ],
                Mouth: [{ Expression: "Angry", Duration: 4000 }],
            },
        },
        AllFours: {
            Type: "AllFours",
            Duration: -1,
            Poses: [{ Pose: ["AllFours"], Duration: -1 }],
        },
        SpreadKnees: {
            Type: "SpreadKnees",
            Duration: -1,
            Poses: [{ Pose: ["KneelingSpread"], Duration: -1 }],
        },
        Hogtied: {
            Type: "Hogtied",
            Duration: -1,
            Poses: [{ Pose: ["Hogtied"], Duration: -1 }],
        },
        Handstand: {
            Type: "Handstand",
            Duration: -1,
            Poses: [{ Pose: ["Suspension", "OverTheHead"], Duration: -1 }],
        },
        Stretch: {
            Type: "Stretch",
            Priority: 100,
            Duration: 6000,
            Poses: [
                { Pose: ["OverTheHead"], Duration: 1000 },
                { Pose: ["Yoked"], Duration: 1000 },
                { Pose: ["BaseUpper"], Duration: 1000 },
                { Pose: ["Spread"], Duration: 1000 },
                { Pose: ["LegsClosed"], Duration: 1000 },
                { Pose: ["BaseLower"], Duration: 1000 },
            ],
        },
        SpreadLegs: {
            Type: "SpreadLegs",
            Duration: -1,
            Poses: [{ Pose: ["Spread"], Duration: -1 }],
        },
        JumpingJacks: {
            Type: "JumpingJacks",
            Priority: 100,
            Duration: 8000,
            Poses: [
                { Pose: ["OverTheHead", "Spread"], Duration: 1000 },
                { Pose: ["BaseUpper", "LegsClosed"], Duration: 1000 },
                { Pose: ["OverTheHead", "Spread"], Duration: 1000 },
                { Pose: ["BaseUpper", "LegsClosed"], Duration: 1000 },
                { Pose: ["OverTheHead", "Spread"], Duration: 1000 },
                { Pose: ["BaseUpper", "LegsClosed"], Duration: 1000 },
                { Pose: ["OverTheHead", "Spread"], Duration: 1000 },
                { Pose: ["BaseUpper", "LegsClosed"], Duration: 1000 },
            ],
        },
        Boop: {
            Type: "Boop",
            Duration: 8000,
            Expression: {
                Mouth: [{ Expression: "Pout", Duration: 6000 }],
                Eyes: [{ Expression: "Daydream", Duration: 4000 }],
                Eyes2: [{ Expression: "Daydream", Duration: 4000 }],
                Eyebrows: [{ Expression: "Soft", Duration: 8000 }],
            },
        },
        NibbleEar: {
            Type: "NibbleEar",
            Duration: 9000,
            Expression: {
                Mouth: [{ Expression: "Frown", Duration: 9000 }],
                Eyes: [{ Expression: "Daydream", Duration: 3000 }],
                Eyes2: [{ Expression: "Daydream", Duration: 4500 }],
                Eyebrows: [{ Expression: "Soft", Duration: 9000 }],
                Blush: [{ ExpressionModifier: 1, Duration: 6000 }],
            },
        },
        ButtTouch: {
            Type: "ButtTouch",
            Duration: 9000,
            Expression: {
                Mouth: [{ Expression: "Frown", Duration: 9000 }],
                Eyes: [
                    { Expression: "Daydream", Duration: 2500 },
                    { Expression: "Surprised", Duration: 3500 },
                ],
                Eyes2: [
                    { Expression: "Daydream", Duration: 2500 },
                    { Expression: "Surprised", Duration: 3500 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: 9000 }],
                Blush: [{ ExpressionModifier: 1, Duration: 7500 }],
            },
        },
        GentleTouch: {
            Type: "GentleTouch",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "Frown", Duration: -1 }],
                Mouth: [{ Expression: "LipBite", Duration: 12000 }],
                Eyes: [
                    { Expression: "Closed", Duration: 2000 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyes2: [
                    { Expression: "Closed", Duration: 2750 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
                Blush: [{ Expression: "VeryHigh", Duration: -1 }],
            },
        },
        Intensedistress: {
            Type: "Intensedistress",
            Duration: -1,
            Expression: {
                Mouth: [
                    { Expression: "Pained", Duration: 1250 },
                    { Expression: "HalfOpen", Duration: 1000 },
                    { Expression: "LipBite", Duration: -1 },
                ],
                Eyes2: [
                    { Expression: "Daydream", Duration: 2750 },
                    { Expression: "Surprised", Duration: -1 },
                ],
                Eyes: [
                    { Expression: "Scared", Duration: 1000 },
                    { Expression: "Daydream", Duration: 1500 },
                    { Expression: "Surprised", Duration: -1 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
                Blush: [{ Expression: "VeryHigh", Duration: -1 }],
            },
        },
        IntenseStimuli: {
            Type: "IntenseStimuli",
            Duration: -1,
            Expression: {
                Mouth: [
                    { Expression: "Pained", Duration: 750 },
                    { Expression: "LipBite", Duration: 9250 },
                    { Expression: "Frown", Duration: -1 }
                ],
                Eyes2: [
                    { Expression: "Closed", Duration: 6000 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyes: [
                    { Expression: "LewdHeart", Duration: 4000 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
                Blush: [{ Expression: "VeryHigh", Duration: -1 }],
            },
        },
        LickEar: {
            Type: "LickEar",
            Duration: -1,
            Expression: {
                Mouth: [{ Expression: "LipBite", Duration: 9000 }],
                Eyes: [
                    { Expression: "Closed", Duration: 2500 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyes2: [
                    { Expression: "Closed", Duration: 3500 },
                    { Expression: "Heart", Duration: -1 },
                ],
                Eyebrows: [{ Expression: "Soft", Duration: -1 }],
                Blush: [{ Expression: "VeryHigh", Duration: -1 }],
            },
        },
        HairBrush: {
            Type: "HairBrush",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Closed", Duration: 2500 }],
                Eyes2: [{ Expression: "Closed", Duration: 3000 }],
            },
        },
        HeadPet: {
            Type: "HeadPet",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Daydream", Duration: 2500 }],
                Eyes2: [{ Expression: "Daydream", Duration: 3000 }],
            },
        },
        Nuzzle: {
            Type: "Nuzzle",
            Duration: -1,
            Expression: {
                Eyes: [{ Expression: "Daydream", Duration: 2500 }],
                Eyes2: [{ Expression: "Daydream", Duration: 2750 }],
            },
        },
    };

    // 아래 트리거 정규식도 사용자가 제공한 원본 그대로다.
    const NabiActivityTriggers = [
        { Event: "Blush", Type: "Activity", Matchers: [{ Tester: /^ChatOther-ItemMouth-PoliteKiss$/u }] },
        { Event: "Stretch", Type: "Emote", Matchers: [{ Tester: /^stretches($| her)/u }] },
        { Event: "JumpingJacks", Type: "Emote", Matchers: [{ Tester: /^does jumping[ -]?jacks/u }] },
        { Event: "AllFours", Type: "Emote", Matchers: [{ Tester: /^(gets on all fours|starts crawling)/u }] },
        { Event: "SpreadKnees", Type: "Emote", Matchers: [{ Tester: /^spreads(( her legs)? on)? her knees/u }] },
        { Event: "SpreadLegs", Type: "Emote", Matchers: [{ Tester: /^spreads her legs/u }] },
        { Event: "Handstand", Type: "Emote", Matchers: [{ Tester: /^(does a handstand|stands on her hands)/u }] },
        { Event: "Hogtied", Type: "Emote", Matchers: [{ Tester: /^lies( down)? on (the floor|her (tummy|stomach))/u }] },
        { Event: "Blush", Type: "Emote", Matchers: [{ Tester: /^blushes/u }] },
        { Event: "Chuckle", Type: "Emote", Matchers: [{ Tester: /^chuckles/u }] },
        { Event: "Laugh", Type: "Emote", Matchers: [{ Tester: /^laughs/u }] },
        { Event: "Giggle", Type: "Emote", Matchers: [{ Tester: /^giggles/u }] },
        { Event: "Smirk", Type: "Emote", Matchers: [{ Tester: /^(smirk(s|ing)|.*with a smirk)/u }] },
        { Event: "Wink", Type: "Emote", Matchers: [{ Tester: /^winks/u }] },
        { Event: "Pout", Type: "Emote", Matchers: [{ Tester: /^pouts/u }] },
        { Event: "Blink", Type: "Emote", Matchers: [{ Tester: /^blinks/u }] },
        { Event: "Frown", Type: "Emote", Matchers: [{ Tester: /^frowns/u }] },
        { Event: "Grin", Type: "Emote", Matchers: [{ Tester: /^(grins|is grinning)/u }] },
        { Event: "Confused", Type: "Emote", Matchers: [{ Tester: /^((seems|looks) (confused|curious|suspicious)|raises an eyebrow)/u }] },
        { Event: "CloseMouth", Type: "Emote", Matchers: [{ Tester: /^closes her mouth/u }] },
        { Event: "OpenMouth", Type: "Emote", Matchers: [{ Tester: /^opens her mouth/u }] },
        { Event: "Happy", Type: "Emote", Matchers: [{ Tester: /^(looks|seems|is|gets|smiles) happ(il)?y/u }] },
        { Event: "Smile", Type: "Emote", Matchers: [{ Tester: /^smiles/u }] },
        { Event: "Distressed", Type: "Emote", Matchers: [{ Tester: /^(looks|seems|is|gets) distressed/u }] },
        { Event: "Sad", Type: "Emote", Matchers: [{ Tester: /^(looks|seems|is|gets) sad/u }] },
        { Event: "Worried", Type: "Emote", Matchers: [{ Tester: /^(looks|seems|is|gets) (worried|surprised)/u }] },
        { Event: "BareTeeth", Type: "Emote", Matchers: [{ Tester: /^(bares her teeth|snarls)/u }] },
        { Event: "Angry", Type: "Emote", Matchers: [{ Tester: /^(looks angr(il)?y|(gets|is|seems) angry)/u }] },
        { Event: "Glare", Type: "Emote", Matchers: [{ Tester: /^(glares|looks harshly|gives a (glare|harsh look))/u }] },
        { Event: "OpenEyes", Type: "Emote", Matchers: [{ Tester: /^opens her eyes/u }] },
        { Event: "NarrowEyes", Type: "Emote", Matchers: [{ Tester: /^((squints|narrows) her eyes|narrowly opens her eyes)/u }] },
        { Event: "CloseEyes", Type: "Emote", Matchers: [{ Tester: /^closes her eyes/u }] },
        { Event: "ResetBrows", Type: "Emote", Matchers: [{ Tester: /^lowers her eyebrows/u }] },
        { Event: "RaiseBrows", Type: "Emote", Matchers: [{ Tester: /^raises her eyebrows/u }] },
        { Event: "DroolSides", Type: "Emote", Matchers: [{ Tester: /^drools/u }] },
        { Event: "Cry", Type: "Emote", Matchers: [{ Tester: /^(starts to cry|sheds .* tears?|eyes( start( to)?)? leak)/u }] },
        { Event: "Reset", Type: "Emote", Matchers: [{ Tester: /^'s (expression|face) returns to normal/u }] },
        {
            Event: "Shock",
            Type: "Action",
            Matchers: [{
                Tester: /^(ActionActivityShockItem|FuturisticVibratorShockTrigger|FuturisticChastityBeltShock\w+|(TriggerShock|(ShockCollar|Collar(Auto)?ShockUnit|(LoveChastityBelt|SciFiPleasurePanties)Shock)Trigger)(1|2))$/u,
                Criteria: { TargetIsPlayer: true },
            }],
        },
        {
            Event: "ShockLight",
            Type: "Action",
            Matchers: [{
                Tester: /^(TriggerShock|(ShockCollar|Collar(Auto)?ShockUnit|(LoveChastityBelt|SciFiPleasurePanties)Shock)Trigger)0$/u,
                Criteria: { TargetIsPlayer: true },
            }],
        },
        { Event: "Hit", Type: "Action", Matchers: [{ Tester: /^ActionActivitySpankItem$/u, Criteria: { TargetIsPlayer: true } }] },
        {
            Event: "Spank",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemButt-Spank$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemButt-Spank$/u },
            ],
        },
        { Event: "Cuddle", Type: "Activity", Matchers: [{ Tester: /^ChatOther-.*-Cuddle$/u }, { Tester: /^ChatSelf-.*-Cuddle$/u }] },
        {
            Event: "Hug",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-.*-(SistersHug|LSCG_Hug|Cuddle)$/u },
                { Tester: /^ChatSelf-.*-(SistersHug|LSCG_Hug|Cuddle)$/u },
            ],
        },
        {
            Event: "Nuzzle",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-.*-(Rub|LSCG_Nuzzle)$/u },
                { Tester: /^ChatSelf-.*-(Rub|LSCG_Nuzzle)$/u },
            ],
        },
        { Event: "Stimulated", Type: "Action", Matchers: [{ Tester: /^ActionActivityMasturbateItem$/u, Criteria: { TargetIsPlayer: true } }] },
        {
            Event: "StimulatedLong",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-.*-(Masturbate|Penetrate).*$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-.*-(Masturbate|Penetrate).*$/u },
            ],
        },
        { Event: "KissOnLips", Type: "Activity", Matchers: [{ Tester: /^ChatOther-ItemMouth-Kiss$/u }] },
        { Event: "Kiss", Type: "Activity", Matchers: [{ Tester: /^ChatOther-.*-Kiss$/u, Criteria: { SenderIsPlayer: true } }] },
        { Event: "Disoriented", Type: "Action", Matchers: [{ Tester: /^(KneelDown|StandUp)Fail$/u }] },
        { Event: "LipBite", Type: "Activity", Matchers: [{ Tester: /^ChatSelf-ItemMouth-Bite$/u }] },
        {
            Event: "Lick",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatOther-.*-(Lick|MasturbateTongue)$/u, Criteria: { SenderIsPlayer: true } }],
        },
        {
            Event: "DroolReset",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemMouth-Caress$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemMouth-Caress$/u },
            ],
        },
        { Event: "LongKiss", Type: "Activity", Matchers: [{ Tester: /^ChatOther-ItemMouth-FrenchKiss$/u }] },
        {
            Event: "Boop",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemNose-Pet$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemNose-Pet$/u },
            ],
        },
        {
            Event: "NibbleEar",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatOther-ItemEars-Nibble$/u, Criteria: { TargetIsPlayer: true } }],
        },
        {
            Event: "ButtTouch",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemButt-(Grope|Caress)$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemButt-(Grope|Caress)$/u },
            ],
        },
        {
            Event: "BlushAndCloseEye",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatSelf-ItemHead-笨蛋笨Luzi_i2il9b$/u }],
        },
        {
            Event: "GentleTouch",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemVulvaPiercings-Caress$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemVulvaPiercings-Caress$/u },
                { Tester: /^ChatOther-ItemVulva-Caress$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemVulva-Caress$/u },
                { Tester: /^ChatOther-ItemNipples-Caress$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemNipples-Caress$/u },
                { Tester: /^ChatOther-ItemBreast-(Grope|Caress)$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemBreast-(Grope|Caress)$/u },
            ],
        },
        {
            Event: "Intensedistress",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-(ItemNipples|ItemEars)-Pinch$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-(ItemNipples|ItemEars)-Pinch$/u },
            ],
        },
        {
            Event: "IntenseStimuli",
            Type: "Activity",
            Matchers: [
                { Tester: /^ChatOther-ItemNipples-(揉搓乳头|Pull)$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemNipples-(揉搓乳头|Pull)$/u },
                { Tester: /^ChatOther-ItemVulvaPiercings-弹阴蒂$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemVulvaPiercings-弹阴蒂$/u },
                { Tester: /^ChatOther-ItemPelvis-LSCG_Tug$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-ItemPelvis-LSCG_Tug$/u },
                { Tester: /^ChatOther-(ItemVulva|ItemVulvaPiercings|ItemNipples)-LSCG_Flick$/u, Criteria: { TargetIsPlayer: true } },
                { Tester: /^ChatSelf-(ItemVulva|ItemVulvaPiercings|ItemNipples)-LSCG_Flick$/u },
            ],
        },
        {
            Event: "LickEar",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatOther-ItemEars-Lick$/u, Criteria: { TargetIsPlayer: true } }],
        },
        {
            Event: "HairBrush",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatOther-ItemHead-TakeCare$/u, Criteria: { TargetIsPlayer: true } }],
        },
        {
            Event: "HeadPet",
            Type: "Activity",
            Matchers: [{ Tester: /^ChatOther-ItemHead-Pet$/u, Criteria: { TargetIsPlayer: true } }],
        },
    ];

    try {
        await waitFor(
            () => !!w.Player?.Name && !!w.Liko?.LCE?.expressionData,
            90000
        );

        const expressionData = w.Liko.LCE.expressionData;
        const stages = expressionData.ArousalExpressionStages;
        const events = expressionData.EventExpressions;
        const triggers = expressionData.ActivityTriggers;

        if (!stages || typeof stages !== "object" || Array.isArray(stages)) {
            throw new Error("LCE expressionData.ArousalExpressionStages를 찾지 못했습니다.");
        }
        if (!events || typeof events !== "object" || Array.isArray(events)) {
            throw new Error("LCE expressionData.EventExpressions를 찾지 못했습니다.");
        }
        if (!Array.isArray(triggers)) {
            throw new Error("LCE expressionData.ActivityTriggers가 배열이 아닙니다.");
        }

        // LCE는 이 데이터 객체들을 ES module에서 직접 참조한다.
        // 객체/배열 자체를 교체하지 않고 내부 내용만 변경해야 이미 생성된 참조가 유지된다.
        function replaceObjectInPlace(target, source) {
            for (const key of Object.keys(target)) delete target[key];
            Object.assign(target, source);
        }

        function replaceArrayInPlace(target, source) {
            target.splice(0, target.length, ...source);
        }

        replaceObjectInPlace(stages, NabiArousalExpressionStages);
        // LCE 자체 반응/에코 처리에 쓰이는 기본 이벤트는 남기고 Nabi 정의만 덮어쓴다.
        // 특히 Nabi 트리거에만 있고 Nabi 이벤트표에는 없는 ShockLight는 LCE 기본 정의를 사용한다.
        Object.assign(events, NabiEventExpressions);

        const missingEvents = [...new Set(NabiActivityTriggers.map(trigger => trigger.Event))]
            .filter(eventName => !Object.prototype.hasOwnProperty.call(events, eventName));
        if (missingEvents.length) {
            throw new Error(`트리거에 대응하는 이벤트 정의가 없습니다: ${missingEvents.join(', ')}`);
        }

        replaceArrayInPlace(triggers, NabiActivityTriggers);

        // 콘솔/다른 사용자 스크립트에서 적용 상태를 확인할 수 있도록 읽기 전용 참조를 노출한다.
        w.FBCE_Nabi_LCE = Object.freeze({
            version: "2.5.2",
            expressionData,
            nabiEventCount: Object.keys(NabiEventExpressions).length,
            lceEventCount: Object.keys(events).length,
            triggerCount: triggers.length,
            arousalStageCount: Object.keys(stages).length,
        });

        w[INSTALL_FLAG] = true;

        console.info(
            `[FBCE Nabi LCE] 적용 완료 — Nabi 이벤트 ${Object.keys(NabiEventExpressions).length}개 / ` +
            `활동 트리거 ${triggers.length}개 / 각성도 단계 ${Object.keys(stages).length}개`
        );
        console.info(
            "[FBCE Nabi LCE] 채팅 이벤트 동작에는 LCE의 Animation Engine 및 Activity Expressions 기능이 활성화되어 있어야 합니다."
        );
    } catch (error) {
        console.error("[FBCE Nabi LCE] 적용 실패:", error);
    }

    async function waitFor(test, timeoutMs) {
        const startedAt = Date.now();
        while (!test()) {
            if (Date.now() - startedAt >= timeoutMs) {
                throw new Error(
                    `LCE expressionData 대기 시간(${timeoutMs}ms)을 초과했습니다. LCE가 활성화되어 있는지 확인하세요.`
                );
            }
            await sleep(100);
        }
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
})();
