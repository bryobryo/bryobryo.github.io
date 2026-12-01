# Butterfly restoration

The active GitHub Pages workflow builds `hexo/` with standard Butterfly 5.5.4. The previous Astro files remain in place and in Git history.

All 46 posts and original media are retained. Nine broken image references were repaired: three misspelled directories, one missing extension, two relative paths, and three assets restored from existing post attachments. All 287 referenced images passed a Chrome decode check.

Forty-six published `/posts/` URLs and `/archive/` redirect to the restored Hexo routes.

To roll back deployment, revert the restoration commit; this restores the previous workflow and source remains available.
