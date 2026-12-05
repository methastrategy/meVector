/**
 * @file meVector (mevector)
 * meVector Studio — Precision Bézier Vector Illustration & SVG Studio
 * Part of meCraft Creative & Document Suite
 */

import { StudioShell } from '@mecraft/studio-shell';

export const APP_METADATA = {
  id: 'mevector',
  name: 'meVector',
  title: 'meVector Studio — Precision Bézier Vector Illustration & SVG Studio',
  tagline: 'Precision Bézier Vector Illustration & SVG Studio',
  category: 'CREATIVE',
  version: '1.0.0',
  status: 'preview',
  inspiredBy: 'Adobe Illustrator / VectorCraft (storytold/vectorcraft)',
  supportedExtensions: [".svg",".ai",".eps"],
  privacyInvariant: '100% In-Device RAM Privacy (Zero-Cloud Upload)'
} as const;

export function getAppInfo() {
  return APP_METADATA;
}

export function createStudioShell(target?: HTMLElement | string): StudioShell {
  const shell = new StudioShell({
    appId: 'mevector',
    appName: 'meVector',
    appTag: 'Preview',
    showUpdateBtn: false,
    autoSteamStartup: false,
    version: '1.0.0',
    documentTitle: 'meVector Studio — Precision Bézier Vector Illustration & SVG Studio',
    theme: 'luxury-dark',
    menu: [
    {
        "id": "file",
        "disabled": true,
        "label": "File",
        "items": [
            {
                "id": "new",
                "disabled": true,
                "label": "New Artboard",
                "shortcut": "Ctrl+N"
            },
            {
                "id": "open",
                "disabled": true,
                "label": "Open Vector...",
                "shortcut": "Ctrl+O"
            },
            {
                "id": "save",
                "disabled": true,
                "label": "Save SVG",
                "shortcut": "Ctrl+S"
            },
            {
                "id": "export",
                "disabled": true,
                "label": "Export as Clean SVG / PDF"
            }
        ]
    },
    {
        "id": "edit",
        "disabled": true,
        "label": "Edit",
        "items": [
            {
                "id": "undo",
                "disabled": true,
                "label": "Undo",
                "shortcut": "Ctrl+Z"
            },
            {
                "id": "redo",
                "disabled": true,
                "label": "Redo",
                "shortcut": "Ctrl+Y"
            },
            {
                "id": "cut",
                "disabled": true,
                "label": "Cut",
                "shortcut": "Ctrl+X"
            },
            {
                "id": "copy",
                "disabled": true,
                "label": "Copy",
                "shortcut": "Ctrl+C"
            },
            {
                "id": "paste",
                "disabled": true,
                "label": "Paste",
                "shortcut": "Ctrl+V"
            }
        ]
    },
    {
        "id": "object",
        "disabled": true,
        "label": "Object",
        "items": [
            {
                "id": "group",
                "disabled": true,
                "label": "Group Selection",
                "shortcut": "Ctrl+G"
            },
            {
                "id": "ungroup",
                "disabled": true,
                "label": "Ungroup",
                "shortcut": "Ctrl+Shift+G"
            },
            {
                "id": "lock",
                "disabled": true,
                "label": "Lock Layer"
            }
        ]
    },
    {
        "id": "path",
        "disabled": true,
        "label": "Path",
        "items": [
            {
                "id": "unite",
                "disabled": true,
                "label": "Boolean: Unite (Union)"
            },
            {
                "id": "subtract",
                "disabled": true,
                "label": "Boolean: Subtract (Difference)"
            },
            {
                "id": "intersect",
                "disabled": true,
                "label": "Boolean: Intersect"
            },
            {
                "id": "simplify",
                "disabled": true,
                "label": "Simplify Path Nodes"
            }
        ]
    },
    {
        "id": "help",
        "disabled": true,
        "label": "Help",
        "items": [
            {
                "id": "check-updates",
                "disabled": true,
                "label": "Check for Updates...",
                "badge": "NEW"
            },
            {
                "id": "about",
                "disabled": true,
                "label": "About meVector Studio"
            }
        ]
    }
],
    ribbon: [
    {
        "id": "tools-main",
        "align": "left",
        "tools": [
            {
                "id": "tool-select",
                "disabled": true,
                "label": "Select (V)",
                "active": true
            },
            {
                "id": "tool-pen",
                "disabled": true,
                "label": "Pen Tool (P)"
            },
            {
                "id": "tool-node",
                "disabled": true,
                "label": "Node Edit (A)"
            },
            {
                "id": "sep1",
                "type": "separator"
            },
            {
                "id": "tool-rect",
                "disabled": true,
                "label": "Rectangle (R)"
            },
            {
                "id": "tool-circle",
                "disabled": true,
                "label": "Ellipse (O)"
            },
            {
                "id": "tool-text",
                "disabled": true,
                "label": "Text (T)"
            },
            {
                "id": "sep2",
                "type": "separator"
            },
            {
                "id": "tool-unite",
                "disabled": true,
                "label": "Unite"
            },
            {
                "id": "tool-cut",
                "disabled": true,
                "label": "Subtract"
            },
            {
                "id": "sep3",
                "type": "separator"
            },
            {
                "id": "tool-export",
                "disabled": true,
                "label": "Export SVG"
            }
        ]
    }
],
    panes: {
      left: {
        title: 'Layers & Objects',
        initialWidth: 220,
        minWidth: 140,
        collapsible: true,
        content: "\n      <div style=\"display: flex; flex-direction: column; gap: 8px; padding: 12px; font-size: 12px;\">\n        <div style=\"font-weight: 600; color: #a855f7; margin-bottom: 4px;\">SVG Hierarchy</div>\n        <div style=\"padding: 6px 8px; background: rgba(168,85,247,0.15); border: 1px solid rgba(168,85,247,0.3); border-radius: 4px; color: #f1f5f9; display: flex; justify-content: space-between;\">\n          <span>◆ Path: Logo_Crown_Glyph</span><span>16 pts</span>\n        </div>\n        <div style=\"padding: 6px 8px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; color: #94a3b8; display: flex; justify-content: space-between;\">\n          <span>◇ Path: Accent_Aura_Ring</span><span>8 pts</span>\n        </div>\n        <div style=\"padding: 6px 8px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; color: #94a3b8; display: flex; justify-content: space-between;\">\n          <span>◇ Group: Isometric_Grid</span><span>Locked</span>\n        </div>\n      </div>\n    "
      },
      center: {
        content: "\n      <div style=\"display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: radial-gradient(circle, #0e1226 0%, #060814 100%);\">\n        <svg width=\"380\" height=\"300\" viewBox=\"0 0 380 300\" fill=\"none\">\n          <path d=\"M80 230 C80 130, 160 60, 190 60 C220 60, 300 130, 300 230 Z\" stroke=\"#a855f7\" stroke-width=\"2.5\" fill=\"rgba(168,85,247,0.1)\"/>\n          <line x1=\"190\" y1=\"60\" x2=\"120\" y2=\"40\" stroke=\"#c084fc\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/>\n          <line x1=\"190\" y1=\"60\" x2=\"260\" y2=\"40\" stroke=\"#c084fc\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/>\n          <circle cx=\"190\" cy=\"60\" r=\"5\" fill=\"#c084fc\"/>\n          <circle cx=\"120\" cy=\"40\" r=\"4\" fill=\"#f43f5e\"/>\n          <circle cx=\"260\" cy=\"40\" r=\"4\" fill=\"#f43f5e\"/>\n          <circle cx=\"80\" cy=\"230\" r=\"4\" fill=\"#c084fc\"/>\n          <circle cx=\"300\" cy=\"230\" r=\"4\" fill=\"#c084fc\"/>\n        </svg>\n      </div>\n    "
      },
      right: {
        title: 'Path & Node Inspector',
        initialWidth: 280,
        minWidth: 180,
        collapsible: true,
        content: "\n      <div style=\"display: flex; flex-direction: column; gap: 14px; padding: 14px; font-size: 12px;\">\n        <div style=\"font-weight: 600; color: #a855f7;\">Bézier Geometry</div>\n        <div style=\"display: flex; justify-content: space-between; color: #94a3b8;\">\n          <span>Selected Node:</span><span style=\"font-family: monospace; color: #f1f5f9;\">(190.00, 60.00)</span>\n        </div>\n        <div style=\"display: flex; justify-content: space-between; color: #94a3b8;\">\n          <span>Tangent Angle:</span><span style=\"font-family: monospace; color: #f1f5f9;\">18.4° (Smooth)</span>\n        </div>\n        <div style=\"margin-top: 8px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 12px; font-weight: 600; color: #a855f7;\">Fill & Stroke</div>\n        <div style=\"display: flex; align-items: center; gap: 8px;\">\n          <div style=\"width: 24px; height: 24px; background: rgba(168,85,247,0.3); border: 1px solid #a855f7; border-radius: 4px;\"></div>\n          <span>Fill: rgba(168,85,247,0.1)</span>\n        </div>\n        <div style=\"display: flex; align-items: center; gap: 8px;\">\n          <div style=\"width: 24px; height: 24px; background: #a855f7; border: 1px solid #c084fc; border-radius: 4px;\"></div>\n          <span>Stroke: #a855f7 (2.5px)</span>\n        </div>\n      </div>\n    "
      }
    },
    statusBar: {
      showPrivacyBadge: true,
      items: [
    {
        "id": "status-msg",
        "align": "left",
        "content": "Vector Engine Ready · 16 Bézier Nodes"
    },
    {
        "id": "status-dims",
        "align": "center",
        "content": "1920 x 1080 px · Scale: 100%"
    }
]
    }
  });

  if (target) {
    shell.mount(target);
  }

  return shell;
}
