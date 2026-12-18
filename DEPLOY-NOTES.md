# Deploy notes

Deploying to ahmedsaakr2007-arch.github.io without a token: GitHub's upload page does not keep the filename. Handed a file from outside, its manifest records a numbered name (6-share.jpg) and the commit then fails with HTTP 400. Build the File inside the page under the exact name, set it on #upload-manifest-files-input with a DataTransfer and dispatch change, wait for the manifest row to show the plain name, then commit. Verify by hashing the served URL.

## The stale-source hazard, and the one check that catches it

Three times on 18 December a change was reported as landed while the site still served the old
bytes. They looked like three different bugs and were one: a copy of the file, somewhere between
the editor and the reader, was older than the change.

1. **The uploader committed the first upload's bytes.** Uploading `index.html` twice in one browser
   session committed the first file again while reporting the new size, so two commits looked
   successful and the served page did not change.
2. **The upload manifest kept a stale file.** After deleting and re-uploading `paytime-demo.mp4`,
   the commit landed as `paytime-demo (2).mp4` and the name the site links to did not exist for
   four minutes. The upload result said `uploaded: true`.
3. **`raw.githubusercontent.com` served a cached copy.** Patching a demo page fetched from that
   URL reverted a fix made four minutes earlier, because the fetch returned the pre-fix file and
   the patch was applied on top of it.

**The check, and it is the same check every time:** compare the bytes that landed with the bytes
you meant to land, never the tool's success message.

    # after the commit: the committed blob against the local file
    git fetch && git show origin/main:<path> | sha256sum
    sha256sum <local file>

    # after the deploy: what the site actually serves
    curl -s https://ahmedsaakr2007-arch.github.io/<path> | sha256sum

Two habits that avoid two of the three outright: fetch a source file with a cache-buster
(`?v=$(date +%s)`) before patching it, and build the upload `File` inside the page under the exact
name rather than handing one from outside:

    const f = new File([content], "index.html", {type:"text/html"});
    const dt = new DataTransfer(); dt.items.add(f);
    const input = document.querySelector("#upload-manifest-files-input");
    input.files = dt.files;
    input.dispatchEvent(new Event("change", {bubbles:true}));

The input reports `files: 0` straight after the dispatch because the page has already taken the
file; the manifest row is the thing to read. Multiple files can be staged this way and committed
in one commit, which is how the five demo pages were changed together.
