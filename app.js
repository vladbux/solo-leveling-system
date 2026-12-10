/* THE SYSTEM — Solo Leveling Training PWA (app.js) */
(() => {
  'use strict';

  const STORAGE_KEY = 'sl_system_pwa_state_v2';

  // =========================================================
  // 1. SEED DATA (Exact backup import: 13 workouts, 6 physio)
  // =========================================================
  const SEED_WORKOUTS = [
  {
    "id": "w-1795602269712-fi7e",
    "date": "2026-11-23",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-11-25T10:24:29.712Z",
    "knee": {
      "angle": 55,
      "painTraining": 1,
      "pain24h": 1,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1795602709817-h5k8",
    "date": "2026-11-24",
    "phase": 1,
    "type": "upper_a",
    "title": "Oberkörper A (Gym)",
    "hasKnee": false,
    "hasUpper": true,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-11-25T10:33:04.940Z",
    "upper": {
      "bicepsPain": 1,
      "exercises": [
        {
          "name": "Klimmzüge (Parallel-/Obergriff)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 6–10 Wdh.",
          "badge": "Unten aktiv bleiben • 1–2 RIR",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 1
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 0
            }
          ]
        },
        {
          "name": "Brustgestütztes Rudern",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Schulterblätter tief & zusammen",
          "sets": [
            {
              "done": true,
              "weight": 55,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 55,
              "reps": 12,
              "rir": 1
            },
            {
              "done": true,
              "weight": 55,
              "reps": 12,
              "rir": 0
            }
          ]
        },
        {
          "name": "Kontrollierte Dips (max. 90°)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 8–12 Wdh.",
          "badge": "Stopp max. 90° • Schultern tief!",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 10,
              "rir": 0
            },
            {
              "done": true,
              "weight": 70,
              "reps": 12,
              "rir": 0
            }
          ]
        },
        {
          "name": "Hantel curls",
          "metric": "reps",
          "useWeight": true,
          "target": "Individuell",
          "badge": "Individuelle Übung",
          "sets": [
            {
              "done": true,
              "weight": 10,
              "reps": 24,
              "rir": 2
            },
            {
              "done": true,
              "weight": 10,
              "reps": 20,
              "rir": 2
            }
          ]
        },
        {
          "name": "Trizeps kabelzug pushdown",
          "metric": "reps",
          "useWeight": true,
          "target": "Individuell",
          "badge": "Individuelle Übung",
          "sets": [
            {
              "done": true,
              "weight": 20,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 20,
              "reps": 12,
              "rir": 2
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1795644626490-yhft",
    "date": "2026-11-25",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-11-25T22:10:26.491Z",
    "knee": {
      "angle": 50,
      "painTraining": 1,
      "pain24h": 1,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": false,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 70,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1795988262519-vkjv",
    "date": "2026-11-29",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-11-29T21:37:42.519Z",
    "knee": {
      "angle": 50,
      "painTraining": 2,
      "pain24h": 1,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796136203991-h4mj",
    "date": "2026-12-01",
    "phase": 1,
    "type": "handstand",
    "title": "Handstand-Session",
    "hasKnee": false,
    "hasUpper": false,
    "hasHandstand": true,
    "notes": "Core stabilität hat sich gut angefühlt, handgelenke waren ganz ok",
    "updatedAt": "2026-12-01T14:43:23.992Z",
    "handstand": {
      "level": 1,
      "checklist": [
        true,
        true,
        true
      ],
      "attempts": [
        {
          "id": "att-1796135675638-wia",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2.4,
          "mode": "abloesen",
          "quality": 4
        },
        {
          "id": "att-1796135680196-8rv",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2.3,
          "mode": "abloesen",
          "quality": 4
        },
        {
          "id": "att-1796135761148-yer",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2,
          "mode": "abloesen",
          "quality": 4
        },
        {
          "id": "att-1796135984831-flw",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 1.8,
          "mode": "abloesen",
          "quality": 4
        },
        {
          "id": "att-1796136173315-tqc",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2,
          "mode": "abloesen",
          "quality": 4
        }
      ],
      "bestFreeHold": 0,
      "avgTop3": 2.2,
      "wristPain": 7,
      "shoulderPain": 8
    }
  },
  {
    "id": "w-1796140576709-xanj",
    "date": "2026-12-01",
    "phase": 1,
    "type": "upper_a",
    "title": "Oberkörper A (Gym)",
    "hasKnee": false,
    "hasUpper": true,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-01T15:56:16.710Z",
    "upper": {
      "bicepsPain": 1,
      "exercises": [
        {
          "name": "Klimmzüge (Parallel-/Obergriff)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 6–10 Wdh.",
          "badge": "Unten aktiv bleiben • 1–2 RIR",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kabelzug-Brustdrücken",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Oberarme vor Rumpf • Bizepssehne sicher",
          "sets": [
            {
              "done": true,
              "weight": 13.75,
              "reps": 10,
              "rir": 2
            },
            {
              "done": true,
              "weight": 13.75,
              "reps": 10,
              "rir": 2
            },
            {
              "done": true,
              "weight": 13.75,
              "reps": 8,
              "rir": 2
            }
          ]
        },
        {
          "name": "Brustgestütztes Rudern",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Schulterblätter tief & zusammen",
          "sets": [
            {
              "done": true,
              "weight": 54,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 54,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 54,
              "reps": 11,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kontrollierte Dips (max. 90°)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 8–12 Wdh.",
          "badge": "Stopp max. 90° • Schultern tief!",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 12,
              "rir": 0
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 0
            }
          ]
        },
        {
          "name": "Face Pulls mit Außenrotation",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "Daumen nach hinten (Doppelbizeps)",
          "sets": [
            {
              "done": true,
              "weight": 13.75,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 16.25,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 15,
              "reps": 15,
              "rir": 2
            }
          ]
        },
        {
          "name": "KH-Seitheben Scaption 30°",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "30° vor Körper • Daumen neutral",
          "sets": [
            {
              "done": true,
              "weight": 6.25,
              "reps": 11,
              "rir": 2
            },
            {
              "done": true,
              "weight": 3.75,
              "reps": 13,
              "rir": 2
            },
            {
              "done": true,
              "weight": 3.75,
              "reps": 14,
              "rir": 0
            }
          ]
        },
        {
          "name": "Kabelzug-Curls",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Ellenbogen leicht vor dem Körper!",
          "sets": [
            {
              "done": true,
              "weight": 18.75,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 21.25,
              "reps": 12,
              "rir": 2
            }
          ]
        },
        {
          "name": "Overhead Trizeps Extensions",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Unten nicht ruckartig abfedern",
          "sets": [
            {
              "done": true,
              "weight": 13.75,
              "reps": 14,
              "rir": 2
            },
            {
              "done": true,
              "weight": 16.25,
              "reps": 12,
              "rir": 2
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796141408102-ie4k",
    "date": "2026-12-01",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-01T16:10:08.102Z",
    "knee": {
      "angle": 55,
      "painTraining": 1,
      "pain24h": 1,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": false,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 70,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": false,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796299509507-222n",
    "date": "2026-12-03",
    "phase": 1,
    "type": "upper_a",
    "title": "Oberkörper A (Gym)",
    "hasKnee": false,
    "hasUpper": true,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-03T12:05:09.507Z",
    "upper": {
      "bicepsPain": 0,
      "exercises": [
        {
          "name": "Klimmzüge (Parallel-/Obergriff)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 6–10 Wdh.",
          "badge": "Unten aktiv bleiben • 1–2 RIR",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 8,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kabelzug-Brustdrücken",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Oberarme vor Rumpf • Bizepssehne sicher",
          "sets": [
            {
              "done": true,
              "weight": 12.5,
              "reps": 12,
              "rir": 2
            }
          ]
        },
        {
          "name": "Brustgestütztes Rudern",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Schulterblätter tief & zusammen",
          "sets": [
            {
              "done": true,
              "weight": 55,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 54,
              "reps": 12,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kontrollierte Dips (max. 90°)",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 8–12 Wdh.",
          "badge": "Stopp max. 90° • Schultern tief!",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 11,
              "rir": 2
            },
            {
              "done": true,
              "weight": 70,
              "reps": 11,
              "rir": 2
            }
          ]
        },
        {
          "name": "Face Pulls mit Außenrotation",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "Daumen nach hinten (Doppelbizeps)",
          "sets": [
            {
              "done": true,
              "weight": 15,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 15,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 15,
              "reps": 15,
              "rir": 2
            }
          ]
        },
        {
          "name": "KH-Seitheben Scaption 30°",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "30° vor Körper • Daumen neutral",
          "sets": [
            {
              "done": true,
              "weight": 5,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 5,
              "reps": 11,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kabelzug-Curls",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Ellenbogen leicht vor dem Körper!",
          "sets": [
            {
              "done": false,
              "weight": 18.75,
              "reps": 12,
              "rir": 2
            },
            {
              "done": false,
              "weight": 21.25,
              "reps": 12,
              "rir": 2
            }
          ]
        },
        {
          "name": "Overhead Trizeps Extensions",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Unten nicht ruckartig abfedern",
          "sets": [
            {
              "done": true,
              "weight": 15,
              "reps": 11,
              "rir": 2
            },
            {
              "done": true,
              "weight": 15,
              "reps": 12,
              "rir": 2
            }
          ]
        },
        {
          "name": "KH Bankdrücken",
          "metric": "reps",
          "useWeight": true,
          "target": "Individuell",
          "badge": "30° Bankeinstellung",
          "sets": [
            {
              "done": true,
              "weight": 20,
              "reps": 10,
              "rir": 2
            },
            {
              "done": true,
              "weight": 20,
              "reps": 10,
              "rir": 2
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796385319657-mvrl",
    "date": "2026-12-03",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-04T11:55:19.657Z",
    "knee": {
      "angle": 60,
      "painTraining": 2,
      "pain24h": 1,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796483309269-dm1f",
    "date": "2026-12-05",
    "phase": 1,
    "type": "handstand",
    "title": "Handstand-Session",
    "hasKnee": false,
    "hasUpper": false,
    "hasHandstand": true,
    "notes": "Handgelenke und Schultern waren schnell müde.",
    "updatedAt": "2026-12-05T15:08:29.269Z",
    "handstand": {
      "level": 1,
      "checklist": [
        true,
        true,
        true
      ],
      "attempts": [
        {
          "id": "att-1796482707753-iqc",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2.3,
          "mode": "abloesen",
          "quality": 5
        },
        {
          "id": "att-1796482853937-4bm",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 1.2,
          "mode": "abloesen",
          "quality": 5
        },
        {
          "id": "att-1796483262493-za9",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 1.7,
          "mode": "abloesen",
          "quality": 5
        },
        {
          "id": "att-1796483266143-3zc",
          "drill": "Toe Pulls (Bauch zur Wand, sanft ablösen)",
          "duration": 2.6,
          "mode": "abloesen",
          "quality": 5
        }
      ],
      "bestFreeHold": 0,
      "avgTop3": 2.2,
      "wristPain": 8,
      "shoulderPain": 1
    }
  },
  {
    "id": "w-1796483779935-wyq8",
    "date": "2026-12-05",
    "phase": 1,
    "type": "upper_a",
    "title": "Oberkörper A (Gym)",
    "hasKnee": false,
    "hasUpper": true,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-05T20:34:59.245Z",
    "upper": {
      "bicepsPain": 0,
      "exercises": [
        {
          "name": "Latzug enger Parallelgriff / Pull-ups",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Neutralgriff • Platz unter Schulterdach",
          "sets": [
            {
              "done": true,
              "weight": 60,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 60,
              "reps": 12,
              "rir": 1
            },
            {
              "done": true,
              "weight": 60,
              "reps": 10,
              "rir": 0
            }
          ]
        },
        {
          "name": "Kabelzug-Brustdrücken / KH-Schrägbank max. 30°",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Max. 30° • Neutral-/45°-Griff",
          "sets": [
            {
              "done": true,
              "weight": 20,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 20,
              "reps": 11,
              "rir": 2
            },
            {
              "done": true,
              "weight": 20,
              "reps": 9,
              "rir": 2
            }
          ]
        },
        {
          "name": "Einarmiges Kabelzug-Seitheben Scaption",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "30° vor dem Körper führen",
          "sets": [
            {
              "done": true,
              "weight": 5,
              "reps": 13,
              "rir": 2
            },
            {
              "done": true,
              "weight": 5,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 5,
              "reps": 11,
              "rir": 2
            }
          ]
        },
        {
          "name": "Overhead Trizeps Extensions",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Kontrollierte Dehnung • 1–2 RIR",
          "sets": [
            {
              "done": true,
              "weight": 17.5,
              "reps": 10,
              "rir": 2
            },
            {
              "done": true,
              "weight": 17.5,
              "reps": 9,
              "rir": 2
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796502716394-7kz7",
    "date": "2026-12-05",
    "phase": 1,
    "type": "knee_home",
    "title": "Knie-Reha (Zuhause)",
    "hasKnee": true,
    "hasUpper": false,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-05T20:31:56.394Z",
    "knee": {
      "angle": 80,
      "painTraining": 1,
      "pain24h": null,
      "exercises": [
        {
          "name": "Wall Sit (45–60° Winkel)",
          "metric": "sec",
          "useWeight": false,
          "target": "4–5 × 45 Sek.",
          "badge": "Max. 60° • Statisch schmerzlindernd",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 45,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 180,
              "rir": ""
            }
          ]
        },
        {
          "name": "Einbeinige Glute Bridges",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 12 Wdh./Seite",
          "badge": "Beinachse & Gesäß-Stabilität",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 12,
              "rir": ""
            }
          ]
        },
        {
          "name": "Wadenheben stehend",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 15 Wdh.",
          "badge": "Langsam & volle Amplitude",
          "sets": [
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 70,
              "reps": 15,
              "rir": ""
            }
          ]
        },
        {
          "name": "Side-Lying Hip Abductions",
          "metric": "reps",
          "useWeight": false,
          "target": "3 × 15 Wdh./Seite",
          "badge": "Hüft-Abduktoren ohne Knie-Stress",
          "sets": [
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            },
            {
              "done": true,
              "weight": 0,
              "reps": 15,
              "rir": ""
            }
          ]
        }
      ]
    }
  },
  {
    "id": "w-1796502986299-8ldw",
    "date": "2026-12-05",
    "phase": 1,
    "type": "upper_a",
    "title": "Oberkörper A (Gym)",
    "hasKnee": false,
    "hasUpper": true,
    "hasHandstand": false,
    "notes": "",
    "updatedAt": "2026-12-05T20:36:26.299Z",
    "upper": {
      "bicepsPain": 0,
      "exercises": [
        {
          "name": "Face Pulls mit Außenrotation",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 12–15 Wdh.",
          "badge": "Daumen nach hinten (Doppelbizeps)",
          "sets": [
            {
              "done": true,
              "weight": 17.5,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 17.5,
              "reps": 15,
              "rir": 2
            },
            {
              "done": true,
              "weight": 17.5,
              "reps": 15,
              "rir": 2
            }
          ]
        },
        {
          "name": "Kabelzug-Curls",
          "metric": "reps",
          "useWeight": true,
          "target": "3 × 10–12 Wdh.",
          "badge": "Ellenbogen leicht vor dem Körper!",
          "sets": [
            {
              "done": true,
              "weight": 22.5,
              "reps": 12,
              "rir": 2
            },
            {
              "done": true,
              "weight": 22.5,
              "reps": 12,
              "rir": 2
            }
          ]
        }
      ]
    }
  }
];

  const SEED_PHYSIO_DATES = [
  {
    "id": "ph-1",
    "date": "2026-12-16",
    "note": "Ersttermin Physio – Befund Patellarsehne & Freigabe Belastung"
  },
  {
    "id": "ph-2",
    "date": "2026-12-23",
    "note": "Physiotherapie Knie – Kein Gym geplant"
  },
  {
    "id": "ph-3",
    "date": "2027-01-04",
    "note": "Physiotherapie Knie – Progression HSR-Training"
  },
  {
    "id": "ph-4",
    "date": "2027-01-11",
    "note": "Physiotherapie Knie – Kein Gym geplant"
  },
  {
    "id": "ph-5",
    "date": "2027-01-19",
    "note": "Physiotherapie Knie – Kein Gym geplant"
  },
  {
    "id": "ph-6",
    "date": "2027-01-26",
    "note": "Physiotherapie Knie – Zwischenbilanz & Rückkehr Volleyball-Basis"
  }
];

  // =========================================================
  // 2. PREDEFINED CATALOGS & DEFAULT EDITABLE TEMPLATES
  // =========================================================
  const DEFAULT_KNEE_CATALOG = [
    { name: 'Wall Sit (45–60° Winkel)', metric: 'sec', useWeight: false, target: '4–5 × 45 Sek.', badge: 'Max. 60° • Statisch schmerzlindernd', defaultSets: 4, defaultReps: 45, defaultWeight: 0 },
    { name: 'Einbeinige Glute Bridges', metric: 'reps', useWeight: false, target: '3 × 12 Wdh./Seite', badge: 'Beinachse & Gesäß-Stabilität', defaultSets: 3, defaultReps: 12, defaultWeight: 0 },
    { name: 'Wadenheben stehend', metric: 'reps', useWeight: true, target: '3 × 15 Wdh.', badge: 'Langsam & volle Amplitude', defaultSets: 3, defaultReps: 15, defaultWeight: 70 },
    { name: 'Side-Lying Hip Abductions', metric: 'reps', useWeight: false, target: '3 × 15 Wdh./Seite', badge: 'Hüft-Abduktoren ohne Knie-Stress', defaultSets: 3, defaultReps: 15, defaultWeight: 0 },
    { name: 'Spanish Squat (Isometrisch)', metric: 'sec', useWeight: false, target: '4 × 45 Sek.', badge: 'Patellarsehne • Band hinter Kniekehle', defaultSets: 4, defaultReps: 45, defaultWeight: 0 },
    { name: 'Beinstrecker Isometrisch (60°)', metric: 'sec', useWeight: true, target: '4 × 45 Sek.', badge: 'HSR-Vorstufe • Kontrollierte Spannung', defaultSets: 4, defaultReps: 45, defaultWeight: 25 },
    { name: 'Beinpresse HSR (3s-0-3s)', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Heavy Slow Resistance • Physio-Freigabe', defaultSets: 3, defaultReps: 12, defaultWeight: 60 },
    { name: 'Split Squat (Teil-ROM)', metric: 'reps', useWeight: true, target: '3 × 10 Wdh./Seite', badge: 'Aufrechter Oberkörper • Kein Valgus', defaultSets: 3, defaultReps: 10, defaultWeight: 10 },
    { name: 'Step-Downs langsam (Kiste)', metric: 'reps', useWeight: false, target: '3 × 10 Wdh./Seite', badge: 'Exzentrik • Knie über 2. Zeh', defaultSets: 3, defaultReps: 10, defaultWeight: 0 },
    { name: 'Beinbeuger liegend / sitzend', metric: 'reps', useWeight: true, target: '3 × 12 Wdh.', badge: 'Hamstrings schützen Kniegelenk', defaultSets: 3, defaultReps: 12, defaultWeight: 35 },
    { name: 'Terminal Knee Extensions (Band)', metric: 'reps', useWeight: false, target: '3 × 15 Wdh.', badge: 'VMO-Aktivierung • Endstreckung', defaultSets: 3, defaultReps: 15, defaultWeight: 0 },
    { name: 'Soleus Wadenheben sitzend', metric: 'reps', useWeight: true, target: '3 × 15 Wdh.', badge: 'Gebeugtes Knie • Stoßdämpfung', defaultSets: 3, defaultReps: 15, defaultWeight: 30 }
  ];

  const DEFAULT_UPPER_CATALOG = [
    { name: 'Klimmzüge (Parallel-/Obergriff)', metric: 'reps', useWeight: true, target: '3 × 6–10 Wdh.', badge: 'Unten aktiv bleiben • 1–2 RIR', defaultSets: 3, defaultReps: 8, defaultWeight: 70 },
    { name: 'Latzug enger Parallelgriff / Pull-ups', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Neutralgriff • Platz unter Schulterdach', defaultSets: 3, defaultReps: 12, defaultWeight: 60 },
    { name: 'Brustgestütztes Rudern', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Schulterblätter tief & zusammen', defaultSets: 3, defaultReps: 12, defaultWeight: 55 },
    { name: 'Kabelrudern sitzend (eng)', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Ruhiger Oberkörper • Pause hinten', defaultSets: 3, defaultReps: 12, defaultWeight: 50 },
    { name: 'Kontrollierte Dips (max. 90°)', metric: 'reps', useWeight: true, target: '3 × 8–12 Wdh.', badge: 'Stopp max. 90° • Schultern tief!', defaultSets: 3, defaultReps: 12, defaultWeight: 70 },
    { name: 'KH Bankdrücken', metric: 'reps', useWeight: true, target: '3 × 8–12 Wdh.', badge: '30° Bankeinstellung • Neutral/45°', defaultSets: 3, defaultReps: 10, defaultWeight: 22.5 },
    { name: 'Kabelzug-Brustdrücken / KH-Schrägbank max. 30°', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Max. 30° • Neutral-/45°-Griff', defaultSets: 3, defaultReps: 12, defaultWeight: 20 },
    { name: 'Kabelzug-Brustdrücken', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Oberarme vor Rumpf • Kontrolliert', defaultSets: 3, defaultReps: 12, defaultWeight: 15 },
    { name: 'Face Pulls mit Außenrotation', metric: 'reps', useWeight: true, target: '3 × 12–15 Wdh.', badge: 'Daumen nach hinten (Doppelbizeps)', defaultSets: 3, defaultReps: 15, defaultWeight: 17.5 },
    { name: 'KH-Seitheben Scaption 30°', metric: 'reps', useWeight: true, target: '3 × 12–15 Wdh.', badge: '30° vor Körper • Daumen neutral', defaultSets: 3, defaultReps: 12, defaultWeight: 5 },
    { name: 'Einarmiges Kabelzug-Seitheben Scaption', metric: 'reps', useWeight: true, target: '3 × 12–15 Wdh.', badge: '30° vor dem Körper führen', defaultSets: 3, defaultReps: 13, defaultWeight: 5 },
    { name: 'Kabelzug-Curls', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Ellenbogen leicht vor dem Körper!', defaultSets: 2, defaultReps: 12, defaultWeight: 22.5 },
    { name: 'Hantel curls', metric: 'reps', useWeight: true, target: '3 × 10–15 Wdh.', badge: 'Supiniert • Kein Schwung', defaultSets: 2, defaultReps: 12, defaultWeight: 12.5 },
    { name: 'KH Hammer Curls', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Neutralgriff • Brachialis & Unterarm', defaultSets: 3, defaultReps: 12, defaultWeight: 12.5 },
    { name: 'Overhead Trizeps Extensions', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Kontrollierte Dehnung • 1–2 RIR', defaultSets: 2, defaultReps: 10, defaultWeight: 17.5 },
    { name: 'Trizeps kabelzug pushdown', metric: 'reps', useWeight: true, target: '3 × 10–12 Wdh.', badge: 'Ellenbogen fixiert am Rumpf', defaultSets: 2, defaultReps: 12, defaultWeight: 20 },
    { name: 'Band Pull-Aparts', metric: 'reps', useWeight: false, target: '3 × 15–20 Wdh.', badge: 'Schulter-Warmup & Haltung', defaultSets: 3, defaultReps: 15, defaultWeight: 0 },
    { name: 'Hanging Knee / Leg Raises', metric: 'reps', useWeight: false, target: '3 × 10–12 Wdh.', badge: 'Core-Kompression für Handstand', defaultSets: 3, defaultReps: 10, defaultWeight: 0 }
  ];

  const DEFAULT_WARMUP_CATALOG = [
    { name: 'Ergometer (Lockeres Einfahren)', metric: 'min', useWeight: true, isWarmup: true, target: '1 × 10 Min. (locker, TF 80–90)', badge: 'Kniegelenk schmieren • Watt/Stufe optional', defaultSets: 1, defaultReps: 10, defaultWeight: 100 },
    { name: 'Crosstrainer / Gehen (Warm-up)', metric: 'min', useWeight: false, isWarmup: true, target: '1 × 8–10 Min.', badge: 'Durchblutung • Gelenkschonend', defaultSets: 1, defaultReps: 8, defaultWeight: 0 },
    { name: 'Schulter-Außenrotation am Kabelzug', metric: 'reps', useWeight: true, isWarmup: true, target: '2 × 15 Wdh./Seite', badge: 'Rotatorenmanschette • Ellenbogen am Körper', defaultSets: 2, defaultReps: 15, defaultWeight: 5 },
    { name: 'Schulter-Innenrotation am Kabelzug', metric: 'reps', useWeight: true, isWarmup: true, target: '2 × 15 Wdh./Seite', badge: 'Rotatorenmanschette • Kontrolliert', defaultSets: 2, defaultReps: 15, defaultWeight: 5 },
    { name: 'Kabelzug Face Pulls (Warm-up leicht)', metric: 'reps', useWeight: true, isWarmup: true, target: '2 × 15 Wdh.', badge: 'Schulterblätter aktivieren • Leicht', defaultSets: 2, defaultReps: 15, defaultWeight: 10 },
    { name: 'Kabelzug Y-T-W Raises (Warm-up)', metric: 'reps', useWeight: true, isWarmup: true, target: '2 × 12 Wdh.', badge: 'Unterer Trapezius & Schulterdach', defaultSets: 2, defaultReps: 12, defaultWeight: 2.5 },
    { name: 'Band Pull-Aparts (Warm-up)', metric: 'reps', useWeight: false, isWarmup: true, target: '2 × 20 Wdh.', badge: 'Schulter-Warmup & Haltung', defaultSets: 2, defaultReps: 20, defaultWeight: 0 },
    { name: 'Shoulder Dislocations (Stab / Band)', metric: 'reps', useWeight: false, isWarmup: true, target: '2 × 12 Wdh.', badge: 'Brust- & Schultermobilität', defaultSets: 2, defaultReps: 12, defaultWeight: 0 },
    { name: 'Scapula Pull-Ups / Aktives Hängen', metric: 'sec', useWeight: false, isWarmup: true, target: '2 × 30 Sek.', badge: 'Schulterdach öffnen • Griffkraft', defaultSets: 2, defaultReps: 30, defaultWeight: 0 },
    { name: 'Hüft- & Sprunggelenk-Mobilisation', metric: 'min', useWeight: false, isWarmup: true, target: '1 × 5 Min.', badge: 'Knie-Reha Vorbereitung', defaultSets: 1, defaultReps: 5, defaultWeight: 0 }
  ];

  // =========================================================
  // 3. 4x3 HANDSTAND SKILL TREE & DYNAMIC STRENGTH MILESTONES
  // =========================================================
  const HANDSTAND_STAGES = [
    {
      stage: 1,
      title: 'STUFE 1 — FUNDAMENT & LINIE',
      nodes: [
        { id: '1.1', name: 'Chest-to-Wall Hold (60s)', target: '60 Sek. saubere Linie (Hohlkreuz vermeiden)', drill: 'Chest-to-Wall Hold (60s)' },
        { id: '1.2', name: 'Toe Pulls (Ablösen)', target: '5 kontrollierte Ablöseversuche mit >5 Sek. Hold', drill: 'Toe Pulls (Bauch zur Wand, sanft ablösen)' },
        { id: '1.3', name: 'Heel Pulls', target: 'Rücken zur Wand, sanft über Fingerdruck ablösen', drill: 'Heel Pulls (Rücken zur Wand)' }
      ]
    },
    {
      stage: 2,
      title: 'STUFE 2 — SICHERHEIT & ABLÖSEN',
      nodes: [
        { id: '2.1', name: 'Pirouette Bail (Sicherer Abstieg)', target: 'Kontrolliertes Herausdrehen links & rechts', drill: 'Pirouette Bail (kontrollierter Abstieg)' },
        { id: '2.2', name: 'Chest-to-Wall Split/Scissor Ablösen', target: 'Sanftes Öffnen in Split/Scissor ins Gleichgewicht', drill: 'Chest-to-Wall Split/Scissor Ablösen' },
        { id: '2.3', name: 'Freie kurze Holds (3–8s)', target: 'Wiederholbare freie Balance-Fenster', drill: 'Freie kurze Holds (3–8s)' }
      ]
    },
    {
      stage: 3,
      title: 'STUFE 3 — BALANCE & KONTROLLE',
      nodes: [
        { id: '3.1', name: 'Fingerdruck-Korrektur (Über-/Unterbalance)', target: 'Aktives Abfangen über Fingerkuppen & Handballen', drill: 'Fingerdruck-Korrektur (Über-/Unterbalance)' },
        { id: '3.2', name: 'Kontrollierter Einstieg (Kick-up)', target: '8/10 Aufschwünge ohne Überkippen direkt in Balance', drill: 'Kontrollierter Einstieg (Kick-up)' },
        { id: '3.3', name: 'Freie Holds (10–30s)', target: 'Konstante freie Holds zwischen 10 und 30 Sek.', drill: 'Freie Holds (10–30s)' }
      ]
    },
    {
      stage: 4,
      title: 'STUFE 4 — MEISTERSCHAFT',
      nodes: [
        { id: '4.1', name: 'Freier Handstand (30–60s)', target: 'Ruhige, entspannte 30–60 Sek. freie Linie', drill: 'Freier Handstand (30–60s)' },
        { id: '4.2', name: 'Tuck- / Straddle-Übergänge (frei)', target: 'Saubere Formwechsel ohne Gleichgewichtsverlust', drill: 'Tuck-/Straddle-Übergänge (frei)' },
        { id: '4.3', name: 'Weiches kontrolliertes Absetzen', target: 'Geräuschloses, langsames Absenken nach dem Hold', drill: 'Weiches kontrolliertes Absetzen' }
      ]
    }
  ];

  const ALL_HANDSTAND_NODES = HANDSTAND_STAGES.flatMap((s) => s.nodes);

  // Base tiers I–V; Tier VI+ generated dynamically (+stepKg)
  const STRENGTH_MILESTONE_DEFS = [
    {
      id: 'pullups',
      title: 'Klimmzüge',
      match: (name) => /klimmz/i.test(name),
      unit: 'kg × Wdh.',
      stepKg: 2.5,
      repTarget: 8,
      tiers: [
        { tier: 1, weight: 70, reps: 8, label: '70 kg × 8' },
        { tier: 2, weight: 70, reps: 10, label: '70 kg × 10' },
        { tier: 3, weight: 75, reps: 8, label: '75 kg (+5) × 8' },
        { tier: 4, weight: 80, reps: 8, label: '80 kg (+10) × 8' },
        { tier: 5, weight: 85, reps: 8, label: '85 kg (+15) × 8' }
      ]
    },
    {
      id: 'dips',
      title: 'Kontrollierte Dips (max. 90°)',
      match: (name) => /dip/i.test(name),
      unit: 'kg × Wdh.',
      stepKg: 2.5,
      repTarget: 10,
      tiers: [
        { tier: 1, weight: 70, reps: 10, label: '70 kg × 10' },
        { tier: 2, weight: 70, reps: 12, label: '70 kg × 12' },
        { tier: 3, weight: 75, reps: 10, label: '75 kg (+5) × 10' },
        { tier: 4, weight: 80, reps: 10, label: '80 kg (+10) × 10' },
        { tier: 5, weight: 85, reps: 10, label: '85 kg (+15) × 10' }
      ]
    },
    {
      id: 'row',
      title: 'Brustgestütztes Rudern',
      match: (name) => /rudern/i.test(name),
      unit: 'kg × Wdh.',
      stepKg: 5,
      repTarget: 10,
      tiers: [
        { tier: 1, weight: 55, reps: 12, label: '55 kg × 12' },
        { tier: 2, weight: 60, reps: 10, label: '60 kg × 10' },
        { tier: 3, weight: 65, reps: 10, label: '65 kg × 10' },
        { tier: 4, weight: 70, reps: 10, label: '70 kg × 10' },
        { tier: 5, weight: 75, reps: 10, label: '75 kg × 10' }
      ]
    },
    {
      id: 'press',
      title: 'KH-Bankdrücken / Schrägbank',
      match: (name) => /bankdr|schrägbank|brustdr/i.test(name),
      unit: 'kg/Seite × Wdh.',
      stepKg: 2.5,
      repTarget: 10,
      tiers: [
        { tier: 1, weight: 20, reps: 10, label: '20 kg × 10' },
        { tier: 2, weight: 22.5, reps: 10, label: '22.5 kg × 10' },
        { tier: 3, weight: 25, reps: 10, label: '25 kg × 10' },
        { tier: 4, weight: 27.5, reps: 10, label: '27.5 kg × 10' },
        { tier: 5, weight: 30, reps: 10, label: '30 kg × 10' }
      ]
    },
    {
      id: 'latpulldown',
      title: 'Latzug Parallelgriff',
      match: (name) => /latzug/i.test(name),
      unit: 'kg × Wdh.',
      stepKg: 5,
      repTarget: 10,
      tiers: [
        { tier: 1, weight: 60, reps: 10, label: '60 kg × 10' },
        { tier: 2, weight: 65, reps: 10, label: '65 kg × 10' },
        { tier: 3, weight: 70, reps: 10, label: '70 kg × 10' },
        { tier: 4, weight: 75, reps: 10, label: '75 kg × 10' },
        { tier: 5, weight: 80, reps: 10, label: '80 kg × 10' }
      ]
    },
    {
      id: 'triceps',
      title: 'Overhead Trizeps Extensions',
      match: (name) => /overhead trizeps/i.test(name),
      unit: 'kg × Wdh.',
      stepKg: 2.5,
      repTarget: 10,
      tiers: [
        { tier: 1, weight: 15, reps: 12, label: '15 kg × 12' },
        { tier: 2, weight: 17.5, reps: 10, label: '17.5 kg × 10' },
        { tier: 3, weight: 20, reps: 10, label: '20 kg × 10' },
        { tier: 4, weight: 22.5, reps: 10, label: '22.5 kg × 10' },
        { tier: 5, weight: 25, reps: 10, label: '25 kg × 10' }
      ]
    }
  ];

  // =========================================================
  // 4. STATE MANAGEMENT & MULTI-TEMPLATES
  // =========================================================
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function findCatalogItem(name) {
    return (
      DEFAULT_WARMUP_CATALOG.find((c) => c.name === name) ||
      DEFAULT_KNEE_CATALOG.find((c) => c.name === name) ||
      DEFAULT_UPPER_CATALOG.find((c) => c.name === name)
    );
  }

  function buildExercisesFromNames(names) {
    return names.map(findCatalogItem).filter(Boolean).map(catalogToExercise);
  }

  function buildInitialKneeTemplates() {
    return [
      {
        id: 'knee-1',
        name: 'Knie-Reha 1 (Zuhause)',
        exercises: buildExercisesFromNames([
          'Hüft- & Sprunggelenk-Mobilisation',
          'Wall Sit (45–60° Winkel)',
          'Einbeinige Glute Bridges',
          'Wadenheben stehend',
          'Side-Lying Hip Abductions'
        ])
      },
      {
        id: 'knee-2',
        name: 'Knie-Reha 2 (Gym / HSR)',
        exercises: buildExercisesFromNames([
          'Ergometer (Lockeres Einfahren)',
          'Beinstrecker Isometrisch (60°)',
          'Beinpresse HSR (3s-0-3s)',
          'Beinbeuger liegend / sitzend',
          'Soleus Wadenheben sitzend'
        ])
      }
    ];
  }

  function buildInitialUpperTemplates() {
    return [
      {
        id: 'upper-1',
        name: 'Oberkörper 1 (Pull / Push)',
        exercises: buildExercisesFromNames([
          'Schulter-Außenrotation am Kabelzug',
          'Klimmzüge (Parallel-/Obergriff)',
          'Brustgestütztes Rudern',
          'Kontrollierte Dips (max. 90°)',
          'KH Bankdrücken',
          'Face Pulls mit Außenrotation',
          'Einarmiges Kabelzug-Seitheben Scaption',
          'Kabelzug-Curls',
          'Overhead Trizeps Extensions'
        ])
      },
      {
        id: 'upper-2',
        name: 'Oberkörper 2 (Kabel / Volumen)',
        exercises: buildExercisesFromNames([
          'Schulter-Außenrotation am Kabelzug',
          'Kabelzug Face Pulls (Warm-up leicht)',
          'Latzug enger Parallelgriff / Pull-ups',
          'Kabelrudern sitzend (eng)',
          'Kabelzug-Brustdrücken / KH-Schrägbank max. 30°',
          'KH-Seitheben Scaption 30°',
          'KH Hammer Curls',
          'Trizeps kabelzug pushdown'
        ])
      }
    ];
  }

  function catalogToExercise(item) {
    const metric = item.metric || 'reps';
    const isWarmup = !!item.isWarmup;
    const count = item.defaultSets || (metric === 'min' ? 1 : 3);
    const sets = [];
    for (let i = 0; i < count; i++) {
      sets.push({
        done: false,
        weight: item.useWeight ? (item.defaultWeight || 0) : 0,
        reps: item.defaultReps || (metric === 'min' ? 10 : metric === 'sec' ? 45 : 10),
        rir: (metric === 'reps' && !isWarmup) ? 2 : ''
      });
    }
    return {
      name: item.name,
      metric,
      useWeight: !!item.useWeight,
      isWarmup,
      target: item.target || (metric === 'min' ? '1 × 10 Min.' : metric === 'sec' ? '3 × 45 Sek.' : '3 × 10 Wdh.'),
      badge: item.badge || '',
      sets
    };
  }

  function getActiveTemplate(mode) {
    const list = mode === 'knee' ? state.kneeTemplates : state.upperTemplates;
    const activeId = mode === 'knee' ? state.activeKneeTemplateId : state.activeUpperTemplateId;
    return list.find((t) => t.id === activeId) || list[0];
  }

  function createDefaultState() {
    const kneeTemplates = buildInitialKneeTemplates();
    const upperTemplates = buildInitialUpperTemplates();
    return {
      workouts: deepClone(SEED_WORKOUTS),
      physioDates: deepClone(SEED_PHYSIO_DATES),
      kneeTemplates,
      upperTemplates,
      activeKneeTemplateId: kneeTemplates[0].id,
      activeUpperTemplateId: upperTemplates[0].id,
      kneeCatalog: deepClone(DEFAULT_KNEE_CATALOG),
      upperCatalog: deepClone(DEFAULT_UPPER_CATALOG),
      warmupCatalog: deepClone(DEFAULT_WARMUP_CATALOG),
      handstandNodes: {
        '1.1': 'active',
        '1.2': 'active'
      },
      activeHandstandNodeId: '1.2',
      soundEnabled: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();

      // Seamless migration from v1/v2 single template -> v3 multi templates
      let kneeTemplates = Array.isArray(parsed.kneeTemplates) && parsed.kneeTemplates.length
        ? parsed.kneeTemplates
        : def.kneeTemplates;
      if (!parsed.kneeTemplates && Array.isArray(parsed.kneeTemplate) && parsed.kneeTemplate.length) {
        kneeTemplates = [
          { id: 'knee-1', name: 'Knie-Reha 1', exercises: parsed.kneeTemplate },
          def.kneeTemplates[1]
        ];
      }

      let upperTemplates = Array.isArray(parsed.upperTemplates) && parsed.upperTemplates.length
        ? parsed.upperTemplates
        : def.upperTemplates;
      if (!parsed.upperTemplates && Array.isArray(parsed.upperTemplate) && parsed.upperTemplate.length) {
        upperTemplates = [
          { id: 'upper-1', name: 'Oberkörper 1', exercises: parsed.upperTemplate },
          def.upperTemplates[1]
        ];
      }

      const activeKneeTemplateId = kneeTemplates.some((t) => t.id === parsed.activeKneeTemplateId)
        ? parsed.activeKneeTemplateId
        : kneeTemplates[0].id;
      const activeUpperTemplateId = upperTemplates.some((t) => t.id === parsed.activeUpperTemplateId)
        ? parsed.activeUpperTemplateId
        : upperTemplates[0].id;

      return {
        ...def,
        ...parsed,
        kneeTemplates,
        upperTemplates,
        activeKneeTemplateId,
        activeUpperTemplateId,
        kneeCatalog: parsed.kneeCatalog?.length ? parsed.kneeCatalog : def.kneeCatalog,
        upperCatalog: parsed.upperCatalog?.length ? parsed.upperCatalog : def.upperCatalog,
        warmupCatalog: parsed.warmupCatalog?.length ? parsed.warmupCatalog : def.warmupCatalog
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Storage error', e);
    }
  }

  // =========================================================
  // 5. DRAFT WORKOUT STATE & TIMERS
  // =========================================================
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  let currentTab = 'status';
  let editReturnTab = 'status';
  let questSubTab = 'knee';
  let historyFilter = 'all';
  let historyView = 'list'; // 'list' | 'calendar'
  const _initNow = new Date();
  let calendarYear = _initNow.getFullYear();
  let calendarMonth = _initNow.getMonth(); // 0..11
  let selectedCalendarDate = todayISO();
  let deferredInstallPrompt = null;

  function createFreshKneeDraft(dateStr = todayISO()) {
    return {
      editingWorkoutId: null,
      editingTitle: '',
      date: dateStr,
      angle: 55,
      painTraining: 1,
      pain24h: null,
      notes: '',
      exercises: deepClone(getActiveTemplate('knee').exercises)
    };
  }

  function createFreshUpperDraft(dateStr = todayISO()) {
    return {
      editingWorkoutId: null,
      editingTitle: '',
      date: dateStr,
      notes: '',
      exercises: deepClone(getActiveTemplate('upper').exercises)
    };
  }

  function createFreshHsDraft(dateStr = todayISO()) {
    return {
      editingWorkoutId: null,
      editingTitle: '',
      date: dateStr,
      nodeId: state.activeHandstandNodeId || '1.2',
      checklist: [false, false, false],
      wristPain: 2,
      shoulderPain: 2,
      notes: '',
      attempts: []
    };
  }

  let kneeDraft = createFreshKneeDraft();
  let upperDraft = createFreshUpperDraft();
  let hsDraft = createFreshHsDraft();

  // Countdown timer (Wall-Sit / Rest)
  let countdown = {
    running: false,
    remaining: 45,
    total: 45,
    intervalId: null
  };

  // Handstand stopwatch (0.1s precision)
  let stopwatch = {
    running: false,
    startTime: 0,
    elapsed: 0,
    intervalId: null
  };

  // =========================================================
  // 6. AUDIO & HAPTICS
  // =========================================================
  let audioCtx = null;
  function playTone(freq = 880, dur = 0.08, type = 'sine', vol = 0.08) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function sfxClick() {
    playTone(980, 0.055, 'triangle', 0.06);
    if (navigator.vibrate) navigator.vibrate(14);
  }

  function sfxLevelUp() {
    playTone(523.25, 0.11, 'sine', 0.09);
    setTimeout(() => playTone(659.25, 0.11, 'sine', 0.09), 90);
    setTimeout(() => playTone(1046.5, 0.22, 'triangle', 0.11), 180);
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
  }

  function sfxAlert() {
    playTone(320, 0.14, 'sawtooth', 0.06);
    if (navigator.vibrate) navigator.vibrate([45, 30, 45]);
  }

  // =========================================================
  // 7. RPG & TELEMETRY CALCULATIONS
  // =========================================================
  function calcRPG() {
    let totalXP = 0;
    let strSets = 0;
    let vitSets = 0;
    let agiAttempts = 0;
    let hsBest = 0;
    let kneeCount = 0;
    let upperCount = 0;
    let hsCount = 0;

    state.workouts.forEach((w) => {
      if (w.hasKnee && w.knee) {
        kneeCount++;
        let doneSets = 0;
        (w.knee.exercises || []).forEach((ex) => {
          (ex.sets || []).forEach((s) => {
            if (s.done) doneSets++;
          });
        });
        vitSets += doneSets;
        totalXP += 60 + doneSets * 12;
        if (w.knee.pain24h !== null && w.knee.pain24h !== undefined) totalXP += 25;
      }
      if (w.hasUpper && w.upper) {
        upperCount++;
        let doneSets = 0;
        (w.upper.exercises || []).forEach((ex) => {
          (ex.sets || []).forEach((s) => {
            if (s.done) doneSets++;
          });
        });
        strSets += doneSets;
        totalXP += 80 + doneSets * 10;
      }
      if (w.hasHandstand && w.handstand) {
        hsCount++;
        const atts = w.handstand.attempts || [];
        agiAttempts += atts.length;
        atts.forEach((a) => {
          if ((Number(a.duration) || 0) > hsBest) hsBest = Number(a.duration);
        });
        totalXP += 55 + atts.length * 14;
      }
    });

    // Skill mastery bonus
    const masteredNodes = Object.values(state.handstandNodes || {}).filter((v) => v === 'mastered').length;
    totalXP += masteredNodes * 120;

    // Level curve: XP_next = floor(100 * level^1.5)
    let level = 1;
    let xpPool = totalXP;
    while (true) {
      const need = Math.floor(100 * Math.pow(level, 1.5));
      if (xpPool >= need) {
        xpPool -= need;
        level++;
      } else {
        break;
      }
    }
    const xpNext = Math.floor(100 * Math.pow(level, 1.5));
    const xpPct = Math.min(100, Math.round((xpPool / xpNext) * 100));

    let rank = 'E';
    if (level >= 25) rank = 'S';
    else if (level >= 18) rank = 'A';
    else if (level >= 12) rank = 'B';
    else if (level >= 8) rank = 'C';
    else if (level >= 4) rank = 'D';

    // Attributes calibrated to athlete baseline (31y, 70kg, 10 pullups, 12 dips)
    const STR = 24 + Math.floor(strSets * 0.35);
    const AGI = 14 + Math.floor(agiAttempts * 0.8) + masteredNodes * 3;
    const VIT = 18 + Math.floor(vitSets * 0.45);

    // Distinct active training days
    const uniqueDays = [...new Set(state.workouts.map((w) => w.date))].sort();

    return {
      totalXP,
      level,
      xpCurrent: xpPool,
      xpNext,
      xpPct,
      rank,
      STR,
      AGI,
      VIT,
      hsBest,
      kneeCount,
      upperCount,
      hsCount,
      activeDays: uniqueDays.length,
      masteredNodes
    };
  }

  function getStrengthMilestoneProgress(def) {
    let bestScore = 0;
    let bestWeight = 0;
    let bestReps = 0;

    state.workouts.forEach((w) => {
      if (!w.hasUpper || !w.upper) return;
      (w.upper.exercises || []).forEach((ex) => {
        if (!def.match(ex.name)) return;
        (ex.sets || []).forEach((s) => {
          if (!s.done) return;
          const wt = Number(s.weight) || 0;
          const rp = Number(s.reps) || 0;
          const score = wt * (1 + rp / 30);
          if (score > bestScore) {
            bestScore = score;
            bestWeight = wt;
            bestReps = rp;
          }
        });
      });
    });

    // Check defined tiers 1..5, then dynamically escalate 6+
    const tiers = [...def.tiers];
    let clearedCount = 0;

    function isTierCleared(t) {
      return bestWeight > t.weight || (bestWeight >= t.weight && bestReps >= t.reps);
    }

    for (const t of tiers) {
      if (isTierCleared(t)) clearedCount++;
      else break;
    }

    let nextTier = tiers[clearedCount];
    if (!nextTier) {
      // Dynamic escalation beyond Tier V
      let dynTierNum = tiers.length + 1;
      let last = tiers[tiers.length - 1];
      let curW = last.weight + def.stepKg;
      while (isTierCleared({ weight: curW, reps: def.repTarget })) {
        clearedCount++;
        dynTierNum++;
        curW += def.stepKg;
      }
      nextTier = {
        tier: dynTierNum,
        weight: curW,
        reps: def.repTarget,
        label: `${curW} kg × ${def.repTarget}`,
        dynamic: true
      };
    }

    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    const tierLabel = roman[nextTier.tier - 1] || `T${nextTier.tier}`;

    const targetScore = nextTier.weight * (1 + nextTier.reps / 30);
    const pct = targetScore > 0 ? Math.min(99, Math.round((bestScore / targetScore) * 100)) : 0;

    return {
      def,
      bestWeight,
      bestReps,
      clearedCount,
      nextTier,
      tierLabel,
      pct
    };
  }

  function getLastExerciseLog(exName) {
    const sorted = [...state.workouts]
      .filter((w) => w.hasUpper && w.upper)
      .sort((a, b) => (b.date + (b.updatedAt || '')).localeCompare(a.date + (a.updatedAt || '')));
    for (const w of sorted) {
      const found = (w.upper.exercises || []).find(
        (e) => e.name.toLowerCase() === exName.toLowerCase()
      );
      if (found && found.sets && found.sets.some((s) => s.done)) {
        const done = found.sets.filter((s) => s.done);
        const summary = done.map((s) => {
          if (found.metric === 'min') return s.weight ? `${s.reps} Min. (${s.weight})` : `${s.reps} Min.`;
          if (found.metric === 'sec') return s.weight ? `${s.weight}kg × ${s.reps}s` : `${s.reps} Sek.`;
          return found.useWeight ? `${s.weight}×${s.reps}` : `${s.reps} Wdh.`;
        }).join(' | ');
        return { date: w.date, summary };
      }
    }
    return null;
  }

  function getPending24hChecks() {
    return state.workouts
      .filter((w) => w.hasKnee && w.knee && (w.knee.pain24h === null || w.knee.pain24h === undefined))
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function getSystemWarnings() {
    const warnings = [];
    const kneeLogs = state.workouts
      .filter((w) => w.hasKnee && w.knee)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (kneeLogs.length) {
      const latest = kneeLogs[0];
      if ((latest.knee.angle || 0) > 60) {
        warnings.push({
          level: 'amber',
          text: `Kniewinkel am ${formatDateDE(latest.date)} lag bei ${latest.knee.angle}° (Ziel: max. 60° bis Physio-Freigabe).`
        });
      }
      if ((latest.knee.painTraining || 0) >= 4 || (latest.knee.pain24h || 0) >= 4) {
        warnings.push({
          level: 'red',
          text: `Erhöhter Knieschmerz (≥ 4/10) am ${formatDateDE(latest.date)} — Belastung reduzieren!`
        });
      }
    }

    const hsLogs = state.workouts
      .filter((w) => w.hasHandstand && w.handstand)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (hsLogs.length && (hsLogs[0].handstand.wristPain || 0) >= 7) {
      warnings.push({
        level: 'amber',
        text: `Handgelenk-Belastung zuletzt ${hsLogs[0].handstand.wristPain}/10 (${formatDateDE(hsLogs[0].date)}) — Handgelenk-Warmup priorisieren & Volumen kurz halten.`
      });
    }
    return warnings;
  }

  function getNextPhysio() {
    const today = todayISO();
    const upcoming = [...state.physioDates]
      .filter((p) => p.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!upcoming.length) return null;
    const next = upcoming[0];
    const diffMs = new Date(next.date + 'T00:00:00') - new Date(today + 'T00:00:00');
    const days = Math.round(diffMs / 86400000);
    return { ...next, days };
  }

  function formatDateDE(iso) {
    if (!iso || iso.length < 10) return iso || '';
    const [y, m, d] = iso.slice(0, 10).split('-');
    return `${d}.${m}.${y}`;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================
  // 8. TOAST & MODAL HELPERS
  // =========================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function openModal(title, html, onBind) {
    document.getElementById('modalTitle').textContent = title;
    const body = document.getElementById('modalBody');
    body.innerHTML = html;
    document.getElementById('modalOverlay').classList.remove('hidden');
    if (onBind) onBind(body);
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
  }

  // =========================================================
  // 9. RENDER: TAB 1 — STATUS HUD
  // =========================================================
  function renderStatus() {
    const rpg = calcRPG();
    const pending24 = getPending24hChecks();
    const warnings = getSystemWarnings();
    const nextPhysio = getNextPhysio();
    const recent = [...state.workouts]
      .sort((a, b) => (b.date + (b.updatedAt || '')).localeCompare(a.date + (a.updatedAt || '')))
      .slice(0, 6);

    const activeNode = ALL_HANDSTAND_NODES.find((n) => n.id === state.activeHandstandNodeId) || ALL_HANDSTAND_NODES[1];

    return `
      <section class="sys-card">
        <div class="section-label">
          <span>[PLAYER STATUS]</span>
          <span class="badge">${rpg.activeDays} AKTIVE TAGE</span>
        </div>
        <div class="hud-hero">
          <div class="rank-hex">
            <div class="rank-letter">${rpg.rank}</div>
            <div class="rank-caption">RANK</div>
          </div>
          <div class="hud-meta">
            <div class="hud-name">LEVEL ${rpg.level} // ATHLET</div>
            <div class="hud-title">31 J. • 178 cm • 70 kg • Fokus: Reha, Gym & Handstand</div>
            <div class="xp-bar-wrap">
              <div class="xp-bar-fill" style="width:${rpg.xpPct}%"></div>
            </div>
            <div class="xp-meta">
              <span>${rpg.xpCurrent} / ${rpg.xpNext} XP</span>
              <span>GESAMT: ${rpg.totalXP} XP</span>
            </div>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-box">
            <div class="stat-code">STR // KRAFT</div>
            <div class="stat-val">${rpg.STR}</div>
            <div class="stat-desc">${rpg.upperCount} Gym-Sessions</div>
          </div>
          <div class="stat-box">
            <div class="stat-code">AGI // SKILL</div>
            <div class="stat-val">${rpg.AGI}</div>
            <div class="stat-desc">Best: ${rpg.hsBest.toFixed(1)}s • ${rpg.masteredNodes}/12</div>
          </div>
          <div class="stat-box">
            <div class="stat-code">VIT // REHA</div>
            <div class="stat-val">${rpg.VIT}</div>
            <div class="stat-desc">${rpg.kneeCount} Knie-Sessions</div>
          </div>
          <div class="stat-box sealed">
            <div class="stat-code">END // AUSDAUER</div>
            <div class="stat-val" style="font-size:15px;margin:7px 0;color:var(--text-muted)">[VERSIEGELT]</div>
            <div class="stat-desc">Highscore: 12km / 3km</div>
          </div>
        </div>
      </section>

      <section class="sys-card danger">
        <div class="section-label red">
          <span>[AKTIVER DEBUFF]</span>
          <span class="badge red">SPRUNG / LAUF GESPERRT</span>
        </div>
        <div style="font-weight:700;font-size:16px;margin-bottom:4px;">Partielle Sehnenläsion — Rechtes Knie</div>
        <div class="text-muted">
          ${nextPhysio
            ? `Nächster Physio-Termin: <strong style="color:#fff">${formatDateDE(nextPhysio.date)}</strong> (in ${nextPhysio.days} Tagen) — ${escapeHTML(nextPhysio.note)}`
            : 'Kein offener Physio-Termin hinterlegt.'}
        </div>
        ${warnings.length ? `<div class="mt-8">${warnings.map((w) => `
          <div class="badge ${w.level}" style="display:block;margin-top:6px;padding:6px 8px;white-space:normal;">
            ⚠ ${escapeHTML(w.text)}
          </div>`).join('')}</div>` : ''}
      </section>

      ${pending24.length ? `
        <section class="sys-card amber">
          <div class="section-label amber">
            <span>[SYSTEM-CHECK OFFEN]</span>
            <span class="badge amber">+25 XP</span>
          </div>
          <div style="font-weight:700;margin-bottom:6px;">
            24h-Sehnen-Check vom ${formatDateDE(pending24[0].date)} nachtragen
          </div>
          <div class="text-muted mb-8">Wie fühlt sich das rechte Knie am Morgen danach an (0 = schmerzfrei, 10 = stark)?</div>
          <div class="field-row">
            <div class="field">
              <label><span>24h-Schmerz</span><strong id="pending24Val">1 / 10</strong></label>
              <input id="pending24Slider" type="range" min="0" max="10" value="1" />
            </div>
            <button id="btnSavePending24" data-id="${pending24[0].id}" class="btn btn-primary btn-sm" type="button">SPEICHERN (+25 XP)</button>
          </div>
        </section>
      ` : ''}

      <section class="sys-card">
        <div class="section-label">
          <span>[SCHNELLSTART — QUESTS]</span>
          <span class="badge">AKTIV: ${activeNode.id}</span>
        </div>
        <div class="grid-3">
          <button class="btn btn-primary btn-sm" data-quick="knee" type="button">KNIE-REHA</button>
          <button class="btn btn-sm" data-quick="upper" type="button">GYM OBERK.</button>
          <button class="btn btn-sm" data-quick="handstand" type="button">HANDSTAND</button>
        </div>
      </section>

      <section class="sys-card">
        <div class="section-label">
          <span>[LETZTE SYSTEM-LOGS]</span>
          <span class="badge muted">${state.workouts.length} GESAMT</span>
        </div>
        ${recent.map(renderLogRow).join('')}
      </section>
    `;
  }

  function renderLogRow(w) {
    let badge = '<span class="badge">LOG</span>';
    let catCls = '';
    let detail = '';
    if (w.hasKnee && w.knee) {
      badge = '<span class="badge green">KNIE</span>';
      catCls = 'cat-knee';
      const done = (w.knee.exercises || []).reduce((acc, e) => acc + (e.sets || []).filter((s) => s.done).length, 0);
      const p24 = w.knee.pain24h === null || w.knee.pain24h === undefined ? 'offen' : `${w.knee.pain24h}/10`;
      detail = `${done} Sätze • Winkel ${w.knee.angle}° • Schmerz ${w.knee.painTraining}/10 (24h: ${p24})`;
    } else if (w.hasUpper && w.upper) {
      badge = '<span class="badge">GYM</span>';
      catCls = 'cat-upper';
      const done = (w.upper.exercises || []).reduce((acc, e) => acc + (e.sets || []).filter((s) => s.done).length, 0);
      detail = `${(w.upper.exercises || []).length} Übungen • ${done} Sätze abgeschlossen`;
    } else if (w.hasHandstand && w.handstand) {
      badge = '<span class="badge amber">HANDSTAND</span>';
      catCls = 'cat-handstand';
      const atts = w.handstand.attempts || [];
      detail = `${atts.length} Versuche • Top-3 Ø ${w.handstand.avgTop3 || 0}s • Handgelenk ${w.handstand.wristPain || 0}/10`;
    }
    const noteLine = w.notes ? `<div class="log-sub" style="color:#dbeafe;margin-top:3px;">„${escapeHTML(w.notes)}“</div>` : '';
    return `
      <div class="log-item ${catCls}">
        <div>
          <div class="log-title">${escapeHTML(w.title)}</div>
          <div class="log-sub">${formatDateDE(w.date)} — ${escapeHTML(detail)}</div>
          ${noteLine}
        </div>
        <div class="flex-gap">
          ${badge}
          <button class="icon-btn edit-btn" data-edit-workout="${w.id}" title="Eintrag bearbeiten" type="button">✎</button>
          <button class="icon-btn danger" data-del-workout="${w.id}" title="Löschen" type="button">✕</button>
        </div>
      </div>
    `;
  }

  // =========================================================
  // 10. RENDER: TAB 2 — QUESTS (KNIE, OBERKÖRPER, HANDSTAND)
  // =========================================================
  function renderQuests() {
    return `
      <div class="seg-tabs">
        <button class="seg-btn ${questSubTab === 'knee' ? 'active' : ''}" data-qtab="knee" type="button">KNIE-REHA</button>
        <button class="seg-btn ${questSubTab === 'upper' ? 'active' : ''}" data-qtab="upper" type="button">OBERKÖRPER</button>
        <button class="seg-btn ${questSubTab === 'handstand' ? 'active' : ''}" data-qtab="handstand" type="button">HANDSTAND</button>
      </div>
      ${questSubTab === 'knee' ? renderKneeQuest() : questSubTab === 'upper' ? renderUpperQuest() : renderHandstandQuest()}
    `;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function formatPresetLabel(sec) {
    return sec >= 120 && sec % 60 === 0 ? `${sec / 60} Min` : `${sec}s`;
  }

  function renderCountdownBox(presets, title) {
    return `
      <div class="timer-box">
        <div>
          <div class="text-muted" style="font-size:11px;letter-spacing:1px;text-transform:uppercase;">${title}</div>
          <div id="countdownDisplay" class="timer-readout">${formatMMSS(countdown.remaining)}</div>
        </div>
        <div class="timer-presets">
          ${presets.map((p) => `<button class="btn-chip" data-timer-set="${p}" type="button">${formatPresetLabel(p)}</button>`).join('')}
          <button id="btnTimerToggle" class="btn btn-sm ${countdown.running ? 'btn-danger' : 'btn-primary'}" type="button">${countdown.running ? 'STOPP' : 'START'}</button>
          <button id="btnTimerReset" class="btn btn-sm btn-muted" type="button">↺</button>
        </div>
      </div>
    `;
  }

  function renderPlanBar(mode) {
    const list = mode === 'knee' ? state.kneeTemplates : state.upperTemplates;
    const active = getActiveTemplate(mode);
    return `
      <div class="plan-bar">
        <div class="plan-bar-top">
          <span class="plan-bar-label">TRAININGSPLAN-VORLAGE (${list.length})</span>
          <span class="badge green">AUTO-SAVE AKTIV</span>
        </div>
        <div class="plan-bar-row">
          <select class="plan-select" data-plan-select="${mode}">
            ${list.map((t) => `<option value="${escapeHTML(t.id)}" ${t.id === active.id ? 'selected' : ''}>${escapeHTML(t.name)}</option>`).join('')}
          </select>
          <div class="plan-actions">
            <button class="btn-chip btn-cyan" data-plan-new="${mode}" title="Neuen Plan anlegen" type="button">+ NEU</button>
            <button class="icon-btn" data-plan-rename="${mode}" title="Plan umbenennen" type="button">✎</button>
            <button class="icon-btn" data-plan-dup="${mode}" title="Plan duplizieren" type="button">❐</button>
            <button class="icon-btn danger" data-plan-del="${mode}" ${list.length <= 1 ? 'disabled' : ''} title="Plan löschen" type="button">✕</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderEditBanner(mode, dateStr) {
    return `
      <div class="edit-banner">
        <div class="edit-banner-top">
          <span class="edit-banner-title">✎ BEARBEITUNGSMODUS // EINTRAG VOM ${formatDateDE(dateStr)}</span>
          <button class="btn-chip" data-cancel-edit="${mode}" type="button">ABBRECHEN</button>
        </div>
        <div class="edit-banner-sub">Übungen, Sätze oder Werte frei anpassen, hinzufügen oder löschen. Deine Trainingsplan-Vorlagen bleiben unverändert.</div>
      </div>
    `;
  }

  function renderKneeQuest() {
    const isEditing = !!kneeDraft.editingWorkoutId;
    const angleWarn = kneeDraft.angle > 60 ? '<span class="badge amber">⚠ >60°</span>' : '<span class="badge green">OK</span>';
    const activePlan = getActiveTemplate('knee');
    return `
      <section class="sys-card ${isEditing ? 'amber' : ''}">
        <div class="section-label ${isEditing ? 'amber' : ''}">
          <span>[REHA-PROTOKOLL // KNIE RECHTS]</span>
          <span class="badge ${isEditing ? 'amber' : 'green'}">${isEditing ? 'BEARBEITEN' : escapeHTML(activePlan.name)}</span>
        </div>

        ${isEditing ? renderEditBanner('knee', kneeDraft.date) : renderPlanBar('knee')}

        ${isEditing ? `
          <div class="field mb-8">
            <label><span>Titel des Eintrags</span></label>
            <input id="kneeEditTitle" type="text" value="${escapeHTML(kneeDraft.editingTitle)}" placeholder="Knie-Reha" />
          </div>
        ` : ''}

        <div class="field-row">
          <div class="field">
            <label><span>Datum</span></label>
            <input id="kneeDate" type="date" value="${kneeDraft.date}" />
          </div>
          <div class="field">
            <label><span>Kniewinkel: <strong id="kneeAngleVal">${kneeDraft.angle}°</strong></span>${angleWarn}</label>
            <input id="kneeAngle" type="range" min="30" max="110" step="5" value="${kneeDraft.angle}" />
          </div>
        </div>

        <div class="field-row">
          <div class="field">
            <label><span>Trainingsschmerz (0–10)</span><strong id="kneePainTVal">${kneeDraft.painTraining} / 10</strong></label>
            <input id="kneePainT" type="range" min="0" max="10" value="${kneeDraft.painTraining}" />
          </div>
          <div class="field">
            <label>
              <span>24h-Schmerz (optional)</span>
              <strong id="kneePain24Val">${kneeDraft.pain24h === null ? 'Offen' : kneeDraft.pain24h + ' / 10'}</strong>
            </label>
            <div class="flex-gap">
              <input id="kneePain24" type="range" min="0" max="10" value="${kneeDraft.pain24h ?? 1}" style="flex:1" />
              <button id="btnKnee24Clear" class="btn-chip" type="button">${kneeDraft.pain24h === null ? 'OFFEN' : 'LEEREN'}</button>
            </div>
          </div>
        </div>

        ${!isEditing ? renderCountdownBox([45, 60, 90, 300, 600], 'Wall-Sit / Ergometer Timer') : ''}

        <div id="kneeExercisesList">
          ${kneeDraft.exercises.length
            ? kneeDraft.exercises.map((ex, idx) => renderExerciseCard('knee', ex, idx, kneeDraft.exercises.length)).join('')
            : '<div class="text-muted mb-8">Noch keine Übungen in diesem Eintrag. Füge unten Aufwärm- oder Hauptübungen hinzu.</div>'}
        </div>

        <div class="flex-gap mt-8">
          <button id="btnAddKneeWarmup" class="btn btn-sm btn-amber" type="button">+ Aufwärmübung</button>
          <button id="btnAddKneeEx" class="btn btn-sm" type="button">+ Hauptübung</button>
        </div>

        <div class="field mt-12">
          <label><span>Notizen (z. B. Physio-Feedback)</span></label>
          <textarea id="kneeNotes" rows="2" placeholder="Wie hat die Patellarsehne reagiert?">${escapeHTML(kneeDraft.notes)}</textarea>
        </div>

        ${isEditing ? `
          <div class="edit-action-row">
            <button class="btn btn-muted" data-cancel-edit="knee" type="button">ABBRECHEN</button>
            <button id="btnSaveKnee" class="btn btn-primary" type="button">ÄNDERUNGEN SPEICHERN</button>
          </div>
        ` : `
          <button id="btnSaveKnee" class="btn btn-primary btn-block mt-12" type="button">${escapeHTML(activePlan.name)} ABSCHLIESSEN & SPEICHERN</button>
        `}
      </section>
    `;
  }

  function renderUpperQuest() {
    const isEditing = !!upperDraft.editingWorkoutId;
    const activePlan = getActiveTemplate('upper');
    return `
      <section class="sys-card ${isEditing ? 'amber' : ''}">
        <div class="section-label ${isEditing ? 'amber' : ''}">
          <span>[KRAFT-DUNGEON // OBERKÖRPER GYM]</span>
          <span class="badge ${isEditing ? 'amber' : ''}">${isEditing ? 'BEARBEITEN' : escapeHTML(activePlan.name)}</span>
        </div>

        ${isEditing ? renderEditBanner('upper', upperDraft.date) : renderPlanBar('upper')}

        <div class="field-row">
          ${isEditing ? `
            <div class="field">
              <label><span>Titel des Eintrags</span></label>
              <input id="upperEditTitle" type="text" value="${escapeHTML(upperDraft.editingTitle)}" placeholder="Oberkörper (Gym)" />
            </div>
          ` : ''}
          <div class="field">
            <label><span>Datum</span></label>
            <input id="upperDate" type="date" value="${upperDraft.date}" />
          </div>
        </div>

        ${!isEditing ? renderCountdownBox([60, 90, 120, 300, 600], 'Satz-Pause / Warm-up Timer') : ''}

        <div id="upperExercisesList">
          ${upperDraft.exercises.length
            ? upperDraft.exercises.map((ex, idx) => renderExerciseCard('upper', ex, idx, upperDraft.exercises.length)).join('')
            : '<div class="text-muted mb-8">Noch keine Übungen in diesem Eintrag. Füge unten Aufwärm- oder Hauptübungen hinzu.</div>'}
        </div>

        <div class="flex-gap mt-8">
          <button id="btnAddUpperWarmup" class="btn btn-sm btn-amber" type="button">+ Aufwärmübung</button>
          <button id="btnAddUpperEx" class="btn btn-sm" type="button">+ Hauptübung</button>
        </div>

        <div class="field mt-12">
          <label><span>Session-Notizen</span></label>
          <textarea id="upperNotes" rows="2" placeholder="Pump, Technik, nächstes Gewichtsziel...">${escapeHTML(upperDraft.notes)}</textarea>
        </div>

        ${isEditing ? `
          <div class="edit-action-row">
            <button class="btn btn-muted" data-cancel-edit="upper" type="button">ABBRECHEN</button>
            <button id="btnSaveUpper" class="btn btn-primary" type="button">ÄNDERUNGEN SPEICHERN</button>
          </div>
        ` : `
          <button id="btnSaveUpper" class="btn btn-primary btn-block mt-12" type="button">${escapeHTML(activePlan.name)} ABSCHLIESSEN & SPEICHERN</button>
        `}
      </section>
    `;
  }

  function renderExerciseCard(mode, ex, exIdx, totalLen) {
    const isKnee = mode === 'knee';
    const isWarmup = !!ex.isWarmup;
    const prev = !isKnee ? getLastExerciseLog(ex.name) : null;
    const unitLabel = ex.metric === 'min' ? 'Min.' : ex.metric === 'sec' ? 'Sek.' : 'Wdh.';
    const weightLabel = ex.metric === 'min' ? 'W / St.' : 'kg';
    const valStep = ex.metric === 'min' ? '0.5' : '1';
    const showRir = !isKnee && !isWarmup && ex.metric === 'reps';

    const rowCls = showRir
      ? (ex.useWeight ? 'set-row' : 'set-row no-weight')
      : (ex.useWeight ? 'set-row knee-weight' : 'set-row knee-no-weight');

    return `
      <div class="ex-card ${isWarmup ? 'warmup' : ''}">
        <div class="ex-header">
          <div>
            <div class="ex-name">
              ${isWarmup ? '<span class="badge amber" style="margin-right:6px;font-size:10px;vertical-align:middle;">WARM-UP</span>' : ''}
              ${escapeHTML(ex.name)}
            </div>
            <div class="ex-meta">${escapeHTML(ex.target)}${ex.badge ? ' • ' + escapeHTML(ex.badge) : ''}</div>
          </div>
          <div class="ex-controls">
            <button class="icon-btn" data-ex-edit="${mode}:${exIdx}" title="Bearbeiten" type="button">✎</button>
            <button class="icon-btn" data-ex-move="${mode}:${exIdx}:-1" ${exIdx === 0 ? 'disabled' : ''} title="Nach oben" type="button">↑</button>
            <button class="icon-btn" data-ex-move="${mode}:${exIdx}:1" ${exIdx === totalLen - 1 ? 'disabled' : ''} title="Nach unten" type="button">↓</button>
            <button class="icon-btn danger" data-ex-del="${mode}:${exIdx}" title="Entfernen" type="button">✕</button>
          </div>
        </div>
        ${prev ? `<div class="ex-prev">Vorher (${formatDateDE(prev.date)}): ${escapeHTML(prev.summary)}</div>` : ''}

        <div class="set-table">
          <div class="${rowCls} set-head">
            <span style="text-align:center">#</span>
            ${ex.useWeight ? `<span>${weightLabel}</span>` : ''}
            <span>${unitLabel}</span>
            ${showRir ? '<span>RIR</span>' : ''}
            <span style="text-align:center">OK</span>
          </div>
          ${ex.sets.map((s, sIdx) => `
            <div class="${rowCls}">
              <span class="set-idx">${sIdx + 1}</span>
              ${ex.useWeight ? `<input type="number" step="0.25" value="${s.weight}" data-set-field="${mode}:${exIdx}:${sIdx}:weight" />` : ''}
              <input type="number" step="${valStep}" value="${s.reps}" data-set-field="${mode}:${exIdx}:${sIdx}:reps" />
              ${showRir ? `<input type="number" step="1" min="0" max="5" value="${s.rir === '' ? '' : s.rir}" data-set-field="${mode}:${exIdx}:${sIdx}:rir" />` : ''}
              <button class="set-check ${s.done ? 'done' : ''}" data-set-done="${mode}:${exIdx}:${sIdx}" type="button">${s.done ? '✓' : '○'}</button>
            </div>
          `).join('')}
        </div>

        <div class="flex-gap">
          <button class="btn-chip" data-set-add="${mode}:${exIdx}" type="button">+ Satz</button>
          ${ex.sets.length > 1 ? `<button class="btn-chip" data-set-rem="${mode}:${exIdx}" type="button">− Satz</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderHandstandQuest() {
    const isEditing = !!hsDraft.editingWorkoutId;
    const activeNode = ALL_HANDSTAND_NODES.find((n) => n.id === hsDraft.nodeId) || ALL_HANDSTAND_NODES[1];
    const top3 = [...hsDraft.attempts]
      .map((a) => Number(a.duration) || 0)
      .sort((a, b) => b - a)
      .slice(0, 3);
    const avgTop3 = top3.length ? (top3.reduce((a, b) => a + b, 0) / top3.length).toFixed(1) : '0.0';

    const warmups = [
      'Handgelenk-Mobilisation (Kreisen, Finger-Pushups, 3 Min.)',
      'Schulter-Öffnung & Scapula Elevation',
      'Hollow-Body Core-Aktivierung (2 × 20s)'
    ];

    return `
      <section class="sys-card ${isEditing ? 'amber' : ''}">
        <div class="section-label ${isEditing ? 'amber' : ''}">
          <span>[SKILL-TRAINING // HANDSTAND]</span>
          <span class="badge amber">${isEditing ? 'BEARBEITEN' : `TOP-3 Ø: ${avgTop3}s`}</span>
        </div>

        ${isEditing ? renderEditBanner('handstand', hsDraft.date) : ''}

        ${isEditing ? `
          <div class="field mb-8">
            <label><span>Titel des Eintrags</span></label>
            <input id="hsEditTitle" type="text" value="${escapeHTML(hsDraft.editingTitle)}" placeholder="Handstand-Session" />
          </div>
        ` : ''}

        <div class="field-row">
          <div class="field">
            <label><span>Datum</span></label>
            <input id="hsDate" type="date" value="${hsDraft.date}" />
          </div>
          <div class="field">
            <label><span>Aktiver 4×3 Skill-Node</span></label>
            <select id="hsNodeSelect">
              ${HANDSTAND_STAGES.map((st) => `
                <optgroup label="${escapeHTML(st.title)}">
                  ${st.nodes.map((n) => `<option value="${n.id}" ${n.id === hsDraft.nodeId ? 'selected' : ''}>${n.id} — ${escapeHTML(n.name)}</option>`).join('')}
                </optgroup>
              `).join('')}
            </select>
          </div>
        </div>
        <div class="text-muted mb-8">Ziel: <strong style="color:#fff">${escapeHTML(activeNode.target)}</strong></div>

        <div class="ex-card">
          <div class="section-label" style="margin-bottom:6px;"><span>WARMUP-CHECKLISTE</span></div>
          ${warmups.map((w, i) => `
            <label style="display:flex;align-items:center;gap:8px;margin-bottom:6px;cursor:pointer;">
              <input type="checkbox" data-hs-check="${i}" ${hsDraft.checklist[i] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--cyan)" />
              <span>${w}</span>
            </label>
          `).join('')}
        </div>

        <div class="timer-box">
          <div>
            <div class="text-muted" style="font-size:11px;letter-spacing:1px;">VERSUCH-STOPPUHR (0.1s)</div>
            <div id="hsStopwatchDisplay" class="timer-readout">${stopwatch.elapsed.toFixed(1)}s</div>
          </div>
          <div class="flex-gap">
            <button id="btnHsSwToggle" class="btn ${stopwatch.running ? 'btn-danger' : 'btn-primary'}" type="button">${stopwatch.running ? 'STOPP & LOGGEN' : 'START'}</button>
            <button id="btnHsManualAdd" class="btn btn-sm" type="button">+ MANUELL</button>
          </div>
        </div>

        <div class="ex-card">
          <div class="section-label">
            <span>VERSUCHE DIESER SESSION (${hsDraft.attempts.length})</span>
            <span class="badge muted">TOP-3 Ø: ${avgTop3}s</span>
          </div>
          ${hsDraft.attempts.length === 0 ? '<div class="text-muted">Noch keine Versuche geloggt. Stoppuhr starten oder manuell hinzufügen.</div>' : ''}
          ${hsDraft.attempts.map((a, idx) => `
            <div class="log-item cat-handstand" style="margin-bottom:6px;">
              <div style="flex:1;min-width:110px;">
                <div class="log-title">#${idx + 1}</div>
                <div class="log-sub">${escapeHTML(a.drill)}</div>
              </div>
              <div class="flex-gap">
                <input class="hs-dur-input" type="number" step="0.1" min="0.1" value="${Number(a.duration).toFixed(1)}" data-hs-dur="${idx}" title="Dauer in Sekunden" />
                <span class="text-muted" style="font-size:12px;">s</span>
                <select data-hs-qual="${idx}" style="width:66px;padding:4px 6px;font-size:13px;">
                  ${[1,2,3,4,5].map((q) => `<option value="${q}" ${Number(a.quality) === q ? 'selected' : ''}>★${q}</option>`).join('')}
                </select>
                <button class="icon-btn danger" data-hs-del="${idx}" type="button">✕</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="field-row">
          <div class="field">
            <label><span>Handgelenk-Belastung (0–10)</span><strong id="hsWristVal">${hsDraft.wristPain} / 10</strong></label>
            <input id="hsWrist" type="range" min="0" max="10" value="${hsDraft.wristPain}" />
          </div>
          <div class="field">
            <label><span>Schulter-Ermüdung (0–10)</span><strong id="hsShoulderVal">${hsDraft.shoulderPain} / 10</strong></label>
            <input id="hsShoulder" type="range" min="0" max="10" value="${hsDraft.shoulderPain}" />
          </div>
        </div>

        <div class="field">
          <label><span>Notizen</span></label>
          <textarea id="hsNotes" rows="2" placeholder="Balancegefühl, Core, Handgelenke...">${escapeHTML(hsDraft.notes)}</textarea>
        </div>

        ${isEditing ? `
          <div class="edit-action-row">
            <button class="btn btn-muted" data-cancel-edit="handstand" type="button">ABBRECHEN</button>
            <button id="btnSaveHs" class="btn btn-primary" type="button">ÄNDERUNGEN SPEICHERN</button>
          </div>
        ` : `
          <button id="btnSaveHs" class="btn btn-primary btn-block mt-12" type="button">HANDSTAND-SESSION SPEICHERN</button>
        `}
      </section>
    `;
  }

  // =========================================================
  // 11. RENDER: TAB 3 — SKILLS (4x3 TREE & DYNAMIC MILESTONES)
  // =========================================================
  function renderSkills() {
    const milestones = STRENGTH_MILESTONE_DEFS.map(getStrengthMilestoneProgress);

    return `
      <section class="sys-card">
        <div class="section-label">
          <span>[HANDSTAND SKILL-TREE // 4×3]</span>
          <span class="badge">TIPPEN ZUM STATUSWECHSEL</span>
        </div>
        <div class="text-muted mb-8">Tippe auf einen Knoten, um ihn zwischen <strong>OFFEN → AKTIV → GEMEISTERT (+120 XP)</strong> umzuschalten.</div>
        ${HANDSTAND_STAGES.map((stage) => `
          <div class="stage-card">
            <div class="stage-head">
              <div class="stage-title">${stage.title}</div>
              <span class="badge muted">${stage.nodes.filter((n) => state.handstandNodes[n.id] === 'mastered').length} / 3</span>
            </div>
            <div class="node-list">
              ${stage.nodes.map((n) => {
                const st = state.handstandNodes[n.id] || 'open';
                const badgeCls = st === 'mastered' ? 'green' : st === 'active' ? '' : 'muted';
                const label = st === 'mastered' ? 'GEMEISTERT' : st === 'active' ? 'AKTIV' : 'OFFEN';
                return `
                  <div class="skill-node ${st}" data-toggle-node="${n.id}" style="cursor:pointer;">
                    <div class="node-id">${n.id}</div>
                    <div class="node-info">
                      <div class="node-name">${escapeHTML(n.name)}</div>
                      <div class="node-target">${escapeHTML(n.target)}</div>
                    </div>
                    <div class="flex-gap">
                      <span class="badge ${badgeCls}">${label}</span>
                      <button class="btn-chip" data-train-node="${n.id}" title="Im Handstand-Tracker starten" type="button">▶</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </section>

      <section class="sys-card">
        <div class="section-label">
          <span>[KRAFT-MEILENSTEINE // AUTO-ESKALATION]</span>
          <span class="badge green">UNBEGRENZTE STUFEN</span>
        </div>
        <div class="text-muted mb-8">Sobald du eine Stufe im Gym knackst, schaltet das System automatisch die nächste Stufe (auch über Stufe V hinaus) frei.</div>
        ${milestones.map((m) => `
          <div class="ms-row">
            <div class="ms-top">
              <div>
                <strong>${escapeHTML(m.def.title)}</strong>
                <span class="badge ${m.nextTier.dynamic ? 'amber' : ''}" style="margin-left:6px;">ZIEL STUFE ${m.tierLabel}</span>
              </div>
              <span class="text-muted">PR: <strong style="color:#fff">${m.bestWeight ? m.bestWeight + ' kg × ' + m.bestReps : '—'}</strong></span>
            </div>
            <div class="xp-bar-wrap">
              <div class="xp-bar-fill ${m.pct >= 85 ? 'green' : ''}" style="width:${m.pct}%"></div>
            </div>
            <div class="xp-meta">
              <span>Abgeschlossen: ${m.clearedCount} Stufen</span>
              <span>Nächstes Ziel: ${escapeHTML(m.nextTier.label)} (${m.pct}%)</span>
            </div>
          </div>
        `).join('')}
      </section>

      <section class="sys-card" style="opacity:0.82;">
        <div class="section-label">
          <span>[VERSIEGELTE SKILL-BÄUME]</span>
          <span class="badge muted">ZUKÜNFTIGE EXPANSION</span>
        </div>
        <div class="grid-3">
          <div class="stat-box sealed">
            <div class="stat-code">SKILL 02</div>
            <div style="font-weight:700;margin:4px 0;">L-Sit & Compression</div>
            <div class="stat-desc">[VERSIEGELT] Kniefreundlich</div>
          </div>
          <div class="stat-box sealed">
            <div class="stat-code">SKILL 03</div>
            <div style="font-weight:700;margin:4px 0;">Press to HS / HSPU</div>
            <div class="stat-desc">[VERSIEGELT] Nach Stufe 3</div>
          </div>
          <div class="stat-box sealed">
            <div class="stat-code">SKILL 04</div>
            <div style="font-weight:700;margin:4px 0;">Muscle-Up / Front Lever</div>
            <div class="stat-desc">[VERSIEGELT] Calisthenics</div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================
  // 12. RENDER: TAB 4 — PHYSIO & TELEMETRIE
  // =========================================================
  function renderKneeSVGChart() {
    const logs = state.workouts
      .filter((w) => w.hasKnee && w.knee)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (logs.length < 2) return '<div class="text-muted">Mindestens 2 Knie-Sessions für Verlauf nötig.</div>';

    const W = 520, H = 180, padL = 32, padR = 16, padT = 18, padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xAt = (i) => padL + (i / (logs.length - 1)) * plotW;
    const yPain = (v) => padT + plotH - (Math.min(10, Math.max(0, v)) / 10) * plotH;
    const yAngle = (v) => padT + plotH - (Math.min(100, Math.max(0, v)) / 100) * plotH;

    const painTPts = logs.map((l, i) => `${xAt(i).toFixed(1)},${yPain(l.knee.painTraining || 0).toFixed(1)}`).join(' ');
    const pain24Pts = logs
      .map((l, i) => (l.knee.pain24h !== null && l.knee.pain24h !== undefined ? `${xAt(i).toFixed(1)},${yPain(l.knee.pain24h).toFixed(1)}` : null))
      .filter(Boolean)
      .join(' ');
    const anglePts = logs.map((l, i) => `${xAt(i).toFixed(1)},${yAngle(l.knee.angle || 50).toFixed(1)}`).join(' ');

    return `
      <div class="chart-wrap">
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}">
          ${[0, 2, 5, 8, 10].map((v) => `
            <line x1="${padL}" y1="${yPain(v)}" x2="${W - padR}" y2="${yPain(v)}" stroke="rgba(138,180,222,0.22)" stroke-width="1" />
            <text x="6" y="${yPain(v) + 4}" fill="#b5cadf" font-size="10">${v}</text>
          `).join('')}
          <polyline fill="none" stroke="#ffbe2e" stroke-width="1.8" stroke-dasharray="4 3" points="${anglePts}" />
          <polyline fill="none" stroke="#22e8ff" stroke-width="2.4" points="${painTPts}" />
          ${pain24Pts ? `<polyline fill="none" stroke="#10f296" stroke-width="2.4" points="${pain24Pts}" />` : ''}
          ${logs.map((l, i) => `
            <circle cx="${xAt(i)}" cy="${yPain(l.knee.painTraining || 0)}" r="3.5" fill="#22e8ff" />
            ${l.knee.pain24h !== null && l.knee.pain24h !== undefined ? `<circle cx="${xAt(i)}" cy="${yPain(l.knee.pain24h)}" r="3.5" fill="#10f296" />` : ''}
            <text x="${xAt(i)}" y="${H - 8}" text-anchor="middle" fill="#b5cadf" font-size="10">${l.date.slice(5)}</text>
          `).join('')}
        </svg>
      </div>
      <div class="flex-gap mt-8" style="font-size:12px;">
        <span style="color:#22e8ff;">● Trainingsschmerz (0–10)</span>
        <span style="color:#10f296;">● 24h-Schmerz (0–10)</span>
        <span style="color:#ffbe2e;">--- Kniewinkel (Skala ×10°)</span>
      </div>
    `;
  }

  function toISODate(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function renderHistoryCalendar() {
    const monthNames = [
      'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
      'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
    ];
    const today = todayISO();

    // Index workouts & physio by date
    const byDate = {};
    state.workouts.forEach((w) => {
      if (!byDate[w.date]) byDate[w.date] = { workouts: [], physio: [] };
      byDate[w.date].workouts.push(w);
    });
    state.physioDates.forEach((p) => {
      if (!byDate[p.date]) byDate[p.date] = { workouts: [], physio: [] };
      byDate[p.date].physio.push(p);
    });

    // Monthly totals for currently displayed month
    const monthPrefix = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-`;
    let mKnee = 0, mUpper = 0, mHs = 0, mPhysio = 0;
    state.workouts.forEach((w) => {
      if (!w.date.startsWith(monthPrefix)) return;
      if (w.hasKnee) mKnee++;
      if (w.hasUpper) mUpper++;
      if (w.hasHandstand) mHs++;
    });
    state.physioDates.forEach((p) => {
      if (p.date.startsWith(monthPrefix)) mPhysio++;
    });

    // Build Monday-first 6-row or 5-row calendar grid
    const firstDayOfMonth = new Date(calendarYear, calendarMonth, 1);
    const startWeekday = (firstDayOfMonth.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

    const cells = [];
    for (let i = 0; i < totalCells; i++) {
      const dayOffset = i - startWeekday + 1;
      const cellDateObj = new Date(calendarYear, calendarMonth, dayOffset);
      const cy = cellDateObj.getFullYear();
      const cm = cellDateObj.getMonth();
      const cd = cellDateObj.getDate();
      const iso = toISODate(cy, cm, cd);
      const isOutside = cm !== calendarMonth;
      const entry = byDate[iso] || { workouts: [], physio: [] };

      const hasKnee = entry.workouts.some((w) => w.hasKnee);
      const hasUpper = entry.workouts.some((w) => w.hasUpper);
      const hasHs = entry.workouts.some((w) => w.hasHandstand);
      const hasPhysio = entry.physio.length > 0;
      const hasAny = entry.workouts.length > 0 || hasPhysio;

      const cls = [
        'cal-cell',
        isOutside ? 'outside' : '',
        hasAny ? 'has-events' : '',
        hasPhysio ? 'has-physio' : '',
        iso === today ? 'today' : '',
        iso === selectedCalendarDate ? 'selected' : ''
      ].filter(Boolean).join(' ');

      const dots = [
        hasKnee ? '<span class="cal-dot knee" title="Knie-Reha"></span>' : '',
        hasUpper ? '<span class="cal-dot upper" title="Oberkörper Gym"></span>' : '',
        hasHs ? '<span class="cal-dot handstand" title="Handstand"></span>' : '',
        hasPhysio ? '<span class="cal-dot physio" title="Physio-Termin"></span>' : ''
      ].join('');

      cells.push(`
        <button class="${cls}" data-cal-day="${iso}" type="button">
          <span class="cal-day-num">${cd}</span>
          <span class="cal-dots">${dots}</span>
        </button>
      `);
    }

    // Selected day details
    const selEntry = byDate[selectedCalendarDate] || { workouts: [], physio: [] };

    return `
      <div class="cal-header">
        <button id="btnCalPrev" class="icon-btn" title="Vorheriger Monat" type="button">◀</button>
        <div class="cal-month-title">${monthNames[calendarMonth]} ${calendarYear}</div>
        <button id="btnCalToday" class="btn-chip" type="button">HEUTE</button>
        <button id="btnCalNext" class="icon-btn" title="Nächster Monat" type="button">▶</button>
      </div>

      <div class="cal-summary">
        <div class="cal-sum-pill">
          <div class="cal-sum-num" style="color:var(--green)">${mKnee}</div>
          <div class="cal-sum-lbl">Knie</div>
        </div>
        <div class="cal-sum-pill">
          <div class="cal-sum-num" style="color:var(--cyan)">${mUpper}</div>
          <div class="cal-sum-lbl">Gym</div>
        </div>
        <div class="cal-sum-pill">
          <div class="cal-sum-num" style="color:var(--amber)">${mHs}</div>
          <div class="cal-sum-lbl">Handstand</div>
        </div>
        <div class="cal-sum-pill">
          <div class="cal-sum-num" style="color:var(--violet)">${mPhysio}</div>
          <div class="cal-sum-lbl">Physio</div>
        </div>
      </div>

      <div class="cal-weekdays">
        ${['MO', 'DI', 'MI', 'DO', 'FR', 'SA', 'SO'].map((d) => `<div class="cal-weekday">${d}</div>`).join('')}
      </div>

      <div class="cal-grid">
        ${cells.join('')}
      </div>

      <div class="cal-legend">
        <span class="cal-legend-item"><span class="cal-dot knee"></span> Knie-Reha</span>
        <span class="cal-legend-item"><span class="cal-dot upper"></span> Gym</span>
        <span class="cal-legend-item"><span class="cal-dot handstand"></span> Handstand</span>
        <span class="cal-legend-item"><span class="cal-dot physio"></span> Physio</span>
      </div>

      <div class="cal-detail-box">
        <div class="section-label" style="margin-bottom:8px;">
          <span>[TAGESDETAILS // ${formatDateDE(selectedCalendarDate)}]</span>
          <span class="badge muted">${selEntry.workouts.length + selEntry.physio.length} EINTRÄGE</span>
        </div>

        ${selEntry.physio.map((p) => `
          <div class="log-item cat-physio">
            <div>
              <div class="log-title">Physio-Termin</div>
              <div class="log-sub">${escapeHTML(p.note)}</div>
            </div>
            <span class="badge violet">PHYSIO</span>
          </div>
        `).join('')}

        ${selEntry.workouts.map(renderLogRow).join('')}

        ${selEntry.workouts.length === 0 && selEntry.physio.length === 0 ? `
          <div class="text-muted mb-8">Keine Einträge für diesen Tag hinterlegt.</div>
        ` : ''}

        <div class="flex-gap mt-8">
          <button class="btn-chip" data-cal-log="knee" type="button">+ Knie an diesem Tag</button>
          <button class="btn-chip" data-cal-log="upper" type="button">+ Gym</button>
          <button class="btn-chip" data-cal-log="handstand" type="button">+ Handstand</button>
        </div>
      </div>
    `;
  }

  function renderPhysio() {
    const sortedPhysio = [...state.physioDates].sort((a, b) => a.date.localeCompare(b.date));
    const today = todayISO();
    const filtered = state.workouts
      .filter((w) => {
        if (historyFilter === 'knee') return w.hasKnee;
        if (historyFilter === 'upper') return w.hasUpper;
        if (historyFilter === 'handstand') return w.hasHandstand;
        return true;
      })
      .sort((a, b) => (b.date + (b.updatedAt || '')).localeCompare(a.date + (a.updatedAt || '')));

    return `
      <section class="sys-card">
        <div class="section-label">
          <span>[KNIE-TELEMETRIE // SCHMERZ & WINKEL]</span>
        </div>
        ${renderKneeSVGChart()}
      </section>

      <section class="sys-card">
        <div class="section-label">
          <span>[PHYSIO-TERMINE (${sortedPhysio.length})]</span>
          <button id="btnAddPhysio" class="btn-chip btn-cyan" type="button">+ TERMIN</button>
        </div>
        ${sortedPhysio.map((p) => {
          const isPast = p.date < today;
          return `
            <div class="log-item cat-physio" style="${isPast ? 'opacity:0.6' : ''}">
              <div>
                <div class="log-title">${formatDateDE(p.date)} ${isPast ? '<span class="badge muted">ERLEDIGT</span>' : '<span class="badge violet">GEPLANT</span>'}</div>
                <div class="log-sub">${escapeHTML(p.note)}</div>
              </div>
              <button class="icon-btn danger" data-del-physio="${p.id}" type="button">✕</button>
            </div>
          `;
        }).join('')}
      </section>

      <section class="sys-card">
        <div class="section-label">
          <span>[TRAININGS-HISTORIE (${state.workouts.length})]</span>
        </div>

        <div class="view-tabs" role="tablist">
          <button class="view-tab ${historyView === 'list' ? 'active' : ''}" data-hview="list" type="button">☰ LISTE</button>
          <button class="view-tab ${historyView === 'calendar' ? 'active' : ''}" data-hview="calendar" type="button">▦ KALENDER</button>
        </div>

        ${historyView === 'list' ? `
          <div class="flex-gap mb-8">
            ${[['all','ALLE'], ['knee','KNIE'], ['upper','GYM'], ['handstand','HANDSTAND']].map(([k, lbl]) => `
              <button class="btn-chip ${historyFilter === k ? 'btn-cyan' : ''}" data-hfilter="${k}" type="button">${lbl}</button>
            `).join('')}
          </div>
          ${filtered.length ? filtered.map(renderLogRow).join('') : '<div class="text-muted">Keine Einträge für diesen Filter.</div>'}
        ` : renderHistoryCalendar()}
      </section>
    `;
  }

  // =========================================================
  // 13. RENDER: TAB 5 — SYSTEM & PWA
  // =========================================================
  function renderSystem() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

    return `
      <section class="sys-card">
        <div class="section-label">
          <span>[PWA & HANDY-INSTALLATION]</span>
          <span class="badge ${isStandalone ? 'green' : ''}">${isStandalone ? 'INSTALLIERT' : 'BROWSER-MODUS'}</span>
        </div>
        <div class="text-muted mb-8">
          Alle Daten werden lokal auf deinem Gerät gespeichert und funktionieren dank Service Worker auch im Gym komplett offline.
        </div>
        ${deferredInstallPrompt ? `
          <button id="btnInstallMain" class="btn btn-primary btn-block mb-8" type="button">THE SYSTEM AUF GERÄT INSTALLIEREN</button>
        ` : ''}
        <div class="ex-card" style="font-size:13px;">
          <strong>Android (Chrome):</strong> Menü (⋮) → <em>App installieren</em> oder oben auf <em>+ INSTALL</em>.<br/>
          <strong>iPhone (Safari):</strong> Unten auf <em>Teilen (□↑)</em> → <em>Zum Home-Bildschirm</em>.
        </div>
      </section>

      <section class="sys-card">
        <div class="section-label">
          <span>[DATEN-BACKUP // JSON KOMPATIBEL]</span>
        </div>
        <div class="text-muted mb-8">
          100 % kompatibel zu deinem bisherigen Backup-Format (<code>reha-gym-handstand-backup-*.json</code>) inkl. aller Vorlagen & Skill-Tree-Fortschritte.
        </div>
        <div class="grid-2">
          <button id="btnExportJson" class="btn btn-primary btn-sm" type="button">↓ JSON EXPORTIEREN</button>
          <label class="btn btn-sm" style="cursor:pointer;text-align:center;">
            ↑ JSON IMPORTIEREN
            <input id="inputImportJson" type="file" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      </section>

      <section class="sys-card danger">
        <div class="section-label red">
          <span>[SYSTEM-WARTUNG]</span>
        </div>
        <div class="flex-gap">
          <button id="btnResetTemplates" class="btn btn-sm btn-muted" type="button">Vorlagen zurücksetzen</button>
          <button id="btnFactoryReset" class="btn btn-sm btn-danger" type="button">Auf Original-Backup (13 Logs) zurücksetzen</button>
        </div>
      </section>
    `;
  }

  // =========================================================
  // 14. MODALS: EXERCISE CATALOG & EXERCISE EDITOR
  // =========================================================
  function openCatalogModal(mode, initialFilter = 'main') {
    const isKnee = mode === 'knee';
    let catFilter = initialFilter; // 'warmup' | 'main' | 'all'
    const mainLabel = isKnee ? 'KNIE / PHYSIO' : 'OBERKÖRPER';

    const html = `
      <div class="cat-filter-row">
        <button class="btn-chip ${catFilter === 'warmup' ? 'btn-cyan' : ''}" data-cat-tab="warmup" type="button">AUFWÄRMEN</button>
        <button class="btn-chip ${catFilter === 'main' ? 'btn-cyan' : ''}" data-cat-tab="main" type="button">${mainLabel}</button>
        <button class="btn-chip ${catFilter === 'all' ? 'btn-cyan' : ''}" data-cat-tab="all" type="button">ALLE</button>
      </div>
      <input id="catSearch" type="text" placeholder="Übung suchen (z. B. Ergometer, Kabelzug)..." />
      <div id="catList" class="catalog-list"></div>
      <hr style="border:0;border-top:1px solid var(--border);margin:12px 0;" />
      <div class="section-label"><span>EIGENE ÜBUNG DAUERHAFT ANLEGEN</span></div>
      <div class="field mb-8">
        <label><span>Übungsname</span></label>
        <input id="newExName" type="text" placeholder="z. B. Ergometer Intervall oder Kabelzug-Warmup" />
      </div>
      <div class="field-row">
        <div class="field">
          <label><span>Ziel (Text)</span></label>
          <input id="newExTarget" type="text" value="${initialFilter === 'warmup' ? '1 × 10 Min.' : '3 × 10–12 Wdh.'}" />
        </div>
        <div class="field">
          <label><span>Metrik</span></label>
          <select id="newExMetric">
            <option value="reps" ${initialFilter !== 'warmup' ? 'selected' : ''}>Wiederholungen (Wdh.)</option>
            <option value="sec">Sekunden (Sek.)</option>
            <option value="min" ${initialFilter === 'warmup' ? 'selected' : ''}>Minuten (Min.)</option>
          </select>
        </div>
      </div>
      <div class="field-row">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="newExWarmup" type="checkbox" ${initialFilter === 'warmup' ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--amber)" />
          <span>Als Aufwärmübung (Warm-up)</span>
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="newExWeight" type="checkbox" checked style="width:18px;height:18px;accent-color:var(--cyan)" />
          <span>Gewicht / Watt / Stufe</span>
        </label>
      </div>
      <div class="field mb-8">
        <label><span>Technik-Hinweis (Badge)</span></label>
        <input id="newExBadge" type="text" placeholder="z. B. Locker einfahren / Langsam & kontrolliert" />
      </div>
      <button id="btnCreateCustomEx" class="btn btn-primary btn-block btn-sm" type="button">+ IN KATALOG & PLAN ÜBERNEHMEN</button>
    `;

    openModal(initialFilter === 'warmup' ? '[AUFWÄRM-KATALOG]' : (isKnee ? '[KNIE / PHYSIO KATALOG]' : '[OBERKÖRPER KATALOG]'), html, (body) => {
      const listEl = body.querySelector('#catList');
      const searchEl = body.querySelector('#catSearch');
      const metricSel = body.querySelector('#newExMetric');
      const targetInp = body.querySelector('#newExTarget');

      metricSel.addEventListener('change', () => {
        if (metricSel.value === 'min') targetInp.value = '1 × 10 Min.';
        else if (metricSel.value === 'sec') targetInp.value = '3 × 45 Sek.';
        else targetInp.value = '3 × 10–12 Wdh.';
      });

      function getCurrentPool() {
        const mainCatalog = isKnee ? state.kneeCatalog : state.upperCatalog;
        if (catFilter === 'warmup') return state.warmupCatalog;
        if (catFilter === 'main') return mainCatalog;
        return [...state.warmupCatalog, ...mainCatalog];
      }

      function drawList(q = '') {
        const needle = q.trim().toLowerCase();
        const pool = getCurrentPool();
        const items = pool.filter((c) => c.name.toLowerCase().includes(needle) || (c.badge || '').toLowerCase().includes(needle));
        listEl.innerHTML = items.map((c) => {
          const metricTag = c.metric === 'min' ? '<span class="badge">MIN</span>' : c.metric === 'sec' ? '<span class="badge muted">SEK</span>' : '';
          const warmTag = c.isWarmup ? '<span class="badge amber">WARM-UP</span>' : '';
          return `
            <div class="catalog-item">
              <div>
                <div style="font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span>${escapeHTML(c.name)}</span>
                  ${warmTag}${metricTag}
                </div>
                <div class="text-muted" style="font-size:12px;">${escapeHTML(c.target)} ${c.badge ? '• ' + escapeHTML(c.badge) : ''}</div>
              </div>
              <button class="btn btn-sm" data-pick-cat="${escapeHTML(c.name)}" type="button">+</button>
            </div>
          `;
        }).join('') || '<div class="text-muted">Keine Treffer. Unten eigene Übung anlegen.</div>';

        listEl.querySelectorAll('[data-pick-cat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const item = pool.find((c) => c.name === btn.dataset.pickCat);
            if (!item) return;
            addExerciseToDraftAndTemplate(mode, catalogToExercise(item));
            sfxClick();
            closeModal();
            render();
            showToast(`[SYSTEM] "${item.name}" hinzugefügt.`);
          });
        });
      }

      body.querySelectorAll('[data-cat-tab]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          catFilter = tabBtn.dataset.catTab;
          body.querySelectorAll('[data-cat-tab]').forEach((b) => b.classList.toggle('btn-cyan', b.dataset.catTab === catFilter));
          drawList(searchEl.value);
        });
      });

      drawList();
      searchEl.addEventListener('input', () => drawList(searchEl.value));

      body.querySelector('#btnCreateCustomEx').addEventListener('click', () => {
        const name = body.querySelector('#newExName').value.trim();
        if (!name) return showToast('[WARNUNG] Bitte Übungsname eingeben.');
        const metric = body.querySelector('#newExMetric').value;
        const isWarmup = body.querySelector('#newExWarmup').checked;
        const item = {
          name,
          metric,
          useWeight: body.querySelector('#newExWeight').checked,
          isWarmup,
          target: body.querySelector('#newExTarget').value.trim() || (metric === 'min' ? '1 × 10 Min.' : metric === 'sec' ? '3 × 45 Sek.' : '3 × 10 Wdh.'),
          badge: body.querySelector('#newExBadge').value.trim(),
          defaultSets: metric === 'min' ? 1 : (isWarmup ? 2 : 3),
          defaultReps: metric === 'min' ? 10 : metric === 'sec' ? 45 : 10,
          defaultWeight: 0
        };
        if (isWarmup) state.warmupCatalog.unshift(item);
        else if (isKnee) state.kneeCatalog.unshift(item);
        else state.upperCatalog.unshift(item);
        addExerciseToDraftAndTemplate(mode, catalogToExercise(item));
        saveState();
        sfxClick();
        closeModal();
        render();
        showToast(`[SYSTEM] "${name}" im Katalog gespeichert.`);
      });
    });
  }

  function openEditExerciseModal(mode, exIdx) {
    const draft = mode === 'knee' ? kneeDraft : upperDraft;
    const ex = draft.exercises[exIdx];
    if (!ex) return;

    const html = `
      <div class="field mb-8">
        <label><span>Übungsname</span></label>
        <input id="editExName" type="text" value="${escapeHTML(ex.name)}" />
      </div>
      <div class="field-row">
        <div class="field">
          <label><span>Ziel</span></label>
          <input id="editExTarget" type="text" value="${escapeHTML(ex.target)}" />
        </div>
        <div class="field">
          <label><span>Metrik</span></label>
          <select id="editExMetric">
            <option value="reps" ${ex.metric === 'reps' || !ex.metric ? 'selected' : ''}>Wiederholungen (Wdh.)</option>
            <option value="sec" ${ex.metric === 'sec' ? 'selected' : ''}>Sekunden (Sek.)</option>
            <option value="min" ${ex.metric === 'min' ? 'selected' : ''}>Minuten (Min.)</option>
          </select>
        </div>
      </div>
      <div class="field mb-8">
        <label><span>Technik-Hinweis</span></label>
        <input id="editExBadge" type="text" value="${escapeHTML(ex.badge || '')}" />
      </div>
      <div class="field-row" style="margin-bottom:12px;">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="editExWarmup" type="checkbox" ${ex.isWarmup ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--amber)" />
          <span>Aufwärmübung (Warm-up)</span>
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="editExWeight" type="checkbox" ${ex.useWeight ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--cyan)" />
          <span>Gewicht / Watt / Stufe</span>
        </label>
      </div>
      <button id="btnSaveEditEx" class="btn btn-primary btn-block" type="button">${draft.editingWorkoutId ? 'ÜBUNG IM EINTRAG AKTUALISIEREN' : 'ÄNDERUNGEN IN PLAN SPEICHERN'}</button>
    `;

    openModal('[ÜBUNG BEARBEITEN]', html, (body) => {
      body.querySelector('#btnSaveEditEx').addEventListener('click', () => {
        const name = body.querySelector('#editExName').value.trim();
        if (!name) return;
        ex.name = name;
        ex.target = body.querySelector('#editExTarget').value.trim();
        ex.metric = body.querySelector('#editExMetric').value;
        ex.badge = body.querySelector('#editExBadge').value.trim();
        ex.useWeight = body.querySelector('#editExWeight').checked;
        ex.isWarmup = body.querySelector('#editExWarmup').checked;
        syncTemplateFromDraft(mode);
        sfxClick();
        closeModal();
        render();
        showToast(draft.editingWorkoutId ? '[SYSTEM] Übung im Eintrag aktualisiert.' : '[SYSTEM] Übung im aktuellen Plan aktualisiert.');
      });
    });
  }

  function openNewPlanModal(mode) {
    const list = mode === 'knee' ? state.kneeTemplates : state.upperTemplates;
    const defaultName = mode === 'knee' ? `Knie-Reha ${list.length + 1}` : `Oberkörper ${list.length + 1}`;
    const currentPlan = getActiveTemplate(mode);

    const html = `
      <div class="field mb-8">
        <label><span>Name des neuen Trainingsplans</span></label>
        <input id="newPlanName" type="text" value="${escapeHTML(defaultName)}" placeholder="z. B. Knie-Reha 3" />
      </div>
      <div class="field mb-8">
        <label><span>Startinhalt</span></label>
        <select id="newPlanSource">
          <option value="copy">Kopie von „${escapeHTML(currentPlan.name)}“</option>
          <option value="empty">Leerer Plan (selbst zusammenstellen)</option>
        </select>
      </div>
      <button id="btnCreatePlan" class="btn btn-primary btn-block" type="button">PLAN ANLEGEN & AUSWÄHLEN</button>
    `;

    openModal(mode === 'knee' ? '[NEUER KNIE-REHA PLAN]' : '[NEUER OBERKÖRPER PLAN]', html, (body) => {
      body.querySelector('#btnCreatePlan').addEventListener('click', () => {
        const name = body.querySelector('#newPlanName').value.trim();
        if (!name) return showToast('[WARNUNG] Bitte Plannamen eingeben.');
        const src = body.querySelector('#newPlanSource').value;
        const exercises = src === 'copy'
          ? deepClone(currentPlan.exercises).map((ex) => ({ ...ex, sets: ex.sets.map((s) => ({ ...s, done: false })) }))
          : [];
        const newPlan = {
          id: `${mode}-${Date.now()}`,
          name,
          exercises
        };
        if (mode === 'knee') {
          state.kneeTemplates.push(newPlan);
          state.activeKneeTemplateId = newPlan.id;
          kneeDraft.exercises = deepClone(newPlan.exercises);
        } else {
          state.upperTemplates.push(newPlan);
          state.activeUpperTemplateId = newPlan.id;
          upperDraft.exercises = deepClone(newPlan.exercises);
        }
        saveState();
        sfxLevelUp();
        closeModal();
        render();
        showToast(`[SYSTEM] Plan „${name}“ erstellt.`);
      });
    });
  }

  function openRenamePlanModal(mode) {
    const plan = getActiveTemplate(mode);
    const html = `
      <div class="field mb-8">
        <label><span>Neuer Name</span></label>
        <input id="renamePlanInput" type="text" value="${escapeHTML(plan.name)}" />
      </div>
      <button id="btnRenamePlanSave" class="btn btn-primary btn-block" type="button">UMBENENNEN</button>
    `;
    openModal('[PLAN UMBENENNEN]', html, (body) => {
      body.querySelector('#btnRenamePlanSave').addEventListener('click', () => {
        const name = body.querySelector('#renamePlanInput').value.trim();
        if (!name) return;
        plan.name = name;
        saveState();
        sfxClick();
        closeModal();
        render();
        showToast(`[SYSTEM] Plan umbenannt in „${name}“.`);
      });
    });
  }

  function openAddPhysioModal() {
    const html = `
      <div class="field mb-8">
        <label><span>Datum</span></label>
        <input id="phDate" type="date" value="${todayISO()}" />
      </div>
      <div class="field mb-8">
        <label><span>Notiz / Fokus</span></label>
        <input id="phNote" type="text" placeholder="z. B. Physiotherapie Knie – Progression" />
      </div>
      <button id="btnSavePh" class="btn btn-primary btn-block" type="button">TERMIN SPEICHERN</button>
    `;
    openModal('[PHYSIO-TERMIN HINZUFÜGEN]', html, (body) => {
      body.querySelector('#btnSavePh').addEventListener('click', () => {
        const date = body.querySelector('#phDate').value;
        const note = body.querySelector('#phNote').value.trim() || 'Physiotherapie Knie';
        if (!date) return;
        state.physioDates.push({ id: 'ph-' + Date.now(), date, note });
        saveState();
        sfxClick();
        closeModal();
        render();
        showToast('[SYSTEM] Physio-Termin gespeichert.');
      });
    });
  }

  function openManualHsModal() {
    const html = `
      <div class="field-row">
        <div class="field">
          <label><span>Dauer (Sekunden)</span></label>
          <input id="manHsDur" type="number" step="0.1" value="3.5" />
        </div>
        <div class="field">
          <label><span>Qualität (1–5)</span></label>
          <select id="manHsQual">
            <option value="5">★ 5 (Sehr sauber)</option>
            <option value="4" selected>★ 4 (Gut)</option>
            <option value="3">★ 3 (Okay)</option>
            <option value="2">★ 2 (Wackelig)</option>
            <option value="1">★ 1 (Abgebrochen)</option>
          </select>
        </div>
      </div>
      <button id="btnSaveManHs" class="btn btn-primary btn-block" type="button">VERSUCH LOGGEN</button>
    `;
    openModal('[HANDSTAND-VERSUCH LOGGEN]', html, (body) => {
      body.querySelector('#btnSaveManHs').addEventListener('click', () => {
        const dur = Math.max(0.1, Number(body.querySelector('#manHsDur').value) || 0);
        const qual = Number(body.querySelector('#manHsQual').value) || 4;
        const node = ALL_HANDSTAND_NODES.find((n) => n.id === hsDraft.nodeId) || ALL_HANDSTAND_NODES[1];
        hsDraft.attempts.push({
          id: 'att-' + Date.now(),
          drill: node.drill,
          duration: Number(dur.toFixed(1)),
          mode: 'abloesen',
          quality: qual
        });
        sfxClick();
        closeModal();
        render();
      });
    });
  }

  // =========================================================
  // 15. TEMPLATE SYNC HELPERS (MULTI-PLAN)
  // =========================================================
  function syncTemplateFromDraft(mode) {
    const draft = mode === 'knee' ? kneeDraft : upperDraft;
    // Never overwrite reusable training templates while editing a saved historical entry
    if (draft.editingWorkoutId) return;
    const tpl = deepClone(draft.exercises).map((ex) => ({
      ...ex,
      sets: ex.sets.map((s) => ({ ...s, done: false }))
    }));
    const activePlan = getActiveTemplate(mode);
    if (activePlan) activePlan.exercises = tpl;
    saveState();
  }

  function startEditWorkout(workoutId) {
    const w = state.workouts.find((x) => x.id === workoutId);
    if (!w) return;
    stopCountdown();
    if (stopwatch.running) {
      clearInterval(stopwatch.intervalId);
      stopwatch.running = false;
      stopwatch.elapsed = 0;
    }
    editReturnTab = currentTab === 'quests' ? 'status' : currentTab;

    if (w.hasKnee && w.knee) {
      kneeDraft = {
        editingWorkoutId: w.id,
        editingTitle: w.title || 'Knie-Reha',
        date: w.date || todayISO(),
        angle: w.knee.angle ?? 55,
        painTraining: w.knee.painTraining ?? 0,
        pain24h: w.knee.pain24h === undefined ? null : w.knee.pain24h,
        notes: w.notes || '',
        exercises: deepClone(w.knee.exercises || []).map((ex) => ({
          ...ex,
          metric: ex.metric || 'reps',
          useWeight: !!ex.useWeight,
          isWarmup: !!ex.isWarmup,
          sets: Array.isArray(ex.sets) && ex.sets.length ? ex.sets : [{ done: false, weight: 0, reps: 10, rir: '' }]
        }))
      };
      questSubTab = 'knee';
    } else if (w.hasUpper && w.upper) {
      upperDraft = {
        editingWorkoutId: w.id,
        editingTitle: w.title || 'Oberkörper (Gym)',
        date: w.date || todayISO(),
        notes: w.notes || '',
        exercises: deepClone(w.upper.exercises || []).map((ex) => ({
          ...ex,
          metric: ex.metric || 'reps',
          useWeight: !!ex.useWeight,
          isWarmup: !!ex.isWarmup,
          sets: Array.isArray(ex.sets) && ex.sets.length ? ex.sets : [{ done: false, weight: 0, reps: 10, rir: 2 }]
        }))
      };
      questSubTab = 'upper';
    } else if (w.hasHandstand && w.handstand) {
      let nodeId = w.handstand.nodeId;
      if (!nodeId) {
        const firstDrill = (w.handstand.attempts || [])[0]?.drill || '';
        const matched = ALL_HANDSTAND_NODES.find((n) => n.drill === firstDrill);
        nodeId = matched ? matched.id : `${w.handstand.level || 1}.1`;
      }
      hsDraft = {
        editingWorkoutId: w.id,
        editingTitle: w.title || 'Handstand-Session',
        date: w.date || todayISO(),
        nodeId,
        checklist: Array.isArray(w.handstand.checklist) && w.handstand.checklist.length === 3
          ? [...w.handstand.checklist]
          : [false, false, false],
        wristPain: w.handstand.wristPain ?? 0,
        shoulderPain: w.handstand.shoulderPain ?? 0,
        notes: w.notes || '',
        attempts: deepClone(w.handstand.attempts || [])
      };
      questSubTab = 'handstand';
    } else {
      return;
    }

    currentTab = 'quests';
    sfxClick();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`[SYSTEM] Eintrag vom ${formatDateDE(w.date)} im Bearbeitungsmodus.`);
  }

  function cancelEditWorkout(mode) {
    if (mode === 'knee') kneeDraft = createFreshKneeDraft();
    else if (mode === 'upper') upperDraft = createFreshUpperDraft();
    else if (mode === 'handstand') hsDraft = createFreshHsDraft();
    currentTab = editReturnTab || 'status';
    sfxClick();
    render();
    showToast('[SYSTEM] Bearbeitung abgebrochen.');
  }

  function addExerciseToDraftAndTemplate(mode, exObj) {
    const draft = mode === 'knee' ? kneeDraft : upperDraft;
    if (exObj.isWarmup) {
      // Insert right after existing warm-ups so warm-ups stay cleanly at the top
      let insertAt = 0;
      while (insertAt < draft.exercises.length && draft.exercises[insertAt].isWarmup) {
        insertAt++;
      }
      draft.exercises.splice(insertAt, 0, exObj);
    } else {
      draft.exercises.push(exObj);
    }
    syncTemplateFromDraft(mode);
  }

  // =========================================================
  // 16. TIMER CONTROLS
  // =========================================================
  function stopCountdown() {
    clearInterval(countdown.intervalId);
    countdown.running = false;
  }

  function toggleCountdown() {
    if (countdown.running) {
      stopCountdown();
      render();
      return;
    }
    if (countdown.remaining <= 0) countdown.remaining = countdown.total;
    countdown.running = true;
    sfxClick();
    countdown.intervalId = setInterval(() => {
      countdown.remaining -= 1;
      const el = document.getElementById('countdownDisplay');
      if (el) el.textContent = formatMMSS(countdown.remaining);
      if (countdown.remaining <= 0) {
        stopCountdown();
        sfxLevelUp();
        showToast('[SYSTEM] Timer abgelaufen!');
        render();
      }
    }, 1000);
    render();
  }

  function toggleStopwatch() {
    if (stopwatch.running) {
      clearInterval(stopwatch.intervalId);
      stopwatch.running = false;
      const dur = Number(Math.max(0.1, stopwatch.elapsed).toFixed(1));
      const node = ALL_HANDSTAND_NODES.find((n) => n.id === hsDraft.nodeId) || ALL_HANDSTAND_NODES[1];
      hsDraft.attempts.push({
        id: 'att-' + Date.now(),
        drill: node.drill,
        duration: dur,
        mode: 'abloesen',
        quality: 4
      });
      stopwatch.elapsed = 0;
      sfxClick();
      showToast(`[SYSTEM] Versuch geloggt: ${dur}s`);
      render();
      return;
    }
    stopwatch.running = true;
    stopwatch.startTime = performance.now();
    stopwatch.elapsed = 0;
    sfxClick();
    stopwatch.intervalId = setInterval(() => {
      stopwatch.elapsed = (performance.now() - stopwatch.startTime) / 1000;
      const el = document.getElementById('hsStopwatchDisplay');
      if (el) el.textContent = `${stopwatch.elapsed.toFixed(1)}s`;
    }, 80);
    render();
  }

  // =========================================================
  // 17. MASTER RENDER & EVENT BINDING
  // =========================================================
  function render() {
    const main = document.getElementById('appMain');
    if (currentTab === 'status') main.innerHTML = renderStatus();
    else if (currentTab === 'quests') main.innerHTML = renderQuests();
    else if (currentTab === 'skills') main.innerHTML = renderSkills();
    else if (currentTab === 'physio') main.innerHTML = renderPhysio();
    else if (currentTab === 'system') main.innerHTML = renderSystem();

    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === currentTab);
    });

    const rpg = calcRPG();
    document.getElementById('headerSub').textContent = `LVL ${rpg.level} • RANK ${rpg.rank} • ${rpg.totalXP} XP`;
    document.getElementById('btnSoundToggle').textContent = state.soundEnabled ? 'SFX: AN' : 'SFX: AUS';

    bindEvents(main);
  }

  function bindEvents(root) {
    // Quick jump buttons
    root.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        questSubTab = btn.dataset.quick;
        currentTab = 'quests';
        sfxClick();
        render();
      });
    });

    // Pending 24h check inline save
    const p24Slider = root.querySelector('#pending24Slider');
    if (p24Slider) {
      p24Slider.addEventListener('input', () => {
        root.querySelector('#pending24Val').textContent = `${p24Slider.value} / 10`;
      });
      root.querySelector('#btnSavePending24').addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const w = state.workouts.find((x) => x.id === id);
        if (w && w.knee) {
          w.knee.pain24h = Number(p24Slider.value);
          w.updatedAt = new Date().toISOString();
          saveState();
          sfxLevelUp();
          showToast('[SYSTEM] 24h-Sehnen-Check gespeichert. +25 XP');
          render();
        }
      });
    }

    // Edit saved workout
    root.querySelectorAll('[data-edit-workout]').forEach((btn) => {
      btn.addEventListener('click', () => startEditWorkout(btn.dataset.editWorkout));
    });

    // Cancel editing saved workout
    root.querySelectorAll('[data-cancel-edit]').forEach((btn) => {
      btn.addEventListener('click', () => cancelEditWorkout(btn.dataset.cancelEdit));
    });

    // Delete workout
    root.querySelectorAll('[data-del-workout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('Diesen Trainings-Log wirklich löschen?')) return;
        const delId = btn.dataset.delWorkout;
        state.workouts = state.workouts.filter((w) => w.id !== delId);
        if (kneeDraft.editingWorkoutId === delId) kneeDraft = createFreshKneeDraft();
        if (upperDraft.editingWorkoutId === delId) upperDraft = createFreshUpperDraft();
        if (hsDraft.editingWorkoutId === delId) hsDraft = createFreshHsDraft();
        saveState();
        sfxClick();
        render();
      });
    });

    // Quest subtabs
    root.querySelectorAll('[data-qtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        questSubTab = btn.dataset.qtab;
        sfxClick();
        render();
      });
    });

    // Countdown timer controls
    root.querySelectorAll('[data-timer-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopCountdown();
        const sec = Number(btn.dataset.timerSet);
        countdown.total = sec;
        countdown.remaining = sec;
        sfxClick();
        render();
      });
    });
    const btnTimerToggle = root.querySelector('#btnTimerToggle');
    if (btnTimerToggle) btnTimerToggle.addEventListener('click', toggleCountdown);
    const btnTimerReset = root.querySelector('#btnTimerReset');
    if (btnTimerReset) {
      btnTimerReset.addEventListener('click', () => {
        stopCountdown();
        countdown.remaining = countdown.total;
        sfxClick();
        render();
      });
    }

    // Multi-plan selector & management bindings (shared Knee & Upper)
    root.querySelectorAll('[data-plan-select]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const mode = sel.dataset.planSelect;
        if (mode === 'knee') {
          state.activeKneeTemplateId = sel.value;
          kneeDraft.exercises = deepClone(getActiveTemplate('knee').exercises);
        } else {
          state.activeUpperTemplateId = sel.value;
          upperDraft.exercises = deepClone(getActiveTemplate('upper').exercises);
        }
        saveState();
        sfxClick();
        render();
        showToast(`[SYSTEM] Plan geladen: ${getActiveTemplate(mode).name}`);
      });
    });

    root.querySelectorAll('[data-plan-new]').forEach((btn) => {
      btn.addEventListener('click', () => openNewPlanModal(btn.dataset.planNew));
    });

    root.querySelectorAll('[data-plan-rename]').forEach((btn) => {
      btn.addEventListener('click', () => openRenamePlanModal(btn.dataset.planRename));
    });

    root.querySelectorAll('[data-plan-dup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.planDup;
        const cur = getActiveTemplate(mode);
        const copy = {
          id: `${mode}-${Date.now()}`,
          name: `${cur.name} (Kopie)`,
          exercises: deepClone(cur.exercises).map((ex) => ({ ...ex, sets: ex.sets.map((s) => ({ ...s, done: false })) }))
        };
        if (mode === 'knee') {
          state.kneeTemplates.push(copy);
          state.activeKneeTemplateId = copy.id;
          kneeDraft.exercises = deepClone(copy.exercises);
        } else {
          state.upperTemplates.push(copy);
          state.activeUpperTemplateId = copy.id;
          upperDraft.exercises = deepClone(copy.exercises);
        }
        saveState();
        sfxClick();
        render();
        showToast(`[SYSTEM] Plan dupliziert: ${copy.name}`);
      });
    });

    root.querySelectorAll('[data-plan-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.planDel;
        const list = mode === 'knee' ? state.kneeTemplates : state.upperTemplates;
        if (list.length <= 1) return;
        const cur = getActiveTemplate(mode);
        if (!confirm(`Plan „${cur.name}“ wirklich löschen?`)) return;
        if (mode === 'knee') {
          state.kneeTemplates = state.kneeTemplates.filter((t) => t.id !== cur.id);
          state.activeKneeTemplateId = state.kneeTemplates[0].id;
          kneeDraft.exercises = deepClone(state.kneeTemplates[0].exercises);
        } else {
          state.upperTemplates = state.upperTemplates.filter((t) => t.id !== cur.id);
          state.activeUpperTemplateId = state.upperTemplates[0].id;
          upperDraft.exercises = deepClone(state.upperTemplates[0].exercises);
        }
        saveState();
        sfxClick();
        render();
        showToast(`[SYSTEM] Plan „${cur.name}“ gelöscht.`);
      });
    });

    // Knee form bindings
    const kneeDate = root.querySelector('#kneeDate');
    if (kneeDate) {
      kneeDate.addEventListener('change', () => (kneeDraft.date = kneeDate.value));
      const kneeTitleInp = root.querySelector('#kneeEditTitle');
      if (kneeTitleInp) kneeTitleInp.addEventListener('input', (e) => (kneeDraft.editingTitle = e.target.value));
      const ang = root.querySelector('#kneeAngle');
      ang.addEventListener('input', () => {
        kneeDraft.angle = Number(ang.value);
        root.querySelector('#kneeAngleVal').textContent = `${kneeDraft.angle}°`;
      });
      ang.addEventListener('change', () => render());
      const pt = root.querySelector('#kneePainT');
      pt.addEventListener('input', () => {
        kneeDraft.painTraining = Number(pt.value);
        root.querySelector('#kneePainTVal').textContent = `${kneeDraft.painTraining} / 10`;
      });
      const p24 = root.querySelector('#kneePain24');
      p24.addEventListener('input', () => {
        kneeDraft.pain24h = Number(p24.value);
        root.querySelector('#kneePain24Val').textContent = `${kneeDraft.pain24h} / 10`;
      });
      root.querySelector('#btnKnee24Clear').addEventListener('click', () => {
        kneeDraft.pain24h = null;
        render();
      });
      root.querySelector('#kneeNotes').addEventListener('input', (e) => (kneeDraft.notes = e.target.value));
      root.querySelector('#btnAddKneeWarmup').addEventListener('click', () => openCatalogModal('knee', 'warmup'));
      root.querySelector('#btnAddKneeEx').addEventListener('click', () => openCatalogModal('knee', 'main'));
      root.querySelector('#btnSaveKnee').addEventListener('click', () => {
        if (kneeDraft.editingWorkoutId) {
          const existing = state.workouts.find((w) => w.id === kneeDraft.editingWorkoutId);
          if (existing) {
            existing.date = kneeDraft.date;
            existing.title = kneeDraft.editingTitle.trim() || existing.title || 'Knie-Reha';
            existing.notes = kneeDraft.notes.trim();
            existing.updatedAt = new Date().toISOString();
            existing.knee = {
              angle: kneeDraft.angle,
              painTraining: kneeDraft.painTraining,
              pain24h: kneeDraft.pain24h,
              exercises: deepClone(kneeDraft.exercises)
            };
          }
          kneeDraft = createFreshKneeDraft();
          saveState();
          sfxLevelUp();
          showToast('[SYSTEM] Knie-Reha Eintrag aktualisiert.');
          currentTab = editReturnTab || 'status';
          render();
          return;
        }

        const activePlan = getActiveTemplate('knee');
        const entry = {
          id: 'w-' + Date.now() + '-kn',
          date: kneeDraft.date,
          type: 'knee_home',
          templateId: activePlan.id,
          title: activePlan.name,
          hasKnee: true,
          hasUpper: false,
          hasHandstand: false,
          notes: kneeDraft.notes.trim(),
          updatedAt: new Date().toISOString(),
          knee: {
            angle: kneeDraft.angle,
            painTraining: kneeDraft.painTraining,
            pain24h: kneeDraft.pain24h,
            exercises: deepClone(kneeDraft.exercises)
          }
        };
        state.workouts.push(entry);
        syncTemplateFromDraft('knee');
        kneeDraft = createFreshKneeDraft();
        saveState();
        sfxLevelUp();
        showToast(`[SYSTEM] ${activePlan.name} abgeschlossen! +XP erhalten.`);
        currentTab = 'status';
        render();
      });
    }

    // Upper form bindings
    const upperDate = root.querySelector('#upperDate');
    if (upperDate) {
      upperDate.addEventListener('change', () => (upperDraft.date = upperDate.value));
      const upperTitleInp = root.querySelector('#upperEditTitle');
      if (upperTitleInp) upperTitleInp.addEventListener('input', (e) => (upperDraft.editingTitle = e.target.value));
      root.querySelector('#upperNotes').addEventListener('input', (e) => (upperDraft.notes = e.target.value));
      root.querySelector('#btnAddUpperWarmup').addEventListener('click', () => openCatalogModal('upper', 'warmup'));
      root.querySelector('#btnAddUpperEx').addEventListener('click', () => openCatalogModal('upper', 'main'));
      root.querySelector('#btnSaveUpper').addEventListener('click', () => {
        if (upperDraft.editingWorkoutId) {
          const existing = state.workouts.find((w) => w.id === upperDraft.editingWorkoutId);
          if (existing) {
            existing.date = upperDraft.date;
            existing.title = upperDraft.editingTitle.trim() || existing.title || 'Oberkörper (Gym)';
            existing.notes = upperDraft.notes.trim();
            existing.updatedAt = new Date().toISOString();
            existing.upper = {
              exercises: deepClone(upperDraft.exercises)
            };
          }
          upperDraft = createFreshUpperDraft();
          saveState();
          sfxLevelUp();
          showToast('[SYSTEM] Gym-Eintrag aktualisiert.');
          currentTab = editReturnTab || 'status';
          render();
          return;
        }

        const activePlan = getActiveTemplate('upper');
        const entry = {
          id: 'w-' + Date.now() + '-up',
          date: upperDraft.date,
          type: 'upper_a',
          templateId: activePlan.id,
          title: activePlan.name,
          hasKnee: false,
          hasUpper: true,
          hasHandstand: false,
          notes: upperDraft.notes.trim(),
          updatedAt: new Date().toISOString(),
          upper: {
            exercises: deepClone(upperDraft.exercises)
          }
        };
        state.workouts.push(entry);
        syncTemplateFromDraft('upper');
        upperDraft = createFreshUpperDraft();
        saveState();
        sfxLevelUp();
        showToast(`[SYSTEM] ${activePlan.name} abgeschlossen! +XP & PRs aktualisiert.`);
        currentTab = 'status';
        render();
      });
    }

    // Exercise set fields & controls (shared Knee & Upper)
    root.querySelectorAll('[data-set-field]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [mode, eIdx, sIdx, field] = inp.dataset.setField.split(':');
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        const val = inp.value === '' ? '' : Number(inp.value);
        draft.exercises[Number(eIdx)].sets[Number(sIdx)][field] = val;
        syncTemplateFromDraft(mode);
      });
    });

    root.querySelectorAll('[data-set-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdx, sIdx] = btn.dataset.setDone.split(':');
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        const setObj = draft.exercises[Number(eIdx)].sets[Number(sIdx)];
        setObj.done = !setObj.done;
        sfxClick();
        render();
      });
    });

    root.querySelectorAll('[data-set-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdx] = btn.dataset.setAdd.split(':');
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        const ex = draft.exercises[Number(eIdx)];
        const last = ex.sets[ex.sets.length - 1] || { weight: 0, reps: 10, rir: 2 };
        ex.sets.push({ ...last, done: false });
        syncTemplateFromDraft(mode);
        sfxClick();
        render();
      });
    });

    root.querySelectorAll('[data-set-rem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdx] = btn.dataset.setRem.split(':');
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        const ex = draft.exercises[Number(eIdx)];
        if (ex.sets.length > 1) {
          ex.sets.pop();
          syncTemplateFromDraft(mode);
          sfxClick();
          render();
        }
      });
    });

    root.querySelectorAll('[data-ex-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdx] = btn.dataset.exEdit.split(':');
        openEditExerciseModal(mode, Number(eIdx));
      });
    });

    root.querySelectorAll('[data-ex-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdxStr, dirStr] = btn.dataset.exMove.split(':');
        const eIdx = Number(eIdxStr);
        const dir = Number(dirStr);
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        const target = eIdx + dir;
        if (target < 0 || target >= draft.exercises.length) return;
        const tmp = draft.exercises[eIdx];
        draft.exercises[eIdx] = draft.exercises[target];
        draft.exercises[target] = tmp;
        syncTemplateFromDraft(mode);
        sfxClick();
        render();
      });
    });

    root.querySelectorAll('[data-ex-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mode, eIdx] = btn.dataset.exDel.split(':');
        const draft = mode === 'knee' ? kneeDraft : upperDraft;
        draft.exercises.splice(Number(eIdx), 1);
        syncTemplateFromDraft(mode);
        sfxClick();
        render();
      });
    });

    // Handstand form bindings
    const hsDate = root.querySelector('#hsDate');
    if (hsDate) {
      hsDate.addEventListener('change', () => (hsDraft.date = hsDate.value));
      const hsTitleInp = root.querySelector('#hsEditTitle');
      if (hsTitleInp) hsTitleInp.addEventListener('input', (e) => (hsDraft.editingTitle = e.target.value));
      const sel = root.querySelector('#hsNodeSelect');
      sel.addEventListener('change', () => {
        hsDraft.nodeId = sel.value;
        if (!hsDraft.editingWorkoutId) {
          state.activeHandstandNodeId = sel.value;
          saveState();
        }
        render();
      });
      root.querySelectorAll('[data-hs-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          hsDraft.checklist[Number(cb.dataset.hsCheck)] = cb.checked;
          sfxClick();
        });
      });
      root.querySelector('#btnHsSwToggle').addEventListener('click', toggleStopwatch);
      root.querySelector('#btnHsManualAdd').addEventListener('click', openManualHsModal);
      root.querySelectorAll('[data-hs-dur]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const val = Math.max(0.1, Number(inp.value) || 0.1);
          hsDraft.attempts[Number(inp.dataset.hsDur)].duration = Number(val.toFixed(1));
          render();
        });
      });
      root.querySelectorAll('[data-hs-qual]').forEach((qSel) => {
        qSel.addEventListener('change', () => {
          hsDraft.attempts[Number(qSel.dataset.hsQual)].quality = Number(qSel.value);
        });
      });
      root.querySelectorAll('[data-hs-del]').forEach((b) => {
        b.addEventListener('click', () => {
          hsDraft.attempts.splice(Number(b.dataset.hsDel), 1);
          sfxClick();
          render();
        });
      });
      const wr = root.querySelector('#hsWrist');
      wr.addEventListener('input', () => {
        hsDraft.wristPain = Number(wr.value);
        root.querySelector('#hsWristVal').textContent = `${hsDraft.wristPain} / 10`;
      });
      const sh = root.querySelector('#hsShoulder');
      sh.addEventListener('input', () => {
        hsDraft.shoulderPain = Number(sh.value);
        root.querySelector('#hsShoulderVal').textContent = `${hsDraft.shoulderPain} / 10`;
      });
      root.querySelector('#hsNotes').addEventListener('input', (e) => (hsDraft.notes = e.target.value));
      root.querySelector('#btnSaveHs').addEventListener('click', () => {
        if (!hsDraft.editingWorkoutId && !hsDraft.attempts.length) {
          return showToast('[WARNUNG] Mindestens 1 Versuch loggen.');
        }
        const sorted = hsDraft.attempts.map((a) => Number(a.duration) || 0).sort((a, b) => b - a);
        const top3 = sorted.slice(0, 3);
        const avgTop3 = top3.length ? Number((top3.reduce((a, b) => a + b, 0) / top3.length).toFixed(1)) : 0;
        const stageNum = Number(hsDraft.nodeId.split('.')[0]) || 1;
        const payload = {
          level: stageNum,
          nodeId: hsDraft.nodeId,
          checklist: [...hsDraft.checklist],
          attempts: deepClone(hsDraft.attempts),
          bestFreeHold: stageNum >= 2 && sorted.length ? sorted[0] : 0,
          avgTop3,
          wristPain: hsDraft.wristPain,
          shoulderPain: hsDraft.shoulderPain
        };

        if (hsDraft.editingWorkoutId) {
          const existing = state.workouts.find((w) => w.id === hsDraft.editingWorkoutId);
          if (existing) {
            existing.date = hsDraft.date;
            existing.title = hsDraft.editingTitle.trim() || existing.title || 'Handstand-Session';
            existing.notes = hsDraft.notes.trim();
            existing.updatedAt = new Date().toISOString();
            existing.handstand = payload;
          }
          hsDraft = createFreshHsDraft();
          saveState();
          sfxLevelUp();
          showToast('[SYSTEM] Handstand-Eintrag aktualisiert.');
          currentTab = editReturnTab || 'status';
          render();
          return;
        }

        state.workouts.push({
          id: 'w-' + Date.now() + '-hs',
          date: hsDraft.date,
          type: 'handstand',
          title: 'Handstand-Session',
          hasKnee: false,
          hasUpper: false,
          hasHandstand: true,
          notes: hsDraft.notes.trim(),
          updatedAt: new Date().toISOString(),
          handstand: payload
        });
        hsDraft = createFreshHsDraft();
        saveState();
        sfxLevelUp();
        showToast('[SYSTEM] Handstand-Session gespeichert! +AGI XP.');
        currentTab = 'status';
        render();
      });
    }

    // Skill tree interactions
    root.querySelectorAll('[data-toggle-node]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-train-node]')) return;
        const id = el.dataset.toggleNode;
        const cur = state.handstandNodes[id] || 'open';
        const next = cur === 'open' ? 'active' : cur === 'active' ? 'mastered' : 'open';
        state.handstandNodes[id] = next;
        if (next === 'active') state.activeHandstandNodeId = id;
        saveState();
        if (next === 'mastered') {
          sfxLevelUp();
          showToast(`[SYSTEM] Skill ${id} gemeistert! +120 XP`);
        } else {
          sfxClick();
        }
        render();
      });
    });

    root.querySelectorAll('[data-train-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.trainNode;
        hsDraft.nodeId = id;
        state.activeHandstandNodeId = id;
        saveState();
        questSubTab = 'handstand';
        currentTab = 'quests';
        sfxClick();
        render();
      });
    });

    // Physio & History bindings
    const btnAddPh = root.querySelector('#btnAddPhysio');
    if (btnAddPh) btnAddPh.addEventListener('click', openAddPhysioModal);
    root.querySelectorAll('[data-del-physio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.physioDates = state.physioDates.filter((p) => p.id !== btn.dataset.delPhysio);
        saveState();
        sfxClick();
        render();
      });
    });
    root.querySelectorAll('[data-hview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        historyView = btn.dataset.hview;
        sfxClick();
        render();
      });
    });

    root.querySelectorAll('[data-hfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        historyFilter = btn.dataset.hfilter;
        sfxClick();
        render();
      });
    });

    const btnCalPrev = root.querySelector('#btnCalPrev');
    if (btnCalPrev) {
      btnCalPrev.addEventListener('click', () => {
        calendarMonth--;
        if (calendarMonth < 0) {
          calendarMonth = 11;
          calendarYear--;
        }
        sfxClick();
        render();
      });
      root.querySelector('#btnCalNext').addEventListener('click', () => {
        calendarMonth++;
        if (calendarMonth > 11) {
          calendarMonth = 0;
          calendarYear++;
        }
        sfxClick();
        render();
      });
      root.querySelector('#btnCalToday').addEventListener('click', () => {
        const now = new Date();
        calendarYear = now.getFullYear();
        calendarMonth = now.getMonth();
        selectedCalendarDate = todayISO();
        sfxClick();
        render();
      });
      root.querySelectorAll('[data-cal-day]').forEach((cell) => {
        cell.addEventListener('click', () => {
          const iso = cell.dataset.calDay;
          selectedCalendarDate = iso;
          const [y, m] = iso.split('-').map(Number);
          calendarYear = y;
          calendarMonth = m - 1;
          sfxClick();
          render();
        });
      });
      root.querySelectorAll('[data-cal-log]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetMode = btn.dataset.calLog;
          if (targetMode === 'knee') kneeDraft = createFreshKneeDraft(selectedCalendarDate);
          else if (targetMode === 'upper') upperDraft = createFreshUpperDraft(selectedCalendarDate);
          else if (targetMode === 'handstand') hsDraft = createFreshHsDraft(selectedCalendarDate);
          questSubTab = targetMode;
          currentTab = 'quests';
          sfxClick();
          showToast(`[SYSTEM] Datum auf ${formatDateDE(selectedCalendarDate)} gesetzt.`);
          render();
        });
      });
    }

    // System tab bindings
    const btnInstallMain = root.querySelector('#btnInstallMain');
    if (btnInstallMain) btnInstallMain.addEventListener('click', triggerInstall);

    const btnExport = root.querySelector('#btnExportJson');
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        const payload = {
          app: 'THE SYSTEM — Reha, Gym & Handstand Tracker',
          exportedAt: new Date().toISOString(),
          data: {
            workouts: state.workouts,
            physioDates: state.physioDates,
            kneeTemplates: state.kneeTemplates,
            upperTemplates: state.upperTemplates,
            activeKneeTemplateId: state.activeKneeTemplateId,
            activeUpperTemplateId: state.activeUpperTemplateId,
            kneeTemplate: getActiveTemplate('knee').exercises,
            upperTemplate: getActiveTemplate('upper').exercises,
            kneeCatalog: state.kneeCatalog,
            upperCatalog: state.upperCatalog,
            warmupCatalog: state.warmupCatalog,
            handstandNodes: state.handstandNodes,
            activeHandstandNodeId: state.activeHandstandNodeId
          }
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `the-system-backup-${todayISO()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        sfxClick();
        showToast('[SYSTEM] JSON-Backup exportiert.');
      });
    }

    const inpImport = root.querySelector('#inputImportJson');
    if (inpImport) {
      inpImport.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            const d = parsed.data || parsed;
            if (!Array.isArray(d.workouts)) throw new Error('Ungültiges Format');
            state.workouts = d.workouts;
            if (Array.isArray(d.physioDates)) state.physioDates = d.physioDates;
            if (Array.isArray(d.kneeTemplates) && d.kneeTemplates.length) {
              state.kneeTemplates = d.kneeTemplates;
              state.activeKneeTemplateId = d.activeKneeTemplateId || d.kneeTemplates[0].id;
            } else if (Array.isArray(d.kneeTemplate) && d.kneeTemplate.length) {
              state.kneeTemplates[0].exercises = d.kneeTemplate;
            }
            if (Array.isArray(d.upperTemplates) && d.upperTemplates.length) {
              state.upperTemplates = d.upperTemplates;
              state.activeUpperTemplateId = d.activeUpperTemplateId || d.upperTemplates[0].id;
            } else if (Array.isArray(d.upperTemplate) && d.upperTemplate.length) {
              state.upperTemplates[0].exercises = d.upperTemplate;
            }
            kneeDraft = createFreshKneeDraft();
            upperDraft = createFreshUpperDraft();
            hsDraft = createFreshHsDraft();
            if (Array.isArray(d.kneeCatalog)) state.kneeCatalog = d.kneeCatalog;
            if (Array.isArray(d.upperCatalog)) state.upperCatalog = d.upperCatalog;
            if (Array.isArray(d.warmupCatalog)) state.warmupCatalog = d.warmupCatalog;
            if (d.handstandNodes) state.handstandNodes = d.handstandNodes;
            if (d.activeHandstandNodeId) state.activeHandstandNodeId = d.activeHandstandNodeId;
            saveState();
            sfxLevelUp();
            showToast(`[SYSTEM] ${state.workouts.length} Logs erfolgreich importiert.`);
            currentTab = 'status';
            render();
          } catch (err) {
            sfxAlert();
            showToast('[FEHLER] JSON konnte nicht gelesen werden.');
          }
        };
        reader.readAsText(file);
      });
    }

    const btnResetTpl = root.querySelector('#btnResetTemplates');
    if (btnResetTpl) {
      btnResetTpl.addEventListener('click', () => {
        state.kneeTemplates = buildInitialKneeTemplates();
        state.upperTemplates = buildInitialUpperTemplates();
        state.activeKneeTemplateId = state.kneeTemplates[0].id;
        state.activeUpperTemplateId = state.upperTemplates[0].id;
        state.warmupCatalog = deepClone(DEFAULT_WARMUP_CATALOG);
        kneeDraft = createFreshKneeDraft();
        upperDraft = createFreshUpperDraft();
        hsDraft = createFreshHsDraft();
        saveState();
        sfxClick();
        showToast('[SYSTEM] Alle Trainingspläne & Warm-ups zurückgesetzt.');
      });
    }

    const btnFactory = root.querySelector('#btnFactoryReset');
    if (btnFactory) {
      btnFactory.addEventListener('click', () => {
        if (!confirm('Alle lokalen Änderungen löschen und Original-Backup (13 Logs) wiederherstellen?')) return;
        state = createDefaultState();
        kneeDraft = createFreshKneeDraft();
        upperDraft = createFreshUpperDraft();
        hsDraft = createFreshHsDraft();
        saveState();
        sfxAlert();
        showToast('[SYSTEM] Werkseinstellungen wiederhergestellt.');
        currentTab = 'status';
        render();
      });
    }
  }

  // =========================================================
  // 18. GLOBAL LISTENERS & PWA REGISTRATION
  // =========================================================
  async function triggerInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res.outcome === 'accepted') {
      showToast('[SYSTEM] Installation gestartet.');
    }
    deferredInstallPrompt = null;
    document.getElementById('btnInstallTop').classList.add('hidden');
    render();
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('btnInstallTop').classList.remove('hidden');
    if (currentTab === 'system') render();
  });

  document.getElementById('btnInstallTop').addEventListener('click', triggerInstall);

  document.getElementById('btnSoundToggle').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    if (state.soundEnabled) sfxClick();
    render();
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      sfxClick();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeModal();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
