fetch("https://digitaaltuintje.nl/webring.json")
  .then((response) => response.json())
  .then((sites) => {
    const { dataset } = getDOMStringMap("script[data-page]");

    // Find the index for the current page
    const currentIndex = findWebringIndex(
      sites,
      normalizeUrl(dataset?.page) ?? undefined,
    );

    // Generate the output based on the currentIndex
    let output = getOutputByIndex(sites, currentIndex)
      .map(
        (page) =>
          `<li><a class="${Object.keys(page)[0]}" href="${page[Object.keys(page)[0]].url}" title="Digitaal tuintje van ${page[Object.keys(page)[0]].name}"><span>${Object.keys(page)[0]}</span></a></li>`,
      )
      .reduce((accumulator, current) => accumulator + current);

    document
      .querySelector("footer")
      .insertAdjacentHTML(
        "afterbegin",
        `<nav class="webring"><h2>Digitaal Tuintje Webring</h2><ul>${output}</ul></nav>`,
      );
  });

/**
 *
 * @param {*} selector
 * @returns
 */
function getDOMStringMap(selector) {
  return (
    document.querySelector(selector) ?? {
      undefined,
    }
  );
}

/**
 *
 * @param {*} selector
 * @returns
 */
function findWebringIndex(sites, page) {
  return sites.findIndex((site) => {
    return site.url == page;
  });
}

/**
 * Normalizes the passed URL, strips away [ ] characters from the example and add a trailing / if not present
 * @param {*} url - the URL to be normalized
 * @returns a normalized URL
 */
function normalizeUrl(url) {
  let output = url.replace("[", "").replace("]", "");
  return output.substr(-1) === "/" ? output : output + "/";
}

/**
 *
 * @param {*} selector
 * @returns
 */
function getOutputByIndex(sites, currentIndex) {
  if (currentIndex === -1) {
    return [{ random: getRandomSite(sites, currentIndex) }];
  } else {
    return [
      { previous: getPreviousSite(sites, currentIndex) },
      { random: getRandomSite(sites, currentIndex) },
      { next: getNextSite(sites, currentIndex) },
    ];
  }
}

/**
 *
 * @param {*} selector
 * @returns
 */
function getRandomSite(sites, currentIndex) {
  let randomSite = sites[Math.floor(Math.random() * sites.length - 1)];

  if (currentIndex != -1)
    while (
      randomSite.url == sites[currentIndex].url ||
      randomSite.url == getPreviousSite(sites, currentIndex).url ||
      randomSite.url == getNextSite(sites, currentIndex).url
    ) {
      randomSite = sites[Math.floor(Math.random() * sites.length - 1)];
    }
  return randomSite;
}

/**
 *
 * @param {*} selector
 * @returns
 */
function getPreviousSite(sites, currentIndex) {
  return sites[currentIndex - 1 < 0 ? sites.length : currentIndex - 1];
}

/**
 *
 * @param {*} selector
 * @returns
 */
function getNextSite(sites, currentIndex) {
  return sites[currentIndex + 1 > sites.length - 1 ? 0 : currentIndex + 1];
}

/* hamburger */

const menuButton = document.querySelector("header button");
const navigation = document.querySelector("#main-navigation");

/*parametrer empty cause i dont ened one for now*/
menuButton.addEventListener("click", function () {
  navigation.hidden =
    !navigation.hidden; /* Exclamation mark reverses the former value*/
});

/* Guest book (NOT BY ME MADE WITH AI)

const form = document.getElementById("form");

if (form) {
  const submitBtn = form.querySelector('button[type="submit"]');
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    status.textContent = "";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        status.textContent = "Thank you for signing my guestbook! <3";
        form.reset();
      } else {
        status.textContent = "Oops! Something went wrong. Please try again.";
      }
    } catch (error) {
      status.textContent =
        "Couldn't send your message. Please try again later.";
    }

    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  });
} */
