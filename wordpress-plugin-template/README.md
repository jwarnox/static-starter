# WordPress Plugin Template for Figma Generated Blocks

This template provides a complete WordPress plugin structure for your Figma-generated Gutenberg blocks.

## Installation

1. Copy the generated PHP code from the Figma plugin
2. Replace the contents of `figma-blocks.php` with your generated code
3. Copy the generated CSS to `style.css`
4. Upload the entire `figma-blocks` folder to `wp-content/plugins/`
5. Activate the plugin in WordPress admin

## File Structure

```
figma-blocks/
├── figma-blocks.php    # Main plugin file (paste generated PHP here)
├── style.css           # Block styles (paste generated CSS here)
├── blocks/             # Individual block files (optional)
└── README.txt          # WordPress plugin readme
```

## Usage

After activation, your custom blocks will appear in the Gutenberg block inserter under the "Figma" category.

## Customization

You can extend the generated blocks by:
- Adding custom attributes
- Modifying render callbacks
- Adding JavaScript interactions
- Extending styles

## Block Registration

Each block is registered with:
```php
register_block_type('figma/block-name', array(
    'attributes' => array(/* ... */),
    'render_callback' => 'block_render_function'
));
```

## Adding Custom Functionality

### Server-Side Rendering

Modify the render callback to add dynamic content:

```php
function custom_block_render($attributes) {
    $className = $attributes['className'] ?? '';
    $content = $attributes['content'] ?? '';
    
    // Add your custom logic here
    
    return sprintf(
        '<div class="%s">%s</div>',
        esc_attr($className),
        wp_kses_post($content)
    );
}
```

### Adding Block Assets

Enqueue additional scripts or styles:

```php
function figma_blocks_enqueue_assets() {
    wp_enqueue_script(
        'figma-blocks-js',
        plugins_url('blocks.js', __FILE__),
        array('wp-blocks', 'wp-element'),
        '1.0.0',
        true
    );
}
add_action('enqueue_block_editor_assets', 'figma_blocks_enqueue_assets');
```

## Best Practices

1. **Sanitization**: Always sanitize user input
2. **Escaping**: Escape output for security
3. **Validation**: Validate attribute values
4. **Performance**: Cache expensive operations
5. **Accessibility**: Add proper ARIA labels

## Resources

- [WordPress Block Editor Handbook](https://developer.wordpress.org/block-editor/)
- [Gutenberg Block API](https://developer.wordpress.org/block-editor/reference-guides/block-api/)
- [Block Registration](https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/)
