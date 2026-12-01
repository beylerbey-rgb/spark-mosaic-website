/* Single source of truth: data/puzzles.json. Requires HTTP(S), not file://. */
const sparkPuzzleDataUrl = new URL('../data/puzzles.json', document.currentScript.src);
sparkPuzzleDataUrl.searchParams.set('v','1.5.3');
window.SPARK_PUZZLES_PROMISE = fetch(sparkPuzzleDataUrl, {cache:'no-store'})
  .then(response => {if(!response.ok) throw new Error('Could not load puzzles.json (HTTP '+response.status+')'); return response.json();})
  .then(items => {if(!Array.isArray(items)) throw new Error('Invalid puzzle data'); return items;});
