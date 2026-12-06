/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Levels Definition: 10 Progressive Difficulty Sanctums (Scaling up to 20x20).
 * Timers: Level 1 (5s), Level 2 (10s) ... Level 10 (50s).
 */

(function(window) {
  'use strict';

  const LEVELS = [
  {
    "id": 1,
    "name": "The Awakening",
    "size": 7,
    "timeLimit": 5,
    "isBoss": false,
    "requiresAntiGravity": true,
    "objective": "Connect the golden conduit through magma fissures and the Cosmic Portal to [E].",
    "tutorialTitle": "SANCTUM 1",
    "tutorialText": "Rotate stone slabs to navigate the Cosmic Portal and reach the sanctum exit.",
    "start": {
      "r": 1,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 5,
      "c": 6,
      "exitSide": 1
    },
    "parMoves": 15,
    "minMoves": 13,
    "grid": [
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "antigravity",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ]
    ],
    "solution": [
      {
        "r": 1,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 4,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 3,
        "targetRot": 90
      },
      {
        "r": 3,
        "c": 5,
        "targetRot": 180
      },
      {
        "r": 4,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 6,
        "targetRot": 90
      }
    ]
  },
  {
    "id": 2,
    "name": "Temple Corridors",
    "size": 7,
    "timeLimit": 10,
    "isBoss": false,
    "requiresAntiGravity": true,
    "objective": "Invert celestial gravity at the altar and portal across magma corridors.",
    "tutorialTitle": "SANCTUM 2",
    "tutorialText": "Align floor slabs to the portal, invert gravity [G] at the focal nexus, and connect to [E].",
    "start": {
      "r": 1,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 4,
      "c": 6,
      "exitSide": 1
    },
    "parMoves": 25,
    "minMoves": 21,
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "antigravity",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ]
    ],
    "solution": [
      {
        "r": 0,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 6,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 6,
        "c": 3,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 2,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 6,
        "targetRot": 90
      }
    ]
  },
  {
    "id": 3,
    "name": "Golden Alignment",
    "size": 7,
    "timeLimit": 15,
    "isBoss": false,
    "requiresAntiGravity": true,
    "objective": "Teleport across sanctum pillars, gather the sacred relic, and reach [E].",
    "tutorialTitle": "SANCTUM 3",
    "tutorialText": "Cosmic Portals bridge distant quadrants. Collect sacred relics along the conduit.",
    "start": {
      "r": 2,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 3,
      "c": 6,
      "exitSide": 1
    },
    "parMoves": 26,
    "minMoves": 22,
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "relique",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "antigravity",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ]
    ],
    "solution": [
      {
        "r": 1,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 0,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 3,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 270
      },
      {
        "r": 4,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 5,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 6,
        "targetRot": 180
      },
      {
        "r": 2,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 6,
        "targetRot": 0
      }
    ]
  },
  {
    "id": 4,
    "name": "Chained Sanctuaries",
    "size": 7,
    "timeLimit": 20,
    "isBoss": false,
    "requiresAntiGravity": true,
    "objective": "Navigate around ancient locked monoliths and invert gravity to breach [E].",
    "tutorialTitle": "SANCTUM 4",
    "tutorialText": "Stone monoliths cannot be moved. Weave through floor channels, flip gravity [G], and escape.",
    "start": {
      "r": 3,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 3,
      "c": 6,
      "exitSide": 1
    },
    "parMoves": 30,
    "minMoves": 26,
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "cross",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "antigravity",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "cross",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ]
    ],
    "solution": [
      {
        "r": 2,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 0,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 6,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 3,
        "c": 5,
        "targetRot": 270
      },
      {
        "r": 1,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 0,
        "c": 5,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 6,
        "targetRot": 0
      }
    ]
  },
  {
    "id": 5,
    "name": "Molten Chambers",
    "size": 7,
    "timeLimit": 25,
    "isBoss": false,
    "requiresAntiGravity": true,
    "objective": "Bypass the molten magma core via portal and invert gravity to escape [E].",
    "tutorialTitle": "SANCTUM 5",
    "tutorialText": "Molten magma destroys any conduit. Leap across via portal and ascend to ceiling conduits.",
    "start": {
      "r": 2,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 4,
      "c": 6,
      "exitSide": 1
    },
    "parMoves": 17,
    "minMoves": 14,
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "lava",
          "rotation": 0,
          "locked": true,
          "special": "none",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "antigravity",
          "portalId": null,
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "teleport",
          "portalId": 1,
          "mode": "normal"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "normal"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "portalId": null,
          "mode": "flipped"
        }
      ]
    ],
    "solution": [
      {
        "r": 1,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 0,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 6,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 6,
        "c": 2,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 3,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 180
      },
      {
        "r": 6,
        "c": 5,
        "targetRot": 270
      },
      {
        "r": 5,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 6,
        "targetRot": 90
      }
    ]
  },
  {
    "id": 6,
    "name": "Ancient Sanctum",
    "size": 8,
    "timeLimit": 30,
    "start": {
      "r": 3,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 3,
      "c": 7,
      "exitSide": 1
    },
    "parMoves": 17,
    "minMoves": 11,
    "requiresAntiGravity": false,
    "isBoss": false,
    "tutorialTitle": "SANCTUM 6",
    "tutorialText": "Rotate stone slabs to forge the golden conduit before time expires.",
    "objective": "Connect the golden conduit from [S] to [E].",
    "solution": [
      {
        "r": 3,
        "c": 0,
        "targetRot": 270
      },
      {
        "r": 2,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 2,
        "targetRot": 180
      },
      {
        "r": 2,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 4,
        "targetRot": 270
      },
      {
        "r": 4,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 5,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 6,
        "targetRot": 180
      },
      {
        "r": 2,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 7,
        "targetRot": 90
      }
    ],
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ]
    ]
  },
  {
    "id": 7,
    "name": "Celestial Inversion",
    "size": 10,
    "timeLimit": 35,
    "start": {
      "r": 4,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 4,
      "c": 9,
      "exitSide": 1
    },
    "parMoves": 25,
    "minMoves": 17,
    "requiresAntiGravity": true,
    "isBoss": false,
    "tutorialTitle": "SANCTUM 7",
    "tutorialText": "Rotate stone slabs to forge the golden conduit before time expires.",
    "objective": "Connect the golden conduit from [S] to [E].",
    "solution": [
      {
        "r": 4,
        "c": 0,
        "targetRot": 270
      },
      {
        "r": 3,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 0,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 0,
        "c": 2,
        "targetRot": 180
      },
      {
        "r": 1,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 4,
        "targetRot": 270
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 6,
        "targetRot": 180
      },
      {
        "r": 3,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 7,
        "targetRot": 90
      },
      {
        "r": 8,
        "c": 8,
        "targetRot": 270
      },
      {
        "r": 7,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 8,
        "targetRot": 90
      },
      {
        "r": 4,
        "c": 9,
        "targetRot": 90
      }
    ],
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "normal",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "antigravity"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "flipped",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ]
    ]
  },
  {
    "id": 8,
    "name": "Cosmic Portals",
    "size": 12,
    "timeLimit": 40,
    "start": {
      "r": 5,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 5,
      "c": 11,
      "exitSide": 1
    },
    "parMoves": 24,
    "minMoves": 16,
    "requiresAntiGravity": false,
    "isBoss": false,
    "tutorialTitle": "SANCTUM 8",
    "tutorialText": "Rotate stone slabs to forge the golden conduit before time expires.",
    "objective": "Connect the golden conduit from [S] to [E].",
    "solution": [
      {
        "r": 5,
        "c": 0,
        "targetRot": 270
      },
      {
        "r": 4,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 3,
        "targetRot": 180
      },
      {
        "r": 3,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 5,
        "targetRot": 270
      },
      {
        "r": 7,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 7,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 7,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 7,
        "targetRot": 90
      },
      {
        "r": 2,
        "c": 9,
        "targetRot": 180
      },
      {
        "r": 4,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 10,
        "targetRot": 270
      },
      {
        "r": 9,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 10,
        "targetRot": 90
      }
    ],
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "cross",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "teleport",
          "portalId": 1
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "cross",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "teleport",
          "portalId": 1
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ]
    ]
  },
  {
    "id": 9,
    "name": "The Shifting Ruin",
    "size": 15,
    "timeLimit": 45,
    "start": {
      "r": 7,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 7,
      "c": 14,
      "exitSide": 1
    },
    "parMoves": 52,
    "minMoves": 36,
    "requiresAntiGravity": false,
    "isBoss": false,
    "tutorialTitle": "SANCTUM 9",
    "tutorialText": "Rotate stone slabs to forge the golden conduit before time expires.",
    "objective": "Connect the golden conduit from [S] to [E].",
    "solution": [
      {
        "r": 7,
        "c": 0,
        "targetRot": 270
      },
      {
        "r": 6,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 0,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 0,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 1,
        "targetRot": 90
      },
      {
        "r": 1,
        "c": 2,
        "targetRot": 180
      },
      {
        "r": 2,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 3,
        "targetRot": 90
      },
      {
        "r": 13,
        "c": 4,
        "targetRot": 270
      },
      {
        "r": 12,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 4,
        "targetRot": 90
      },
      {
        "r": 2,
        "c": 6,
        "targetRot": 180
      },
      {
        "r": 4,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 8,
        "targetRot": 270
      },
      {
        "r": 10,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 8,
        "targetRot": 90
      },
      {
        "r": 3,
        "c": 9,
        "targetRot": 90
      },
      {
        "r": 3,
        "c": 10,
        "targetRot": 180
      },
      {
        "r": 4,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 11,
        "targetRot": 90
      },
      {
        "r": 13,
        "c": 12,
        "targetRot": 270
      },
      {
        "r": 12,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 12,
        "targetRot": 90
      },
      {
        "r": 4,
        "c": 13,
        "targetRot": 180
      },
      {
        "r": 5,
        "c": 13,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 13,
        "targetRot": 0
      }
    ],
    "grid": [
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "mode": "both",
          "special": "none"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "mode": "both",
          "special": "none"
        }
      ]
    ]
  },
  {
    "id": 10,
    "name": "Asur Shakti – The Fallen Guardian",
    "size": 20,
    "timeLimit": 50,
    "isBoss": true,
    "requiresAntiGravity": false,
    "objective": "Defeat the Fallen Guardian by forging the 20x20 labyrinth conduit within 3 minutes!",
    "tutorialTitle": "CHAPTER 3 FINALE",
    "tutorialText": "The 20x20 labyrinth shifts if time expires! Forge the complete conduit before the sanctum collapses.",
    "start": {
      "r": 9,
      "c": 0,
      "entrySide": 3
    },
    "exit": {
      "r": 9,
      "c": 19,
      "exitSide": 1
    },
    "parMoves": 218,
    "minMoves": 189,
    "grid": [
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ],
      [
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "tee",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "straight",
          "rotation": 90,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 180,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 0,
          "locked": false,
          "special": "none",
          "mode": "both"
        },
        {
          "type": "corner",
          "rotation": 270,
          "locked": false,
          "special": "none",
          "mode": "both"
        }
      ]
    ],
    "solution": [
      {
        "r": 9,
        "c": 1,
        "targetRot": 270
      },
      {
        "r": 6,
        "c": 1,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 1,
        "targetRot": 0
      },
      {
        "r": 1,
        "c": 2,
        "targetRot": 180
      },
      {
        "r": 4,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 16,
        "c": 2,
        "targetRot": 0
      },
      {
        "r": 16,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 3,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 4,
        "targetRot": 180
      },
      {
        "r": 8,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 11,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 14,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 17,
        "c": 4,
        "targetRot": 0
      },
      {
        "r": 17,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 14,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 11,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 5,
        "c": 5,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 5,
        "targetRot": 90
      },
      {
        "r": 4,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 7,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 13,
        "c": 6,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 7,
        "targetRot": 270
      },
      {
        "r": 12,
        "c": 7,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 7,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 7,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 7,
        "targetRot": 90
      },
      {
        "r": 5,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 11,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 14,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 17,
        "c": 8,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 9,
        "targetRot": 0
      },
      {
        "r": 3,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 6,
        "c": 10,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 11,
        "targetRot": 0
      },
      {
        "r": 10,
        "c": 12,
        "targetRot": 270
      },
      {
        "r": 7,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 4,
        "c": 12,
        "targetRot": 0
      },
      {
        "r": 2,
        "c": 13,
        "targetRot": 180
      },
      {
        "r": 5,
        "c": 13,
        "targetRot": 0
      },
      {
        "r": 8,
        "c": 13,
        "targetRot": 0
      },
      {
        "r": 11,
        "c": 13,
        "targetRot": 0
      },
      {
        "r": 14,
        "c": 13,
        "targetRot": 0
      },
      {
        "r": 16,
        "c": 14,
        "targetRot": 180
      },
      {
        "r": 18,
        "c": 15,
        "targetRot": 270
      },
      {
        "r": 15,
        "c": 15,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 15,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 15,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 16,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 16,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 16,
        "targetRot": 0
      },
      {
        "r": 18,
        "c": 16,
        "targetRot": 0
      },
      {
        "r": 18,
        "c": 17,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 17,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 18,
        "targetRot": 0
      },
      {
        "r": 18,
        "c": 18,
        "targetRot": 0
      },
      {
        "r": 18,
        "c": 19,
        "targetRot": 0
      },
      {
        "r": 15,
        "c": 19,
        "targetRot": 0
      },
      {
        "r": 12,
        "c": 19,
        "targetRot": 0
      },
      {
        "r": 9,
        "c": 19,
        "targetRot": 90
      }
    ],
    "mazeVariants": [
      {
        "name": "Asur Shakti: Path of the Zenith (Winding Labyrinth)",
        "grid": [
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ]
        ],
        "solution": [
          {
            "r": 9,
            "c": 1,
            "targetRot": 270
          },
          {
            "r": 6,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 1,
            "c": 2,
            "targetRot": 180
          },
          {
            "r": 4,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 4,
            "targetRot": 180
          },
          {
            "r": 8,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 2,
            "c": 5,
            "targetRot": 90
          },
          {
            "r": 4,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 7,
            "targetRot": 270
          },
          {
            "r": 12,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 7,
            "targetRot": 90
          },
          {
            "r": 5,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 11,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 12,
            "targetRot": 270
          },
          {
            "r": 7,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 2,
            "c": 13,
            "targetRot": 180
          },
          {
            "r": 5,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 14,
            "targetRot": 180
          },
          {
            "r": 18,
            "c": 15,
            "targetRot": 270
          },
          {
            "r": 15,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 19,
            "targetRot": 90
          }
        ],
        "parMoves": 218,
        "minMoves": 189
      },
      {
        "name": "Asur Shakti: Path of the Nadir (Deep Abyss)",
        "grid": [
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ]
        ],
        "solution": [
          {
            "r": 9,
            "c": 1,
            "targetRot": 180
          },
          {
            "r": 12,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 4,
            "targetRot": 270
          },
          {
            "r": 12,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 1,
            "c": 5,
            "targetRot": 180
          },
          {
            "r": 4,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 6,
            "targetRot": 90
          },
          {
            "r": 6,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 11,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 11,
            "targetRot": 90
          },
          {
            "r": 10,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 13,
            "targetRot": 270
          },
          {
            "r": 15,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 13,
            "targetRot": 90
          },
          {
            "r": 5,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 1,
            "c": 16,
            "targetRot": 180
          },
          {
            "r": 4,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 18,
            "targetRot": 180
          },
          {
            "r": 8,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 19,
            "targetRot": 0
          }
        ],
        "parMoves": 259,
        "minMoves": 225
      },
      {
        "name": "Asur Shakti: Path of the Core (Concentric Sanctum)",
        "grid": [
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ],
          [
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "tee",
              "rotation": 270,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 0,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "corner",
              "rotation": 90,
              "locked": false,
              "special": "none",
              "mode": "both"
            },
            {
              "type": "straight",
              "rotation": 180,
              "locked": false,
              "special": "none",
              "mode": "both"
            }
          ]
        ],
        "solution": [
          {
            "r": 9,
            "c": 1,
            "targetRot": 270
          },
          {
            "r": 6,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 1,
            "targetRot": 0
          },
          {
            "r": 3,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 6,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 2,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 3,
            "targetRot": 270
          },
          {
            "r": 14,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 3,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 4,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 5,
            "targetRot": 270
          },
          {
            "r": 13,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 5,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 6,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 7,
            "targetRot": 0
          },
          {
            "r": 2,
            "c": 8,
            "targetRot": 180
          },
          {
            "r": 5,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 8,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 9,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 9,
            "targetRot": 90
          },
          {
            "r": 7,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 10,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 11,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 11,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 11,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 12,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 5,
            "c": 13,
            "targetRot": 0
          },
          {
            "r": 2,
            "c": 13,
            "targetRot": 90
          },
          {
            "r": 4,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 14,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 15,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 15,
            "targetRot": 90
          },
          {
            "r": 6,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 18,
            "c": 16,
            "targetRot": 0
          },
          {
            "r": 16,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 13,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 10,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 7,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 4,
            "c": 17,
            "targetRot": 0
          },
          {
            "r": 2,
            "c": 18,
            "targetRot": 180
          },
          {
            "r": 5,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 8,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 11,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 14,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 17,
            "c": 18,
            "targetRot": 0
          },
          {
            "r": 15,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 12,
            "c": 19,
            "targetRot": 0
          },
          {
            "r": 9,
            "c": 19,
            "targetRot": 90
          }
        ],
        "parMoves": 266,
        "minMoves": 231
      }
    ]
  }
];

  function validateAllLevels() {
    const PathfinderClass = window.Astrokalp && window.Astrokalp.Pathfinder;
    const GridClass = window.Astrokalp && window.Astrokalp.Grid;

    if (!PathfinderClass || !GridClass) {
      console.warn('[Validator] Pathfinder or Grid not loaded yet.');
      return { allValid: false, results: [] };
    }

    const mockEffects = { spawnShockwave: ()=>{}, spawnBossCorruptionRipple: ()=>{}, triggerScreenShake: ()=>{} };
    const results = [];
    let allValid = true;

    for (let lvl of LEVELS) {
      const mockGrid = new GridClass(lvl, mockEffects, null);

      let appliedMoves = 0;
      for (let s of lvl.solution) {
        const t = mockGrid.getTile(s.r, s.c);
        if (t) {
          const diff = ((s.targetRot - t.rotation) % 360 + 360) % 360;
          appliedMoves += Math.floor(diff / 90);
          t.setRotation(s.targetRot);
        }
      }

      const pathRes = PathfinderClass.findPath(mockGrid, lvl.start, lvl.exit, lvl.requiresAntiGravity ? 'flipped' : 'normal');
      const passed = pathRes.isConnected && (appliedMoves <= lvl.parMoves);

      results.push({
        id: lvl.id,
        name: lvl.name,
        isConnected: pathRes.isConnected,
        parMoves: lvl.parMoves,
        minMoves: appliedMoves,
        passed: passed
      });

      if (!passed) {
        allValid = false;
        console.error(`[Validator] ✗ Level ${lvl.id} (${lvl.name}) FAILED: Connected=${pathRes.isConnected}, Par=${lvl.parMoves}, MinMoves=${appliedMoves}`);
      } else {
        console.log(`%c✓ Level ${lvl.id}: PASS (${lvl.name}) [${lvl.size}x${lvl.size}] Par: ${lvl.parMoves} (Min: ${appliedMoves}) Time: ${lvl.timeLimit}s`, "color: #38ef7d; font-weight: bold;");
      }
    }

    return { allValid, results };
  }

  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.LEVELS = LEVELS;
  window.Astrokalp.validateAllLevels = validateAllLevels;

})(typeof window !== 'undefined' ? window : this);
