# 📏 Metrify - DnD5e Metric Converter

![Foundry v13](https://img.shields.io/badge/Foundry-v13-orange)
![System DnD5e](https://img.shields.io/badge/System-DnD5e-blue)
![License MIT](https://img.shields.io/badge/License-MIT-green)

**Metrify** is a lightweight yet powerful module for **Foundry VTT** designed to seamlessly convert your DnD5e actors from Imperial units (Feet) to Metric units (Meters). 

Built specifically for **Foundry V13** and the new **DnD5e v5** system (ApplicationV2), it integrates natively into your workflow.

---

## ✨ Features

- **🚀 One-Click Conversion**: Instantly convert an entire actor sheet with a single click.
- **🛡️ Smart Safety Checks**: Automatically detects if an actor is already in Metric units to prevent accidental double-conversion.
- **📐 Comprehensive Coverage**: Converts:
  - **Movement**: Walk, Fly, Swim, Burrow, Climb.
  - **Senses**: Darkvision, Blindsight, Tremorsense, Truesight.
  - **Items**: Ranges, Target Dimensions (Cone, Cube, Sphere, etc.).
  - **Activities**: Deep support for the new DnD5e v4+ Activity system.
- **🎨 Native Integration**: Adds a clean button directly to the Actor Sheet header (inside the controls menu).
- **🔧 Sidebar Fallback**: Includes a handy tool in the Token Controls layer for mass conversion or backup access.

---

## 📥 Installation

1.  Open Foundry VTT and go to the **Add-on Modules** tab.
2.  Click **Install Module**.
3.  Search for "Metrify" (if listed) or paste the Manifest URL:
    ```
    https://github.com/RenanMatias/metrify/releases/latest/download/module.json
    ```
4.  Click **Install**.

---

## 🛠️ Usage

### Method 1: Actor Sheet (Recommended)

The most natural way to use Metrify is directly from the character or NPC sheet.

1.  Open an **Actor Sheet**.
2.  Locate the **Window Controls** (usually a gear or menu icon in the window header).
3.  Click to expand, and select **Metrify** (Ruler Icon).
4.  *Voila!* Your actor is now metric.

### Method 2: Token Controls (Mass Conversion)

Perfect for converting multiple NPCs at once.

1.  Select the **Token Controls** layer (Pawn icon) in the left sidebar.
2.  Click the **Metrify** tool (Ruler icon).
3.  Select one or more tokens on the canvas.
4.  Click the **Metrify Selected Actor** button.

---

## ⚙️ Technical Details

- **Conversion Rates**:
  - `1 ft` = `0.3 m`
- **Compatibility**: Fully compatible with Foundry V13's new data structures (`SceneControl` as Object) and DnD5e's `ApplicationV2` architecture.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an Issue if you encounter any bugs.

---

*Made with ❤️ for the Foundry VTT Community.*
