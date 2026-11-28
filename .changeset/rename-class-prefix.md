---
"@designil/labdsnov": patch
---

CSS module classes are now scoped as `labdsnov_<name>_<hash>` instead of `dsadv_<name>_<hash>`, and the package description no longer names the old DSADV app. Class names were always hashed, so no app should depend on them; style components through `className` or tokens as before.
