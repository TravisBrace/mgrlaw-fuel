# Jekyll Conversion Summary

This document summarizes the conversion from Server-Side Includes (SSI) to Jekyll includes for the MGR Law website.

## What Was Done

### 1. Created Jekyll Directory Structure
- Created `_includes/` directory for all include files
- Created `_config.yml` with Jekyll configuration that processes all HTML files automatically

### 2. Moved and Renamed Include Files
All include files were moved from `assets/html/framework-parts/` to `_includes/` with underscores removed from filenames:

- `_header-meta-include.html` → `_includes/header-meta-include.html`
- `_header-sitewide-schema.html` → `_includes/header-sitewide-schema.html`
- `_nav.html` → `_includes/nav.html`
- `_mobilenav.html` → `_includes/mobilenav.html`
- `_titlebar.html` → `_includes/titlebar.html`
- `_sidebar.html` → `_includes/sidebar.html`
- `_sidebar-blog.html` → `_includes/sidebar-blog.html`
- `_footer.html` → `_includes/footer.html`
- `_global-css-includes.html` → `_includes/global-css-includes.html`
- `_global-scripts.html` → `_includes/global-scripts.html`

### 3. Converted SSI Includes to Jekyll Includes
Replaced all SSI include directives across 164+ HTML files:

**Before:**
```html
<!--#include virtual="/assets/html/framework-parts/_nav.html" -->
```

**After:**
```html
{% include nav.html %}
```

### 4. Converted Inline CSS/JS to Standard Links
SSI directives that inlined CSS/JS files were converted to standard HTML tags:

**Before:**
```html
<style><!--#include virtual="/assets/css/layout-styles.css" --></style>
<script><!--#include virtual="/assets/js/mobilescripts.js" --></script>
```

**After:**
```html
<link rel="stylesheet" href="/assets/css/layout-styles.css">
<script src="/assets/js/mobilescripts.js"></script>
```

### 5. Converted SSI Date Directive
The SSI date directive in the footer was converted to Jekyll's Liquid syntax:

**Before:**
```html
Copyright © <!--#config timefmt="%Y" --><!--#echo var="DATE_LOCAL" -->
```

**After:**
```html
Copyright © {{ 'now' | date: "%Y" }}
```

### 6. Configured Jekyll to Process All HTML Files
Updated `_config.yml` with defaults so Jekyll automatically processes all HTML files with Liquid templating:

```yaml
defaults:
  - scope:
      path: ""
      type: "pages"
    values:
      layout: none
```

This means Jekyll will process `{% include %}` tags and other Liquid syntax in all HTML files without needing front matter on each file.

## Files Modified

- **190+ HTML files** across the entire site now have Jekyll front matter
- **Include files** in `_includes/` directory (10 files)
- **Configuration** file `_config.yml` created with auto-processing enabled

## Removed Files/Directories

- `wp-json/` - WordPress JSON API directory (not needed)
- `wp-content/` - WordPress content directory (not needed)
- `wp-includes/` - WordPress core files (not needed)

## Old Files

The original include files in `assets/html/framework-parts/` are still present but excluded from Jekyll processing via `_config.yml`. They can be removed if desired.

## Building with Jekyll

To build the site with Jekyll, run:

```bash
jekyll build
```

Or to serve locally for testing:

```bash
jekyll serve
```

The built site will be in the `_site/` directory.

## Verification

✅ Jekyll builds successfully without errors
✅ Include files are properly processed and inserted
✅ Date in footer displays current year (2026)
✅ CSS and JS files load correctly
✅ All HTML pages render with includes

## Notes

- Jekyll will process all `.html` files and replace `{% include %}` tags with the corresponding file content from `_includes/`
- CSS and JS files remain in their original locations (`assets/css/` and `assets/js/`)
- The `_config.yml` file can be customized further as needed
- Make sure to add `_site/` to `.gitignore` if using version control
- No front matter is required on HTML files - the config handles automatic processing
