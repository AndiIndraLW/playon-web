export const STORAGE_KEY = 'playon:intro-seen';

/** Inline <head> script: flags returning visitors before first paint. */
export const introGuardScript = `try{if(sessionStorage.getItem('${STORAGE_KEY}'))document.documentElement.setAttribute('data-intro-seen','')}catch(e){}`;
