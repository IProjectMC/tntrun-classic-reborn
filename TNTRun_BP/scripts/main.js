import { world, system } from "@minecraft/server";

const D = world.getDimension("overworld");
const CX = 0, CZ = 0;
const MIN = -12, MAX = 12;
const LAYERS = [80, 86, 92, 98];
const LAYER_H = 6;
const state = { running:false, countdown:0, tick:0, alive:new Set(), winner:null };

function cmd(s) { try { D.runCommand(s); } catch(e) {} }
function say(s) { world.sendMessage(`§6[TNTRun]§r ${s}`); }
function inside(p) { return p.location.x>=MIN-1 && p.location.x<=MAX+1 && p.location.z>=MIN-1 && p.location.z<=MAX+1 && p.location.y>=74 && p.location.y<=105; }
function players(){ return world.getPlayers().filter(inside); }
function build(){
  cmd(`fill ${MIN} 74 ${MIN} ${MAX} 78 ${MAX} air`);
  for (const y of LAYERS) {
    cmd(`fill ${MIN} ${y} ${MIN} ${MAX} ${y} ${MAX} sand`);
    cmd(`fill ${MIN-1} ${y} ${MIN-1} ${MAX+1} ${y} ${MIN-1} glass`);
    cmd(`fill ${MIN-1} ${y} ${MAX+1} ${MAX+1} ${y} ${MAX+1} glass`);
    cmd(`fill ${MIN-1} ${y} ${MIN-1} ${MIN-1} ${y} ${MAX+1} glass`);
    cmd(`fill ${MAX+1} ${y} ${MIN-1} ${MAX+1} ${y} ${MAX+1} glass`);
    cmd(`fill ${MIN} ${y-1} ${MIN} ${MAX} ${y-1} ${MAX} tnt`);
  }
  cmd(`fill ${MIN-2} 78 ${MIN-2} ${MAX+2} 104 ${MIN-2} obsidian`);
  cmd(`fill ${MIN-2} 78 ${MAX+2} ${MAX+2} 104 ${MAX+2} obsidian`);
  cmd(`fill ${MIN-2} 78 ${MIN-2} ${MIN-2} 104 ${MAX+2} obsidian`);
  cmd(`fill ${MAX+2} 78 ${MIN-2} ${MAX+2} 104 ${MAX+2} obsidian`);
  cmd(`setworldspawn 0 101 0`);
  say("Arena built at coordinates 0,0. Created by Felipe Rosales Espinoza. Use §e/scriptevent tntrun:start§r to begin.");
}
function reset(){
  state.running=false; state.countdown=0; state.tick=0; state.alive.clear(); state.winner=null;
  for (const y of LAYERS) { cmd(`fill ${MIN} ${y} ${MIN} ${MAX} ${y} ${MAX} sand`); cmd(`fill ${MIN} ${y-1} ${MIN} ${MAX} ${y-1} ${MAX} tnt`); }
  for (const p of world.getPlayers()) if (inside(p)) p.teleport({x:0,y:101,z:0});
  say("Arena reset. Players are ready for the next round.");
}
function start(){
  if(state.running){ say("A round is already running."); return; }
  const ps=players(); if(ps.length<2){ say("At least 2 players must be inside the arena."); return; }
  state.countdown=5; state.tick=0; state.alive=new Set(ps.map(p=>p.name)); state.winner=null; state.running=true;
  say("Round starting in 5 seconds! Run when the countdown ends.");
}
function finish(){
  const ps=players().filter(p=>state.alive.has(p.name));
  if(ps.length<=1){ state.running=false; state.winner=ps[0]?.name ?? null; say(state.winner ? `§a${state.winner} wins!§r Use §e/scriptevent tntrun:reset§r to play again.` : "No winner this round."); }
}
function tick(){
  if(!state.running) return;
  if(state.countdown>0){ state.countdown--; if(state.countdown>0) say(`${state.countdown}...`); else say("§aGO!§r"); return; }
  state.tick++;
  for(const p of world.getPlayers()){
    if(!state.alive.has(p.name)) continue;
    const y=Math.floor(p.location.y-1);
    if(y>=79 && y<=99){
      const b=D.getBlock({x:Math.floor(p.location.x),y,z:Math.floor(p.location.z)});
      if(b && b.typeId==="minecraft:sand") b.setType("minecraft:air");
    }
    if(p.location.y<76){ state.alive.delete(p.name); p.teleport({x:0,y:103,z:0}); p.sendMessage("§cYou are out!§r"); }
  }
  if(state.tick%10===0) finish();
}
world.afterEvents.worldLoad.subscribe(()=>system.runTimeout(build,20));
world.afterEvents.scriptEventReceive.subscribe(ev=>{
  if(ev.id==="tntrun:start") start();
  else if(ev.id==="tntrun:reset") reset();
  else if(ev.id==="tntrun:build") build();
  else if(ev.id==="tntrun:help") say("Commands: /scriptevent tntrun:build, tntrun:start, tntrun:reset, tntrun:help");
});
system.runInterval(tick,1);
