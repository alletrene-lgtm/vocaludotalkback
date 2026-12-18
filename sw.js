var appState = {
  screen: 'landing',     // 'landing' | 'menu' | 'intro' | 'play' | 'result' | 'info'
  levelIndex: 0,
  mode: 'timed',         // 'timed' | 'calm'
  infoPage: 0,
  cleanup: null,
  lastResult: null       // { success: boolean, score: number, maxScore: number, reason: string }
};

function runCleanup(){
  if(typeof appState.cleanup === 'function'){
    try{ appState.cleanup(); }catch(e){}
  }
  appState.cleanup = null;
}

function navigate(nextScreen, patch){
  runCleanup();
  stopSpeaking();
  Object.assign(appState, patch || {}, { screen: nextScreen });
  render();
}

function isLevelSuccess(level, score){
  if(typeof level.passScore === 'number') return score >= level.passScore;
  return score > 0;
}
