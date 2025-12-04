/**
 * Metrify - DnD5e Metric Converter
 * V13 Compatible + AppV2 Support
 */

const FEET_TO_METER = 0.3;

// --- CONVERSION LOGIC ---
function toMeters(value) {
    if (value === null || value === undefined || value === "") return null;
    let num = parseFloat(value);
    if (isNaN(num) || num === 0) return value;
    return parseFloat((num * FEET_TO_METER).toFixed(1));
}

async function convertActor(actor) {
    if (!actor) {
        ui.notifications.warn("Metrify: No actor detected.");
        return;
    }
    if (!actor.isOwner) {
        ui.notifications.warn("Metrify: Permission denied.");
        return;
    }

    let updates = {};
    let itemUpdates = [];
    let name = actor.name;
    let isImperial = false; // Flag to track if we detected Imperial units

    // 1. Movement
    const moveData = actor.system.attributes.movement;
    if (moveData && moveData.units === "ft") {
        isImperial = true;
        updates["system.attributes.movement.units"] = "m";
        ["walk", "fly", "swim", "burrow", "climb"].forEach(type => {
            if (typeof moveData[type] === "number")
                updates[`system.attributes.movement.${type}`] = toMeters(moveData[type]);
        });
    }

    // 2. Senses
    const sensesData = actor.system.attributes.senses;
    if (sensesData && sensesData.units === "ft") {
        isImperial = true;
        updates["system.attributes.senses.units"] = "m";
        ["darkvision", "blindsight", "tremorsense", "truesight"].forEach(sense => {
            if (typeof sensesData[sense] === "number")
                updates[`system.attributes.senses.${sense}`] = toMeters(sensesData[sense]);
        });
    }

    // 3. Items
    for (let item of actor.items) {
        let itemUpdate = { _id: item.id };
        let hasChange = false;

        // Range/Target
        if (item.system.range?.units === "ft") {
            itemUpdate["system.range.units"] = "m";
            if (item.system.range.value) itemUpdate["system.range.value"] = toMeters(item.system.range.value);
            if (item.system.range.long) itemUpdate["system.range.long"] = toMeters(item.system.range.long);
            if (item.system.range.reach) itemUpdate["system.range.reach"] = toMeters(item.system.range.reach);
            hasChange = true;
        }
        if (item.system.target?.template?.units === "ft") {
            itemUpdate["system.target.template.units"] = "m";
            if (item.system.target.template.size) itemUpdate["system.target.template.size"] = toMeters(item.system.target.template.size);
            if (item.system.target.template.width) itemUpdate["system.target.template.width"] = toMeters(item.system.target.template.width);
            hasChange = true;
        }

        // Activities
        let activities = item.system.activities;
        let activitiesArray = [];
        if (activities) {
            if (activities instanceof Map || (activities.constructor && activities.constructor.name === "Collection")) {
                activitiesArray = Array.from(activities.entries());
            } else if (typeof activities === 'object') {
                activitiesArray = Object.entries(activities);
            }
        }

        for (let [actId, activity] of activitiesArray) {
            let actData = activity.toObject ? activity.toObject() : activity;
            let actChange = false;

            if (actData.target?.template?.units === "ft") {
                itemUpdate[`system.activities.${actId}.target.template.units`] = "m";
                if (actData.target.template.size) itemUpdate[`system.activities.${actId}.target.template.size`] = toMeters(actData.target.template.size);
                if (actData.target.template.width) itemUpdate[`system.activities.${actId}.target.template.width`] = toMeters(actData.target.template.width);
                if (actData.target.template.height) itemUpdate[`system.activities.${actId}.target.template.height`] = toMeters(actData.target.template.height);
                actChange = true;
            }

            if (actData.range?.units === "ft") {
                itemUpdate[`system.activities.${actId}.range.units`] = "m";
                if (actData.range.value) itemUpdate[`system.activities.${actId}.range.value`] = toMeters(actData.range.value);
                if (actData.range.long) itemUpdate[`system.activities.${actId}.range.long`] = toMeters(actData.range.long);
                actChange = true;
            }

            if (actChange) hasChange = true;
        }

        if (hasChange) itemUpdates.push(itemUpdate);
    }

    try {
        if (Object.keys(updates).length > 0 || itemUpdates.length > 0) {
            await actor.update(updates);
            if (itemUpdates.length > 0) {
                await actor.updateEmbeddedDocuments("Item", itemUpdates);
            }
            ui.notifications.info(`Metrify: Success for ${name}`);
        } else {
            ui.notifications.info(`Metrify: ${name} is already in metric system.`);
        }
    } catch (err) {
        console.error(err);
        ui.notifications.error(`Metrify: Error.`);
    }
}

// --- V13 COMPATIBLE CONTROL BUTTON ---
Hooks.on("getSceneControlButtons", (controls) => {
    const toolConfig = {
        name: "metrify",
        title: "Metrify Selected Actor",
        icon: "fas fa-ruler-combined",
        onClick: () => {
            const actors = canvas.tokens.controlled.map(t => t.actor).filter(a => a);
            if (actors.length === 0) {
                ui.notifications.warn("Select a token first.");
            } else {
                actors.forEach(actor => convertActor(actor));
            }
        },
        button: true
    };

    // V13: controls is an Object (Record<string, SceneControl>)
    if (!Array.isArray(controls)) {
        const tokenLayer = controls.tokens || controls.token;

        if (tokenLayer) {
            // tools is also a Record in V13
            tokenLayer.tools.metrify = toolConfig;
        }
    }
    // V12-: controls is an Array
    else {
        const tokenControls = controls.find(c => c.name === "token");
        if (tokenControls) {
            tokenControls.tools.push(toolConfig);
        }
    }
});

// --- HEADER BUTTON INJECTION (V13 / AppV2 Native) ---
Hooks.on("getHeaderControlsApplicationV2", (app, button) => {
    // Validate Target: Must be an Actor Sheet
    if (!app.document || app.document.documentName !== "Actor") return;

    // Only editable
    if (app.document.permission < 3) return; // 3 = OWNER

    button.push({
        label: "Metrify",
        icon: "fas fa-ruler-combined",
        onClick: () => convertActor(app.document),
    });
});