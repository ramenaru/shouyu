---
title: "Deploying a Static Site Without Lying to Yourself"
date: 2024-05-20
description: "A checklist I wrote after the third time I deployed on a Friday and broke the site."
tags: ["tech", "linux", "deployment"]
toc: true
---

Nobody plans to deploy on a Friday. It happens the way most bad ideas happen: something is almost finished, the fix is obviously small, and you are already at the keyboard.

So I wrote the list down instead of trusting my memory at 6pm.

## The list

1. Build locally, from a clean checkout, not from the working tree.
2. Diff the generated output, not the source.
3. Check the headers, not the homepage.
4. Roll back first, investigate second.

Step two is the one people skip. The source looks right; the artifact is what ships.

## Checking the artifact

```bash
# does the built site still answer with the headers I expect?
curl -sSI https://example.org | grep -iE 'HTTP/|content-type|cache-control'

# what actually changed between the last deploy and this one?
git diff --stat last-release..HEAD -- public/
```

If that first command surprises you, stop. It is cheaper to be surprised here than in a browser tab you do not control.

## A note on rollback

Having a rollback plan is not the same as having a rollback. Rehearse it once, on a normal Tuesday, when nothing is wrong. Then, when something is wrong, you already know which command to type.
