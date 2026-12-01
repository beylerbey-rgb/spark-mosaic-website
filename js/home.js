// Pick one random puzzle from each of four distinct categories on every page load.
const featuredContainer = document.querySelector('#home-puzzle-thumbs');
if(featuredContainer){
  window.SPARK_PUZZLES_PROMISE
    .then(puzzles => {
      const groups = new Map();
      for(const puzzle of puzzles){
        if(!groups.has(puzzle.type)) groups.set(puzzle.type, []);
        groups.get(puzzle.type).push(puzzle);
      }
      const shuffle = items => {
        const result = [...items];
        for(let i=result.length-1; i>0; i--){
          const j=Math.floor(Math.random()*(i+1));
          [result[i],result[j]]=[result[j],result[i]];
        }
        return result;
      };
      const chosenTypes=shuffle([...groups.keys()]).slice(0,4);
      featuredContainer.replaceChildren(...chosenTypes.map(type=>{
        const entries=groups.get(type);
        const puzzle=entries[Math.floor(Math.random()*entries.length)];
        const link=document.createElement('a');
        link.className='home-puzzle-tile';
        link.href=`free-puzzles/puzzle.html?id=${encodeURIComponent(puzzle.id)}`;
        link.setAttribute('aria-label',`Open ${puzzle.title}`);
        const img=document.createElement('img');
        img.src=puzzle.thumb.replace(/^\//,'');
        img.alt=puzzle.title;
        img.loading='lazy';
        link.append(img);
        return link;
      }));
    })
    .catch(()=>{
      featuredContainer.textContent='Puzzles are temporarily unavailable. Browse all puzzles to try again.';
    });
}
