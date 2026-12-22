# Custom Blocks

An educational WordPress plugin featuring custom Gutenberg blocks implemented with React. The project demonstrates the `block.json` block format, PHP-based plugin registration, and complete editing of block content and appearance from the WordPress admin panel.

## Screenshot

![WordPress editor with the Simple Text Block custom block](./Screenshot.png)

## Implemented Blocks

### Simple Text Block

A basic text block for a heading and a description.

- Edit the heading and text directly in the editor.
- Choose text alignment.
- Configure the heading text color and font size.
- Configure the description text color and font size.
- Support standard settings for padding, margins, background color, and typography.

### Feature Section

A section for presenting benefits or key features.

- Edit the eyebrow, heading, and description with `RichText`.
- Select an image from the Media Library.
- Position the image on the left or right.
- Configure image width and border radius.
- Configure text alignment.
- Configure text element colors and font sizes.
- Include nested `Feature Item` blocks.
- Configure the number of columns and spacing between items.

### Feature Item

A card block for an individual benefit inside `Feature Section`.

- Select an icon and configure its size.
- Edit the title and description.
- Configure title and description colors and font sizes.
- Configure the background color.
- Configure border style, width, color, and radius.

## Technologies Used

- WordPress Gutenberg Block API, API version 3.
- React and WordPress components.
- `@wordpress/block-editor`.
- `@wordpress/components`.
- `@wordpress/i18n`.
- `@wordpress/scripts`.
- SCSS.
- PHP for plugin and block registration and the custom block category.

## Requirements

- WordPress 6.8 or later.
- PHP 7.4 or later.
- Node.js and npm to build the plugin.

## Installation

1. Copy the project folder into the WordPress plugins directory:
   ```text
   wp-content/plugins/custom-blocks
   ```
2. Enable **Custom Blocks** in the **Plugins** section of the WordPress admin panel.
3. Open an existing page or create a new page in the Gutenberg editor.
4. Add blocks from the **Custom Blocks** category:
   - Simple Text Block.
   - Feature Section.

Use the settings panel on the right side of the editor to configure block options. Text can be edited directly inside the block.

## Development

Enter the project root and install dependencies:

```bash
npm install
```

Start watch mode during development:

```bash
npm start
```

Create a production build for WordPress:

```bash
npm run build
```

Additional commands:

```bash
npm run format
npm run lint:js
npm run lint:css
npm run plugin-zip
```

## Project Structure

```text
custom-blocks/
├── custom-blocks.php       # Plugin and block registration
├── Screenshot.png          # Block editor screenshot
├── src/
│   ├── simple-text-block/  # Simple text block
│   ├── feature-section/    # Feature section with nested blocks
│   └── feature-item/       # Individual feature card
└── build/                  # Compiled files for WordPress
```

Each block folder contains the following files:

- `block.json` — block metadata, attributes, and settings.
- `edit.js` — the React editor component and settings panel controls.
- `save.js` — markup stored in WordPress post content.
- `style.scss` — styles for the editor and frontend.
- `editor.scss` — additional editor styles.

## Educational Purpose

The project demonstrates the complete process of creating custom Gutenberg blocks: defining metadata in `block.json`, creating React components for editing and saving, working with attributes, inner blocks, Media Library assets, `InspectorControls`, and registering compiled blocks in WordPress through PHP.

