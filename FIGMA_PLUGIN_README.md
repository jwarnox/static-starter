# Figma to Gutenberg Blocks Converter

A powerful Figma plugin that converts your Figma designs directly into WordPress Gutenberg blocks with PHP and CSS code.

## Features

✨ **Smart Conversion**
- Converts Frames, Groups, Components to Group blocks
- Converts Text layers to Heading or Paragraph blocks
- Extracts all styling (colors, typography, spacing, shadows)
- Preserves layout properties (Flexbox/Auto Layout)
- Generates clean, semantic HTML

🎨 **Style Extraction**
- Colors and opacity
- Typography (font family, size, weight, line-height, letter-spacing)
- Borders and border radius
- Shadows and effects
- Padding and spacing

📦 **Complete Output**
- PHP code for WordPress block registration
- JSON structure of blocks
- CSS styles ready to use

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Build the Plugin

```bash
npm run build:plugin-once
```

This compiles `code.ts` to `code.js` which Figma can run.

### 3. Load in Figma

1. Open Figma Desktop App
2. Go to **Plugins** → **Development** → **Import plugin from manifest...**
3. Select the `manifest.json` file from this directory
4. The plugin will appear in your Plugins menu

## How to Use

### Step 1: Design in Figma

Create your design with proper structure:
- Use **Frames** for containers/sections
- Use **Text layers** for headings and paragraphs
- Use **Auto Layout** for flex containers
- Name layers descriptively (names become CSS classes)

### Step 2: Select Elements

1. Select one or more elements you want to convert
2. Elements can be Frames, Text, Components, etc.
3. The plugin will recursively convert all children

### Step 3: Convert

1. Open the plugin: **Plugins** → **Figma to Gutenberg Blocks**
2. Click **"Convert to Blocks"**
3. View the generated code in three tabs:
   - **PHP Code**: WordPress block registration
   - **JSON Structure**: Block data structure
   - **CSS Styles**: Extracted styles

### Step 4: Use in WordPress

1. Copy the PHP code
2. Create a new WordPress plugin or add to your theme's `functions.php`
3. Copy the CSS code to your theme's stylesheet
4. The blocks will be available in the Gutenberg editor

## Example Workflow

### Figma Design
```
Frame "Hero Section" [Auto Layout Vertical, padding: 40px]
  ├─ Text "Welcome" [32px, Bold]
  ├─ Text "Subtitle" [16px, Regular]
  └─ Frame "Button" [Auto Layout Horizontal, background: blue]
      └─ Text "Learn More" [14px, White]
```

### Generated Block Structure
```json
{
  "blockName": "core/group",
  "attributes": {
    "className": "hero-section",
    "layout": {
      "type": "flex",
      "orientation": "vertical",
      "padding": "40px"
    }
  },
  "innerBlocks": [
    {
      "blockName": "core/heading",
      "attributes": {
        "level": 1,
        "content": "Welcome"
      }
    },
    ...
  ]
}
```

## Best Practices

### Naming Conventions
- Use descriptive names for layers (e.g., "hero-section", "cta-button")
- Names are converted to CSS classes automatically
- Special characters are replaced with hyphens

### Layout Structure
- Use **Auto Layout** frames for flex containers
- Set proper alignment and spacing
- Use padding on frames for inner spacing

### Typography
- Use consistent text styles
- Font sizes determine heading levels:
  - 32px+ → H1
  - 24px+ → H2
  - 20px+ → H3
  - Below 20px → Paragraph

### Colors
- Use solid fills for best results
- Opacity is preserved
- Multiple fills on one layer may not convert perfectly

## Generated Code Structure

### PHP Plugin Template

```php
<?php
/**
 * Plugin Name: Figma Generated Blocks
 * Description: Custom Gutenberg blocks
 * Version: 1.0.0
 */

function figma_blocks_register() {
    register_block_type('figma/custom-block', array(
        'attributes' => array(
            'className' => array('type' => 'string'),
            'content' => array('type' => 'string')
        ),
        'render_callback' => 'custom_block_render'
    ));
}
add_action('init', 'figma_blocks_register');
?>
```

### CSS Output

All extracted styles are generated with proper CSS syntax:
- Class names from layer names
- Complete style properties
- Flexbox layout properties
- Typography styles

## Supported Figma Features

### ✅ Fully Supported
- Frames and Auto Layout
- Text layers
- Groups and Components
- Solid fills
- Strokes/borders
- Shadows (drop shadow)
- Opacity
- Border radius
- Padding and spacing
- Text alignment and styling

### ⚠️ Partially Supported
- Gradients (first color used)
- Multiple fills (first fill used)
- Effects (only drop shadows)

### ❌ Not Supported
- Images (coming soon)
- Blend modes
- Advanced vector shapes
- Masks
- Boolean operations

## Development

### Watch Mode

For development, use watch mode to automatically recompile on changes:

```bash
npm run build:plugin
```

### File Structure

```
├── manifest.json       # Plugin manifest
├── code.ts            # Main plugin logic
├── ui.html            # Plugin UI
├── tsconfig.json      # TypeScript config
└── code.js            # Compiled output (generated)
```

## Troubleshooting

### Plugin doesn't appear in Figma
- Make sure you're using Figma Desktop (not browser)
- Run `npm run build:plugin-once` to compile TypeScript
- Check that `code.js` exists

### Conversion fails
- Make sure you have elements selected
- Check browser console for errors
- Some complex nodes may not be supported yet

### Styles not matching
- Check if using features from "Not Supported" list
- Verify solid fills are used (not gradients)
- Complex text styles may need manual adjustment

## Contributing

Found a bug or want to add a feature? Contributions are welcome!

## License

MIT License - feel free to use in your projects!

## Support

For issues and questions, please open an issue on the GitHub repository.
