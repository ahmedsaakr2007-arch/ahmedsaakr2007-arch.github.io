# Deploy notes

Deploying to ahmedsaakr2007-arch.github.io without a token: GitHub's upload page does not keep the filename. Handed a file from outside, its manifest records a numbered name (6-share.jpg) and the commit then fails with HTTP 400. Build the File inside the page under the exact name, set it on #upload-manifest-files-input with a DataTransfer and dispatch change, wait for the manifest row to show the plain name, then commit. Verify by hashing the served URL.

## Uploading the same filename twice in one session

`tools cloud_browser upload-file` can commit the bytes from the first upload of a name in
that browser session, not the new ones, while reporting the new size. It happened twice on
18 December with index.html: the page showed the new byte count and the commit carried the
old file, so the site kept serving the previous version and the commit looked successful.

Check the committed bytes, not the upload result:

    git fetch && git show origin/main:index.html | wc -c

The reliable way, as above: fetch the current file from
`https://raw.githubusercontent.com/ahmedsaakr2007-arch/<repo>/main/<path>` inside the page,
apply the change in JavaScript, build a `File` under the exact name, set it on
`#upload-manifest-files-input` with a `DataTransfer`, dispatch `change`, wait for the
manifest row to show the plain name, then commit. The input reports `files: 0` straight
after the dispatch because the page has already taken the file; the manifest row is the
thing to read.
