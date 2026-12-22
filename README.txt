#Lapar. Cafe - CSS split

Files:
- style.css: original global styles + homepage styles and shared responsive rules.
- story.css: Our Story page styles.
- menu.css: Our Menu page styles, including full menu price list.
- promotions.css: Promotions page styles, including promotion detail sections.

In each HTML page, link style.css first, then that page's CSS file. Example for story.html:
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/story.css">

Do not add the dropdown CSS: that block was intentionally omitted because the navigation dropdown was cancelled.
