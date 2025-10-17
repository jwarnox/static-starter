<?php
/**
 * Plugin Name: Figma Generated Blocks
 * Plugin URI: https://example.com
 * Description: Custom Gutenberg blocks generated from Figma designs
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://example.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: figma-blocks
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('FIGMA_BLOCKS_VERSION', '1.0.0');
define('FIGMA_BLOCKS_PATH', plugin_dir_path(__FILE__));
define('FIGMA_BLOCKS_URL', plugin_dir_url(__FILE__));

/**
 * Register all Figma-generated blocks
 */
function figma_blocks_register() {
    // Paste your generated PHP code here
    // Each register_block_type() call from the Figma plugin output
    
    // Example block registration:
    /*
    register_block_type('figma/example-block', array(
        'attributes' => array(
            'className' => array(
                'type' => 'string',
                'default' => ''
            ),
            'content' => array(
                'type' => 'string',
                'default' => ''
            )
        ),
        'render_callback' => 'figma_example_block_render',
    ));
    */
}
add_action('init', 'figma_blocks_register');

/**
 * Example block render callback
 * Create separate render functions for each block
 */
function figma_example_block_render($attributes) {
    $className = isset($attributes['className']) ? esc_attr($attributes['className']) : '';
    $content = isset($attributes['content']) ? wp_kses_post($attributes['content']) : '';
    
    $html = sprintf(
        '<div class="wp-block-figma-example %s">%s</div>',
        $className,
        $content
    );
    
    return $html;
}

/**
 * Enqueue block styles (frontend + editor)
 */
function figma_blocks_enqueue_styles() {
    wp_enqueue_style(
        'figma-blocks-style',
        FIGMA_BLOCKS_URL . 'style.css',
        array(),
        FIGMA_BLOCKS_VERSION
    );
}
add_action('enqueue_block_assets', 'figma_blocks_enqueue_styles');

/**
 * Enqueue editor-only styles (optional)
 */
function figma_blocks_enqueue_editor_styles() {
    wp_enqueue_style(
        'figma-blocks-editor-style',
        FIGMA_BLOCKS_URL . 'editor.css',
        array('wp-edit-blocks'),
        FIGMA_BLOCKS_VERSION
    );
}
add_action('enqueue_block_editor_assets', 'figma_blocks_enqueue_editor_styles');

/**
 * Add custom block category
 */
function figma_blocks_add_category($categories) {
    return array_merge(
        $categories,
        array(
            array(
                'slug'  => 'figma-blocks',
                'title' => __('Figma Blocks', 'figma-blocks'),
                'icon'  => 'layout',
            ),
        )
    );
}
add_filter('block_categories_all', 'figma_blocks_add_category', 10, 1);
