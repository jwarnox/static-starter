<?php
/**
 * Plugin Name: JSON to WordPress Blocks
 * Description: Convert JSON data to WordPress Gutenberg blocks
 * Version: 1.0.0
 * Author: Your Name
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('JSON_BLOCKS_VERSION', '1.0.0');
define('JSON_BLOCKS_PATH', plugin_dir_path(__FILE__));
define('JSON_BLOCKS_URL', plugin_dir_url(__FILE__));

/**
 * Register blocks from JSON data
 */
function json_blocks_register() {
    // Load your JSON data
    $json_file = JSON_BLOCKS_PATH . 'blocks-data.json';
    
    if (!file_exists($json_file)) {
        return;
    }
    
    $json_data = file_get_contents($json_file);
    $blocks_data = json_decode($json_data, true);
    
    if (!$blocks_data || !is_array($blocks_data)) {
        return;
    }
    
    // Register each block from JSON
    foreach ($blocks_data as $index => $block_data) {
        $block_slug = 'json-block-' . $index;
        register_json_block($block_slug, $block_data);
    }
}
add_action('init', 'json_blocks_register');

/**
 * Register a single block from JSON data
 */
function register_json_block($block_slug, $block_data) {
    $attributes = array(
        'className' => array(
            'type' => 'string',
            'default' => $block_data['attributes']['className'] ?? ''
        )
    );
    
    // Add content attribute if present
    if (isset($block_data['attributes']['content'])) {
        $attributes['content'] = array(
            'type' => 'string',
            'default' => $block_data['attributes']['content']
        );
    }
    
    // Add level attribute for headings
    if (isset($block_data['attributes']['level'])) {
        $attributes['level'] = array(
            'type' => 'number',
            'default' => $block_data['attributes']['level']
        );
    }
    
    // Add style attribute
    if (isset($block_data['attributes']['style'])) {
        $attributes['style'] = array(
            'type' => 'object',
            'default' => $block_data['attributes']['style']
        );
    }
    
    register_block_type('json/' . $block_slug, array(
        'attributes' => $attributes,
        'render_callback' => 'json_block_' . $block_slug . '_render',
    ));
}

/**
 * Render callback for JSON blocks
 */
function json_block_render_callback($attributes, $content, $block) {
    $block_slug = str_replace('json/', '', $block->name);
    $render_function = 'json_block_' . $block_slug . '_render';
    
    if (function_exists($render_function)) {
        return call_user_func($render_function, $attributes, $content);
    }
    
    return $content;
}

/**
 * Generate render functions for each block type
 */
function generate_render_functions($blocks_data) {
    $functions = array();
    
    foreach ($blocks_data as $index => $block_data) {
        $block_slug = 'json-block-' . $index;
        $block_name = $block_data['blockName'];
        $inner_html = $block_data['innerHTML'] ?? '';
        
        $function_name = 'json_block_' . $block_slug . '_render';
        
        $functions[] = "function {$function_name}(\$attributes, \$content = '') {
    \$className = \$attributes['className'] ?? '';
    \$style_attr = '';
    
    if (isset(\$attributes['style'])) {
        \$styles = array();
        foreach (\$attributes['style'] as \$property => \$value) {
            if (is_array(\$value)) {
                foreach (\$value as \$sub_prop => \$sub_value) {
                    \$styles[] = \$sub_prop . ': ' . \$sub_value . ';';
                }
            } else {
                \$styles[] = \$property . ': ' . \$value . ';';
            }
        }
        \$style_attr = ' style=\"' . esc_attr(implode(' ', \$styles)) . '\"';
    }
    
    return '<div class=\"wp-block-json-{$block_slug} {$className}\"{$style_attr}>' . 
           wp_kses_post(\$content ?: \$inner_html) . 
           '</div>';
}";
    }
    
    return implode("\n\n", $functions);
}

/**
 * Enqueue block styles
 */
function json_blocks_enqueue_styles() {
    wp_enqueue_style(
        'json-blocks-style',
        JSON_BLOCKS_URL . 'style.css',
        array(),
        JSON_BLOCKS_VERSION
    );
}
add_action('enqueue_block_assets', 'json_blocks_enqueue_styles');

/**
 * Add custom block category
 */
function json_blocks_add_category($categories) {
    return array_merge(
        $categories,
        array(
            array(
                'slug'  => 'json-blocks',
                'title' => __('JSON Blocks', 'json-blocks'),
                'icon'  => 'layout',
            ),
        )
    );
}
add_filter('block_categories_all', 'json_blocks_add_category', 10, 1);