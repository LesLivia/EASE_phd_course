# Institutional graphics

`image3.png` is the English institutional logo extracted from the provided PowerPoint template.

`cover-background.png` is a 1920×1080 rendering of the original template's opening slide, with only the text-drawing PDF operators omitted. It retains the original background color, gradient circles, lines, and both institutional marks without approximating their composition. The original slide was exported through Microsoft PowerPoint and rendered with the local PDF.js dependency. Text is layered separately in `layouts/cover.vue`, remaining editable in Markdown.

The source `slides/template_deib.pptx` retains SHA-256 `542c24a39be61a20131d43c499ad5d36b331150a129762a780325114824acf98`. Institutional assets retain their original ownership. The PNG is a reusable theme asset, not a per-lecture slide export.


`section-background.png` is a rendering of template slide 7 (the section divider) with text-drawing PDF operators filtered out; its original circular geometry, lines, background and institutional mark are retained. The source template was rendered read-only through LibreOffice and Ghostscript. Section titles and numbers are rendered as editable Slidev text.
