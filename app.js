const select = document.querySelector('#version-select');
const downloadButton = document.querySelector('#download-button');
const downloadLabel = document.querySelector('#download-label');
const downloadStatus = document.querySelector('#download-status');
const releaseList = document.querySelector('#release-list');
const versionCount = document.querySelector('#version-count');

function safeDownloadUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return null;

  try {
    const url = new URL(value, window.location.href);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function setDownload(release) {
  if (!release) {
    downloadButton.removeAttribute('href');
    downloadButton.classList.add('is-disabled');
    downloadButton.setAttribute('aria-disabled', 'true');
    downloadLabel.textContent = 'Download launcher';
    return;
  }

  downloadButton.href = release.url;
  downloadButton.classList.remove('is-disabled');
  downloadButton.setAttribute('aria-disabled', 'false');
  downloadLabel.textContent = `Download ${release.version}`;
}

function addReleaseCard(release) {
  const card = document.createElement('article');
  card.className = 'release-card';

  const details = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = release.version;
  details.append(title);

  if (release.notes) {
    const notes = document.createElement('p');
    notes.textContent = release.notes;
    details.append(notes);
  }

  card.append(details);
  if (release.date) {
    const date = document.createElement('span');
    date.className = 'release-date';
    date.textContent = release.date;
    card.append(date);
  }
  releaseList.append(card);
}

async function loadReleases() {
  try {
    const response = await fetch('./downloads.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load versions (${response.status}).`);

    const data = await response.json();
    if (!Array.isArray(data.releases)) throw new Error('The downloads configuration must include a releases list.');

    const releases = data.releases
      .filter((release) => release && typeof release.version === 'string' && safeDownloadUrl(release.url))
      .map((release) => ({ ...release, url: safeDownloadUrl(release.url) }));

    releaseList.replaceChildren();
    versionCount.textContent = `${releases.length} ${releases.length === 1 ? 'version' : 'versions'}`;

    if (releases.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No versions have been published yet.';
      releaseList.append(empty);
      select.replaceChildren(new Option('No downloads available yet', ''));
      select.disabled = true;
      downloadStatus.textContent = 'The launcher creator has not published a download yet.';
      setDownload(null);
      return;
    }

    select.replaceChildren(...releases.map((release) => new Option(release.version, release.version)));
    select.disabled = false;
    releases.forEach(addReleaseCard);
    select.addEventListener('change', () => {
      const selected = releases.find((release) => release.version === select.value);
      setDownload(selected);
    });
    setDownload(releases[0]);
    downloadStatus.textContent = 'Choose a version above to download its Windows installer.';
  } catch (error) {
    select.replaceChildren(new Option('Versions unavailable', ''));
    select.disabled = true;
    setDownload(null);
    downloadStatus.textContent = 'Could not load downloads. Please try again later.';
    releaseList.replaceChildren();
    const message = document.createElement('p');
    message.className = 'empty-state';
    message.textContent = error instanceof Error ? error.message : 'Could not load available versions.';
    releaseList.append(message);
  }
}

loadReleases();
