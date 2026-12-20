Project preview images

The SDEAS Welfare Foundation, Zogiraa and FounderReach cards use live website captures from Thum.io.
Their public image URLs are stored in src/data/projects.js as direct image endpoints. Thum.io captures
the public site on demand and caches the result; it is not a static image hosted in this repository.

BrickAdvisor and Brayn AI currently have no verified public website deployment in the project
records, so their cards deliberately keep the existing neutral artwork rather than showing a
misleading screenshot of a GitHub repository or unrelated asset. Once either app is deployed, add
a real screenshot URL to its `image` field.

For fully self-hosted, permanent image URLs, download approved screenshots into this folder and
change each `image` field to a local path such as `/projects/brickadvisor.webp`. After deployment,
those images will be served from the studio website's own domain.
