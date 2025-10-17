# Quick Start Guide

Get up and running with the Figma to Gutenberg Blocks converter in 5 minutes!

## ⚡ Installation (2 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Build the Plugin
```bash
npm run build:plugin-once
```

### Step 3: Load in Figma
1. Open **Figma Desktop App** (not browser!)
2. **Plugins** → **Development** → **Import plugin from manifest...**
3. Select `manifest.json` from this folder
4. Done! Plugin is ready to use

## 🎨 First Conversion (3 minutes)

### Step 1: Create Simple Design in Figma

Create this basic structure:
```
Frame "my-section"
  ├─ Text "Hello World" (32px)
  └─ Text "This is a test" (16px)
```

### Step 2: Convert to Gutenberg

1. Select the Frame
2. **Plugins** → **Figma to Gutenberg Blocks**
3. Click **"Convert to Blocks"**
4. Switch to **PHP Code** tab

### Step 3: Use in WordPress

1. Copy the PHP code
2. Go to `wordpress-plugin-template/figma-blocks.php`
3. Paste the code (replace the example)
4. Switch to **CSS Styles** tab in plugin
5. Copy CSS to `wordpress-plugin-template/style.css`

### Step 4: Install in WordPress

1. Upload `wordpress-plugin-template` folder to `wp-content/plugins/`
2. Rename folder to `figma-blocks`
3. Activate plugin in WordPress admin
4. Open Gutenberg editor
5. Your blocks are available! 🎉

## 📝 Example Design

Try this complete example:

```
Frame "hero" [Auto Layout Vertical, padding: 60px, background: #f0f0f0]
  ├─ Text "Welcome" [48px, Bold, color: #000]
  ├─ Text "Create amazing websites" [18px, color: #666]
  └─ Frame "button" [Auto Layout Horizontal, padding: 16px 32px, background: #0066ff, radius: 8px]
      └─ Text "Get Started" [16px, Bold, color: #fff]
```

**Result:** A complete hero section with styling, layout, and a button!

## 🔧 Development Workflow

### Watch Mode (for plugin development)
```bash
npm run build:plugin
```
This auto-recompiles when you edit `code.ts`

### Reload Plugin in Figma
**Plugins** → **Development** → **Reload**

## 💡 Pro Tips

### 1. Name Everything
- Give frames meaningful names
- They become CSS classes
- Example: "hero-section", "cta-button"

### 2. Use Auto Layout
- Makes layouts flexible
- Preserves spacing
- Creates proper flexbox CSS

### 3. Font Size = Heading Level
- 32px+ → H1
- 24px+ → H2
- 20px+ → H3
- Smaller → Paragraph

### 4. Test Small First
- Start with simple designs
- Add complexity gradually
- Verify each step

## 📚 What's Next?

1. ✅ **Read Examples** → See [EXAMPLES.md](EXAMPLES.md)
2. ✅ **Full Documentation** → See [FIGMA_PLUGIN_README.md](FIGMA_PLUGIN_README.md)
3. ✅ **WordPress Setup** → See [wordpress-plugin-template/README.md](wordpress-plugin-template/README.md)

## 🚨 Common Issues

### "Plugin doesn't appear"
- ✅ Use Figma Desktop (not browser)
- ✅ Run `npm run build:plugin-once`
- ✅ Check that `code.js` exists

### "Conversion fails"
- ✅ Make sure something is selected
- ✅ Try simpler designs first
- ✅ Check browser console

### "Styles don't match"
- ✅ Use solid fills (not gradients)
- ✅ Verify Auto Layout is used
- ✅ Check if feature is supported

## 🎯 Supported Features

✅ Frames & Auto Layout  
✅ Text with full styling  
✅ Colors & opacity  
✅ Borders & radius  
✅ Shadows  
✅ Padding & spacing  
✅ Flexbox layouts  

⚠️ Partial: Gradients, Complex fills  
❌ Not yet: Images, Masks, Vectors  

## 🆘 Need Help?

1. Check [FIGMA_PLUGIN_README.md](FIGMA_PLUGIN_README.md) for detailed docs
2. See [EXAMPLES.md](EXAMPLES.md) for common patterns
3. Open an issue on GitHub

---

**Ready to build?** Open Figma and start converting! 🚀
