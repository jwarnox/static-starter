# Complete Workflow: Figma to WordPress

## Step 1: Generate Code in Figma

1. **Open your Figma design**
2. **Select the elements** you want to convert to WordPress blocks
3. **Run the Figma plugin** (your `code.ts` file)
4. **Copy the generated output**:
   - **PHP Code**: Ready-to-use WordPress plugin code
   - **JSON Code**: Structured data for custom processing

## Step 2: Method A - Using Generated PHP (Easiest)

### Quick Setup:
1. **Copy the generated PHP code** from the Figma plugin
2. **Replace the content** in `figma-blocks.php` with your generated code
3. **Upload the plugin folder** to `wp-content/plugins/` on your WordPress site
4. **Activate the plugin** in WordPress admin

### Example Generated PHP:
```php
<?php
// Generated from Figma plugin
function figma_blocks_register() {
    register_block_type('figma/hero-section', array(
        'attributes' => array(
            'className' => array(
                'type' => 'string',
                'default' => 'hero-section'
            ),
            'content' => array(
                'type' => 'string',
                'default' => 'Welcome to Our Website'
            )
        ),
        'render_callback' => 'hero_section_render',
    ));
}
add_action('init', 'figma_blocks_register');

function hero_section_render($attributes) {
    $className = $attributes['className'] ?? '';
    $content = $attributes['content'] ?? '';
    
    return sprintf(
        '<div class="wp-block-figma-hero-section %s">%s</div>',
        esc_attr($className),
        wp_kses_post($content)
    );
}
?>
```

## Step 3: Method B - Using JSON Data

### For Custom Processing:
1. **Save the JSON output** as `blocks-data.json` in your plugin folder
2. **Use the `json-to-blocks.php`** file I created
3. **The plugin will automatically**:
   - Read the JSON file
   - Register blocks dynamically
   - Generate render functions

### Example JSON Structure:
```json
[
  {
    "blockName": "core/group",
    "attributes": {
      "className": "hero-section",
      "style": {
        "dimensions": { "width": "1200px", "height": "400px" },
        "color": { "background": "#f8f9fa" }
      }
    },
    "innerBlocks": [
      {
        "blockName": "core/heading",
        "attributes": {
          "content": "Welcome to Our Website",
          "level": 1,
          "className": "hero-title"
        }
      }
    ]
  }
]
```

## Step 4: Upload to WordPress

### Option 1: Manual Upload
1. **Zip the plugin folder**
2. **Upload via WordPress Admin** → Plugins → Add New → Upload Plugin
3. **Activate the plugin**

### Option 2: FTP Upload
1. **Upload the folder** to `wp-content/plugins/`
2. **Activate via WordPress Admin**

## Step 5: Using Your Blocks

1. **Edit any post/page** in WordPress
2. **Click the "+" button** to add blocks
3. **Look for your custom blocks** in the "Figma Blocks" or "JSON Blocks" category
4. **Add and customize** your blocks

## Step 6: Styling (Optional)

### Add Custom CSS:
1. **Edit `style.css`** in your plugin folder
2. **Add your custom styles**:

```css
.wp-block-figma-hero-section {
    background: #f8f9fa;
    padding: 2rem;
    border-radius: 8px;
}

.wp-block-figma-hero-title {
    font-size: 48px;
    font-weight: bold;
    text-align: center;
    color: #2c3e50;
}
```

## Troubleshooting

### Common Issues:
1. **Blocks not showing**: Check if plugin is activated
2. **Styles not loading**: Verify CSS file path
3. **PHP errors**: Check WordPress debug log
4. **JSON not loading**: Ensure file permissions are correct

### Debug Steps:
1. **Enable WordPress debug**: Add to `wp-config.php`:
   ```php
   define('WP_DEBUG', true);
   define('WP_DEBUG_LOG', true);
   ```
2. **Check error logs** in `/wp-content/debug.log`
3. **Test with simple blocks first**

## Advanced Customization

### Adding JavaScript:
```php
function figma_blocks_enqueue_scripts() {
    wp_enqueue_script(
        'figma-blocks-js',
        plugins_url('blocks.js', __FILE__),
        array('wp-blocks', 'wp-element'),
        '1.0.0',
        true
    );
}
add_action('enqueue_block_editor_assets', 'figma_blocks_enqueue_scripts');
```

### Adding Block Editor Support:
```php
register_block_type('figma/custom-block', array(
    'editor_script' => 'figma-blocks-editor',
    'editor_style' => 'figma-blocks-editor-style',
    'style' => 'figma-blocks-style',
));
```