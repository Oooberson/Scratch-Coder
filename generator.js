let currentMode = 'fishing';

function switchMode(mode) {
    currentMode = mode;
    document.getElementById('modeTitle').innerText = mode.charAt(0).toUpperCase() + mode.slice(1) + " Generator";
}

async function buildGame() {
    const name = document.getElementById('assetName').value || "VoxelObject";
    const diff = document.getElementById('difficulty').value;
    const log = document.getElementById('log');
    log.innerText = "> Initializing logic sequences...";

    const zip = new JSZip();

    // The Exact Variable IDs from your source file
    const spriteJson = {
        "isStage": false,
        "name": name,
        "variables": {
            "dFPCmXJbAtUd4cThYiRy": ["PowerMeter", 0],
            "d8Gu16P9a9MQ1r56QBJg": ["PowerDirection", 1],
            "LQyw5Ks42B6TKYFmYNAJ": ["LuckMultiplier", parseInt(diff)],
            "JBqyiwTA6ZFuZunpH5vf": ["RollValue", 0],
            "a03YaCPxNNrUY5w1ZJCJ": ["CurrentFish", "None"],
            "IqSA1A7huUpMFAcvJlWF": ["TotalCoins", 0]
        },
        "lists": {
            "O2FEJJ1aFZVR68ZpdxoF": ["FishLootTable", [name, "Neon Goldfish", "Common Boot"]]
        },
        "blocks": generateLogic(currentMode, name),
        "costumes": [{
            "assetId": "88c3fa21899b1128ba55493bbba336ee",
            "name": "costume1",
            "md5ext": "88c3fa21899b1128ba55493bbba336ee.svg",
            "dataFormat": "svg",
            "rotationCenterX": 46,
            "rotationCenterY": 53
        }],
        "sounds": [],
        "volume": 100,
        "layerOrder": 1,
        "visible": true,
        "x": 0, "y": 0, "size": 100, "direction": 90, "draggable": false, "rotationStyle": "all around"
    };

    const svgData = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="93" height="106"><ellipse fill="#ffab19" stroke="#000" cx="46" cy="53" rx="25" ry="30"/></svg>`;

    // Store with NO line breaks inside the JSON for strict compatibility
    zip.file("sprite.json", JSON.stringify(spriteJson));
    zip.file("88c3fa21899b1128ba55493bbba336ee.svg", svgData);

    const blob = await zip.generateAsync({type: "blob"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name}.sprite3`;
    link.click();

    log.innerText = "> Success. Compiled " + name + ".sprite3";
}

function generateLogic(mode, name) {
    // Basic "When Flag Clicked" setup
    return {
        "yTyzWf4vwv0QgS5Xcq5q": {
            "opcode": "event_whenflagclicked",
            "next": "62DlXsJjL78OhpJlXZZ2",
            "parent": null,
            "inputs": {}, "fields": {}, "shadow": false, "topLevel": true, "x": 0, "y": 0
        },
        "62DlXsJjL78OhpJlXZZ2": {
            "opcode": "data_setvariableto",
            "next": null,
            "parent": "yTyzWf4vwv0QgS5Xcq5q",
            "inputs": {"VALUE": [1, [10, "0"]]},
            "fields": {"VARIABLE": ["PowerMeter", "dFPCmXJbAtUd4cThYiRy"]},
            "shadow": false
        }
    };
}