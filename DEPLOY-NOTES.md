# Deploy notes

Deploying to ahmedsaakr2007-arch.github.io without a token: GitHub's upload page does not keep the filename. Handed a file from outside, its manifest records a numbered name (6-share.jpg) and the commit then fails with HTTP 400. Build the File inside the page under the exact name, set it on #upload-manifest-files-input with a DataTransfer and dispatch change, wait for the manifest row to show the plain name, then commit. Verify by hashing the served URL.
