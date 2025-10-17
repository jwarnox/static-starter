// Figma to Gutenberg Block Converter Plugin

interface GutenbergBlock {
  blockName: string;
  attributes: Record<string, any>;
  innerBlocks: GutenbergBlock[];
  innerHTML: string;
}

// Main plugin logic
figma.showUI(__html__, { width: 450, height: 600 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'convert-selection') {
    const selection = figma.currentPage.selection;
    
    if (selection.length === 0) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Please select at least one element to convert.'
      });
      return;
    }

    try {
      const blocks: GutenbergBlock[] = [];
      
      for (const node of selection) {
        const block = await convertNodeToBlock(node);
        if (block) {
          blocks.push(block);
        }
      }

      const phpCode = generateBlockPHP(blocks);
      const jsonCode = JSON.stringify(blocks, null, 2);
      
      figma.ui.postMessage({
        type: 'conversion-complete',
        phpCode,
        jsonCode,
        blocks
      });
    } catch (error) {
      figma.ui.postMessage({
        type: 'error',
        message: `Conversion error: ${error instanceof Error ? error.message : String(error)}`
      });
    }
  } else if (msg.type === 'close-plugin') {
    figma.closePlugin();
  }
};

// Convert Figma node to Gutenberg block
async function convertNodeToBlock(node: SceneNode): Promise<GutenbergBlock | null> {
  switch (node.type) {
    case 'FRAME':
    case 'GROUP':
    case 'COMPONENT':
    case 'INSTANCE':
      return await convertContainerNode(node as FrameNode | GroupNode | ComponentNode | InstanceNode);
    
    case 'TEXT':
      return convertTextNode(node as TextNode);
    
    case 'RECTANGLE':
    case 'ELLIPSE':
    case 'POLYGON':
    case 'STAR':
    case 'VECTOR':
      return convertShapeNode(node as GeometryMixin & SceneNode);
    
    default:
      console.log(`Unsupported node type: ${node.type}`);
      return null;
  }
}

// Convert container nodes (Frame, Group, Component)
async function convertContainerNode(node: FrameNode | GroupNode | ComponentNode | InstanceNode): Promise<GutenbergBlock> {
  const innerBlocks: GutenbergBlock[] = [];
  
  if ('children' in node) {
    for (const child of node.children) {
      const childBlock = await convertNodeToBlock(child);
      if (childBlock) {
        innerBlocks.push(childBlock);
      }
    }
  }

  const styles = await extractStyles(node);
  const layout = extractLayoutProperties(node);

  return {
    blockName: 'core/group',
    attributes: {
      className: sanitizeClassName(node.name),
      style: styles,
      layout: layout
    },
    innerBlocks,
    innerHTML: ''
  };
}

// Convert text nodes
function convertTextNode(node: TextNode): GutenbergBlock {
  const styles = extractTextStyles(node);
  const content = node.characters;
  
  // Determine heading level or paragraph based on font size
  const fontSize = typeof node.fontSize === 'number' ? node.fontSize : 16;
  let blockName = 'core/paragraph';
  let level = undefined;
  
  if (fontSize >= 32) {
    blockName = 'core/heading';
    level = 1;
  } else if (fontSize >= 24) {
    blockName = 'core/heading';
    level = 2;
  } else if (fontSize >= 20) {
    blockName = 'core/heading';
    level = 3;
  }

  return {
    blockName,
    attributes: {
      content,
      level,
      style: styles,
      className: sanitizeClassName(node.name)
    },
    innerBlocks: [],
    innerHTML: `<${blockName === 'core/heading' ? `h${level}` : 'p'}>${escapeHtml(content)}</${blockName === 'core/heading' ? `h${level}` : 'p'}>`
  };
}

// Convert shape nodes
function convertShapeNode(node: GeometryMixin & SceneNode): GutenbergBlock {
  const styles = extractShapeStyles(node);
  
  return {
    blockName: 'core/separator',
    attributes: {
      className: sanitizeClassName(node.name),
      style: styles
    },
    innerBlocks: [],
    innerHTML: '<hr class="wp-block-separator"/>'
  };
}

// Extract styles from node
async function extractStyles(node: SceneNode): Promise<Record<string, any>> {
  const styles: Record<string, any> = {};
  
  if ('width' in node && 'height' in node) {
    styles.dimensions = {
      width: `${Math.round(node.width)}px`,
      height: `${Math.round(node.height)}px`
    };
  }

  if ('fills' in node && Array.isArray(node.fills) && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill && fill.type === 'SOLID') {
      styles.color = {
        background: rgbToHex(fill.color, fill.opacity)
      };
    }
  }

  if ('effects' in node && node.effects) {
    const shadows = node.effects.filter(e => e.type === 'DROP_SHADOW' && e.visible);
    if (shadows.length > 0) {
      styles.shadow = formatShadows(shadows as DropShadowEffect[]);
    }
  }

  if ('cornerRadius' in node && typeof node.cornerRadius === 'number' && node.cornerRadius > 0) {
    styles.border = {
      radius: `${node.cornerRadius}px`
    };
  }

  if ('opacity' in node && node.opacity < 1) {
    styles.opacity = node.opacity;
  }

  return styles;
}

// Extract text-specific styles
function extractTextStyles(node: TextNode): Record<string, any> {
  const styles: Record<string, any> = {};
  
  const fontSize = typeof node.fontSize === 'number' ? node.fontSize : 16;
  styles.typography = {
    fontSize: `${fontSize}px`
  };

  if (node.fontName !== figma.mixed) {
    styles.typography.fontFamily = node.fontName.family;
    styles.typography.fontWeight = node.fontName.style.toLowerCase().includes('bold') ? 'bold' : 'normal';
    styles.typography.fontStyle = node.fontName.style.toLowerCase().includes('italic') ? 'italic' : 'normal';
  }

  if (node.textAlignHorizontal) {
    styles.typography.textAlign = node.textAlignHorizontal.toLowerCase();
  }

  if (Array.isArray(node.fills) && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill.type === 'SOLID') {
      styles.color = {
        text: rgbToHex(fill.color, fill.opacity)
      };
    }
  }

  if (typeof node.letterSpacing === 'object' && node.letterSpacing && 'value' in node.letterSpacing) {
    const letterSpacing = node.letterSpacing.value;
    styles.typography.letterSpacing = `${letterSpacing}px`;
  }

  if (typeof node.lineHeight === 'object' && node.lineHeight && 'value' in node.lineHeight) {
    styles.typography.lineHeight = node.lineHeight.value.toString();
  }

  return styles;
}

// Extract shape-specific styles
function extractShapeStyles(node: GeometryMixin & SceneNode): Record<string, any> {
  const styles: Record<string, any> = {};
  
  if ('fills' in node && Array.isArray(node.fills) && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill && fill.type === 'SOLID') {
      styles.color = {
        background: rgbToHex(fill.color, fill.opacity)
      };
    }
  }

  if ('strokes' in node && node.strokes && Array.isArray(node.strokes) && node.strokes.length > 0) {
    const stroke = node.strokes[0];
    if (stroke.type === 'SOLID') {
      const strokeWidth = 'strokeWeight' in node && typeof node.strokeWeight === 'number' ? node.strokeWeight : 1;
      styles.border = {
        color: rgbToHex(stroke.color, stroke.opacity),
        width: `${strokeWidth}px`
      };
    }
  }

  return styles;
}

// Extract layout properties
function extractLayoutProperties(node: SceneNode): Record<string, any> {
  const layout: Record<string, any> = {};
  
  if ('layoutMode' in node) {
    if (node.layoutMode === 'HORIZONTAL') {
      layout.type = 'flex';
      layout.flexWrap = 'nowrap';
      layout.orientation = 'horizontal';
    } else if (node.layoutMode === 'VERTICAL') {
      layout.type = 'flex';
      layout.orientation = 'vertical';
    }

    if ('primaryAxisAlignItems' in node) {
      layout.justifyContent = convertAlignment(node.primaryAxisAlignItems);
    }

    if ('counterAxisAlignItems' in node) {
      layout.alignItems = convertAlignment(node.counterAxisAlignItems);
    }

    if ('itemSpacing' in node) {
      layout.gap = `${node.itemSpacing}px`;
    }
  }

  if ('paddingLeft' in node) {
    layout.padding = {
      top: `${node.paddingTop || 0}px`,
      right: `${node.paddingRight || 0}px`,
      bottom: `${node.paddingBottom || 0}px`,
      left: `${node.paddingLeft || 0}px`
    };
  }

  return layout;
}

// Convert Figma alignment to CSS
function convertAlignment(alignment: string): string {
  const alignmentMap: Record<string, string> = {
    'MIN': 'flex-start',
    'CENTER': 'center',
    'MAX': 'flex-end',
    'SPACE_BETWEEN': 'space-between'
  };
  return alignmentMap[alignment] || 'flex-start';
}

// RGB to Hex conversion
function rgbToHex(color: RGB, opacity: number = 1): string {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  
  if (opacity < 1) {
    return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(2)})`;
  }
  
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Format shadow effects
function formatShadows(shadows: DropShadowEffect[]): string {
  return shadows.map(shadow => {
    const x = shadow.offset.x;
    const y = shadow.offset.y;
    const blur = shadow.radius;
    const color = rgbToHex(shadow.color, shadow.color.a || 1);
    return `${x}px ${y}px ${blur}px ${color}`;
  }).join(', ');
}

// Sanitize class name
function sanitizeClassName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Escape HTML
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Generate PHP code for WordPress blocks
function generateBlockPHP(blocks: GutenbergBlock[]): string {
  const blockRegistrations = blocks.map((block, index) => {
    const blockSlug = `custom-${sanitizeClassName(block.attributes.className || `block-${index}`)}`;
    return generateSingleBlockPHP(blockSlug, block);
  }).join('\n\n');

  return `<?php
/**
 * Plugin Name: Figma Generated Blocks
 * Description: Custom Gutenberg blocks generated from Figma designs
 * Version: 1.0.0
 * Author: Your Name
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Register custom blocks
function figma_blocks_register() {
${blockRegistrations}
}
add_action('init', 'figma_blocks_register');

// Enqueue block styles
function figma_blocks_enqueue_styles() {
    wp_enqueue_style(
        'figma-blocks-style',
        plugins_url('style.css', __FILE__),
        array(),
        '1.0.0'
    );
}
add_action('enqueue_block_assets', 'figma_blocks_enqueue_styles');
?>`;
}

function generateSingleBlockPHP(blockSlug: string, block: GutenbergBlock): string {
  const attributes = generateBlockAttributes(block);
  const renderCallback = generateRenderCallback(blockSlug, block);

  return `    // Register ${blockSlug} block
    register_block_type('figma/${blockSlug}', array(
        'attributes' => ${attributes},
        'render_callback' => '${blockSlug}_render',
    ));`;
}

function generateBlockAttributes(block: GutenbergBlock): string {
  const attrs: Record<string, any> = {
    className: {
      type: 'string',
      default: block.attributes.className || ''
    }
  };

  if (block.blockName === 'core/heading' && block.attributes.level) {
    attrs.level = {
      type: 'number',
      default: block.attributes.level
    };
  }

  if (block.attributes.content) {
    attrs.content = {
      type: 'string',
      default: block.attributes.content
    };
  }

  return JSON.stringify(attrs, null, 8).replace(/"([^"]+)":/g, "'$1' =>");
}

function generateRenderCallback(blockSlug: string, block: GutenbergBlock): string {
  return `${blockSlug}_render`;
}

// Initialize plugin
console.log('Figma to Gutenberg Blocks Converter loaded');
