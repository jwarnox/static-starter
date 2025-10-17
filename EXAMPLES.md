# Figma to Gutenberg Blocks - Examples

This document provides example use cases and workflows for the plugin.

## Example 1: Simple Hero Section

### Figma Design Structure
```
Frame "hero-section" [Auto Layout Vertical, padding: 80px, background: #f5f5f5]
  ├─ Text "Welcome to Our Site" [48px, Bold, color: #000]
  ├─ Text "We create amazing experiences" [18px, Regular, color: #666]
  └─ Frame "cta-button" [Auto Layout Horizontal, padding: 16px 32px, background: #0066FF, radius: 8px]
      └─ Text "Get Started" [16px, Bold, color: #fff]
```

### Expected Output

**Gutenberg Block Structure:**
```json
{
  "blockName": "core/group",
  "attributes": {
    "className": "hero-section",
    "layout": {
      "type": "flex",
      "orientation": "vertical",
      "padding": {
        "top": "80px",
        "right": "80px",
        "bottom": "80px",
        "left": "80px"
      }
    },
    "style": {
      "color": {
        "background": "#f5f5f5"
      }
    }
  },
  "innerBlocks": [
    {
      "blockName": "core/heading",
      "attributes": {
        "level": 1,
        "content": "Welcome to Our Site"
      }
    },
    ...
  ]
}
```

**Generated CSS:**
```css
.hero-section {
  display: flex;
  flex-direction: column;
  padding: 80px 80px 80px 80px;
  background-color: #f5f5f5;
}

.cta-button {
  display: flex;
  padding: 16px 32px 16px 32px;
  background-color: #0066FF;
  border-radius: 8px;
}
```

## Example 2: Card Component

### Figma Design Structure
```
Component "product-card" [Auto Layout Vertical, padding: 24px, background: #fff, radius: 12px, shadow]
  ├─ Text "Product Name" [24px, Bold]
  ├─ Text "Product description goes here" [14px, Regular, color: #666]
  └─ Frame "price-row" [Auto Layout Horizontal, spacing: 8px]
      ├─ Text "$99" [20px, Bold, color: #0066FF]
      └─ Text "per month" [14px, Regular, color: #999]
```

### WordPress Usage

After conversion, you can use this in WordPress:

```php
<!-- wp:group {"className":"product-card"} -->
<div class="wp-block-group product-card">
  <!-- wp:heading {"level":2} -->
  <h2>Product Name</h2>
  <!-- /wp:heading -->
  
  <!-- wp:paragraph -->
  <p>Product description goes here</p>
  <!-- /wp:paragraph -->
  
  <!-- wp:group {"className":"price-row"} -->
  <div class="wp-block-group price-row">
    <!-- wp:paragraph -->
    <p class="price">$99</p>
    <!-- /wp:paragraph -->
    
    <!-- wp:paragraph -->
    <p class="period">per month</p>
    <!-- /wp:paragraph -->
  </div>
  <!-- /wp:group -->
</div>
<!-- /wp:group -->
```

## Example 3: Two-Column Layout

### Figma Design Structure
```
Frame "two-column-layout" [Auto Layout Horizontal, spacing: 40px]
  ├─ Frame "column-left" [Auto Layout Vertical, width: 50%]
  │   ├─ Text "Left Column Title" [32px, Bold]
  │   └─ Text "Content for left column..." [16px, Regular]
  └─ Frame "column-right" [Auto Layout Vertical, width: 50%]
      ├─ Text "Right Column Title" [32px, Bold]
      └─ Text "Content for right column..." [16px, Regular]
```

### Generated Layout

The plugin will automatically detect the horizontal auto-layout and generate appropriate flexbox CSS:

```css
.two-column-layout {
  display: flex;
  flex-direction: row;
  gap: 40px;
}

.column-left,
.column-right {
  display: flex;
  flex-direction: column;
  flex: 1;
}
```

## Example 4: Navigation Menu

### Figma Design Structure
```
Frame "nav-menu" [Auto Layout Horizontal, spacing: 32px, padding: 20px]
  ├─ Text "Home" [16px, Medium]
  ├─ Text "About" [16px, Medium]
  ├─ Text "Services" [16px, Medium]
  ├─ Text "Blog" [16px, Medium]
  └─ Text "Contact" [16px, Medium]
```

### WordPress Implementation

```php
<!-- wp:group {"className":"nav-menu"} -->
<div class="wp-block-group nav-menu">
  <!-- wp:paragraph --><p>Home</p><!-- /wp:paragraph -->
  <!-- wp:paragraph --><p>About</p><!-- /wp:paragraph -->
  <!-- wp:paragraph --><p>Services</p><!-- /wp:paragraph -->
  <!-- wp:paragraph --><p>Blog</p><!-- /wp:paragraph -->
  <!-- wp:paragraph --><p>Contact</p><!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

You can then enhance this with custom functionality:

```php
function nav_menu_render($attributes) {
    $items = ['Home', 'About', 'Services', 'Blog', 'Contact'];
    $html = '<nav class="nav-menu">';
    
    foreach ($items as $item) {
        $slug = strtolower($item);
        $html .= sprintf(
            '<a href="/%s">%s</a>',
            esc_attr($slug),
            esc_html($item)
        );
    }
    
    $html .= '</nav>';
    return $html;
}
```

## Example 5: Feature Grid

### Figma Design Structure
```
Frame "features-grid" [Auto Layout Horizontal Wrap, spacing: 24px]
  ├─ Component "feature-card-1"
  │   ├─ Icon/Shape (circle, 60px)
  │   ├─ Text "Fast" [20px, Bold]
  │   └─ Text "Lightning quick performance" [14px]
  ├─ Component "feature-card-2"
  │   ├─ Icon/Shape (circle, 60px)
  │   ├─ Text "Secure" [20px, Bold]
  │   └─ Text "Bank-level security" [14px]
  └─ Component "feature-card-3"
      ├─ Icon/Shape (circle, 60px)
      ├─ Text "Reliable" [20px, Bold]
      └─ Text "99.9% uptime guarantee" [14px]
```

### CSS Output
```css
.features-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.feature-card-1,
.feature-card-2,
.feature-card-3 {
  display: flex;
  flex-direction: column;
  flex: 1 1 300px;
  min-width: 300px;
}
```

## Tips for Best Results

### 1. Use Descriptive Names
- ✅ "hero-section", "cta-button", "pricing-card"
- ❌ "Frame 123", "Rectangle 45", "Group 789"

### 2. Leverage Auto Layout
- Use Auto Layout for all containers
- Set proper spacing and padding
- Use alignment properties

### 3. Text Hierarchy
- Use consistent font sizes
- 32px+ for H1
- 24px+ for H2
- 20px+ for H3
- Below 20px for paragraphs

### 4. Component Structure
- Break complex designs into components
- Each component becomes a reusable block
- Name components clearly

### 5. Color Consistency
- Use solid fills for backgrounds
- Maintain consistent color palette
- Use styles for repeated colors

### 6. Spacing System
- Use consistent spacing values (8px, 16px, 24px, 32px)
- Apply padding to containers
- Use Auto Layout spacing between items

## Common Patterns

### Card Pattern
```
Component "card" [Vertical, padding: 24px, background: white, radius: 8px, shadow]
  ├─ Image/Rectangle (aspect ratio maintained)
  ├─ Text "Title" [Bold]
  ├─ Text "Description"
  └─ Button/Frame "Action"
```

### Header Pattern
```
Frame "header" [Horizontal, space-between, padding: 20px]
  ├─ Text/Logo "Brand Name"
  └─ Frame "nav" [Horizontal, spacing: 24px]
      └─ Text items...
```

### Footer Pattern
```
Frame "footer" [Vertical, padding: 60px 40px, background: dark]
  ├─ Frame "footer-content" [Horizontal, spacing: 80px]
  │   ├─ Frame "column-1"
  │   ├─ Frame "column-2"
  │   └─ Frame "column-3"
  └─ Text "Copyright" [center aligned]
```

## Customization After Export

### Adding Dynamic Content

```php
// Instead of static text, add dynamic content
function custom_block_render($attributes) {
    $posts = get_posts(['numberposts' => 3]);
    
    $html = '<div class="posts-grid">';
    foreach ($posts as $post) {
        $html .= sprintf(
            '<article class="post-card">
                <h3>%s</h3>
                <p>%s</p>
            </article>',
            esc_html($post->post_title),
            esc_html(wp_trim_words($post->post_content, 20))
        );
    }
    $html .= '</div>';
    
    return $html;
}
```

### Adding Interactivity

```php
// Enqueue JavaScript for interactive elements
function figma_blocks_enqueue_scripts() {
    wp_enqueue_script(
        'figma-blocks-interactions',
        plugins_url('interactions.js', __FILE__),
        ['jquery'],
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'figma_blocks_enqueue_scripts');
```

## Troubleshooting Common Issues

### Issue: Spacing doesn't match
**Solution:** Ensure you're using Auto Layout in Figma with explicit spacing values

### Issue: Colors are off
**Solution:** Use solid fills, not gradients. Check opacity values.

### Issue: Text hierarchy wrong
**Solution:** Adjust font sizes. Remember: 32px+ = H1, 24px+ = H2, etc.

### Issue: Layout not responsive
**Solution:** Add custom media queries to generated CSS for responsiveness

## Next Steps

1. Export your design using the plugin
2. Copy PHP code to WordPress
3. Copy CSS to stylesheet
4. Test in Gutenberg editor
5. Customize as needed
6. Add dynamic functionality
7. Make responsive adjustments

Happy designing! 🎨
