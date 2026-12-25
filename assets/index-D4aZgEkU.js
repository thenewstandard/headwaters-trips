const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./wght-italic-BCeseRck.css","./wght-C3bIZtv_.css","./wght-DvwkHp0B.css","./standard-italic-koBZU0fI.css","./standard-DbyzDXlX.css","./standard-italic-C2XfQjIy.css","./standard-CEMJmmB2.css","./standard-italic-CZFBLrsB.css","./standard-CW45tbLC.css","./young-serif-DG7WJgow.css","./wght-italic-Ba7NsTgx.css","./wght-CwX_4Y6A.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var u=structuredClone({name:`Headwaters`,line:`A fishing game that teaches you to read a river.`,colour:{spruce:`#0f1a17`,pool:`#1b2f2b`,slate:`#5f7672`,mist:`#dfe6df`,foam:`#f7f5ec`,sunlit:`#e9b44c`,spot:`#c93f25`,halo:`#9fc4d2`,moss:`#5f7434`},type:{display:{family:`Alegreya Variable`,weight:580,style:`italic`,tracking:-.012},text:{family:`National Park Variable`,weight:480,style:`normal`,tracking:0},size:16},shape:{button:14,sheet:26,chip:22},light:{keys:[{at:0,name:`First light`,sunHeight:31,sun:`#ffcf9c`,sunPower:2.6,sky:`#8fa9c4`,skyPower:.95,fog:`#cfd3cf`,fogPower:.9,mist:.45,horizon:`#e8d9c4`,zenith:`#7f9db8`,shadows:`#28404c`,lights:`#fff0d8`,exposure:1},{at:.18,name:`Morning`,sunHeight:38,sun:`#ffe0b0`,sunPower:3.4,sky:`#93b4d2`,skyPower:.9,fog:`#c5d3d3`,fogPower:.8,mist:.35,horizon:`#dfe6e4`,zenith:`#6f9cc2`,shadows:`#20383f`,lights:`#fff6e4`,exposure:1},{at:.45,name:`Midday`,sunHeight:50,sun:`#fff1d8`,sunPower:3.5,sky:`#8fb6da`,skyPower:.95,fog:`#bfd2d8`,fogPower:.6,mist:.1,horizon:`#d6e4ea`,zenith:`#5f94c4`,shadows:`#1d333a`,lights:`#fffaf0`,exposure:.95},{at:.8,name:`Gold`,sunHeight:32,sun:`#ffcb94`,sunPower:3,sky:`#9db0d2`,skyPower:1.05,fog:`#d8c8b4`,fogPower:.85,mist:.25,horizon:`#f3d9b4`,zenith:`#7d93b4`,shadows:`#26344a`,lights:`#fff0d8`,exposure:1.02},{at:1,name:`Dusk`,sunHeight:30,sun:`#f0a894`,sunPower:1,sky:`#7f93bd`,skyPower:1.45,fog:`#7f8bab`,fogPower:1.1,mist:.4,horizon:`#b9a0a8`,zenith:`#4d6394`,shadows:`#24345a`,lights:`#e8dcea`,exposure:1.1}],sky:{overcast:{sun:.42,ambient:1.35,soft:.7,fog:1.2,mist:1.15,exposure:1.05,water:`#1d4a42`,murk:1,leaf:`#a8b45c`},bright:{sun:1.08,ambient:1,soft:0,fog:.8,mist:.6,exposure:.98,water:`#14504e`,murk:.95,leaf:`#a9bb52`},runoff:{sun:.8,ambient:1.1,soft:.25,fog:1.1,mist:1.1,exposure:1,water:`#3d5a45`,murk:1.7,leaf:`#9db84e`},low:{sun:1,ambient:.95,soft:.05,fog:.8,mist:.8,exposure:1,water:`#1a5550`,murk:.7,leaf:`#e0a93a`}}},water:{absorb:[.86,.34,.35],sheen:1},grade:{contrast:1.16,saturation:1.02,vignette:.32,grain:.022,glow:.1},angler:{waders:`#5d5a45`,shirt:`#c4ad82`,vest:`#6d6b45`,boots:`#3a3026`,hat:`#a8926a`,band:`#43291c`,net:`#8a5526`,line:`#ffd977`,rod:`#5a2f16`,mesh:`#2f3a30`}}),x=(e,t=1)=>t>=1?u.colour[e]:((e,t)=>`${e}${Math.round(t*255).toString(16).padStart(2,`0`)}`)(u.colour[e],t),w=(e,t,n=u.type[e].weight)=>`${u.type[e].style===`italic`?`italic `:``}${n} ${t}px "${u.type[e].family}", ${e===`display`?`Georgia, serif`:`system-ui, sans-serif`}`,T=`modulepreload`,i={},a={},o=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},s=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,s=document.querySelector(`meta[property=csp-nonce]`),c=s?.nonce||s?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let s=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),l=s.pathname.endsWith(`.css`);return o(i,s.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=l?e.styles:e.all,n=l?a[s.href]:void 0;if(!n&&t.has(s.href))return;let r=document.createElement(`link`);if(r.rel=l?`stylesheet`:T,l||(r.as=`script`),r.crossOrigin=``,r.href=s.href,c&&r.setAttribute(`nonce`,c),n&&delete a[s.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),l)return new Promise((e,t)=>{let n=i=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),i.type===`error`?(a[s.href]=r,t(Error(`Unable to preload CSS for ${s}`))):e(i)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function s(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&s(e.reason);return e().catch(s)})},c={"Alegreya Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([1]),import.meta.url),note:`Pen-drawn and lively. A field notebook.`},"National Park Variable":{load:()=>s(()=>Promise.resolve({}),__vite__mapDeps([2]),import.meta.url),note:`From the routed wooden signs in US national parks.`},"Newsreader Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([3]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([4]),import.meta.url),note:`Crisp and bookish.`},"Source Serif 4 Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([5]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([6]),import.meta.url),note:`Plain, steady, very legible.`},"Literata Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([7]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([8]),import.meta.url),note:`Sturdy, made for long reading.`},"Young Serif":{load:()=>s(()=>Promise.resolve({}),__vite__mapDeps([9]),import.meta.url),note:`Heavy and old-fashioned. A tackle-shop sign.`},"Ibarra Real Nova Variable":{load:e=>e?s(()=>Promise.resolve({}),__vite__mapDeps([10]),import.meta.url):s(()=>Promise.resolve({}),__vite__mapDeps([11]),import.meta.url),note:`Fine and antique.`}};async function l(){let e=u.type;await Promise.all([`display`,`text`].map(async t=>{let n=e[t];await c[n.family]?.load(n.style===`italic`),await document.fonts.load(`${n.style} ${n.weight} 20px "${n.family}"`,`Headwaters 0123`)})),await document.fonts.load(`700 15px "${e.text.family}"`,`Tap now 012`)}var e=(e,t,n,r,i,a,o)=>({id:e,name:t,level:n,sizes:r,sink:i,copies:a,story:o}),d={adams:e(`adams`,`Parachute Adams`,`surface`,[14,18],0,`Adult mayfly, sitting on the water`,`The original Adams was tied in Michigan in 1922. This version wraps the hackle flat around a white post, so it rides low and you can see it.`),caddis:e(`caddis`,`Elk Hair Caddis`,`surface`,[14,18],0,`Adult caddis, tent-winged and fluttering`,`Al Troth's fly from the 1950s. Elk hair is hollow, so it floats through rough water that sinks other dry flies.`),pheasant:e(`pheasant`,`Pheasant Tail`,`under`,[14,18],.8,`Mayfly nymph, drifting below`,`Frank Sawyer, an English river keeper, tied it with copper wire in place of thread, so it sinks fast and glints.`),emerger:e(`emerger`,`CDC Emerger`,`film`,[16,20],0,`Mayfly stuck halfway out of its skin`,`CDC is the oily feather from around a duck's preen gland. It holds the fly in the surface film, neither floating nor sunk.`),beetle:e(`beetle`,`Foam Beetle`,`surface`,[12,16],0,`A land beetle that fell in`,`Not a water insect at all. In summer, trout near grassy banks wait for clumsy ones.`),zebra:e(`zebra`,`Zebra Midge`,`under`,[18,22],.7,`Midge pupa, tiny and rising`,`Thread, wire and a bead. Midges hatch all year, so this works when nothing else seems to be happening.`),wulff:e(`wulff`,`Royal Wulff`,`surface`,[12,16],0,`Nothing at all, beautifully`,`Red silk, peacock and white wings. No insect looks like this, and hungry fish in quick water do not have time to care.`),hopper:e(`hopper`,`Foam Hopper`,`surface`,[8,12],0,`A grasshopper blown off the bank`,`Foam body, rubber legs. Land it with a smack near the grass. This is the one time a splash helps.`),stimulator:e(`stimulator`,`Stimulator`,`surface`,[8,12],0,`Adult stonefly, big and clumsy`,`Orange body, hackle from end to end, a wing of elk hair. It floats like a cork through water that drowns other flies.`),hare:e(`hare`,`Hare's Ear`,`under`,[12,16],.95,`Any scruffy brown nymph`,`Fur from a hare's mask, picked out until it looks like a mess. Under water the mess looks alive.`),trico:e(`trico`,`Trico Spinner`,`film`,[20,24],0,`Tiny dead mayfly, wings flat`,`Tricos mate over the water in the morning and fall by the thousand. A trout will sip one every few seconds and ignore anything bigger.`),bugger:e(`bugger`,`Woolly Bugger`,`swing`,[8],1.1,`A leech, a minnow, something fleeing`,`Marabou tail and a wrapped hackle. The only fly in the box that should not drift free. Pull it, and it swims.`),worm:e(`worm`,`San Juan Worm`,`under`,[12],.9,`A worm washed out by high water`,`A strand of chenille on a hook. Some people will not be seen with one. The trout have no such rule.`)},f=Object.keys(d),p=[`adams`,`caddis`,`pheasant`],m={dun:{id:`dun`,insect:`Mayfly duns`,sizes:[14,18],rise:`nose`,clue:`Calm rises, and you can see noses. They are eating something sitting on top.`,found:`Upright grey wings, like tiny sailboats, riding the current.`,match:{adams:1,emerger:.7,wulff:.6,caddis:.4,pheasant:.45,hare:.4}},caddis:{id:`caddis`,insect:`Caddis`,sizes:[14,18],rise:`splash`,clue:`Splashy, hurried rises. They are chasing something that flutters.`,found:`Tent-shaped wings, skittering over the surface and hiding in the willows.`,match:{caddis:1,stimulator:.6,wulff:.55,adams:.45,emerger:.4,beetle:.3,hare:.45,pheasant:.35}},emerger:{id:`emerger`,insect:`Mayflies hatching`,sizes:[16,20],rise:`back`,clue:`Backs and tails, but no noses. They are eating just under the surface.`,found:`Mayflies struggling half out of their skins, stuck in the film.`,match:{emerger:1,pheasant:.65,adams:.5,hare:.45,zebra:.4,trico:.45,wulff:.35}},nymph:{id:`nymph`,insect:`Mayfly nymphs`,sizes:[14,18],rise:`none`,clue:`No rises at all. Now and then a pale flash, deep down.`,found:`Under a rock: slim brown nymphs with three tails, clinging on.`,match:{pheasant:1,hare:.85,zebra:.6,worm:.45,emerger:.4}},beetle:{id:`beetle`,insect:`Beetles and ants`,sizes:[12,16],rise:`plop`,clue:`One loud gulp every so often. No pattern, no hatch.`,found:`No insects on the water. Black beetles all over the streamside grass.`,match:{beetle:1,hopper:.6,wulff:.6,caddis:.55,stimulator:.5,adams:.5}},midge:{id:`midge`,insect:`Midges`,sizes:[18,22],rise:`dimple`,clue:`Tiny dimples, like the first drops of rain.`,found:`Specks smaller than a grain of rice, hanging just below the surface.`,match:{zebra:1,emerger:.6,trico:.6,pheasant:.5,adams:.4}},hopper:{id:`hopper`,insect:`Grasshoppers`,sizes:[8,12],rise:`plop`,clue:`A heavy gulp, close to the bank, then nothing for a while.`,found:`The grass crackles when you walk through it. Some of them jump the wrong way.`,match:{hopper:1,stimulator:.7,beetle:.65,wulff:.5,caddis:.4}},stone:{id:`stone`,insect:`Stoneflies`,sizes:[8,12],rise:`splash`,clue:`Big, careless splashes near the edges.`,found:`Long brown insects crawling up the willows, some of them longer than your thumb.`,match:{stimulator:1,hopper:.7,caddis:.55,wulff:.5,hare:.45}},trico:{id:`trico`,insect:`Trico spinners`,sizes:[20,24],rise:`dimple`,clue:`Steady little sips, one every few seconds, as regular as breathing.`,found:`A cloud of white specks over the water, and thousands more lying flat on it.`,match:{trico:1,emerger:.6,adams:.5,zebra:.5}},worm:{id:`worm`,insect:`Worms`,sizes:[12,12],rise:`none`,clue:`Nothing on top, and the water has colour in it. Whatever they are eating is on the bottom.`,found:`Fresh mud along the edge, and worms washing out of it.`,match:{worm:1,hare:.65,bugger:.6,pheasant:.5}}},h=(e,t,n,r,i)=>(n.match[e]??.1)*(1-i*.6*(Math.abs(t-r)>2)),g={overcast:{name:`Soft and overcast`,text:`Trout feel safer with no sun on them.`,flow:1,wary:.9,tint:0},bright:{name:`Bright and breezy`,text:`Fish see you coming. Keep your distance.`,flow:.9,wary:1.2,tint:0},runoff:{name:`High water`,text:`Look in the slow edges, and behind anything solid.`,flow:1.35,wary:.8,tint:1},low:{name:`Low and clear`,text:`You can see everything, and so can they.`,flow:.75,wary:1.25,tint:0}},_={foam:{name:`Foam is home`,kind:`sight`,effect:`Foam lines stand out on the water.`,truth:`Whatever gathers foam gathers insects too.`},seams:{name:`Two speeds`,kind:`sight`,effect:`Seams between fast and slow water are marked.`,truth:`A trout wants to rest in one current and eat from the other.`},glasses:{name:`Polarized glasses`,kind:`sight`,effect:`Deep water darkens and holding fish show as faint shadows.`,truth:`Cutting the glare is the cheapest way to see more fish.`},thermo:{name:`Thermometer`,kind:`sight`,effect:`Study also tells you the water temperature, and what is hatching upriver.`,truth:`Water temperature decides when insects hatch and how hungry trout are.`},reach:{name:`Reach cast`,kind:`cast`,effect:`Your line lands with a curve upstream.`,truth:`Lean the rod upstream as the line falls: that is a mend made before it lands.`},slack:{name:`Pile cast`,kind:`cast`,effect:`Your line lands with more slack, for longer clean drifts.`,truth:`Stop the rod high and the line falls in loose curves the current must straighten first.`},roll:{name:`Roll cast`,kind:`cast`,effect:`With branches behind you, cast without a back cast. Good to 32 feet.`,truth:`The water holds the line while the rod bends against it, so nothing goes behind you.`},tuck:{name:`Tuck cast`,kind:`cast`,effect:`Nymphs start two feet down.`,truth:`Stop the rod hard and high, and the fly kicks under and dives in ahead of the line.`},tippet:{name:`Finer tippet`,kind:`craft`,effect:`Fish forgive more drag. Your line breaks more easily.`,truth:`Thin tippet bends with the current, but it is weaker. Always a trade.`},feet:{name:`Heron feet`,kind:`craft`,effect:`Wading alarms fish far less.`,truth:`Trout feel footsteps through the water before they see you.`},turnrocks:{name:`Turn over rocks`,kind:`craft`,effect:`Studying the water costs no daylight.`,truth:`Look before you tie anything on. The river will show you the menu.`},patient:{name:`Patient hands`,kind:`craft`,effect:`A flick frees most snags, whichever side you stand.`,truth:`Pulling hard sets the hook in the wood. Slack, then a sharp little roll of line, lifts it out.`},side:{name:`Low rod`,kind:`craft`,effect:`Leaning turns a fish from cover twice as fast.`,truth:`Pull from the side, close to the water, and you turn its head. Where the head goes, the fish goes.`}};Object.keys(_);var v={drag:{name:`Drag`,text:`The current pulls your line, and the line pulls your fly. A natural insect never water-skis.`},mend:{name:`Mending`,text:`Flip the middle of the line without moving the fly. Fast water in between? Mend upstream. Slow water in between? Mend downstream.`},seam:{name:`Seams`,text:`Where fast water meets slow. Trout rest on one side and eat from the other.`},match:{name:`Match what they eat`,text:`Look at how fish rise before choosing a fly: noses, splashes, backs or nothing at all.`},lining:{name:`Lining a fish`,text:`If the line lands over a trout, it leaves. Cast so only the leader crosses its view.`},approach:{name:`The approach`,text:`Trout face upstream. Come from below, move slowly and stay low.`},strike:{name:`The hook-set`,text:`Lift when the fish has the fly and turns down. Too soon and you pull it away.`},side:{name:`Side pressure`,text:`Pull against the way the fish is swimming. It tires sooner, and is healthier for it.`},lane:{name:`Feeding lanes`,text:`A trout rarely moves far for a small insect. Often a foot is the difference.`},behind:{name:`Look behind you`,text:`The back cast needs as much room as the forward one. Check it before every cast.`},snag:{name:`Snags`,text:`The hook comes out the way it went in. Usually that means getting upstream of it first.`},depth:{name:`Getting down`,text:`A nymph needs time to sink. Land it farther upstream in deep or fast water, closer in thin water.`},size:{name:`Size first`,text:`Where the water is slow and clear, the wrong hook size is refused as firmly as the wrong fly.`},swing:{name:`The swing`,text:`A Woolly Bugger should not drift. Let the tight line drag it across the current, or pull it in with short strips.`},cover:{name:`Turning a fish`,text:`If it runs for the log, lean the other way at once. In open water, let it run.`},jump:{name:`Bow to it`,text:`When a fish jumps, drop the rod and give slack. A tight line breaks as it falls back.`},warm:{name:`Too warm`,text:`At 68 degrees, stop. Warm water holds little oxygen, and a tired trout may not recover.`},part:{name:`The day turns`,text:`Insects hatch at their own hour. When the rises change, so should your fly.`},release:{name:`Letting it go`,text:`Wet your hands, keep the fish in the water and let it swim off on its own.`}},y=[{q:`There is a V on the surface, and its point faces upstream. What is there?`,a:[`A clear chute`,`Something just under the surface`,`A feeding fish`],right:1,because:`Water splits around an obstacle and trails away downstream, so the point marks the rock.`},{q:`You see a smooth boil on the surface. Where is the rock that made it?`,a:[`Right under it`,`Downstream of it`,`Upstream of it`],right:2,because:`The water is carried down while it rises. The rock is always upstream of its boil.`},{q:`You see backs and tails, but never a nose. What are they eating?`,a:[`Something just under the surface`,`Adult insects on top`,`Minnows`],right:0,because:`If the nose stays down, the food is below. Emergers, most likely.`},{q:`Fast water lies between you and a slow lane with a fish in it. Which way do you mend?`,a:[`Downstream`,`Upstream`,`Neither, pull it tight`],right:1,because:`The fast water will drag your line down first. An upstream mend gives it farther to go.`},{q:`It is a hot afternoon and the river is over 68°F. What is the right thing to do for the trout?`,a:[`Fish deeper`,`Use heavier line`,`Stop fishing for them`],right:2,because:`Warm water holds little oxygen. Even a fish you release may die.`},{q:`On a sharp bend, which side is usually deeper?`,a:[`The outside`,`The inside`,`They are the same`],right:0,because:`The fast current swings to the outside and digs. The inside is where gravel settles.`},{q:`A trout follows your fly, looks closely and turns away. What is the likeliest reason?`,a:[`It is not hungry`,`Drag, or the wrong size`,`It saw you`],right:1,because:`It was interested enough to look. Something small was wrong up close.`},{q:`Your nymph is stuck on a rock, straight upstream of you. What frees it best?`,a:[`Pull harder`,`Walk above it and pull back`,`Wait for the current`],right:1,because:`The hook went in from one direction. It comes out the opposite way.`},{q:`You hear thunder. How long do you stay off the river after the last of it?`,a:[`Until the rain stops`,`10 minutes`,`30 minutes`],right:2,because:`If you can hear it, it can reach you. Half an hour after the last rumble, not the first.`},{q:`Tomorrow you will fish a different river. What do your boots need tonight?`,a:[`Cleaning and drying`,`Oiling`,`Nothing`],right:0,because:`Mud and damp carry invasive plants, snails and algae from one river to the next.`},{q:`You tie on a size 12 fly. Which tippet is a sensible start?`,a:[`0X`,`4X`,`8X`],right:1,because:`Divide the hook size by three. A size 18 would want 6X.`},{q:`What is the difference between a size 12 hook and a size 20?`,a:[`The 20 is bigger`,`The 20 is smaller`,`The 20 is stronger`],right:1,because:`The bigger the number, the smaller the hook. It confuses everybody at first.`},{q:`A hooked trout jumps. What do you do with the rod?`,a:[`Drop it and give slack`,`Hold it high and tight`,`Reel as fast as you can`],right:0,because:`A trout that falls on a tight line can break it. Anglers call it bowing to the fish.`},{q:`You want a photograph of a trout. How long may it be out of the water?`,a:[`A minute or so`,`A few seconds`,`Until it stops moving`],right:1,because:`It has just run a race. Wet your hands, keep it low, and count under ten.`},{q:`Somebody is already fishing the pool you wanted. What now?`,a:[`Start at the other end`,`Give them room, or ask`,`Cast between their casts`],right:1,because:`The first one there has the water. Most people will tell you where they are headed, if you ask.`},{q:`It is January and the river is 38°F. Where are the trout?`,a:[`In the fast riffles`,`In slow, deep water`,`Up in the shallows`],right:1,because:`Cold fish spend as little as they can. They lie deep, out of the current, and let food come to them.`},{q:`Snow is melting and the river is high and brown. Where do you look first?`,a:[`Close to the bank`,`The middle of the river`,`Nowhere, go home`],right:0,because:`The main current is hard work. Trout move to the soft edges, often in water you were about to wade through.`},{q:`A leaf floats past your fly, going a little faster. What is wrong?`,a:[`Nothing`,`Your fly is dragging`,`The leaf is too light`],right:1,because:`The leaf rides at the speed of its water. If your fly does not keep up, the line is holding it back.`},{q:`Which way does a trout face while it is feeding in a current?`,a:[`Upstream`,`Downstream`,`Toward the bank`],right:0,because:`It faces the current that brings the food, which is why you come from below.`}],b={casts:0,reach:46,tip:7,aloft:5,slack:0,strike:1,slop:1,timing:1,tender:1,tire:1,back:1,calm:1},t=(e,t,n,r,i,a,o,s,c,l)=>({id:e,name:t,make:n,price:r,rank:i,fx:a,good:o,bad:s,truth:c,look:l}),S={five:t(`five`,`The everyday five`,`Graphite, 9 feet, 5 weight`,10,1,{},`Does everything well enough`,`Does nothing best`,`If you only ever own one trout rod, it is usually this one.`,[`#5a2f16`,`#c9a877`]),glass:t(`glass`,`Creek rod`,`Fiberglass, 7 and a half feet, 3 weight`,16,1,{reach:32,tip:6,back:.6,tender:1.6,timing:1.35,tire:.85},`Needs little room behind you. Kind to thin line`,`Casts 32 feet at most`,`Fiberglass bends slowly and deeply, which cushions a fine tippet. A short rod fits under branches.`,[`#b5762e`,`#e9d7a8`]),bamboo:t(`bamboo`,`Old bamboo`,`Split cane, 8 feet, 5 weight`,22,3,{reach:38,slop:.35,strike:1.3,tender:1.35,timing:1.35,tire:.85},`Lands a fly like a leaf. More time to set the hook`,`Casts 38 feet at most. Slow to tire a fish`,`Six strips of cane, planed and glued by hand. It was the best a rod could be until the 1950s, and some people never moved on.`,[`#c08a3e`,`#7a2018`]),fast:t(`fast`,`Fast nine`,`Stiff graphite, 9 feet, 6 weight`,20,2,{reach:58,timing:.75,tender:.75,tire:1.25},`Casts 58 feet, and tires fish quickly`,`Short moment to tap. Breaks thin line`,`A stiff rod throws a tight loop a long way, and has little give when a fish surges.`,[`#27414f`,`#9fc4d2`]),euro:t(`euro`,`Long nymph rod`,`Light graphite, 10 and a half feet, 3 weight`,22,4,{reach:34,tip:10,aloft:9,strike:1.35,slop:1.5},`Holds line off the water, so your fly drifts true for longer`,`Casts 34 feet at most, and lands hard`,`With only the thin leader touching the water, there is almost nothing for the current to pull on.`,[`#1f1f22`,`#c93f25`]),tenkara:t(`tenkara`,`Tenkara rod`,`Twelve feet, a fixed line and no reel`,24,6,{reach:25,tip:13,aloft:12,back:.6,timing:1.3,tender:.7,tire:.9},`Nearly all the line stays in the air`,`Casts 25 feet at most. No reel to give line`,`From the mountain streams of Japan: a long rod, a line tied to its tip, and nothing else.`,[`#2c2a26`,`#8a5526`]),seven:t(`seven`,`Seven weight`,`Strong graphite, 9 feet, 7 weight`,24,8,{reach:50,tender:1.7,tire:1.6,slop:2,calm:1.2},`Turns big fish, and forgives a tight line`,`Lands heavily, and fish notice`,`Made for wind, big flies and big water. On a small stream it is like knocking with a hammer.`,[`#3a4a2c`,`#e9b44c`])},C=Object.keys(S),n=(e,t,n,r,i,a,o={},s)=>({id:e,name:t,art:n,rare:r,rank:i,text:a,truth:s,...o}),r=(e,t,n,r)=>({id:e,name:_[e].name,text:_[e].effect,truth:_[e].truth,rare:t,rank:n,art:r}),E={glasses:r(`glasses`,`common`,1,`glasses`),reach:r(`reach`,`common`,1,`reach`),slack:r(`slack`,`common`,1,`slack`),feet:r(`feet`,`common`,1,`feet`),roll:r(`roll`,`common`,1,`roll`),side:r(`side`,`common`,1,`side`),patient:r(`patient`,`common`,1,`patient`),tippet:r(`tippet`,`good`,1,`tippet`),tuck:r(`tuck`,`good`,2,`tuck`),seams:r(`seams`,`common`,1,`seams`),foam:r(`foam`,`common`,1,`foam`),turnrocks:r(`turnrocks`,`common`,1,`rocks`),thermo:r(`thermo`,`common`,2,`thermo`),drypin:n(`drypin`,`Dry-fly pin`,`pin`,`common`,1,`$3 more for a fish on a floating fly`,{pay:e=>d[e.k.fly].level===`surface`||d[e.k.fly].level===`film`?3:0}),shot:n(`shot`,`Tin of split shot`,`shot`,`common`,1,`$3 more for a fish on a sunk nymph`,{pay:e=>(e=>d[e.k.fly].level===`under`)(e)?3:0}),bell:n(`bell`,`Mending bell`,`bell`,`common`,1,`$4 more for a fish that eats after you mend`,{pay:e=>e.k.mended?4:0}),farbank:n(`farbank`,`Far bank`,`far`,`common`,1,`$4 more for a fish hooked over 30 feet away`,{pay:e=>e.k.dist>30?4:0}),knees:n(`knees`,`Knee pads`,`knees`,`common`,1,`$4 more for a fish hooked within 20 feet`,{pay:e=>e.k.dist<=20?4:0},`Stay low and below them, and you can get closer to a trout than most people believe.`),rock:n(`rock`,`Stone from the river`,`stone`,`common`,1,`$4 more for a fish behind or in front of a rock`,{pay:e=>/rock/.test(e.k.where)?4:0}),thermos:n(`thermos`,`Thermos`,`thermos`,`good`,1,`Two more casts at every spot`,{fx:{casts:2}}),postcard:n(`postcard`,`Postcards`,`card`,`common`,1,`Casts you leave unused pay double`),can:n(`can`,`Coffee can`,`can`,`good`,2,`At each stop, $1 more for every $5 you are holding, up to $6`),camera:n(`camera`,`Old camera`,`camera`,`common`,1,`$8 more for the first of each kind today`,{pay:e=>e.first?8:0}),tally:n(`tally`,`Tally counter`,`tally`,`good`,2,`At each spot, the second fish pays $2 more, the third $4, and so on`,{pay:e=>(e.here-1)*2}),notes:n(`notes`,`Stream notes`,`notes`,`good`,3,`$1 more per fish for every kind of fly that has caught one today`,{pay:e=>new Set([...e.run.caught.map(e=>e.fly),e.k.fly]).size}),dawn:n(`dawn`,`Alarm clock`,`clock`,`common`,2,`Fish pay $5 more before noon`,{pay:e=>e.k.minutes<720?5:0}),lamp:n(`lamp`,`Headlamp`,`lamp`,`good`,3,`Four more casts at the last pool, and fish there pay $6 more`,{pay:e=>e.k.minutes>=1080?6:0}),spool:n(`spool`,`Spare spool`,`spool`,`common`,2,`When a fish breaks you off, you keep the fly and the cast`),barbless:n(`barbless`,`Barbless hooks`,`hook`,`good`,2,`$3 more for every fish, but a slack line loses them sooner`,{pay:()=>3},`A hook with no barb slides out in a second, which is better for the fish and for your thumb.`),net:n(`net`,`Long-handled net`,`net`,`common`,2,`Fish come to the net sooner`,{fx:{tire:1.25}}),char:n(`char`,`Red spots`,`char`,`good`,4,`Brown and brook trout pay $5 more`,{pay:e=>e.k.species===`brown`||e.k.species===`brook`?5:0}),dog:n(`dog`,`A river dog`,`dog`,`rare`,5,`Once at each spot, a fish you spook forgives you`,{}),swap:n(`swap`,`Fly swap`,`swap`,`good`,3,`At every stop, somebody gives you two flies`),tape:n(`tape`,`Tape measure`,`tape`,`rare`,3,`A fish longer than any before it at this spot pays double`,{times:e=>e.before.length&&e.k.inches>Math.max(...e.before)?2:1}),third:n(`third`,`Lucky hat`,`hat`,`rare`,4,`Every third fish of the day pays double`,{times:e=>(e.run.caught.length+1)%3==0?2:1}),sling:n(`sling`,`Weigh sling`,`sling`,`rare`,5,`Your biggest fish of the day pays triple`,{times:e=>e.run.caught.length&&e.k.inches>Math.max(...e.run.caught.map(e=>e.inches))?3:1}),twenty:n(`twenty`,`Last cast`,`last`,`rare`,6,`A fish on your last three casts pays triple`,{times:e=>(e.k.left??9)<3?3:1})},D=Object.keys(E),O=e=>e in _,k={common:8,good:12,rare:18},A=e=>k[E[e].rare],j=e=>Math.floor(e/2),ee=e=>E[e].pay?`Done up: pays double`:`Done up: multiplies once more`;function M(e){let t={...b,...S[e.rod].fx};for(let n of e.kit){let e=E[n]?.fx;e&&(e.casts&&(t.casts+=e.casts),e.tire&&(t.tire*=e.tire),e.strike&&(t.strike*=e.strike),e.calm&&(t.calm*=e.calm))}return t}function N(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var P=(e,t,n)=>t+(n-t)*e(),F=(e,t)=>t[Math.floor(e()*t.length)];function te(e,t){let n=[...t];for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}var I=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),L=(e,t,n)=>e+(t-e)*n,R=(e,t,n)=>{let r=I((n-e)/(t-e));return r*r*(3-2*r)},z=(e,t,n,r,i,a,o,s={})=>({id:e,name:t,short:n,fussy:r[0],lane:r[1],wary:r[2],pause:r[3],jump:r[4],cover:r[5],likes:{fast:i[0],deep:i[1],cover:i[2]},note:a,home:o,eats:`insects`,cold:!0,...s}),B={rainbow:z(`rainbow`,`Rainbow trout`,`Rainbows`,[0,1,1,0,.55,.25],[1,0,-.3],`Likes quicker water than most, and tends to jump when hooked. Give it slack in the air.`,`Riffles and runs, where the water is quick.`),brown:z(`brown`,`Brown trout`,`Browns`,[.06,.95,1.15,0,.08,.85],[-.5,.6,1],`Came from Europe in the 1880s. The wariest of them, and it tends to run for cover.`,`Close to cover: logs, cut banks, the deep side of a bend.`),cutthroat:z(`cutthroat`,`Cutthroat trout`,`Cutthroat`,[-.06,1.15,.9,.5,.1,.3],[-.8,.8,0],`Named for the red slash under its jaw. It often rises slowly, and most people lift too soon.`,`Deep, slow pools, above all where it shares the river.`),brook:z(`brook`,`Brook trout`,`Brook trout`,[-.12,1.25,1.05,0,.05,.45],[-.3,.1,.9],`Really a char. The pale spots on a dark back and the white edge on each fin give it away.`,`Small cold streams, under banks and fallen trees, over dark stones.`),golden:z(`golden`,`Golden trout`,`Golden trout`,[-.06,1.2,1.2,0,.12,.35],[0,.1,.9],`California's state fish. In 1876 thirteen of them were carried to a new creek in a coffee can. Twelve lived, and nearly every golden trout anywhere else descends from them.`,`High meadow streams, under cut banks and beside the sedge.`),westslope:z(`westslope`,`Westslope cutthroat`,`Westslope cutthroat`,[-.1,1.2,.9,.5,.1,.3],[-.6,.8,.1],`The cutthroat of the northern Rockies. Its spots are small, and there are few of them low down in front.`,`Pools and the slow side of a run.`),cutbow:z(`cutbow`,`Cutbow`,`Cutbows`,[-.02,1.05,1,.2,.3,.3],[.3,.4,-.1],`Half rainbow, half cutthroat: a rainbow with an orange slash under its jaw. Handsome, and bad news. The mix is slowly erasing native cutthroat.`,`Anywhere its parents meet.`),tiger:z(`tiger`,`Tiger trout`,`Tiger trout`,[-.1,1.3,1,0,.1,.7],[-.3,.3,1],`A brown trout for a mother and a brook trout for a father. It almost never happens by itself, and this one can have no young.`,`Where browns and brook trout share a stream. Hardly ever.`),bull:z(`bull`,`Bull trout`,`Bull trout`,[.05,1.5,.8,0,0,.95],[-.5,1,.9],`A char that eats other fish. It is rare and protected: in Idaho you may fish for it, and you must let it go.`,`The deepest, coldest pools, under sunken wood.`,{eats:`fish`}),whitefish:z(`whitefish`,`Mountain whitefish`,`Whitefish`,[-.05,.9,.9,0,0,.1],[.1,1,-.8],`A native that people love to grumble about. It lives beside the trout, eats off the bottom and takes nothing from them worth worrying over.`,`Pools and deep runs below a riffle, in company.`,{eats:`low`}),grayling:z(`grayling`,`Arctic grayling`,`Grayling`,[-.14,1.2,.9,.1,.1,.05],[-.2,1,-.7],`The one with the sail. The last river grayling in the lower forty-eight live in southwest Montana, and every one goes back.`,`Deep, open pools.`),smallmouth:z(`smallmouth`,`Smallmouth bass`,`Smallmouth`,[-.06,1.4,.8,0,.55,.5],[-.9,.5,.7],`Not a trout at all. Bars on its cheek, bronze on its sides, and a habit of jumping when you least want it to.`,`Slack water behind boulders and along ledges.`,{cold:!1})};Object.keys(B);var V={canyon:{id:`canyon`,name:`Alder Canyon`,where:`San Gabriel Mountains, California`,text:`A small stream stepping down through boulders. Wild rainbows, quick to eat and quick to hide.`,asks:`Short casts, and a look behind you before each one.`,gift:`adams`,shape:{width:.72,depth:.95,speed:.95,rocks:1.25,bend:.8},wood:.42,weed:0,sight:1,fussy:-.12,picky:.05,small:.4,species:[[`rainbow`,1]],inches:[6,10.5],kinds:[`pocket`,`pocket`,`riffle`,`bend`,`log`],temp:[57,72],hatches:[[`nymph`,`midge`,`dun`],[`dun`,`nymph`,`dun`],[`beetle`,`beetle`,`caddis`],[`caddis`,`caddis`,`dun`]],olds:[{id:`toll`,name:`The Tollkeeper`,species:`rainbow`,inches:[13,15],text:`He lives below the old footbridge. Everything that drifts under it pays him.`,quirk:`cover`},{id:`magda`,name:`Magdalena`,species:`rainbow`,inches:[12.5,14.5],text:`She can see your hat from the next pool down.`,quirk:`wary`,she:!0},{id:`clerk`,name:`The Night Clerk`,species:`rainbow`,inches:[13,15],text:`Nobody has ever caught him with the sun on the water.`,quirk:`dusk`}],place:{fir:.12,broad:1,fern:.1,dry:1,grass:1.1,leaf:[1.12,1.02,.62],turf:[1.7,1.18,.6],stone:[1.3,1.16,.94],water:`#3d6a4c`,clear:.95,warm:.9,relief:`chaparral`},rank:1,show:.3},freestone:{id:`freestone`,name:`Antler River`,where:`Southwest Montana`,text:`Big, fast and full of rocks. Browns, rainbows and cutthroat, and enough current to push you around.`,asks:`Longer casts across several speeds of water. Mend or drag.`,gift:`hopper`,shape:{width:1.18,depth:1.12,speed:1.12,rocks:1,bend:1},wood:.2,weed:0,sight:.9,fussy:0,picky:.2,small:.35,species:[[`brown`,.42],[`rainbow`,.29],[`cutthroat`,.21],[`cutbow`,.08],[`grayling`,.03,[9,14]]],inches:[10,17],kinds:[`riffle`,`pocket`,`bend`,`log`,`flat`],temp:[54,66],hatches:[[`nymph`,`nymph`,`midge`],[`dun`,`caddis`,`stone`],[`hopper`,`hopper`,`caddis`],[`caddis`,`emerger`,`caddis`]],olds:[{id:`deacon`,name:`The Deacon`,species:`brown`,inches:[23,27],text:`Older than some of the bridges. He has seen every fly in the shop.`,quirk:`once`},{id:`mercy`,name:`Old Mercy`,species:`brown`,inches:[22,26],text:`She has broken off four good anglers under the same bank.`,quirk:`cover`,she:!0},{id:`miller`,name:`The Miller`,species:`brown`,inches:[23,26],text:`He feeds for the last light and not a minute before.`,quirk:`dusk`}],place:{fir:1.5,broad:.35,fern:.3,dry:.5,grass:1.2,leaf:[.86,.98,1],turf:[1,1,.92],stone:[.98,1,1.05],water:`#0f4c5c`,clear:1.2,warm:-.1,relief:`valley`},rank:2,show:.24},hollow:{id:`hollow`,name:`Laurel Prong`,where:`Great Smoky Mountains, Tennessee`,text:`A steep little stream in a green tunnel. The trout are small, bright and native, and people here call them specks.`,asks:`No room at all behind you. Creep up, reach out and drop it in.`,gift:`wulff`,shape:{width:.62,depth:.9,speed:.9,rocks:1.35,bend:.7},wood:.72,weed:0,sight:1.45,fussy:-.1,picky:0,small:.3,species:[[`brook`,1]],inches:[4.5,7.5],kinds:[`pocket`,`pocket`,`log`,`riffle`,`bend`],temp:[54,61],hatches:[[`nymph`,`dun`,`nymph`],[`dun`,`caddis`,`dun`],[`beetle`,`caddis`,`beetle`],[`dun`,`caddis`,`emerger`]],olds:[{id:`speck`,name:`Reverend Speck`,species:`brook`,inches:[10,11.5],text:`Ten inches of brook trout is a legend up here. He is more than ten inches.`,quirk:`once`},{id:`lace`,name:`Old Lace`,species:`brook`,inches:[9.5,11],text:`One footstep on the gravel and she is a story you tell instead.`,quirk:`wary`,she:!0},{id:`root`,name:`The Rootkeeper`,species:`brook`,inches:[9.5,11.5],text:`He never goes more than two feet from the roots, hooked or not.`,quirk:`cover`}],place:{fir:.35,broad:2.2,fern:3,dry:0,grass:.5,leaf:[.55,.9,.5],turf:[.5,.86,.46],stone:[.66,.78,.6],water:`#1d3b26`,clear:1,warm:-.3,relief:`forest`},rank:3,show:.4},meadow:{id:`meadow`,name:`Sedge Creek`,where:`Kern Plateau, California`,text:`A small stream winding through grass at nine thousand feet. Golden trout, in the one corner of the world they come from.`,asks:`Low, slow steps. There is not a tree to hide behind.`,gift:`beetle`,shape:{width:.58,depth:.88,speed:.78,rocks:.3,bend:1.5},wood:.03,weed:.18,sight:1.5,fussy:-.08,picky:.1,small:.55,species:[[`golden`,1]],inches:[5,9],kinds:[`bend`,`bend`,`flat`,`riffle`,`log`],temp:[44,63],hatches:[[`midge`,`nymph`,`midge`],[`caddis`,`midge`,`dun`],[`beetle`,`beetle`,`caddis`],[`caddis`,`midge`,`caddis`]],olds:[{id:`penny`,name:`Penny`,species:`golden`,inches:[11.5,13],text:`A foot of golden trout, which is a lot of golden trout. She lives where the creek doubles back.`,quirk:`wary`,she:!0},{id:`sexton`,name:`The Sexton`,species:`golden`,inches:[11.5,13],text:`He has the deepest hole in the meadow and he does not share it.`,quirk:`cover`},{id:`candle`,name:`Candlelight`,species:`golden`,inches:[11.5,13.5],text:`You see him for ten minutes a day, when the grass goes orange.`,quirk:`dusk`}],place:{fir:.32,broad:0,fern:0,dry:.55,grass:2.1,leaf:[.92,.96,.78],turf:[1.32,1.22,.66],stone:[1.28,1.2,1.06],water:`#4f8478`,clear:.74,warm:.5,relief:`plain`},rank:5,show:.72},creek:{id:`creek`,name:`Mirror Creek`,where:`South-central Idaho`,text:`Spring water: slow, clear and full of weed. The trout are large, and so is their opinion of your fly.`,asks:`Tiny flies, a perfect drift, and nobody seeing you make it.`,gift:`trico`,shape:{width:1.12,depth:1.05,speed:.72,rocks:.25,bend:1.2},wood:.06,weed:.6,sight:1.25,fussy:.16,picky:.85,small:.7,species:[[`rainbow`,.54],[`brown`,.36],[`brook`,.08,[8,12]],[`tiger`,.012,[10,14]]],inches:[12,19],kinds:[`flat`,`flat`,`bend`,`riffle`,`flat`],temp:[52,64],hatches:[[`trico`,`trico`,`midge`],[`emerger`,`dun`,`emerger`],[`beetle`,`nymph`,`hopper`],[`emerger`,`dun`,`caddis`]],olds:[{id:`prof`,name:`The Professor`,species:`rainbow`,inches:[22,25],text:`He will read your fly slowly, and mark it.`,quirk:`once`},{id:`anna`,name:`Quiet Anna`,species:`rainbow`,inches:[22,25],text:`The herons walk around her pool.`,quirk:`wary`,she:!0},{id:`lodger`,name:`The Lodger`,species:`brown`,inches:[23,27],text:`He keeps to his room under the bank all day. He comes down for supper.`,quirk:`dusk`}],place:{fir:0,broad:.12,fern:0,dry:.65,grass:2,leaf:[1,1.02,.8],turf:[1.5,1.26,.62],stone:[1.04,.98,.84],water:`#2b7d76`,clear:.82,warm:.4,relief:`plain`},rank:7,show:.1},north:{id:`north`,name:`Larkspur River`,where:`Central Idaho`,text:`Cold, green and a long way from anything. Westslope cutthroat that look up, whitefish that look down, and something in the deep pools that eats both.`,asks:`Read who lives where. Bring something that swims.`,gift:`bugger`,shape:{width:1.12,depth:1.28,speed:1.05,rocks:1.1,bend:1.1},wood:.3,weed:0,sight:.95,fussy:-.04,picky:.15,small:.35,species:[[`westslope`,.52,[10,16]],[`whitefish`,.22,[10,16]],[`cutbow`,.12,[12,18]],[`bull`,.14,[16,27]]],inches:[10,17],kinds:[`bend`,`log`,`pocket`,`riffle`,`bend`],temp:[46,59],hatches:[[`nymph`,`stone`,`nymph`],[`stone`,`caddis`,`dun`],[`hopper`,`beetle`,`caddis`],[`caddis`,`emerger`,`dun`]],olds:[{id:`ferry`,name:`The Ferryman`,species:`bull`,inches:[28,31],text:`He has followed your trout to the net more than once. Nobody has asked him to stop.`,quirk:`cover`},{id:`juniper`,name:`Juniper`,species:`westslope`,inches:[18,20],text:`They hardly ever grow past eighteen inches. She did it out of spite.`,quirk:`once`,she:!0},{id:`warden`,name:`The Warden`,species:`bull`,inches:[28,30.5],text:`All day he lies under the big logs with his chin on the stones. At dusk he makes his rounds.`,quirk:`dusk`}],place:{fir:2,broad:.15,fern:.6,dry:.4,grass:.8,leaf:[.74,.92,.92],turf:[.8,.96,.78],stone:[.9,.96,.98],water:`#1d6a5c`,clear:1.05,warm:-.35,relief:`forest`},rank:9,show:.5},shoals:{id:`shoals`,name:`Sycamore River`,where:`Southwest Virginia`,text:`Wide, green and warm, sliding over ledges under the big trees. No trout at all. Smallmouth bass, which nobody has told they are second best.`,asks:`Quiet water beside the quick. Then hold on, because they jump.`,gift:`stimulator`,shape:{width:1.3,depth:1.05,speed:.74,rocks:1.35,bend:.75},wood:.22,weed:.06,sight:.85,fussy:-.1,picky:.05,small:.3,species:[[`smallmouth`,1]],inches:[9,16.5],kinds:[`pocket`,`flat`,`riffle`,`bend`,`log`,`pocket`],temp:[68,80],hatches:[[`nymph`,`dun`,`nymph`],[`caddis`,`beetle`,`dun`],[`hopper`,`beetle`,`hopper`],[`dun`,`caddis`,`dun`]],olds:[{id:`auction`,name:`The Auctioneer`,species:`smallmouth`,inches:[20,22],text:`He goes up, and up, and up. Then he is gone, and so is your fly.`,quirk:`cover`},{id:`loretta`,name:`Miss Loretta`,species:`smallmouth`,inches:[20,21.5],text:`She has had the same ledge since before the low bridge washed out, and she knows a boot when she feels one.`,quirk:`wary`,she:!0},{id:`deputy`,name:`The Deputy`,species:`smallmouth`,inches:[19.5,21.5],text:`Comes on duty when the sun is off the water. Until then he is not available.`,quirk:`dusk`}],place:{fir:0,broad:1.7,fern:.5,dry:.12,grass:.95,leaf:[.86,1,.56],turf:[.86,1.02,.52],stone:[.96,.9,.76],water:`#48602f`,clear:.8,warm:.5,relief:`forest`},rank:11,show:.62}},ne=Object.keys(V),re={...V.freestone,shape:{width:1,depth:1,speed:1,rocks:1,bend:1},wood:0,sight:1,species:[[`brown`,1]],picky:0},ie=[[`Early`,0],[`Late morning`,600],[`Afternoon`,810],[`Evening`,1050]],ae=e=>e>=ie[3][1]?3:e>=ie[2][1]?2:+(e>=ie[1][1]),oe=(e,t)=>e.species.find(e=>e[0]===t)?.[2]??e.inches,se=[`spring`,`summer`,`fall`,`winter`],ce={spring:{name:`Spring`,when:`in spring`},summer:{name:`Summer`,when:`in summer`},fall:{name:`Fall`,when:`in fall`},winter:{name:`Winter`,when:`in winter`}},le=(...e)=>e,ue={canyon:{winter:{text:`The hills are green now, because this is when it rains. The creek is up, the alders are bare and there is nobody else here.`,asks:`Slow down. The fish have.`,depth:1.14,speed:1.06,sight:.9,temp:[-11,-17],chill:.6,push:.3,small:.85,hatches:le([`midge`,`nymph`,`midge`],[`midge`,`nymph`,`dun`],[`dun`,`midge`,`emerger`],[`midge`,`nymph`]),skies:[`overcast`,`bright`,`runoff`],kinds:[`pocket`,`bend`,`log`,`pocket`],old:{id:`caretaker`,name:`The Caretaker`,species:`rainbow`,inches:[13.5,15.5],text:`He looks after the whole canyon until the road dries out.`,quirk:`cover`},place:{broad:.12,dry:.12,grass:1.7,leaf:[.92,.86,.66],turf:[.92,1.3,.56],water:`#3f6d58`,clear:1.15,warm:.3,bare:.75}}},freestone:{spring:{text:`Snow is coming down the river as water. It is high, cold and the color of tea, and the trout have moved in close to the bank to get out of it.`,asks:`Fish the edges. Most of them are nearer than you think.`,width:1.05,depth:1.12,speed:1.1,sight:.75,temp:[-10,-14],chill:.2,push:1,small:.2,hatches:le([`worm`,`nymph`,`worm`],[`stone`,`worm`,`nymph`],[`stone`,`stone`,`caddis`],[`caddis`,`stone`,`nymph`]),skies:[`overcast`,`bright`,`runoff`],kinds:[`bend`,`pocket`,`log`,`bend`,`flat`],old:{id:`bailiff`,name:`The Bailiff`,species:`brown`,inches:[23,26],text:`When the river comes up he moves in along the grass, closer to the road than you would like.`,quirk:`cover`},place:{leaf:[1,1.14,.72],turf:[.92,1.2,.7],water:`#6d6a45`,clear:1.75,warm:0,dry:.12}},fall:{text:`The cottonwoods have turned and the crowds have gone home. Big browns are on the move, and small olive mayflies hatch when it clouds over.`,asks:`Small dry flies under cloud, or something that swims.`,depth:.9,speed:.88,sight:1.1,temp:[-9,-12],small:.8,inches:[11,19],hatches:le([`nymph`,`midge`,`nymph`],[`dun`,`nymph`,`dun`],[`dun`,`emerger`,`hopper`],[`dun`,`midge`,`emerger`]),skies:[`overcast`,`overcast`,`low`,`bright`],bold:`brown`,old:{id:`landlord`,name:`The Landlord`,species:`brown`,inches:[24,28],text:`He comes up from the lake every October to look over the property.`,quirk:`dusk`},place:{turned:1,dry:1,broad:.9,leaf:[1.2,1,.6],turf:[1.35,1.1,.62],water:`#164f58`,clear:.95,warm:.35,air:`leaves`,dress:1}},winter:{text:`Snow to the edge of the water and no sound but the river. The trout have dropped into the slow, deep places, and lunch is a midge.`,asks:`Small flies, sunk deep, right past their noses.`,depth:.92,speed:.76,sight:1.05,temp:[-19,-27],chill:1,small:.9,fussy:-.04,kinds:[`bend`,`flat`,`log`,`bend`],hatches:le([`midge`,`midge`],[`midge`,`nymph`,`midge`],[`midge`,`dun`,`midge`],[`midge`,`nymph`]),skies:[`overcast`,`bright`,`low`],old:{id:`eleanor`,name:`Eleanor`,species:`rainbow`,inches:[21.5,24],text:`She moves once a day, and only if it is worth it.`,quirk:`once`,she:!0},place:{snow:1,broad:0,fern:0,grass:.35,dry:1.1,leaf:[.92,.86,.72],turf:[1.05,.98,.8],water:`#1c5868`,clear:.85,warm:-.35,bare:.9,air:`snow`}}},hollow:{spring:{text:`The first mayflies come off before the leaves do. Everything is dripping, and the light gets all the way down to the water.`,asks:`Afternoons are best. The water needs time to warm up.`,depth:1.1,speed:1.08,sight:.9,temp:[-9,-8],chill:.2,push:.4,small:.2,hatches:le([`nymph`,`nymph`,`midge`],[`nymph`,`dun`,`nymph`],[`dun`,`dun`,`caddis`],[`caddis`,`dun`,`emerger`]),skies:[`overcast`,`bright`,`runoff`],old:{id:`dogwood`,name:`Miss Dogwood`,species:`brook`,inches:[10,11.5],text:`She shows herself the same week the dogwoods do.`,quirk:`wary`,she:!0},place:{leaf:[.92,1.24,.5],turf:[.62,1.02,.46],water:`#24452f`,warm:.1,broad:1.7,bloom:.16}},fall:{text:`The whole hollow has gone red and gold, and half of it is floating past you. The trout have dressed for it too.`,asks:`Low water and careful fish. Leave any clean patch of gravel alone: that is a nest.`,depth:.9,speed:.86,sight:1.2,temp:[-7,-8],small:.6,hatches:le([`nymph`,`midge`,`nymph`],[`dun`,`beetle`,`dun`],[`beetle`,`caddis`,`dun`],[`caddis`,`dun`,`midge`]),skies:[`low`,`overcast`,`bright`],old:{id:`fiddler`,name:`The Fiddler`,species:`brook`,inches:[10,12],text:`He is orange to the chin this month, and he knows how it looks.`,quirk:`once`},place:{turned:1,leaf:[1.2,.86,.5],turf:[1.1,.86,.46],fern:1.4,water:`#23402a`,clear:.85,warm:.35,air:`leaves`,dress:1}},winter:{text:`The big trees are bare. The laurel never drops a leaf, so the tunnel is still a tunnel, only quieter.`,asks:`Find the slow, deep pockets and stay on them.`,depth:.96,speed:.84,sight:1.1,temp:[-15,-17],chill:.85,small:.8,kinds:[`pocket`,`log`,`bend`,`pocket`],hatches:le([`midge`,`midge`,`nymph`],[`midge`,`nymph`,`dun`],[`dun`,`midge`,`stone`],[`midge`,`nymph`]),skies:[`overcast`,`bright`,`low`],old:{id:`frost`,name:`Old Frost`,species:`brook`,inches:[9.5,11.5],text:`He has not hurried since November.`,quirk:`cover`},place:{snow:.55,broad:.5,fern:.8,bare:.12,leaf:[.6,.86,.6],turf:[.72,.7,.5],water:`#234238`,warm:-.45,air:`snow`}}},meadow:{fall:{text:`Frost in the morning and the whole meadow gone to straw. The creek is as low as it gets, and winter closes the road any day now.`,asks:`Stay farther back than you think. Kneel.`,depth:.92,speed:.86,sight:1.15,temp:[-8,-10],small:.7,hatches:le([`midge`,`nymph`],[`midge`,`dun`,`nymph`],[`hopper`,`beetle`,`dun`],[`caddis`,`midge`,`dun`]),skies:[`low`,`bright`,`overcast`],old:{id:`gilt`,name:`Gilt`,species:`golden`,inches:[12,13.5],text:`The meadow goes gold in September. She was gold already.`,quirk:`cover`,she:!0},place:{dry:1.6,grass:1.9,leaf:[1.25,1.02,.58],turf:[1.75,1.2,.52],water:`#4c7f86`,clear:.66,warm:.75,turned:.7}}},creek:{fall:{text:`Frost on the grass and mist on the water. A spring creek hardly notices the time of year, but the big browns do.`,asks:`The smallest flies in the box, and all the patience.`,sight:1.05,temp:[-3,-6],small:.9,hatches:le([`midge`,`nymph`,`midge`],[`dun`,`emerger`,`midge`],[`dun`,`emerger`,`dun`],[`midge`,`emerger`,`dun`]),skies:[`overcast`,`low`,`bright`],bold:`brown`,old:{id:`librarian`,name:`The Librarian`,species:`brown`,inches:[23,27],text:`Nothing in her pool is louder than a page turning.`,quirk:`wary`,she:!0},place:{dry:1.5,leaf:[1.25,.98,.55],turf:[1.8,1.2,.52],water:`#2c7476`,warm:.6,turned:1,dress:1}},winter:{text:`The springs stay warmer than the air, so the creek smokes. Midges hatch through the snow after lunch, and good fish come up for them.`,asks:`Come late, fish small, and go home when your fingers stop working.`,depth:.98,sight:.95,temp:[-8,-13],chill:.6,small:1,weed:.5,hatches:le([`midge`,`nymph`],[`midge`,`midge`,`nymph`],[`midge`,`dun`,`midge`],[`midge`,`emerger`]),skies:[`overcast`,`bright`],old:{id:`small`,name:`Mr. Small`,species:`rainbow`,inches:[22,25],text:`Two feet of trout, and he eats things you could lose in a comma.`,quirk:`once`},place:{snow:1,dry:1.2,grass:.7,leaf:[.95,.86,.68],turf:[1.05,.98,.8],water:`#2a6c74`,warm:-.2,bare:.9,air:`snow`}}},north:{fall:{text:`Low, clear and cold enough to see your breath. The cutthroat are feeding hard, because they know what is coming.`,asks:`They will look up all afternoon. Then something will look up at them.`,depth:.9,speed:.88,sight:1.1,temp:[-4,-8],small:.5,hatches:le([`nymph`,`midge`,`nymph`],[`dun`,`nymph`,`beetle`],[`dun`,`beetle`,`hopper`],[`caddis`,`dun`,`caddis`]),skies:[`low`,`overcast`,`bright`],old:{id:`post`,name:`The Postmaster`,species:`westslope`,inches:[18,20],text:`He takes the last delivery of the day and shuts the window.`,quirk:`dusk`},place:{turned:.9,broad:.7,dry:.9,leaf:[1.15,.98,.6],turf:[1.15,.98,.66],water:`#1d6560`,clear:.85,warm:.15,air:`leaves`}}},shoals:{spring:{text:`Redbuds along the bank and the river full to the top. The bass have come out of their winter holes hungry.`,asks:`Big fish in soft water. Something that swims, close to the bottom.`,depth:1.14,speed:1.12,sight:.8,temp:[-17,-19],push:.8,chill:.25,small:.2,inches:[11,18],hatches:le([`nymph`,`worm`,`nymph`],[`nymph`,`caddis`,`nymph`],[`caddis`,`dun`,`nymph`],[`caddis`,`dun`,`nymph`]),skies:[`overcast`,`bright`,`runoff`],old:{id:`honor`,name:`Her Honor`,species:`smallmouth`,inches:[20.5,22.5],text:`She is as heavy as she will be all year, and in no mood to discuss it.`,quirk:`once`,she:!0},place:{leaf:[1.02,1.2,.5],turf:[.8,1.16,.5],water:`#5b6636`,clear:1.25,broad:1.3,warm:.3,bloom:.2}},fall:{text:`The sycamores are dropping leaves the size of plates. Low, clear water, and every bass in it is eating for winter.`,asks:`Look for minnows with a reason to be nervous.`,depth:.9,speed:.86,sight:1.15,temp:[-14,-16],small:.4,inches:[10,18],hatches:le([`nymph`,`midge`,`nymph`],[`beetle`,`caddis`,`dun`],[`hopper`,`beetle`,`hopper`],[`dun`,`caddis`,`dun`]),skies:[`low`,`overcast`,`bright`],old:{id:`drummer`,name:`The Drummer`,species:`smallmouth`,inches:[20,22],text:`He herds minnows against the ledge at supper time. You can hear him do it.`,quirk:`dusk`},place:{turned:1,leaf:[1.25,.94,.5],turf:[1.15,.98,.5],dry:.6,water:`#46603a`,clear:.72,warm:.6,air:`leaves`}}}},de=e=>se.filter(t=>t===`summer`||ue[e]?.[t]),fe=new Map;function pe(e,t=`summer`){let n=V[e],r=ue[e]?.[t];if(!r)return n;let i=`${e}:${t}`,a=fe.get(i);if(a)return a;let o=n.shape;return a={...n,text:r.text,asks:r.asks,shape:{...o,width:o.width*(r.width??1),depth:o.depth*(r.depth??1),speed:o.speed*(r.speed??1)},sight:n.sight*(r.sight??1),temp:[n.temp[0]+r.temp[0],n.temp[1]+r.temp[1]],fussy:n.fussy+(r.fussy??0),small:r.small??n.small,weed:n.weed*(r.weed??1),kinds:r.kinds??n.kinds,hatches:r.hatches,skies:r.skies,chill:r.chill,push:r.push,bold:r.bold,inches:r.inches??n.inches,olds:[...n.olds,r.old],place:{...n.place,...r.place}},fe.set(i,a),a}var me=(e,t)=>t&&ue[e]?.[t]?.old||null,he=e=>[...V[e].olds,...de(e).filter(e=>e!==`summer`).map(t=>({...ue[e][t].old,time:t}))];ne.reduce((e,t)=>e+he(t).length,0);var ge=(e,t)=>t&&t!==`summer`?`${V[e].name} ${ce[t].when}`:V[e].name,H=[`menu`,`habit`,`lie`],_e=1230,ve=[7.25,10,12.25,14.25,16,18.1].map(e=>e*60),ye={cast:6,rest:2,wait:2,study:1},U={calm:12,best3:14,rise:999,boss:14,free:999},be=(e,t)=>`${e}:${t}`,W=(e,t)=>d[t].sizes.reduce((n,r)=>n+(e.box[be(t,r)]??0),0),xe=e=>f.filter(t=>W(e,t)>0),Se=e=>pe(e.water,e.time),Ce=(e,t)=>e.kit.includes(t),we=e=>Se(e).picky>.5;function Te(e,t,n){let r=d[t].sizes;if(!(we(e)&&r.length>1))e.box[be(t,r[0])]=(e.box[be(t,r[0])]??0)+n;else for(let i=0;i<n;i++){let n=r[(i+1)%r.length];e.box[be(t,n)]=(e.box[be(t,n)]??0)+1}}function Ee(e,t,n){e.tied=t,e.size=n??d[t].sizes.find(n=>e.box[be(t,n)]>0)??d[t].sizes[0]}function et(e){let t=be(e.tied,e.size);if(e.box[t]=Math.max(0,(e.box[t]??0)-1),e.lost++,e.box[t]>0)return`same`;if(W(e,e.tied))return Ee(e,e.tied),`other`;let n=xe(e);return n.length?(Ee(e,it(e,n)),`other`):`last`}var tt=(e,t)=>[...e].sort((e,n)=>t(n)-t(e))[0],nt=e=>e.at?e.nodes[e.at]:null,rt=e=>B[e.old.species].eats===`fish`;function it(e,t=xe(e),n=nt(e)){if(n?.kind===`boss`&&rt(e)&&t.includes(`bugger`))return`bugger`;let r=m[ot(e,n)],i=st(e,n);return tt(t,t=>Math.max(...d[t].sizes.filter(n=>e.box[be(t,n)]>0||!W(e,t)).map(n=>h(t,n,r,i,Se(e).picky))))}var at=(e,t,n=nt(e))=>{let r=m[ot(e,n)],i=st(e,n),a=d[t].sizes.filter(n=>e.box[be(t,n)]>0);return(a.length?a:d[t].sizes).slice().sort((n,a)=>h(t,a,r,i,Se(e).picky)-h(t,n,r,i,Se(e).picky))[0]},ot=(e,t)=>(t??ut(e)[0]).hatch,st=(e,t)=>{let n=t??ut(e)[0];return m[n.hatch].sizes[+!!n.small]};function ct({seed:e,water:t,time:n,pack:r,first:i=!1,met:a=[]}){let o=N(e),s=pe(t,n),c=me(t,n),l=i?`overcast`:F(o,s.skies??Object.keys(g)),u={},d=(e,t)=>`${e}-${t}`,f=function(e,t,n){let r=N(n+77);return e.hatches.map((n,i)=>{let a=t===`runoff`&&e.weed===0?i<2?[`worm`,`worm`]:[`nymph`]:t===`overcast`?i?[`dun`,`emerger`]:[]:t===`bright`&&i===2?[`beetle`]:[];return F(r,[...n,...a])})}(s,l,e),p=e=>{if(e===5)return`boss`;let t=o();return e===0||i&&e<2?`calm`:t<.22?`best3`:t<.42?`rise`:`calm`},m=(e,t)=>u[d(e,t)]??={id:d(e,t),row:e,col:t,kind:e===5?`boss`:e===0?i?`riffle`:F(o,s.kinds):(e===2||e===3)&&o()<.26?F(o,[`elder`,`find`,`find`]):F(o,s.kinds),mode:p(e),seed:Math.floor(o()*1e9),next:[],prize:e===0&&i?`card`:F(o,[`card`,`word`,`flies`,`card`,`cash`,`word`]),big:e>0&&e<5&&o()<.24,hatch:o()<.45?f[ae(ve[e])]:F(o,s.hatches[ae(ve[e])]),small:o()<s.small},h=(e,t,n)=>Object.values(u).some(r=>r.row===e&&r.next.some(e=>{let i=u[e].col;return r.col<t&&i>n||r.col>t&&i<n}));for(let e of te(o,[0,1,2,3]).slice(0,3)){let t=e;for(let e=0;e<5;e++){let n=m(e,t),r=e>=4?1.5:Math.max(0,Math.min(3,t+F(o,[-1,0,1])));r!==1.5&&h(e,t,r)&&(r=t);let i=m(e+1,r);n.next.includes(i.id)||n.next.push(i.id),t=r}}for(let e=0;e<5;e++){let t=Object.values(u).filter(t=>t.row===e&&!(i&&e===0)).sort((e,t)=>e.col-t.col);t.forEach((e,n)=>{let r=t[n-1];r&&(r.prize===e.prize&&(e.prize=F(o,[`card`,`word`,`flies`,`cash`].filter(e=>e!==r.prize))),r.mode===e.mode&&e.mode!==`calm`&&(e.mode=`calm`),r.kind===e.kind&&lt(e)?e.kind=F(o,[...s.kinds,e.kind].filter(e=>e!==r.kind).concat(s.kinds.every(e=>e===r.kind)?[e.kind]:[])):r.kind===e.kind&&(e.kind=F(o,s.kinds)))})}let _=e=>{if(!e.some(e=>lt(e)&&e.mode!==`rise`)){let t=e.find(lt)??e[0];lt(t)||(t.kind=F(o,s.kinds)),t.mode=`calm`}};for(let e of Object.values(u))e.next.length&&_(e.next.map(e=>u[e]));for(let e of Object.values(u))(e.mode!==`calm`||!lt(e)||i&&e.row<2)&&(e.big=!1);let v=s.olds.filter(e=>!a.includes(e.id)),y=c&&v.includes(c)?c:F(o,v.length?v:s.olds),b=y.quirk===`dusk`?F(o,s.hatches[3]):F(o,[...s.hatches[2],...s.hatches[3]]),x={v:6,seed:e,water:t,...n&&n!==`summer`?{time:n}:{},sky:l,nodes:u,at:null,path:[],minutes:ve[0],box:{},tied:`adams`,size:14,rod:r.rod,kit:r.card?[r.card]:[],fancy:[],pockets:5,cash:6,earned:0,streak:0,stop:null,caught:[],old:{...y,long:Math.round(P(o,y.inches[0],y.inches[1])*2)/2},menu:b,words:[],lost:0,gains:[],omen:{},kept:[],first:i,free:!1,hat:!0,over:null};if(Object.values(u).find(e=>e.kind===`boss`).hatch=b,i)for(let e of Object.values(u))e.row<2&&(e.hatch=`dun`,e.small=!1);for(let e of r.flies)Te(x,e,4);return Ee(x,i&&W(x,`adams`)?`adams`:it(x)),x}var lt=e=>e.kind!==`elder`&&e.kind!==`find`,ut=e=>e.at===null?Object.values(e.nodes).filter(e=>e.row===0):e.nodes[e.at].next.map(t=>e.nodes[t]),dt=e=>Object.values(e.nodes).find(e=>e.kind===`boss`),ft=(e,t)=>{e.minutes=Math.min(1226,e.minutes+t)},pt=e=>e.row/5,mt=e=>{let t=Math.floor(e/60),n=Math.floor(e%60);return`${(t+11)%12+1}:${String(n).padStart(2,`0`)} ${t<12?`am`:`pm`}`},ht=(e,t)=>Math.max(5,U[t.mode]+M(e).casts+(e.omen.casts??0)+(t.mode===`boss`&&Ce(e,`lamp`)?4:0)+(e.first?3:0)),gt={common:1,good:.55,rare:.22};function _t(e,t,n,r,i=[],a=1){let o=[],s=D.filter(t=>E[t].rank<=r&&!e.kit.includes(t)&&!i.includes(t)&&(t!==`char`||Se(e).species.some(e=>e[0]===`brown`||e[0]===`brook`))&&(t!==`dawn`||(nt(e)?.row??0)<2)&&(t!==`lamp`||(nt(e)?.row??0)<5));for(;o.length<n&&s.length;){let e=s.map(e=>gt[E[e].rare]*(E[e].rare===`common`?1:a)*(O(e)?.8:1)),n=t()*e.reduce((e,t)=>e+t,0),r=0;for(;(n-=e[r])>0&&r<s.length-1;)r++;o.push(...s.splice(r,1))}return o}function vt(e,t,n=3){let r=N(t+11),i=ut(e).filter(lt),a=i.length?F(r,i).hatch:e.menu,o=i.some(e=>e.kind===`boss`)&&rt(e)?`bugger`:tt(f.filter(e=>e!==`bugger`),e=>m[a].match[e]??0);return te(r,[o,...te(r,f.filter(t=>t!==o&&W(e,t)<2&&(t!==`trico`||Se(e).hatches.flat().includes(`trico`))&&(t!==`worm`||e.sky===`runoff`)))].slice(0,n))}var yt=e=>H.find(t=>!e.words.includes(t))??null;function bt(e){let t=yt(e);return t&&e.words.push(t),t}var xt=(e,t)=>t.prize===`word`&&!yt(e)?`cash`:t.prize,St={once:`He forgives one mistake, not two. A second refusal and he is done for the day.`,cover:`Hooked, the first thing he does is run for the wood. Lean him away at once.`,dusk:`He does not feed before half past six. Anything you show him earlier, he ignores.`,wary:`He feels you coming from twice as far as the others. Stay well behind and go slowly.`},Ct=(e,t)=>t.she?e.replace(/\bHe\b/g,`She`).replace(/\bhe\b/g,`she`).replace(/\bhim\b/g,`her`).replace(/\bhis\b/g,`her`):e,wt=e=>e.replace(/^The /,`the `),Tt=(e,t)=>t===`menu`?rt(e)?Ct(`${e.old.name} eats other fish. Insects mean nothing to him. Tie on something that swims, and let the line pull it.`,e.old):`What ${wt(e.old.name)} eats: ${m[e.menu].insect.toLowerCase()}. ${m[e.menu].clue}${Se(e).bold===e.old.species?` In fall a big brown also goes for anything that swims past, once the light is low.`:``}`:Ct(t===`habit`?St[e.old.quirk]:`You know which lie is his. It will be marked when you get there, even with the guide off.`,e.old),Et=1110,en=1e3,tn=1001,nn=1002,rn=1003,an=1004,on=1005,sn=1006,cn=1007,ln=1008,un=1009,dn=1010,fn=1011,pn=1012,mn=1013,hn=1014,gn=1015,_n=1016,vn=1017,yn=1018,bn=1020,xn=35902,Sn=35899,Cn=1021,wn=1022,Tn=1023,En=1026,er=1027,tr=1028,nr=1029,rr=1030,ir=1031,ar=1033,or=33776,sr=33777,cr=33778,lr=33779,ur=35840,dr=35841,fr=35842,pr=35843,mr=36196,hr=37492,gr=37496,_r=37488,vr=37489,yr=37490,br=37491,xr=37808,Sr=37809,Cr=37810,wr=37811,Tr=37812,Er=37813,ei=37814,ti=37815,ni=37816,ri=37817,ii=37818,ai=37819,oi=37820,si=37821,ci=36492,li=36494,ui=36495,di=36283,fi=36284,pi=36285,mi=36286,hi=2300,gi=2301,_i=2302,vi=2303,yi=2400,bi=2401,xi=2402,Si=3200,Ci=`srgb`,wi=`srgb-linear`,Ti=`linear`,Ei=`srgb`,ea=7680,ta=7681,na=35044,ra=35048,ia=`300 es`,aa=2e3;function oa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sa={};function ca(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function la(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=la(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=la(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ua(...e){let t=e.join(` `);t in sa||(sa[t]=!0,G(...e))}var da={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ma=Math.PI/180,ha=180/Math.PI;function ga(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pa[e&255]+pa[e>>8&255]+pa[e>>16&255]+pa[e>>24&255]+`-`+pa[t&255]+pa[t>>8&255]+`-`+pa[t>>16&15|64]+pa[t>>24&255]+`-`+pa[n&63|128]+pa[n>>8&255]+`-`+pa[n>>16&255]+pa[n>>24&255]+pa[r&255]+pa[r>>8&255]+pa[r>>16&255]+pa[r>>24&255]).toLowerCase()}function _a(e,t,n){return Math.max(t,Math.min(n,e))}function va(e,t,n){return(1-n)*e+n*t}function ya(e){return 2**Math.floor(Math.log2(e))}function ba(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var xa=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_a(this.x,e.x,t.x),this.y=_a(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_a(this.x,e,t),this.y=_a(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_a(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_a(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_a(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_a(this.x,e.x,t.x),this.y=_a(this.y,e.y,t.y),this.z=_a(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_a(this.x,e,t),this.y=_a(this.y,e,t),this.z=_a(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_a(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_a(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new q,wa=new Sa,Ta=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ua(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return ua(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return ua(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Ta,eo=new Ta().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),to=new Ta().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),no=function(){let e={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ro(e.r),e.g=ro(e.g),e.b=ro(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=io(e.r),e.g=io(e.g),e.b=io(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ti:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wi]:{primaries:t,whitePoint:r,transfer:Ti,toXYZ:eo,fromXYZ:to,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:r,transfer:Ei,toXYZ:eo,fromXYZ:to,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),e}();function ro(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function io(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ao,oo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ao===void 0&&(ao=oa(`canvas`)),ao.width=e.width,ao.height=e.height;let t=ao.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ao}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ro(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ro(t[e]/255)*255):t[e]=ro(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},so=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lo(r[t].image)):e.push(lo(r[t]))}else e=lo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var uo=0,fo=new q,po=class e extends fa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tn,i=tn,a=sn,o=ln,s=Tn,c=un,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=ga(),this.name=``,this.source=new co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new xa(0,0),this.repeat=new xa(1,1),this.center=new xa(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ta,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x-=Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y-=Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};po.DEFAULT_IMAGE=null,po.DEFAULT_MAPPING=300,po.DEFAULT_ANISOTROPY=1;var mo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_a(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_a(this.x,e.x,t.x),this.y=_a(this.y,e.y,t.y),this.z=_a(this.z,e.z,t.z),this.w=_a(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_a(this.x,e,t),this.y=_a(this.y,e,t),this.z=_a(this.z,e,t),this.w=_a(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_a(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends fa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mo(0,0,e,t),this.scissorTest=!1,this.viewport=new mo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new po({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new co(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends po{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vo=class extends po{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/bo.setFromMatrixColumn(e,0).length(),i=1/bo.setFromMatrixColumn(e,1).length(),a=1/bo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(So,e,Co)}lookAt(e,t,n){let r=this.elements;return Eo.subVectors(e,t),Eo.lengthSq()===0&&(Eo.z=1),Eo.normalize(),wo.crossVectors(n,Eo),wo.lengthSq()===0&&(Math.abs(n.z)===1?Eo.x+=1e-4:Eo.z+=1e-4,Eo.normalize(),wo.crossVectors(n,Eo)),wo.normalize(),To.crossVectors(Eo,wo),r[0]=wo.x,r[4]=To.x,r[8]=Eo.x,r[1]=wo.y,r[5]=To.y,r[9]=Eo.y,r[2]=wo.z,r[6]=To.z,r[10]=Eo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=bo.set(r[0],r[1],r[2]).length(),o=bo.set(r[4],r[5],r[6]).length(),s=bo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xo.copy(this);let c=1/a,l=1/o,u=1/s;return xo.elements[0]*=c,xo.elements[1]*=c,xo.elements[2]*=c,xo.elements[4]*=l,xo.elements[5]*=l,xo.elements[6]*=l,xo.elements[8]*=u,xo.elements[9]*=u,xo.elements[10]*=u,t.setFromRotationMatrix(xo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=aa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=aa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bo=new q,xo=new yo,So=new q(0,0,0),Co=new q(1,1,1),wo=new q,To=new q,Eo=new q,es=new yo,ts=new Sa,ns=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_a(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_a(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_a(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_a(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_a(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_a(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return es.makeRotationFromQuaternion(e),this.setFromRotationMatrix(es,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ts.setFromEuler(this),this.setFromQuaternion(ts,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER=`XYZ`;var rs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},is=0,as=new q,os=new Sa,ss=new yo,cs=new q,ls=new q,us=new q,ds=new Sa,fs=new q(1,0,0),ps=new q(0,1,0),ms=new q(0,0,1),hs={type:`added`},gs={type:`removed`},_s={type:`childadded`,child:null},vs={type:`childremoved`,child:null},ys=!0,bs=!0,xs=class e extends fa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=ga(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new ns,r=new Sa,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yo},normalMatrix:{value:new Ta}}),this.matrix=new yo,this.matrixWorld=new yo,this.matrixAutoUpdate=ys,this.matrixWorldAutoUpdate=bs,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(fs,e)}rotateY(e){return this.rotateOnAxis(ps,e)}rotateZ(e){return this.rotateOnAxis(ms,e)}translateOnAxis(e,t){return as.copy(e).applyQuaternion(this.quaternion),this.position.add(as.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fs,e)}translateY(e){return this.translateOnAxis(ps,e)}translateZ(e){return this.translateOnAxis(ms,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cs.copy(e):cs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ls,cs,this.up):ss.lookAt(cs,ls,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),os.setFromRotationMatrix(ss),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?K(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hs),_s.child=e,this.dispatchEvent(_s),_s.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gs),vs.child=e,this.dispatchEvent(vs),vs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hs),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,us),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,ds,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ua(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ys}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ua(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ys=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ua(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ua(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bs=e}};xs.DEFAULT_UP=new q(0,1,0);var Ss=class extends xs{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Cs={type:`move`},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ss;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ts={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Es={h:0,s:0,l:0},ec={h:0,s:0,l:0};function tc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,no.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=no.workingColorSpace){return this.r=e,this.g=t,this.b=n,no.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=no.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=_a(t,0,1),n=_a(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tc(i,r,e+1/3),this.g=tc(i,r,e),this.b=tc(i,r,e-1/3)}return no.colorSpaceToWorking(this,r),this}setStyle(e,t=Ci){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ci){let n=Ts[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return no.workingToColorSpace(nc.copy(this),e),Math.round(_a(nc.r*255,0,255))*65536+Math.round(_a(nc.g*255,0,255))*256+Math.round(_a(nc.b*255,0,255))}getHexString(e=Ci){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=no.workingColorSpace){no.workingToColorSpace(nc.copy(this),t);let n=nc.r,r=nc.g,i=nc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=no.workingColorSpace){return no.workingToColorSpace(nc.copy(this),t),e.r=nc.r,e.g=nc.g,e.b=nc.b,e}getStyle(e=Ci){no.workingToColorSpace(nc.copy(this),e);let t=nc.r,n=nc.g,r=nc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(ec),Es.s===0&&(Es.h=ec.h),ec.s===0&&(ec.h=Es.h);let n=va(Es.h,ec.h,t),r=va(Es.s,ec.s,t),i=va(Es.l,ec.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nc=new J;J.NAMES=Ts;var rc=class extends xs{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ic=new q,ac=new q,oc=new q,sc=new q,cc=new q,lc=new q,uc=new q,dc=new q,fc=new q,pc=new q,mc=new mo,hc=new mo,gc=new mo,_c=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ic.subVectors(e,t),r.cross(ic);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ic.subVectors(r,t),ac.subVectors(n,t),oc.subVectors(e,t);let a=ic.dot(ic),o=ic.dot(ac),s=ic.dot(oc),c=ac.dot(ac),l=ac.dot(oc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sc)!==null&&sc.x>=0&&sc.y>=0&&sc.x+sc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sc.x),s.addScaledVector(a,sc.y),s.addScaledVector(o,sc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return mc.setScalar(0),hc.setScalar(0),gc.setScalar(0),mc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mc,i.x),a.addScaledVector(hc,i.y),a.addScaledVector(gc,i.z),a}static isFrontFacing(e,t,n,r){return ic.subVectors(n,t),ac.subVectors(e,t),ic.cross(ac).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ic.subVectors(this.c,this.b),ac.subVectors(this.a,this.b),ic.cross(ac).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;cc.subVectors(r,n),lc.subVectors(i,n),dc.subVectors(e,n);let s=cc.dot(dc),c=lc.dot(dc);if(s<=0&&c<=0)return t.copy(n);fc.subVectors(e,r);let l=cc.dot(fc),u=lc.dot(fc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(cc,a);pc.subVectors(e,i);let f=cc.dot(pc),p=lc.dot(pc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(lc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return uc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(uc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(cc,a).addScaledVector(lc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vc=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,bc):bc.fromBufferAttribute(r,t),bc.applyMatrix4(e.matrixWorld),this.expandByPoint(bc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,bc),bc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tl),nl.subVectors(this.max,tl),Sc.subVectors(e.a,tl),Cc.subVectors(e.b,tl),wc.subVectors(e.c,tl),!ol(al,Sc,Cc,wc,nl)))return!1;Tc.subVectors(Cc,Sc),Ec.subVectors(wc,Cc),el.subVectors(Sc,wc);let t=[0,-Tc.z,Tc.y,0,-Ec.z,Ec.y,0,-el.z,el.y,Tc.z,0,-Tc.x,Ec.z,0,-Ec.x,el.z,0,-el.x,-Tc.y,Tc.x,0,-Ec.y,Ec.x,0,-el.y,el.x,0];return ol(t,Sc,Cc,wc,nl)?(rl.crossVectors(Tc,Ec),t=[rl.x,rl.y,rl.z],ol(t,Sc,Cc,wc,nl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yc=[new q,new q,new q,new q,new q,new q,new q,new q],bc=new q,xc=new vc,Sc=new q,Cc=new q,wc=new q,Tc=new q,Ec=new q,el=new q,tl=new q,nl=new q,rl=new q,il=new q,al=[1,0,0,0,1,0,0,0,1];function ol(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){il.fromArray(e,a);let o=i.x*Math.abs(il.x)+i.y*Math.abs(il.y)+i.z*Math.abs(il.z),s=t.dot(il),c=n.dot(il),l=r.dot(il);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var sl=new q,cl=new xa,ll=0,ul=class extends fa{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ll++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e===void 0?void 0:ba(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXYZ(t,sl.x,sl.y,sl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix4(e),this.setXYZ(t,sl.x,sl.y,sl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyNormalMatrix(e),this.setXYZ(t,sl.x,sl.y,sl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.transformDirection(e),this.setXYZ(t,sl.x,sl.y,sl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ba(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ba(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},dl=class extends ul{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fl=class extends ul{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pl=class extends ul{constructor(e,t,n){super(new Float32Array(e),t,n)}},ml=new vc,hl=new q,gl=new q,_l=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ml.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);let t=hl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(gl)),this.expandByPoint(hl.copy(e.center).sub(gl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vl=0,yl=new yo,bl=new xs,xl=new q,Sl=new vc,Cl=new vc,wl=new q,Tl=new q,El=new q,eu=class e extends fa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=ga(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fl:dl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ta().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yl.makeRotationFromQuaternion(e),this.applyMatrix4(yl),this}rotateX(e){return yl.makeRotationX(e),this.applyMatrix4(yl),this}rotateY(e){return yl.makeRotationY(e),this.applyMatrix4(yl),this}rotateZ(e){return yl.makeRotationZ(e),this.applyMatrix4(yl),this}translate(e,t,n){return yl.makeTranslation(e,t,n),this.applyMatrix4(yl),this}scale(e,t,n){return yl.makeScale(e,t,n),this.applyMatrix4(yl),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xl).negate(),this.translate(xl.x,xl.y,xl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new pl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sl.setFromBufferAttribute(n),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,Sl.min),El.addVectors(this.boundingBox.max,Sl.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(Sl.min),this.boundingBox.expandByPoint(Sl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _l);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Sl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cl.setFromBufferAttribute(n),this.morphTargetsRelative?(Tl.addVectors(Sl.min,Cl.min),El.addVectors(Sl.max,Cl.max),Sl.expandByPoint(Tl),Sl.expandByPoint(El)):(Sl.expandByPoint(Cl.min),Sl.expandByPoint(Cl.max))}Sl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wl.fromBufferAttribute(a,t),o&&(xl.fromBufferAttribute(e,t),wl.add(xl)),r=Math.max(r,n.distanceToSquared(wl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ul(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new xa,p=new xa,m=new xa,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ul(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wl.fromBufferAttribute(e,t),wl.normalize(),e.setXYZ(t,wl.x,wl.y,wl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ul(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},tu=new q,nu=new q,ru=new Ta,iu=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tu.subVectors(n,t).cross(nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(tu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ru.getNormalMatrix(e),r=this.coplanarPoint(tu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},au=0,ou=class extends fa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=ga(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new iu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new xa().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xa().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},su=new q,cu=new q,lu=new q,uu=new q,du=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,su)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=su.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(su.copy(this.origin).addScaledVector(this.direction,t),su.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cu.copy(e).add(t).multiplyScalar(.5),lu.copy(t).sub(e).normalize(),uu.copy(this.origin).sub(cu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lu),o=uu.dot(this.direction),s=-uu.dot(lu),c=uu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cu).addScaledVector(lu,d),f}intersectSphere(e,t){if(e.radius<0)return null;su.subVectors(e.center,this.origin);let n=su.dot(this.direction),r=su.dot(su)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,su)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,L=O-N*A,R=k-P*A,z=j-N*M,B=ee-P*M,V=z*R-B*L,ne=te*B-I*z,re=L*I-R*te;if(r){if(V<0||ne<0||re<0)return null}else if((V<0||ne<0||re<0)&&(V>0||ne>0||re>0))return null;let ie=V+ne+re;if(ie===0)return null;let ae=F*(V*D+ne*A+re*M);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fu=class extends ou{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pu=new yo,mu=new du,hu=new _l,gu=new q,_u=new q,vu=new q,yu=new q,bu=new q,xu=new q,Su=new q,Cu=new xa,wu=new xa,Tu=new xa,Eu=new mo,ed=new mo,td=new q,nd=new q,rd=class extends xs{constructor(e=new eu,t=new fu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ed.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Eu.fromBufferAttribute(a[e],t),o?ed.addScaledVector(Eu,r):ed.addScaledVector(Eu.sub(n),r))}n.add(ed)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(i),mu.copy(e.ray).recast(e.near),hu.containsPoint(mu.origin)===!1&&(mu.intersectSphere(hu,gu)===null||mu.origin.distanceToSquared(gu)>(e.far-e.near)**2)||(pu.copy(i).invert(),mu.copy(e.ray).applyMatrix4(pu),(n.boundingBox===null||mu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=id(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=id(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=id(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=id(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function id(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_u),e.getVertexAttribute(`position`,c,vu),e.getVertexAttribute(`position`,l,yu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nd.copy(s),nd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nd);return c<n.near||c>n.far?null:{distance:c,point:nd.clone(),object:e}}(e,t,n,r,_u,vu,yu,td);if(u){let t=new q;_c.getBarycoord(td,_u,vu,yu,t),i&&(e.getVertexAttribute(`uv`,s,Cu),e.getVertexAttribute(`uv`,c,wu),e.getVertexAttribute(`uv`,l,Tu),u.uv=new xa().addScaledVector(Cu,t.x).addScaledVector(wu,t.y).addScaledVector(Tu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cu),e.getVertexAttribute(`uv1`,c,wu),e.getVertexAttribute(`uv1`,l,Tu),u.uv1=new xa().addScaledVector(Cu,t.x).addScaledVector(wu,t.y).addScaledVector(Tu,t.z)),o&&(e.getVertexAttribute(`normal`,s,bu),e.getVertexAttribute(`normal`,c,xu),e.getVertexAttribute(`normal`,l,Su),u.normal=new q().addScaledVector(bu,t.x).addScaledVector(xu,t.y).addScaledVector(Su,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};_c.getNormal(_u,vu,yu,n.normal),u.face=n,u.barycoord=t}return u}var ad=class extends po{constructor(e=null,t=1,n=1,r,i,a,o,s,c=rn,l=rn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},od=class extends ul{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sd=new yo,cd=new yo,ld=[],ud=new vc,dd=new yo,fd=new rd,pd=new _l,md=class extends rd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),ud.copy(e.boundingBox).applyMatrix4(sd),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _l),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),pd.copy(e.boundingSphere).applyMatrix4(sd),this.boundingSphere.union(pd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fd.geometry=this.geometry,fd.material=this.material,fd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(n),e.ray.intersectsSphere(pd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sd),cd.multiplyMatrices(n,sd),fd.matrixWorld=cd,fd.raycast(e,ld);for(let e=0,n=ld.length;e<n;e++){let n=ld[e];n.instanceId=i,n.object=this,t.push(n)}ld.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ad(new Float32Array(r*this.count),r,this.count,tr,gn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hd=new _l,gd=new xa(.5,.5),_d=new q,vd=class{constructor(e=new iu,t=new iu,n=new iu,r=new iu,i=new iu,a=new iu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=aa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hd)}intersectsSprite(e){return hd.center.set(0,0,0),hd.radius=.7071067811865476+gd.distanceTo(e.center),hd.applyMatrix4(e.matrixWorld),this.intersectsSphere(hd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_d.x=r.normal.x>0?e.max.x:e.min.x,_d.y=r.normal.y>0?e.max.y:e.min.y,_d.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_d)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new yo,bd=class e{constructor(){this.coordinateSystem=aa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vd),n[e].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xd=class extends po{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sd=class extends po{constructor(e,t,n=hn,r,i,a,o=rn,s=rn,c,l=En,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cd=class extends Sd{constructor(e,t=hn,n=301,r,i,a=rn,o=rn,s,c=En){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wd=class extends po{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Td=class e extends eu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new pl(c,3)),this.setAttribute(`normal`,new pl(l,3)),this.setAttribute(`uv`,new pl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ed=class e extends eu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new pl(p,3)),this.setAttribute(`normal`,new pl(m,3)),this.setAttribute(`uv`,new pl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ef(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nf(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tf(e){let t={};for(let n=0;n<e.length;n++){let r=ef(e[n]);for(let e in r)t[e]=r[e]}return t}function nf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:no.workingColorSpace}var af={clone:ef,merge:tf},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cf=class extends ou{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ef(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new xa().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ta().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lf=class extends cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},uf=class extends ou{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Si,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends ou{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ff(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hf=class extends mf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yi,endingEnd:yi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bi:i=e,o=2*t-n;break;case xi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bi:a=e,s=2*n-t;break;case xi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_f=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vf=class extends mf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xf(n,t,g,y,r);i[p]=yf(x,o,_,b,m)}return i}};function yf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ff(t,this.TimeBufferType),this.values=ff(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ff(e.times,Array),values:ff(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pf(e.settings)&&(n.settings={inTangents:ff(e.settings.inTangents,Array),outTangents:ff(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hi:t=this.InterpolantFactoryMethodDiscrete;break;case gi:t=this.InterpolantFactoryMethodLinear;break;case _i:t=this.InterpolantFactoryMethodSmooth;break;case vi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hi;case this.InterpolantFactoryMethodLinear:return gi;case this.InterpolantFactoryMethodSmooth:return _i;case this.InterpolantFactoryMethodBezier:return vi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pf(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_i,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sf.prototype.ValueTypeName=``,Sf.prototype.TimeBufferType=Float32Array,Sf.prototype.ValueBufferType=Float32Array,Sf.prototype.DefaultInterpolation=gi;var Tf=class extends Sf{constructor(e,t,n){super(e,t,n)}};Tf.prototype.ValueTypeName=`bool`,Tf.prototype.ValueBufferType=Array,Tf.prototype.DefaultInterpolation=hi,Tf.prototype.InterpolantFactoryMethodLinear=void 0,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`color`;var ep=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`number`;var tp=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sa.slerpFlat(i,0,a,c-o,a,c,s);return i}},np=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};np.prototype.ValueTypeName=`quaternion`,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Sf{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`string`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=hi,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`vector`;var ap=new q,op=new Sa,sp=new q,cp=class extends xs{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yo,this.projectionMatrix=new yo,this.projectionMatrixInverse=new yo,this.coordinateSystem=aa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lp=new q,up=new xa,dp=new xa,fp=class extends cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lp.x,lp.y).multiplyScalar(-e/lp.z),lp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lp.x,lp.y).multiplyScalar(-e/lp.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mp=class extends eu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hp=-90,gp=1,_p=class extends xs{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fp(hp,gp,e,t);r.layers=this.layers,this.add(r);let i=new fp(hp,gp,e,t);i.layers=this.layers,this.add(i);let a=new fp(hp,gp,e,t);a.layers=this.layers,this.add(a);let o=new fp(hp,gp,e,t);o.layers=this.layers,this.add(o);let s=new fp(hp,gp,e,t);s.layers=this.layers,this.add(s);let c=new fp(hp,gp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vp=class extends fp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yp=RegExp(`[\\[\\]\\.:\\/]`,`g`),bp=`[^\\[\\]\\.:\\/]`,xp=`((?:WC+[\\/:])*)`.replace(`WC`,bp),Sp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bp),Cp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bp),wp=RegExp(`^`+xp+`([^\\[\\]:\\/]+)?`+Sp+Cp+`$`),Tp=[`material`,`materials`,`bones`,`map`],Ep=[`__proto__`,`constructor`,`prototype`],em=class{constructor(e,t,n){let r=n||tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yp,``)}static parseTrackName(e){let t=wp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ep.includes(r)||Ep.includes(n.objectIndex)||Ep.includes(i)||Ep.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tm.Composite=em,tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tm.prototype.GetterByBindingType=[tm.prototype._getValue_direct,tm.prototype._getValue_array,tm.prototype._getValue_arrayElement,tm.prototype._getValue_toArray],tm.prototype.SetterByBindingTypeAndVersioning=[[tm.prototype._setValue_direct,tm.prototype._setValue_direct_setNeedsUpdate,tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_array,tm.prototype._setValue_array_setNeedsUpdate,tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_arrayElement,tm.prototype._setValue_arrayElement_setNeedsUpdate,tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_fromArray,tm.prototype._setValue_fromArray_setNeedsUpdate,tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var nm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),rm=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=_a(e,-65504,65504),nm.floatView[0]=e;let t=nm.uint32View[0],n=t>>23&511;return nm.baseTable[n]+((t&8388607)>>nm.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return nm.uint32View[0]=nm.mantissaTable[nm.offsetTable[t]+(e&1023)]+nm.exponentTable[t],nm.floatView[0]}(e)}};function im(e,t,n,r){let i=function(e){switch(e){case un:case dn:return{byteLength:1,components:1};case pn:case fn:case _n:return{byteLength:2,components:1};case vn:case yn:return{byteLength:2,components:4};case hn:case mn:case gn:return{byteLength:4,components:1};case xn:case Sn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Cn:return e*t;case tr:case nr:return e*t/i.components*i.byteLength;case rr:case ir:return e*t*2/i.components*i.byteLength;case wn:return e*t*3/i.components*i.byteLength;case Tn:case ar:return e*t*4/i.components*i.byteLength;case or:case sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dr:case pr:return Math.max(e,16)*Math.max(t,8)/4;case ur:case fr:return Math.max(e,8)*Math.max(t,8)/2;case mr:case hr:case _r:case vr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gr:case yr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Er:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ti:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ni:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ii:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ai:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case oi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case si:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ci:case li:case ui:return Math.ceil(e/4)*Math.ceil(t/4)*16;case di:case fi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pi:case mi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function am(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function om(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},cm=class extends go{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Td(5,5,5),i=new cf({name:`CubemapFromEquirect`,uniforms:ef(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=sn),new _p(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _p(1,10,null),this._boxMesh=new rd(new Td(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function um(e,t,n){return new cm(e,{minFilter:ln,generateMipmaps:t,type:_n,colorSpace:wi,depthBuffer:n})}function dm(e,t,n){return new cf({name:e,uniforms:t,vertexShader:sm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fm(e){return dm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pm(e){return dm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mm=256,hm=256,gm=512,_m=class{constructor(e){this._cubeMapGenerator=new lm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ya(6/i),16),mm),o=Math.min(2*a,hm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=um(a,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ya(n),hm),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=um(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ta},alphaMap:{value:null},alphaMapTransform:{value:new Ta},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ta}},envmap:{envMap:{value:null},envMapRotation:{value:new Ta},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ta}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ta}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ta},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ta},normalScale:{value:new xa(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ta},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ta}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ta}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ta}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ta},alphaTest:{value:0},uvTransform:{value:new Ta}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new xa(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ta},alphaMap:{value:null},alphaMapTransform:{value:new Ta},alphaTest:{value:0}}},vm={basic:{uniforms:tf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:sm.meshbasic_vert,fragmentShader:sm.meshbasic_frag},lambert:{uniforms:tf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:sm.meshlambert_vert,fragmentShader:sm.meshlambert_frag},phong:{uniforms:tf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sm.meshphong_vert,fragmentShader:sm.meshphong_frag},standard:{uniforms:tf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag},toon:{uniforms:tf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:sm.meshtoon_vert,fragmentShader:sm.meshtoon_frag},matcap:{uniforms:tf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:sm.meshmatcap_vert,fragmentShader:sm.meshmatcap_frag},points:{uniforms:tf([Y.points,Y.fog]),vertexShader:sm.points_vert,fragmentShader:sm.points_frag},dashed:{uniforms:tf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sm.linedashed_vert,fragmentShader:sm.linedashed_frag},depth:{uniforms:tf([Y.common,Y.displacementmap]),vertexShader:sm.depth_vert,fragmentShader:sm.depth_frag},normal:{uniforms:tf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:sm.meshnormal_vert,fragmentShader:sm.meshnormal_frag},sprite:{uniforms:tf([Y.sprite,Y.fog]),vertexShader:sm.sprite_vert,fragmentShader:sm.sprite_frag},background:{uniforms:{uvTransform:{value:new Ta},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sm.background_vert,fragmentShader:sm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ta}},vertexShader:sm.backgroundCube_vert,fragmentShader:sm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sm.cube_vert,fragmentShader:sm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sm.equirect_vert,fragmentShader:sm.equirect_frag},distance:{uniforms:tf([Y.common,Y.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sm.distance_vert,fragmentShader:sm.distance_frag},shadow:{uniforms:tf([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:sm.shadow_vert,fragmentShader:sm.shadow_frag}};vm.physical={uniforms:tf([vm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ta},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ta},clearcoatNormalScale:{value:new xa(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ta},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ta},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ta},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ta},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ta},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ta},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ta},transmissionSamplerSize:{value:new xa},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ta},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ta},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ta},anisotropyVector:{value:new xa},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ta}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag};var ym={r:0,b:0,g:0},bm=new yo,xm=new Ta;xm.set(-1,0,0,0,1,0,0,0,1);function Sm(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _m(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ym,rf(e)),n.buffers.color.setClear(ym.r,ym.g,ym.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rd(new Td(1,1,1),new cf({name:`BackgroundCubeMaterial`,uniforms:ef(vm.backgroundCube.uniforms),vertexShader:vm.backgroundCube.vertexShader,fragmentShader:vm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xm),l.material.toneMapped=no.getTransfer(i.colorSpace)!==Ei,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rd(new Ed(2,2),new cf({name:`BackgroundMaterial`,uniforms:ef(vm.background.uniforms),vertexShader:vm.background.vertexShader,fragmentShader:vm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=no.getTransfer(i.colorSpace)!==Ei,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new iu,s=new Ta,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eh=256,th=3,nh=20,rh=256,ih=16,ah=3,oh=new q,sh=new J,ch=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sh));let h=new _p(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eh,ya(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=um(e,!1,!1),n=Math.log2(e)-th;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=um(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=dm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ih);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ah)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ua(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fl:dl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ph(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function mh(e,t,n){let r=new WeakMap,i=new mo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _o(h,p,m,u);g.type=gn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new xa(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _h(e,t,n,r,i,a){let o=new go(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new eu;u.setAttribute(`position`,new pl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new pl([0,2,0,0,2,0],2));let d=new lf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rd(u,d),p=new pp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new go(t,n,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new go(t,n,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sd(t,n),a===!0&&(l.format=er,l.type=bn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},no.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vh=new po,yh=new Sd(1,1),bh=new Cd(1),xh=new _o,Sh=new vo,Ch=new xd,wh=[],Th=[],Eh=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function ng(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wh[i];if(a===void 0&&(a=new Float32Array(i),wh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ig(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ag(e,t){let n=Th[t];n===void 0&&(n=new Int32Array(t),Th[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function og(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2fv(this.addr,t),ig(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rg(n,t))return;e.uniform3fv(this.addr,t),ig(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4fv(this.addr,t),ig(n,t)}}function ug(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;tg.set(r),e.uniformMatrix2fv(this.addr,!1,tg),ig(n,r)}}function dg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;eg.set(r),e.uniformMatrix3fv(this.addr,!1,eg),ig(n,r)}}function fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;Eh.set(r),e.uniformMatrix4fv(this.addr,!1,Eh),ig(n,r)}}function pg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2iv(this.addr,t),ig(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3iv(this.addr,t),ig(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4iv(this.addr,t),ig(n,t)}}function _g(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2uiv(this.addr,t),ig(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3uiv(this.addr,t),ig(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4uiv(this.addr,t),ig(n,t)}}function xg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh,n.setTexture2D(t||a,i)}function Cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sh,i)}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch,n.setTextureCube(t||a,i)}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xh,i)}function Eg(e,t){e.uniform1fv(this.addr,t)}function e_(e,t){let n=ng(t,this.size,2);e.uniform2fv(this.addr,n)}function t_(e,t){let n=ng(t,this.size,3);e.uniform3fv(this.addr,n)}function n_(e,t){let n=ng(t,this.size,4);e.uniform4fv(this.addr,n)}function r_(e,t){let n=ng(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i_(e,t){let n=ng(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a_(e,t){let n=ng(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o_(e,t){e.uniform1iv(this.addr,t)}function s_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function l_(e,t){e.uniform4iv(this.addr,t)}function u_(e,t){e.uniform1uiv(this.addr,t)}function d_(e,t){e.uniform2uiv(this.addr,t)}function f_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sh,a[e])}function g_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function __(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xh,a[e])}var v_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return og;case 35664:return sg;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return hg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}(t.type)}},y_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}(t.type)}},b_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x_=/(\w+)(\])?(\[|\.)?/g;function S_(e,t){e.seq.push(t),e.map[t.id]=t}function C_(e,t,n){let r=e.name,i=r.length;for(x_.lastIndex=0;;){let a=x_.exec(r),o=x_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S_(n,l===void 0?new v_(s,e,t):new y_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b_(s),S_(n,e)),n=e}}}var w_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E_=37297,e1=0,t1=new Ta;function n1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i1=new q;function a1(e){return e!==``}function o1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function l1(e){return e.replace(c1,u1)}function u1(e,t){let n=sm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l1(n)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(e){return e.replace(d1,p1)}function p1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g1={302:`ENVMAP_MODE_REFRACTION`},_1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(g+=`
`)):(h=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a1).join(`
`),g=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r1[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sm.colorspace_pars_fragment,function(e,t){let n=function(e){no._getMatrix(t1,no.workingColorSpace,e);let t=`mat3( ${t1.elements.map(e=>e.toFixed(4))} )`;switch(no.getTransfer(e)){case Ti:return[t,`LinearTransferOETF`];case Ei:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(no.getLuminanceCoefficients(i1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i1.x.toFixed(4)}, ${i1.y.toFixed(4)}, ${i1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a1).join(`
`)),o=l1(o),o=o1(o,n),o=s1(o,n),s=l1(s),s=o1(s,n),s=s1(s,n),o=f1(o),s=f1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T_(i,i.VERTEX_SHADER,v),x=T_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n1(i,b,`vertex`),n=n1(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y1=0,b1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x1(e),t.set(e,n)),n}},x1=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function S1(e,t,n,r,i,a){let o=new rs,s=new b1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,L=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,H=se&&!!i.diffuseRoughnessMap,_e=ue&&!!i.iridescenceMap,ve=ue&&!!i.iridescenceThicknessMap,ye=de&&!!i.sheenColorMap,U=de&&!!i.sheenRoughnessMap,be=!!i.specularMap,W=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=fe&&!!i.transmissionMap,Ce=fe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:no.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?rt.length-1:null,envMapSize:I?rt[0].width:null,aoMap:L,lightMap:R,bumpMap:z,normalMap:B,displacementMap:V,emissiveMap:ne,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:H,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:ye,sheenRoughnessMap:U,specularMap:be,specularColorMap:W,specularIntensityMap:xe,transmission:fe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:W&&p(i.specularColorMap.channel),specularIntensityMapUv:xe&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&no.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&no.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vm[t];n=af.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w1),r.length>1&&r.sort(t||T1),i.length>1&&i.sort(t||T1)}}}function e0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E1,e.set(t,[i])):n>=r.length?(i=new E1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var n0=0;function r0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i0(e){let t=new t0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xa};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xa,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new yo,o=new yo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a0(e){let t=new i0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a0(e),t.set(n,[a])):r>=i.length?(a=new a0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l0=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],u0=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],d0=new yo,f0=new q,p0=new q;function m0(e,t,n){let r=new vd,i=new xa,a=new xa,o=new mo,s=new uf,c=new df,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xa},radius:{value:4}},vertexShader:s0,fragmentShader:c0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new eu;m.setAttribute(`position`,new ul(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new rd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new go(i.x,i.y,{format:rr,type:_n,minFilter:sn,magFilter:sn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Sd(i.x,i.y,gn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=En,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn}else l.isPointLight?(d.map=new cm(i.x),d.map.depthTexture=new Cd(i.x,hn)):(d.map=new go(i.x,i.y),d.map.depthTexture=new Sd(i.x,i.y,hn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=En,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f0.setFromMatrixPosition(l.matrixWorld),e.position.copy(f0),p0.copy(e.position),p0.add(l0[t]),e.up.copy(u0[t]),e.lookAt(p0),e.updateMatrixWorld(),n.makeTranslation(-f0.x,-f0.y,-f0.z),d0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new go(i.x,i.y,{format:rr,type:_n}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h0(e,t){let n=new function(){let t=!1,n=new mo,r=null,i=new mo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=da[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new mo().fromArray(P),I=new mo().fromArray(F);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),z(e.CULL_FACE),re(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xa,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oa(`canvas`)}function v(e,t,n){let r=1,i=ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ti:no.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=no.getPrimaries(no.workingColorSpace),r=o.colorSpace===``?null:no.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(I(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===er,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[en]:e.REPEAT,[tn]:e.CLAMP_TO_EDGE,[nn]:e.MIRRORED_REPEAT},F={[rn]:e.NEAREST,[an]:e.NEAREST_MIPMAP_NEAREST,[on]:e.NEAREST_MIPMAP_LINEAR,[sn]:e.LINEAR,[cn]:e.LINEAR_MIPMAP_NEAREST,[ln]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ua(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=rn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?an:rn),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=no.getPrimaries(no.workingColorSpace),r=o.colorSpace===``?null:no.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===er,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=im(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=im(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ae(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function V(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);oe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ae(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ae(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=ae(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)oe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function re(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ne(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ne(i.__webglFramebuffer[0],t,0):ne(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),V(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),V(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ie=[];function ae(e){return Math.min(i.maxSamples,e.samples)}function oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(no.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&re(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&oe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),V(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&re(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ie.length=0,ie.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ie.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=B,this.useMultisampledRTT=oe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _0(e,t){return{convert:function(n,r=``){let i,a=no.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cf({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rd(new Ed(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x0=class extends fa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new xa,C=null,w=null,T=new fp;T.viewport=new mo;let E=new fp;E.viewport=new mo;let D=[T,E],O=new vp,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ws,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ws,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ws,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?er:En,a=_.stencil?bn:hn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new go(d.textureWidth,d.textureHeight,{format:Tn,type:un,depthTexture:new Sd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new go(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ha*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,F=new am;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fp,o.layers.enable(n),o.viewport=new mo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new wd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},S0=new yo,C0=new Ta;C0.set(-1,0,0,0,1,0,0,0,1);function w0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ev=null,tv=class{constructor(e={}){let{canvas:t=function(){let e=oa(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ar,ir,nr]),g=new Set([un,hn,pn,bn,vn,yn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ci;let j=0,ee=0,M=null,N=-1,P=null,F=new mo,te=new mo,I=null,L=new J(0),R=0,z=t.width,B=t.height,V=1,ne=null,re=null,ie=new mo(0,0,z,B),ae=new mo(0,0,z,B),oe=!1,se=new vd,ce=new bd,le=!1,ue=!1,de=new yo,fe=new q,pe=new mo,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return M===null?V:1}let H=n;function _e(e,n){return t.getContext(e,n)}let ve,ye,U,be,W,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),H===null){let t=`webgl2`;if((H=_e(t,e))===null)throw _e(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),K(`WebGLRenderer: `+e.message),e}function ft(){ve=new uh(H),ve.init(),lt=new _0(H,ve),ye=new Tm(H,ve,e,lt),U=new h0(H,ve),ye.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),be=new ph(H),W=new C1,xe=new g0(H,ve,U,W,ye,lt,be),Se=new lh(T),Ce=new om(H),ut=new Cm(H,Ce),we=new dh(H,Ce,be,ut),Te=new hh(H,we,Ce,ut,be),ot=new mh(H,ye,xe),rt=new Em(W),Ee=new S1(T,Se,ve,ye,ut,rt),et=new w0(T,W),tt=new e0,nt=new o0(ve),at=new Sm(T,Se,U,Te,p,s),it=new m0(T,Te,ye),dt=new T0(H,be,ye,U),st=new wm(H,ve,be),ct=new fh(H,ve,be),be.programs=Ee.programs,T.capabilities=ye,T.extensions=ve,T.properties=W,T.renderLists=tt,T.shadowMap=it,T.state=U,T.info=be}m!==1009&&(w=new _h(m,t.width,t.height,o,r,i));let pt=new x0(T,H);function mt(e){e.preventDefault(),ca(`WebGLRenderer: Context Lost.`),E=!0}function ht(){ca(`WebGLRenderer: Context Restored.`),E=!1;let e=be.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),be.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),W.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),le===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rn(e,t,r),e.side=0,e.needsUpdate=!0,rn(e,t,r),e.side=2):rn(e,t,r)}this.xr=pt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(e){e!==void 0&&e!==V&&(V=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){pt.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*V),t.height=Math.floor(n*V),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*V,B*V).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,V=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ie)},this.setViewport=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),U.viewport(F.copy(ie).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(ae)},this.setScissor=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),U.scissor(te.copy(ae).multiplyScalar(ge()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){U.setScissorTest(oe=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),at.dispose(),tt.dispose(),nt.dispose(),xe.dispose(),W.dispose(),Se.dispose(),Te.dispose(),we.dispose(),ut.dispose(),dt.dispose(),Ee.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=me),xe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:no.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),b=x.state.lights;if(le===!0&&(ue===!0||e!==P)){let t=e===P&&r.id===N;rt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):rn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,fe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,xe),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,xe),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,xe),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,xe)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,xe))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,xe),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,xe),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,xe));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ot.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ev===null&&(ev=new ad(E0,16,16,rr,_n),ev.name=`DFG_LUT`,ev.minFilter=sn,ev.magFilter=sn,ev.wrapS=tn,ev.wrapT=tn,ev.generateMipmaps=!1,ev.needsUpdate=!0),ev)),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,V,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}w_.upload(H,an(v),j,xe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w_.upload(H,an(v),j,xe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ce.get(c),(g=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*ge()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ue=this.localClippingEnabled,(le=rt.init(this.clippingPlanes,ue))===!0&&rt.setGlobalState(this.clippingPlanes,t),D!==null&&it.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new am;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ce:se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ce:se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),le===!0&&rt.setGlobalState(T.clippingPlanes,n),r&&U.viewport(F.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new go(1,1,{generateMipmaps:!0,type:e?_n:un,minFilter:ln,samples:Math.max(4,ye.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:no.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(L),(R=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&at.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),le===!0&&rt.setGlobalState(T.clippingPlanes,r),Et(e,n,r),xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(L,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function nn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rn(e,t,n){t.isScene!==!0&&(t=me);let r=W.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return on(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),on(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function an(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function on(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cn(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ye.textureFormatReadable(e.format),t.__typeReadable=ye.textureTypeReadable(e.type)),t}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=xe.getTextureUnits(),C.push(x),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ce.setFromArrayCamera(t):se.setFromProjectionMatrix(de,aa,t.reversedDepth),ue=this.localClippingEnabled,le=rt.init(this.clippingPlanes,ue),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ne,re),(he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&at.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),le===!0&&rt.beginShadows();let i=x.state.shadowsArray;if(it.render(i,e,t),le===!0&&rt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);he&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),he&&at.render(e),wt(b,e,t)}M!==null&&ee===0&&(xe.updateMultisampleRenderTarget(M),xe.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ut.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],xe.setTextureUnits(x.state.textureUnits),le===!0&&rt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),I=e.scissorTest,U.viewport(F),U.scissor(te),U.setScissorTest(I),N=-1;return}if(o.__webglFramebuffer===void 0)xe.setupRenderTarget(e);else if(o.__hasExternalTextures)xe.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xe.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),I=e.scissorTest}else F.copy(ie).multiplyScalar(V).round(),te.copy(ae).multiplyScalar(V).round(),I=oe;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(F),U.scissor(te),U.setScissorTest(I),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=W.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=cn(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xe.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(xe.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xe.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(xe.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,k),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&xe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xe.setTextureCube(e,0):e.isData3DTexture?xe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xe.setTexture2DArray(e,0):xe.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,U.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=no._getDrawingBufferColorSpace(e),t.unpackColorSpace=no._getUnpackColorSpace()}},nv=[{name:`low:rock_moss_set_02:0`,low:!0,set:`rock_moss_set_02`,verts:110,tris:170,size:[2,.8764953518677564,1.630805693713714],p:0,n:880,u:1320,i:2200},{name:`low:rock_moss_set_02:1`,low:!0,set:`rock_moss_set_02`,verts:111,tris:170,size:[2,.748780283071953,1.2418835135663435],p:3220,n:4108,u:4552,i:5440},{name:`low:rock_moss_set_02:2`,low:!0,set:`rock_moss_set_02`,verts:142,tris:170,size:[2,.9319224817527944,1.827677640448692],p:6460,n:7596,u:8164,i:9300},{name:`low:rock_moss_set_02:3`,low:!0,set:`rock_moss_set_02`,verts:126,tris:170,size:[2,1.2015064824916297,1.0885206376131573],p:10320,n:11328,u:11832,i:12840},{name:`low:rock_moss_set_02:4`,low:!0,set:`rock_moss_set_02`,verts:115,tris:170,size:[2,.697667280573428,1.4087061625495374],p:13860,n:14780,u:15240,i:16160},{name:`low:rock_moss_set_02:5`,low:!0,set:`rock_moss_set_02`,verts:123,tris:170,size:[2,1.341582457786746,1.5651161981864454],p:17180,n:18164,u:18656,i:19640},{name:`low:rock_moss_set_02:6`,low:!0,set:`rock_moss_set_02`,verts:135,tris:170,size:[1.9999999999999998,.8798472100799437,1.4354871826358908],p:20660,n:21740,u:22280,i:23360},{name:`rock_moss_set_01:0`,low:!1,set:`rock_moss_set_01`,verts:894,tris:1300,size:[1.3284429563355153,.8743149756648896,2],p:24380,n:31532,u:35108,i:42260},{name:`rock_moss_set_01:1`,low:!1,set:`rock_moss_set_01`,verts:964,tris:1300,size:[1.6272108569222843,.7733451062587606,2],p:50060,n:57772,u:61628,i:69340},{name:`rock_moss_set_01:2`,low:!1,set:`rock_moss_set_01`,verts:827,tris:1300,size:[2,1.0430651797437278,1.9724962675411994],p:77140,n:83756,u:87064,i:93680},{name:`rock_moss_set_01:3`,low:!1,set:`rock_moss_set_01`,verts:827,tris:1300,size:[2,1.6622443221165937,1.8468831648499024],p:101480,n:108096,u:111404,i:118020},{name:`rock_moss_set_01:4`,low:!1,set:`rock_moss_set_01`,verts:740,tris:1300,size:[1.2120883101534923,.8039919194155061,2],p:125820,n:131740,u:134700,i:140620},{name:`rock_moss_set_01:5`,low:!1,set:`rock_moss_set_01`,verts:800,tris:1300,size:[1.5420736140385343,.9152803535643159,2],p:148420,n:154820,u:158020,i:164420},{name:`rock_moss_set_02:0`,low:!1,set:`rock_moss_set_02`,verts:571,tris:1e3,size:[2,.8764953518677564,1.630805693713714],p:172220,n:176788,u:179072,i:183640},{name:`rock_moss_set_02:1`,low:!1,set:`rock_moss_set_02`,verts:569,tris:1e3,size:[2,.748780283071953,1.2418835135663435],p:189640,n:194192,u:196468,i:201020},{name:`rock_moss_set_02:2`,low:!1,set:`rock_moss_set_02`,verts:645,tris:1e3,size:[2,.9319224817527944,1.827677640448692],p:207020,n:212180,u:214760,i:219920},{name:`rock_moss_set_02:3`,low:!1,set:`rock_moss_set_02`,verts:611,tris:1e3,size:[2,1.2015064824916297,1.0885206376131573],p:225920,n:230808,u:233252,i:238140},{name:`rock_moss_set_02:4`,low:!1,set:`rock_moss_set_02`,verts:573,tris:1e3,size:[2,.697667280573428,1.4087061625495374],p:244140,n:248724,u:251016,i:255600},{name:`rock_moss_set_02:5`,low:!1,set:`rock_moss_set_02`,verts:615,tris:998,size:[2,1.341582457786746,1.5651161981864454],p:261600,n:266520,u:268980,i:273900},{name:`rock_moss_set_02:6`,low:!1,set:`rock_moss_set_02`,verts:633,tris:1e3,size:[1.9999999999999998,.8798472100799437,1.4354871826358908],p:279888,n:284952,u:287484,i:292548},{name:`namaqualand_boulder_05:0`,low:!1,set:`namaqualand_boulder_05`,verts:1017,tris:1600,size:[2,.7893102787992539,1.0967192052590038],p:298548,n:306684,u:310752,i:318888},{name:`dead_tree_trunk_02:0`,low:!1,set:`dead_tree_trunk_02`,verts:2132,tris:2592,size:[2,.5208485433407973,.5213695332982201],p:328488,n:345544,u:354072,i:371128},{name:`dry_branches_medium_01:0`,low:!1,set:`dry_branches_medium_01`,verts:566,tris:700,size:[.3360304733667904,.3686914442758434,2],p:386680,n:391208,u:393472,i:398e3},{name:`dry_branches_medium_01:1`,low:!1,set:`dry_branches_medium_01`,verts:573,tris:700,size:[.2911184178430578,.2732535041492373,2],p:402200,n:406784,u:409076,i:413660},{name:`dry_branches_medium_01:2`,low:!1,set:`dry_branches_medium_01`,verts:609,tris:700,size:[.4973452214169023,.5249348417575053,2],p:417860,n:422732,u:425168,i:430040}],rv={fir0:[{x:2,y:2,w:508,h:678,fw:7.886137805829418,fh:10.504581999171217,foot:.1263632834033186},{x:2,y:684,w:508,h:678,fw:7.743270219101912,fh:10.314277909038093,foot:.17222719937536454},{x:2,y:1366,w:508,h:678,fw:7.207157905211161,fh:9.600159553425804,foot:.22652479269182846}],fir1:[{x:514,y:2,w:508,h:678,fw:6.68485350725916,fh:8.904433773341303,foot:.11112158933384218},{x:514,y:684,w:508,h:678,fw:6.463948041936794,fh:8.61018079023612,foot:.15379186828241811},{x:514,y:1366,w:508,h:678,fw:5.906438623259945,fh:7.8675608223892235,foot:.20604361390569867}],fir2:[{x:1026,y:2,w:508,h:678,fw:5.50353302259766,fh:7.330877971507039,foot:.14130216691147993},{x:1026,y:684,w:508,h:678,fw:5.484361342900011,fh:7.30534069503478,foot:.18976024327884025},{x:1026,y:1366,w:508,h:678,fw:5.19338617851516,fh:6.917752683100272,foot:.24532075687871635}],broad0:[{x:1538,y:2,w:508,h:508,fw:6.897991027561721,fh:6.897991027561721,foot:.17460443866782394},{x:1538,y:514,w:508,h:508,fw:7.098973332457775,fh:7.098973332457775,foot:.2270509122011505},{x:1538,y:1026,w:508,h:508,fw:6.966637660947888,fh:6.966637660947888,foot:.28323648548787594}]},iv={shrub0:[{x:2,y:2,w:252,h:252,fw:3.0685588929117946,fh:3.0685588929117946,foot:.16014475858022395},{x:2,y:258,w:252,h:252,fw:3.11450432193877,fh:3.11450432193877,foot:.21115391831569272},{x:2,y:514,w:252,h:252,fw:3.0107534693351568,fh:3.0107534693351568,foot:.26740314545797633}],shrub1:[{x:258,y:2,w:252,h:252,fw:2.5386013008796944,fh:2.5386013008796944,foot:.15005768037998876},{x:258,y:258,w:252,h:252,fw:2.5515293367147147,fh:2.5515293367147147,foot:.1997988810945564},{x:258,y:514,w:252,h:252,fw:2.439794760342784,fh:2.439794760342784,foot:.2557961171451748}],shrub2:[{x:514,y:2,w:252,h:252,fw:2.1210178578599748,fh:2.1210178578599748,foot:.14725120611588596},{x:514,y:258,w:252,h:252,fw:2.1259887078601443,fh:2.1259887078601443,foot:.19659982330792702},{x:514,y:514,w:252,h:252,fw:2.0266125831171937,fh:2.0266125831171937,foot:.2524799909981253}],shrub3:[{x:770,y:2,w:252,h:252,fw:1.744024192632331,fh:1.744024192632331,foot:.13673995029566696},{x:770,y:258,w:252,h:252,fw:1.7301552682413104,fh:1.7301552682413104,foot:.18446064975836432},{x:770,y:514,w:252,h:252,fw:1.629899356495731,fh:1.629899356495731,foot:.2397075149272881}],shrub4:[{x:1026,y:2,w:252,h:252,fw:1.2705218997440717,fh:1.2705218997440717,foot:.14086153858682737},{x:1026,y:258,w:252,h:252,fw:1.265547651930827,fh:1.265547651930827,foot:.18925047207749046},{x:1026,y:514,w:252,h:252,fw:1.1978081026377685,fh:1.1978081026377685,foot:.24478333732543958}],fern0:[{x:1282,y:2,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.21705464052844442},{x:1282,y:258,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.2904758064596041},{x:1282,y:514,w:252,h:252,fw:1.0293373012542726,fh:1.0293373012542726,foot:.35560150502257504}],fern1:[{x:1538,y:2,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.21038893144023685},{x:1538,y:258,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.2815553465315959},{x:1538,y:514,w:252,h:252,fw:.9092988443374634,fh:.9092988443374634,foot:.3446810465700932}],fern2:[{x:1794,y:2,w:252,h:252,fw:.5740182447433472,fh:.5740182447433472,foot:.267160969234921},{x:1794,y:258,w:252,h:252,fw:.6360672980194744,fh:.6360672980194744,foot:.3226536108382977},{x:1794,y:514,w:252,h:252,fw:.68032866595327,fh:.68032866595327,foot:.3692958704253731}],grass0:[{x:2,y:770,w:252,h:252,fw:.6566537880897522,fh:.6566537880897522,foot:.2548652427042293},{x:2,y:1026,w:252,h:252,fw:.6667022819807112,fh:.6667022819807112,foot:.33593558920653843},{x:2,y:1282,w:252,h:252,fw:.7212674191275575,fh:.7212674191275575,foot:.38014148483843624}],grass1:[{x:258,y:770,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.2220145472665285},{x:258,y:1026,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.2971134572658793},{x:258,y:1282,w:252,h:252,fw:.7829991745948792,fh:.7829991745948792,foot:.3637273405105437}],grass2:[{x:514,y:770,w:252,h:252,fw:.7946346640586853,fh:.7946346640586853,foot:.26754707897699964},{x:514,y:1026,w:252,h:252,fw:.7946346640586853,fh:.7946346640586853,foot:.3580478783708423},{x:514,y:1282,w:252,h:252,fw:.8381665725540374,fh:.8381665725540374,foot:.41555824035444355}],grass3:[{x:770,y:770,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.22658931680270541},{x:770,y:1026,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.30323569389326743},{x:770,y:1282,w:252,h:252,fw:.9825679993629456,fh:.9825679993629456,foot:.3712222041459643}],grass4:[{x:1026,y:770,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.23396625061020032},{x:1026,y:1026,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.3131079582766239},{x:1026,y:1282,w:252,h:252,fw:.9581670570373535,fh:.9581670570373535,foot:.3833078649639524}],straw0:[{x:1282,y:770,w:252,h:252,fw:.8368896976029804,fh:.8368896976029804,foot:.2210392442770852},{x:1282,y:1026,w:252,h:252,fw:.8993381261719563,fh:.8993381261719563,foot:.2752678522831633},{x:1282,y:1282,w:252,h:252,fw:.922591197253813,fh:.922591197253813,foot:.32849050226281395}],straw1:[{x:1538,y:770,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.18076332832985056},{x:1538,y:1026,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.2419085509855966},{x:1538,y:1282,w:252,h:252,fw:.9692355036735535,fh:.9692355036735535,foot:.29614529986775867}],straw2:[{x:1794,y:770,w:252,h:252,fw:.9454254388809205,fh:.9454254388809205,foot:.21234959310679669},{x:1794,y:1026,w:252,h:252,fw:.9454254388809205,fh:.9454254388809205,foot:.28417922399121537},{x:1794,y:1282,w:252,h:252,fw:.9712666877293437,fh:.9712666877293437,foot:.3386372575975483}]},av=e=>`./world/${e}`,ov=[`pebbles`,`forest`,`meadow`,`rock_moss_set_01`,`rock_moss_set_02`,`namaqualand_boulder_05`,`dead_tree_trunk_02`,`dry_branches_medium_01`];function sv(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=t.map(e=>e/2.4),o=new Float32Array(r.count*3),s=new Float32Array(r.count*3),c=new q,l=new q;for(let e=0;e<r.count;e++){c.set(r.getX(e),r.getY(e),r.getZ(e));let t=Math.hypot(c.x/a[0],c.y/a[1],c.z/a[2])||1,u=1+(.97/t-1)*(t>.97?n:n*.45);l.set(c.x/a[0]**2,c.y/a[1]**2,c.z/a[2]**2).normalize(),c.multiplyScalar(u).toArray(o,e*3),c.set(i.getX(e),i.getY(e),i.getZ(e)).normalize().lerp(l,n*.6).normalize().toArray(s,e*3)}e.setAttribute(`position`,new ul(o,3)),e.setAttribute(`normal`,new ul(s,3))}var cv=null;function lv(e=()=>{}){return cv??=(async()=>{let t=[...ov.flatMap(e=>[e,`${e}-n`]),`trees-a`,`trees-b`,`plants-a`,`plants-b`,`trout-a`,`trout-m`,`whitefish-a`,`whitefish-m`,`grayling-a`,`grayling-m`,`smallmouth-a`,`smallmouth-m`,`angler-skin`],n={},r=0,i=()=>e(++r/(t.length+1)),[a,o]=await Promise.all([fetch(av(`stones.bin`)).then(e=>e.arrayBuffer()),fetch(av(`angler.bin`)).then(e=>e.arrayBuffer()),...t.map(async e=>{let t=new po(await createImageBitmap(await(await fetch(av(`${e}.webp`))).blob(),{imageOrientation:/^(rock|nama|dead|dry)/.test(e)?`from-image`:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})),r=/^(trees|plants|trout|whitefish|grayling|smallmouth|angler)/.test(e);t.flipY=!1,t.colorSpace=ov.includes(e)||e.endsWith(`-a`)||e===`angler-skin`?Ci:``,t.wrapS=t.wrapT=r?tn:en,t.minFilter=ln,t.anisotropy=r?1:4,t.needsUpdate=!0,n[e]=t,i()})]),s={};i();for(let e of nv){let t=new eu;t.setAttribute(`position`,new ul(new Int16Array(a,e.p,e.verts*4),4,!0)),t.setAttribute(`normal`,new ul(new Int8Array(a,e.n,e.verts*4),4,!0)),t.setAttribute(`uv`,new ul(new Float32Array(a,e.u,e.verts*2),2)),t.setIndex(new ul(new Uint16Array(a,e.i,e.tris*3),1)),/^(rock|nama)/.test(e.set)&&sv(t,e.size,e.low?.4:.62),s[e.name]={geo:t,set:e.set,size:e.size,low:e.low}}return{tex:n,stones:s,trees:rv,plants:iv,angler:o}})()}var uv=(e,t)=>t*48+e;function X(e,t,n){let r=I(t-.5,0,46.999),i=I(n-.5,0,78.999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=uv(a,o);return L(L(e[l],e[l+1],s),L(e[l+48],e[l+48+1],s),c)}var dv={riffle:{depth:1.3,speed:2.5,width:32,bend:3,rocks:[5,8],size:[.8,1.6],sub:.6},pocket:{depth:2.2,speed:2.3,width:34,bend:3,rocks:[9,12],size:[1.4,3.1],sub:.3},bend:{depth:3,speed:1.8,width:30,bend:8,rocks:[2,4],size:[1.2,2.2],sub:.4},log:{depth:2.6,speed:1.9,width:30,bend:5,rocks:[2,4],size:[1.2,2.2],sub:.4},flat:{depth:2,speed:1.1,width:36,bend:5,rocks:[2,3],size:[1,1.8],sub:.7},boss:{depth:3.4,speed:1.8,width:34,bend:7,rocks:[4,5],size:[1.8,3.2],sub:.35}};function fv(e,t,n,r){let i=Array.from({length:t},()=>({f:P(e,n,r),p:e()*6.28,a:P(e,.4,1)})),a=i.reduce((e,t)=>e+t.a,0);return e=>i.reduce((t,n)=>t+n.a*Math.sin(e*n.f+n.p),0)/a}function pv(e){for(let t=0;t<24;t++){let n=mv({...e,seed:e.seed+t*7919});if(n.lies.length>=Math.min(2,e.lies??3))return n}return mv(e)}function mv(e){let t=N(e.seed),n=function(e){let t=dv[e.kind],n=e.water?.shape;if(!n)return t;let r=1-.1*(e.up??0),i=Math.min(1,n.width*1.1);return{...t,depth:t.depth*n.depth,speed:t.speed*n.speed,width:Math.min(43,t.width*n.width*r),bend:t.bend*n.bend,rocks:[Math.round(t.rocks[0]*n.rocks),Math.round(t.rocks[1]*n.rocks)],size:[t.size[0]*i,t.size[1]*i]}}(e),r=e.flow??1,i=N(e.seed+31337),a=3840,o=()=>new Float32Array(a),s=new Float32Array(80),c=new Float32Array(80),l=t()<.5?-1:1,u=fv(t,3,.05,.13),d=fv(t,2,.06,.12),f=fv(t,3,.08,.2),p=e=>24+l*n.bend*(.5-Math.cos(e/80*Math.PI*2)*.5-.5)+u(e)*1.8;for(let e=0;e<80;e++){let t=p(e),i=n.width*(1+d(e)*.12)*L(.96,1.05,r-.5);s[e]=Math.max(1.5,t-i/2),c[e]=Math.min(46.5,t+i/2)}let m=[],h=[],g=Math.round(P(t,n.rocks[0],n.rocks[1]));for(let e=0;m.length<g&&e<300;e++){let e=P(t,9,60),r=s[e|0],i=c[e|0],a=P(t,n.size[0],n.size[1]),o=P(t,r+4,i-4);m.some(t=>Math.hypot(t.x-o,(t.y-e)*.6)<t.r+a+3)||m.push({x:o,y:e,r:a,submerged:t()<n.sub})}let _=null;if((e.kind===`bend`||e.kind===`boss`||e.kind===`flat`&&t()<.6)&&(_={side:l>0?-1:1,y0:24,y1:52}),e.kind===`log`||e.kind===`boss`&&t()<.6){let e=_?-_.side:t()<.5?-1:1,n=P(t,22,42),r=e<0?s[n|0]-1:c[n|0]+1;h.push({x0:r,y0:n,x1:r-e*P(t,9,14),y1:n+P(t,1,5),r:.9})}let v=e.kind===`riffle`?[0,1,2].map(e=>({x:P(t,.22,.78),y:16+e*17+P(t,-3,3),l:P(t,5,8),w:P(t,2,3)})):[],y=o(),b=o(),x=new Uint8Array(a);for(let e=0;e<80;e++)for(let t=0;t<48;t++){let i=t+.5,a=e+.5,o=uv(t,e),u=s[e],d=c[e];if(i<=u||i>=d){x[o]=1;continue}let p=(i-u)/(d-u),g=.5+.24*(_?_.side:-l*.6)*Math.sin(a/80*Math.PI),S=p<g?p/g:(1-p)/(1-g),C=n.depth*r**.6*(.3+.95*S**.65)*(1+f(a)*.22);C*=R(0,1.6,Math.min(i-u,d-i))*.8+.2;for(let e of v){let t=L(u,d,e.x);C+=1.7*Math.exp(-(((i-t)/e.w)**2)-((a-e.y)/e.l)**2)}for(let e of m){let t=(i-e.x)/(e.r*1.1),n=(a-e.y-e.r*1.7)/(e.r*1.6);C+=e.r*.45*Math.exp(-t*t-n*n);let r=Math.hypot(i-e.x,a-e.y);r<e.r&&(e.submerged?C=Math.max(.35,C*.3):(C=0,x[o]=1)),b[o]=Math.max(b[o],Math.exp(-(((r-e.r)/2.2)**2))*.4)}for(let e of h){let t=_v(i,a,e);t<e.r?x[o]=1:a>e.y0-1&&(C+=.9*Math.exp(-((t/2.6)**2)),b[o]=Math.max(b[o],1.3*Math.exp(-((t/3.2)**2))))}if(_&&a>_.y0&&a<_.y1){let e=_.side<0?i-u:d-i,t=R(_.y0,_.y0+9,a)*(1-R(_.y1-9,_.y1,a));C+=n.depth*.75*t*R(-.8,1,e)*Math.exp(-((e/7)**2)),b[o]=Math.max(b[o],t*1.25*Math.exp(-((e/3)**2)))}y[o]=x[o]?0:Math.max(.15,C)}let S=[],C=o();if(e.water?.weed)for(let t=0;S.length<13*e.water.weed&&t<200;t++){let e=P(i,6,74),t=s[e|0],n=c[e|0],r=P(i,t+3,n-3),a={x:r,y:e,rx:P(i,1.6,3.4),ry:P(i,4,8.5)};S.some(t=>Math.abs(t.x-r)<t.rx+a.rx+2.2&&Math.abs(t.y-e)<t.ry+a.ry)||m.some(t=>Math.hypot(t.x-r,t.y-e)<t.r+3)||S.push(a)}for(let e of S)for(let t=Math.max(0,Math.floor(e.y-e.ry-1));t<Math.min(80,e.y+e.ry+1);t++)for(let n=Math.max(0,Math.floor(e.x-e.rx-1));n<Math.min(48,e.x+e.rx+1);n++){let r=uv(n,t),i=Math.hypot((n+.5-e.x)/e.rx,(t+.5-e.y)/e.ry),a=R(1.1,.6,i);x[r]||a<=0||(C[r]=Math.max(C[r],a),y[r]=Math.max(.35,y[r]*(1-.35*a)),b[r]=Math.max(b[r],.75*R(1.7,1,i)))}let w=o(),T=o();for(let e=0;e<a;e++)w[e]=x[e]?1e-6:y[e]**1.55*(1-.72*C[e]),T[e]=1-(e/48|0)/79;let E=(e,t)=>2*e*t/(e+t);for(let e=0;e<420;e++)for(let e=1;e<79;e++)for(let t=0;t<48;t++){let n=uv(t,e);if(x[n])continue;let r=t?E(w[n],w[n-1]):0,i=t<47?E(w[n],w[n+1]):0,a=E(w[n],w[n-48]),o=E(w[n],w[n+48]),s=(r*(t?T[n-1]:0)+i*(t<47?T[n+1]:0)+a*T[n-48]+o*T[n+48])/(r+i+a+o);T[n]+=1.88*(s-T[n])}let D=o(),O=o(),k=o(),A=0,j=0;for(let e=0;e<80;e++)for(let t=0;t<48;t++){let n=uv(t,e);if(x[n])continue;let r=t&&!x[n-1]?T[n-1]:T[n],i=t<47&&!x[n+1]?T[n+1]:T[n],a=e&&!x[n-48]?T[n-48]:T[n],o=e<79&&!x[n+48]?T[n+48]:T[n],s=y[n]**.55;D[n]=-s*(i-r)*.5,O[n]=-s*(o-a)*(e===0||e===79?1:.5),A+=Math.hypot(D[n],O[n]),j++}let ee=n.speed*r**.7/(A/j),M=n.speed*r*2.1;for(let e=0;e<80;e++)for(let t=0;t<48;t++){let n=uv(t,e);if(x[n])continue;let r=t+.5,i=e+.5,a=1;for(let e of m){let t=i-e.y,n=Math.abs(r-e.x),o=e.submerged?.5:1;a=t>-e.r*.3?Math.min(a,1-.95*o*Math.exp(-((n/(e.r*1.02))**4))*Math.exp(-Math.max(0,t)/(e.r*4.2))):Math.min(a,1-.55*o*Math.exp(-((n/e.r)**2))*Math.exp((t+e.r)/(e.r*.7)))}for(let e of h){let t=Math.min(e.x0,e.x1),n=Math.max(e.x0,e.x1),o=R(t-1.5,t+1,r)*(1-R(n-1,n+1.5,r)),s=i-L(e.y0,e.y1,I((r-e.x0)/(e.x1-e.x0)));s>0&&(a=Math.min(a,1-.85*o*Math.exp(-s/9)))}let o=_&&i>_.y0&&i<_.y1&&(r<(s[e]+c[e])/2?-1:1)===_.side?.45:1;a*=1-.6*C[n],a*=.25+.75*R(0,3.2*o,Math.min(r-s[e],c[e]-r));let l=ee*Math.max(.03,a),u=Math.hypot(D[n],O[n])*l;u>M&&(l*=M/u),D[n]*=l,O[n]*=l,k[n]=Math.hypot(D[n],O[n])}gv(D,x),gv(O,x);for(let e=0;e<a;e++)k[e]=Math.hypot(D[e],O[e]);let F=o(),te=o(),z=o(),B=1e-6,V=1e-6;for(let e=1;e<79;e++)for(let t=1;t<47;t++){let n=uv(t,e);if(x[n])continue;let r=x[n-1]?O[n]:O[n-1],i=x[n+1]?O[n]:O[n+1];F[n]=Math.abs(i-r)*R(1.2,3,Math.min(t+.5-s[e],c[e]-t-.5)),B=Math.max(B,F[n]),z[n]=k[n]*y[n],V=Math.max(V,z[n])}gv(F,x);for(let e=0;e<80;e++)for(let t=0;t<48;t++){let r=uv(t,e);if(x[r])continue;F[r]=I(F[r]/(B*.55)),z[r]=I(z[r]/V*.75+F[r]*.55);let i=R(.42,.95,k[r]/Math.sqrt(32*Math.max(.3,y[r]))*1.15);for(let r of m){let a=e+.5-r.y,o=t+.5-r.x;if(r.submerged){let e=r.r+1.2+n.speed*.9;i=Math.max(i,.6*Math.exp(-((o/r.r)**2)-((a-e)/(r.r*.9))**2))}else i=Math.max(i,.8*Math.exp(-(((Math.hypot(o,a)-r.r)/.7)**2))*(a<0?1:.4)*I(n.speed/2))}te[r]=i}let ne={left:new Uint8Array(80),right:new Uint8Array(80)},re=e.water?.wood??0;if(re)for(let e of[ne.left,ne.right]){let t=fv(i,3,.09,.3),n=L(.75,-.75,re);for(let r=0;r<80;r++)t(r)>n&&(e[r]=1)}let ie={wood:ne,weeds:S,weed:C,place:e.water?.place??null,kind:e.kind,seed:e.seed,left:s,right:c,depth:y,u:D,v:O,speed:k,white:te,seam:F,food:z,cover:b,rocks:m,logs:h,undercut:_,lies:[],start:{x:0,y:0}};return ie.start={x:(_?-_.side:l>0?1:-1)<0?s[70]+2.5:c[70]-2.5,y:70},ie.lies=function(e,t,n,r,i,a){let o=[];for(let r=18;r<58;r++)for(let s=2;s<46;s++){let c=uv(s,r);if(t[c]||e.depth[c]<1.05||Math.min(s+.5-e.left[r],e.right[r]-s-.5)<1.2||e.weed[c]>.4)continue;let l=-1,u=s;for(let i=-3;i<=3;i++){let a=uv(I(s+i,0,47),r-2);if(t[a]||e.speed[a]<n*.3)continue;let o=e.food[a]-Math.abs(i)*.07;o>l&&(l=o,u=s+i)}if(l<0)continue;let d=e.speed[c]/n,f=e.cover[c],p=I(e.depth[c]/4),m=l*1.3*(1-i*.45)-d*(.55+i*.8)+f*.8+p*(.35+i*.9)-a*Math.max(0,e.speed[c]-.9)*.9,[h,g]=hv(e,s,r,u,i,a,d);o.push({x:s+.5,y:r+.5,laneX:u+.5,laneY:r-1.5,score:m,why:h,note:g})}let s=[];for(;s.length<r;){let t=null,n=-9;for(let r of o){let i=r.score-.45*s.filter(e=>e.why===r.why).length;if(i<=n||s.some(e=>Math.hypot(e.x-r.x,e.y-r.y)<9))continue;let a=!0;for(let t=0;t<5;t++)(X(e.depth,r.laneX,r.laneY-t)<.3||X(e.weed,r.laneX,r.laneY-t)>.45)&&(a=!1);a&&(t=r,n=i)}if(!t)break;s.push(t)}return s}(ie,x,n.speed*r**.7,e.lies??3,e.water?.chill??0,e.water?.push??0),ie}function hv(e,t,n,r,i,a,o){for(let r of e.logs)if(_v(t,n,r)<4.5)return[`Beside the log`,`Cover overhead, food sweeping past the tip.`];if(e.undercut&&n>e.undercut.y0&&n<e.undercut.y1&&(e.undercut.side<0?t-e.left[n]:e.right[n]-t)<5)return[`Under the cut bank`,`The outside of the bend is deep, shaded and gets the main flow.`];for(let r of e.rocks){let e=n-r.y,i=Math.abs(t-r.x);if(i<r.r+2&&e>-r.r-3&&e<0)return[`In front of the rock`,`Water piles up and slows on the upstream face. A cushion most people walk past.`];if(i<r.r+2.5&&e>=0&&e<r.r*3.2+2)return[`On the seam behind the rock`,`Resting in slow water, eating from the fast lane beside it.`]}if(e.weeds.some(e=>Math.hypot((t+.5-e.x)/(e.rx+2),(n+.5-e.y)/(e.ry+2))<1))return[`Beside the weed bed`,`Weed holds the insects and hides the trout. It eats along the edge, where a lane runs clear.`];let s=Math.min(t+.5-e.left[n],e.right[n]-t-.5);return a>.35&&s<6&&o<.75?[`In the soft edge`,`High water is hard work. Trout move to the side, where it is slow, and eat what washes in.`]:i>.5&&o<.7&&e.depth[n*48+t]>2?[`In the slow, deep water`,`Cold fish spend as little as they can. They lie deep, out of the current, and wait for food to come to them.`]:e.kind===`riffle`?[`In a slot in the riffle`,`A slightly deeper, darker trough. Broken water hides the fish from above.`]:Math.abs(r-t)>=2?[`On a current seam`,`Slow water to rest in, fast water to eat from.`]:[`In the main feeding lane`,`Deep enough to feel safe, with the most food going by.`]}function gv(e,t){let n=e.slice();for(let r=1;r<79;r++)for(let i=1;i<47;i++){let a=uv(i,r);if(t[a])continue;let o=n[a]*4,s=4;for(let e of[a-1,a+1,a-48,a+48])t[e]||(o+=n[e],s++);e[a]=o/s}}function _v(e,t,n){let r=n.x1-n.x0,i=n.y1-n.y0,a=I(((e-n.x0)*r+(t-n.y0)*i)/(r*r+i*i));return Math.hypot(e-n.x0-r*a,t-n.y0-i*a)}var vv=e=>Math.min(19,6+e*.5);function yv(e,t,n,r=1){let i=Math.hypot(n.x-t.x,n.y-t.y)||1,a=(t.x-n.x)/i,o=(t.y-n.y)/i,s=vv(i)*r;for(let n=4;n<=s;n+=.5){let r=t.x+a*n,i=t.y+o*n,s=I(Math.floor(i),0,79);if(r<e.left[s]-1.4?e.wood.left[s]:r>e.right[s]+1.4&&e.wood.right[s])return{x:r,y:i}}return null}var bv=.45,xv=.15,Sv=.42,Cv={x:24,bottom:83,near:43,tilt:75},wv=class e{w=390;h=800;shot={...Cv};cx=24;tanV=.3;pitch=1;H=100;z=100;yaw=0;lens=xv;lean=bv;aloft=!0;sp=0;cp=0;sy=0;cy=1;resize(e,t){this.w=e,this.h=t,this.aloft?this.set(this.shot):this.pose(this.cam)}set(e){this.shot=e,this.pose(this.camOf(e)),this.aloft=!0}camOf(e){let t=Math.atan(xv*this.h/this.w),n=e.tilt*Math.PI/180,r=e.near/(2*xv)/Math.cos(t)*Math.sin(n);return{x:e.x,H:r,z:e.bottom+r/Math.tan(n),pitch:n-t,yaw:0,lens:xv,lean:bv}}get cam(){return{x:this.cx,H:this.H,z:this.z,pitch:this.pitch,yaw:this.yaw,lens:this.lens,lean:this.lean}}pose(e){this.aloft=!1,this.cx=e.x,this.H=e.H,this.z=e.z,this.pitch=e.pitch,this.yaw=e.yaw,this.lens=e.lens,this.lean=e.lean,this.tanV=e.lens*this.h/this.w,this.sp=Math.sin(e.pitch),this.cp=Math.cos(e.pitch),this.sy=Math.sin(e.yaw),this.cy=Math.cos(e.yaw)}mix(e,t,n){this.set({x:L(e.x,t.x,n),bottom:L(e.bottom,t.bottom,n),near:L(e.near,t.near,n),tilt:L(e.tilt,t.tilt,n)})}swoop(e,t,n){let r=Math.exp(L(Math.log(e.H),Math.log(t.H),n)),i=I(Math.abs(t.H-e.H)<.5?n:(r-e.H)/(t.H-e.H));this.pose({x:L(e.x,t.x,i),H:r,z:L(e.z,t.z,i),pitch:L(e.pitch,t.pitch,n*n*(3-2*n)),yaw:L(e.yaw,t.yaw,n*n*(3-2*n)),lens:L(e.lens,t.lens,i),lean:L(e.lean,t.lean,i)})}get key(){return[this.cx,this.H,this.z,this.pitch*60,this.yaw*60,this.lens*60,this.lean].map(e=>e.toFixed(3)).join()}framing(t,n,r,i){let a=new e;a.w=this.w,a.h=this.h;let o={x:t.x,bottom:t.y+6,near:this.w/r,tilt:i};a.set(o);for(let e=0;e<40;e++)o.near*=a.scale(t.y)/r,a.set(o),o.bottom+=(a.y(t.y)-n)/a.scale(t.y)*.9,a.set(o);return o}profile(e,t){let n=this.H-t,r=this.z-e+this.lean*t,i=Math.atan2(n,r+this.lean*n),a=Math.cos(i),o=Math.sin(i);return{roll:i,squash:Math.hypot(n,r)/(a*r+(o+this.lean*a)*n)}}seen(e,t,n){let r=e-this.cx,i=n-this.H,a=t-this.lean*n-this.z,o=r*this.sy-a*this.cy;return[o*this.cp-i*this.sp,r*this.cy+a*this.sy,i*this.cp+o*this.sp]}scale(e,t=0,n=this.cx){return this.w/(2*this.lens*this.seen(n,e,t)[0])}x(e,t,n=0){let[r,i]=this.seen(e,t,n);return this.w/2+i*this.w/(2*this.lens*r)}y(e,t=0,n=this.cx){let[r,,i]=this.seen(n,e,t);return this.h/2*(1-i/r/this.tanV)}back(e,t){let n=(1-2*t/this.h)*this.tanV,r=Math.min(-.02,n*this.cp-this.sp),i=-(this.cp+n*this.sp),a=-this.H/r,o=this.z+i*a;return{x:this.cx+(e-this.w/2)/this.scale(o),y:o}}},Tv=5.2,Ev=(e,t)=>I(e*t/10),ey=e=>{let t=e*.3048;return t<.2?1-t/.2*.41:Math.max(.35,.64-.25*t)},ty=1/60,ny={aloft:5,slack:1.06};function ry(e,t,n=7){let r=Math.hypot(t.x-e.x,t.y-e.y)||1,i=Math.min(n,r*.6)/r;return{x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i}}function iy(e,t,n){let r=Math.hypot(t.x-e.x,t.y-e.y),i=[];for(let r=0;r<26;r++){let a=r/25,o=Math.sin(Math.PI*a);i.push({x:L(e.x,t.x,a)+Math.sin(r*1.9)*(n.slack-1)*1.6*o,y:L(e.y,t.y,a)-n.reach*o})}return{pts:i,seg:(r*n.slack+n.reach*.35)/25,t:0,drag:0,trail:[{...t,drag:0}],rod:{...e},tip:n.tip,aloft:n.aloft}}function ay(e,t,n,r=5.5){let i=r/(Math.hypot(t,n)||1);for(let r=1;r<25;r++){let a=r/25,o=Math.sin(Math.PI*a**.9)*(a>.88?.15:1);e.pts[r].x+=t*i*o,e.pts[r].y+=n*i*o}let a=e.pts.map(e=>({...e})),o=[0];for(let e=1;e<26;e++)o.push(o[e-1]+Math.hypot(a[e].x-a[e-1].x,a[e].y-a[e-1].y));let s=o[25];for(let t=1,n=1;t<25;t++){let r=s*t/25;for(;o[n]<r;)n++;let i=(r-o[n-1])/(o[n]-o[n-1]||1);e.pts[t].x=L(a[n-1].x,a[n].x,i),e.pts[t].y=L(a[n-1].y,a[n].y,i)}e.seg=Math.max(e.seg,s*1.02/25)}function oy(e,t,n){let r=t.pts[25],i=r.x,a=r.y,o=X(e.u,i,a),s=X(e.v,i,a),c=0;for(let r=1;r<26;r++){let i=t.pts[r];c+=t.seg;let a=r===25?1:I((c-(t.aloft??ny.aloft))/4);i.x+=X(e.u,i.x,i.y)*n*a,i.y+=X(e.v,i.x,i.y)*n*a}for(let e=0;e<14;e++){t.pts[0].x=t.rod.x,t.pts[0].y=t.rod.y;for(let e=1;e<26;e++){let n=t.pts[e-1],r=t.pts[e],i=r.x-n.x,a=r.y-n.y,o=Math.hypot(i,a);if(o<=t.seg||o<1e-6)continue;let s=(o-t.seg)/o,c=e===1?0:.5,l=1-c;n.x+=i*s*c,n.y+=a*s*c,r.x-=i*s*l,r.y-=a*s*l}}let l=Math.hypot(r.x-t.rod.x,r.y-t.rod.y),u=t.seg*25;u>l*1.5+3&&(t.seg-=Math.min(u-l*1.5-3,3*n)/25);let d=Math.hypot((r.x-i)/n-o,(r.y-a)/n-s);t.drag+=(d-t.drag)*Math.min(1,n*7),t.t+=n;let f=t.trail[t.trail.length-1];Math.hypot(r.x-f.x,r.y-f.y)>.4&&t.trail.push({x:r.x,y:r.y,drag:t.drag})}var sy=(e,t)=>{e.seg=Math.max(.22,e.seg-t/25)};function cy(e,t=3){let n=e.drag,r=ly(e).y;for(let i=e.trail.length-1;i>0&&r-e.trail[i].y<t;i--)n=Math.max(n,e.trail[i].drag);return n}var ly=e=>e.pts[25],uy=(e,t,n)=>{let r=ly(t);return t.t>16||r.y>Math.min(77,n.y+9)||t.t>.8&&X(e.depth,r.x,r.y)<.12},dy=e=>({...e,pts:e.pts.map(e=>({...e})),trail:e.trail.slice(-12).map(e=>({...e})),rod:{...e.rod}});function fy(e,t,n,r,i,a=6){let o=dy(t),s=o.t;i&&ay(o,i.x,i.y,Math.hypot(i.x,i.y));let c=o.pts.map(e=>({...e})),l=[{...ly(o),drag:o.drag}],u=-1,d=0;for(;o.t-s<a&&!uy(e,o,n);){o.rod=ry(n,ly(o),o.tip),oy(e,o,ty);let t=ly(o),i=l[l.length-1];Math.hypot(t.x-i.x,t.y-i.y)>.5&&l.push({x:t.x,y:t.y,drag:o.drag}),d=o.drag>r?d+ty:0,u<0&&d>.12&&(u=o.t-s-d)}let f=o.t-s;return{path:l,line:c,clean:u<0?f:u,end:f}}var py=new WeakMap,my=e=>{let t=py.get(e);if(t===void 0){let n=0,r=0;e.speed.forEach((t,i)=>{e.depth[i]>.5&&(n+=t,r++)}),t=n/(r||1),py.set(e,t)}return t},hy=(e,t)=>{let n=B[e].likes;return n.fast*(t.fast*2-1)+n.deep*(t.deep*2-1)+n.cover*(t.cover*2-1)},gy=e=>e?I((e.dark-.42)*2.3,-1,1):0;function _y(e,t,n,r,i,a){let o=i.water??re,s=o===re,c=s?null:function(e,t){let n=X(e.depth,t.x,t.y),r=/log|bank/.test(t.why),i=/rock/.test(t.why),a=/weed/.test(t.why),o=/riffle/.test(t.why),s=e.place?.stone,c=s?(s[0]+s[1]+s[2])/3:1,l=I(.5+(X(e.speed,t.x,t.y)*.6+X(e.speed,t.laneX,t.laneY)*.4-my(e))*.55+(o?.25:0)),u=I((n-1)/2.4);return{fast:l,deep:u,cover:Math.max(r?1:i?.55:a?.6:0,I(X(e.cover,t.x,t.y))*.8),dark:I(.34+(1-c)*1.1+(r?.42:a?.24:0)+u*.24-(o?.16:0)-(i?0:.06))}}(e,t),l=a?i.boss??null:null,u=l?l.species:function(e,t,n){let r=e.species.map(([e,n])=>n*(t?Math.exp(hy(e,t)*1.15):1)),i=n()*r.reduce((e,t)=>e+t,0);for(let t=0;t<r.length;t++)if((i-=r[t])<=0)return e.species[t][0];return e.species[0][0]}(o,c,r),d=B[u],f=!!i.big&&a,p=L(8,15,i.level)+(a?P(n,2,4):P(n,-1,2)),m=I(i.level*.55+(a?.38:.05)+P(n,-.06,.12)),h=oe(o,u),g=l?l.long:s?p:f?Math.max(h[1],L(h[0],h[1],m)*1.22):L(h[0],h[1],m),_=I(i.level*.6+(a?.1:0)+o.fussy+d.fussy+(f?.12:0)+P(n,-.05,.05));return{lie:t,x:t.x,y:t.y,inches:Math.round(g*2)/2,species:u,old:l,big:f,fussy:l?I(.8+o.fussy*.6,.6,.9):_,alarm:0,refusals:0,down:!1,caught:!1,rested:!1,nextRise:P(n,1,4),lastWhy:``,home:c,tone:gy(c),keen:1-.25*(o.chill??0),bold:o.bold===u}}var vy=e=>L(2.5,1.5,e.fussy)*B[e.species].lane*e.keen,yy=(e,t)=>L(.5,.24,e.fussy)*(t.forgiving?1.4:1),by=e=>L(.35,.62,e.fussy),xy=.55;function Sy(e,t,n,r,i){let a=B[e.species].eats;if(d[t].level===`swing`)return r<.55?`still`:a===`fish`?`take`:a===`low`?`ignore`:e.fussy>.68&&!e.bold?`chase`:`take`;if(a===`fish`)return`ignore`;let o=i.size??d[t].sizes[0],s=i.real??o,c=h(t,o,n,s,0),l=h(t,o,n,s,i.picky??0),u=by(e)+(a===`low`&&d[t].level===`surface`?.12:0);return c<.33?`ignore`:c<u?`fly`:l<u?`size`:r>yy(e,i)?`drag`:`take`}function Cy(e,t,n,r=0,i=0,a=null){if(e===`ignore`&&a&&B[a].eats===`fish`)return`It never looked up. This one eats other fish. Show it something that swims.`;if(e===`ignore`&&a&&B[a].eats===`low`)return`It never moved. It feeds near the bottom, on small things that drift. Get a sinking fly down to it.`;if(e===`drag`)return`It came up, looked and turned away. Your fly was moving faster or slower than its water.`;if(e===`ignore`)return`It never moved. Your fly drifted through the right lane, but it is not on the menu.`;if(e===`size`)return`So close to it that its nose touched. Right insect, wrong size: yours is too ${r<i?`big`:`small`}.`;if(e===`chase`)return`It followed, almost had it and thought better of it. This one is too careful for a chase.`;if(e===`still`)return`It watched your streamer drift by like a dead leaf. This is the one fly that should be pulled. Hold, and strip it in.`;if(e===`asleep`)return`Nothing. It is there, and it is not feeding.`;let o=d[t].level,s=n.rise===`none`||n.rise===`back`||n.rise===`dimple`;return o===`surface`&&s?`It looked and sank back. A clean drift, but your fly is riding too high.`:o===`under`&&!s?`A flash, then nothing. A clean drift, but your fly is too deep.`:`It looked closely and turned away. The drift was clean, so think about the fly.`}function wy(e,t,n,r,i,a){let o=Math.hypot(e.x-t,e.y-n),s=n<e.y,c=e.old?.quirk===`wary`?1.5:1;return I((s?24*c-o:13*c-o)/12)*((s?.08:.012)+r*.13)*i*B[e.species].wary*(a?.35:1)}function Ty(e){let t=new Uint8Array(3840),n=[Math.floor(e.start.y)*48+Math.floor(e.start.x)];t[n[0]]=1;let r=(t,n)=>e.depth[n*48+t]>2.6||Ev(e.depth[n*48+t],e.speed[n*48+t])>=1||e.rocks.some(e=>!e.submerged&&Math.hypot(t+.5-e.x,n+.5-e.y)<e.r);for(;n.length;){let e=n.pop(),i=e%48,a=e/48|0;for(let[e,o]of[[i-1,a],[i+1,a],[i,a-1],[i,a+1]])e<0||o<0||e>=48||o>=78||t[o*48+e]||r(e,o)||(t[o*48+e]=1,n.push(o*48+e))}return t}function Ey(e,t,n,r=0){let i=null;for(let a of[!1,!0])for(let o of[8,13,18,3])for(let s of a?[5,-5,9,-9,15,-15,22,-22]:[5,-5,9,-9,14,-14,20,-20])for(let c of a?[5]:[4,6]){let l={x:t.x+s,y:Math.min(76,t.y+o)};if(l.x<.5||l.x>47.5||!n[Math.floor(l.y)*48+Math.floor(l.x)])continue;let u={x:t.laneX,y:t.laneY-c};if(yv(e,l,u))continue;let d=iy(ry(l,u),u,{slack:ny.slack,reach:0}),f=!1;for(let n=0;n<600&&!uy(e,d,l);n++){a&&!f&&d.t>.3&&(ay(d,0,-1),f=!0),d.rod=ry(l,ly(d)),oy(e,d,1/60);let n=ly(d);if(Math.abs(n.x-t.laneX)>5)break;if(n.y>=t.laneY){Math.abs(n.x-t.laneX)<1.5&&(!i||cy(d)<i.drag)&&(i={ax:l.x,ay:l.y,tx:u.x,ty:u.y,mend:a,drag:cy(d)});break}}if(i&&i.drag<r)return i}return i}function e2(e,t){let n=N(e.seed+611);if(n()>.36)return null;let r=[];for(let t of e.logs)r.push({x:t.x1,y:t.y1+.5,what:`log`});for(let t=16;t<66;t+=3)e.wood.left[t]&&r.push({x:e.left[t]-1,y:t,what:`willow`}),e.wood.right[t]&&r.push({x:e.right[t]+1,y:t,what:`willow`});for(let t of e.rocks)t.submerged||r.push({x:t.x,y:t.y+t.r,what:`rock`});let i=r.filter(e=>{for(let n=0;n<6.3;n+=.5)for(let r of[1,2.4]){let i=Math.floor(e.x+Math.cos(n)*r),a=Math.floor(e.y+Math.sin(n)*r);if(i>=0&&a>=0&&i<48&&a<80&&t[a*48+i])return!0}return!1});return i.length?F(n,i):null}var t2=.62,n2=1.25,r2=.95;function i2(e,t,n=n2){if(e<=t)return{d:e,h:0};let r=(e-t)/n;return r<Math.PI?{d:t+Math.sin(r)*n,h:n*(1-Math.cos(r))}:{d:t-(e-t-Math.PI*n),h:n*2}}var a2=(e,t,n=0)=>t*(1-I(e/L(6.2,11,I(n))))**1.9+.05;function o2(e,t){let n=I((e*1.55-t*.62)/.93);return{moved:n*n*(3-2*n),up:Math.sin(Math.PI*n)}}function s2(e,t,n,r,i=.03){let a=r.length-1;for(let o=0;o<=a;o++){let s=o/a;r[o].x=L(e.x,t.x,s),r[o].y=L(e.y,t.y,s),r[o].up=Math.max(Math.min(i,t.up),L(e.up,t.up,s)-4*s*(1-s)*n)}}var c2=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y,e[n].up-e[n-1].up);return t},l2=()=>({x:0,up:0,y:0}),u2=class{at=Array.from({length:48},l2);goal=Array.from({length:48},l2);from=Array.from({length:48},l2);v=Array.from({length:48},l2);ready=!1;get long(){return c2(this.at)}reset(){this.ready=!1}mark(){this.at.forEach((e,t)=>Object.assign(this.from[t],e))}step(e,t,n=t,r=!1){if(!this.ready)this.goal.forEach((e,t)=>{Object.assign(this.at[t],e),Object.assign(this.v[t],l2())}),this.ready=!0;else for(let i=0;i<=47;i++){let a=this.at[i],o=this.goal[i],s=this.v[i];if(i===0||r&&i===47||e<=0){if(e>0)for(let t of[`x`,`up`,`y`])s[t]=(o[t]-a[t])/e;e>0&&Object.assign(a,o);continue}let c=L(t,n,i/47),l=Math.exp(-c*e);for(let t of[`x`,`up`,`y`]){let n=a[t]-o[t],r=(s[t]+c*n)*e;s[t]=(s[t]-c*r)*l,a[t]=o[t]+(n+r)*l}a.up<.04&&o.up>=.04&&(a.up=.04,s.up<0&&(s.up=0))}}},d2={kind:`riffle`,seed:81,fish:2,start:{x:38.6,y:57},stand:{x:35.5,y:49.5},land:{x:17.5,y:33.5},wait:.5},f2=()=>({id:`lesson`,row:0,col:0,kind:d2.kind,hatch:`dun`,seed:d2.seed,next:[],prize:`word`,big:!1,mode:`calm`,small:!1}),p2=null,m2=null,h2=null,g2=.02,_2=localStorage.getItem(`hwt.mute`)===`1`,v2=null,y2=!1,b2=!1,x2=!1,S2=0,C2=()=>_2;function w2(){p2?p2.state===`suspended`&&p2.resume():(p2=new AudioContext,function(e,t){m2=e.createGain(),m2.gain.value=+!_2,m2.connect(t),h2=e.createGain(),h2.gain.value=0,h2.connect(m2);let n=e.createBuffer(2,e.sampleRate*6,e.sampleRate);for(let t of[0,1]){let r=n.getChannelData(t),i=0;for(let e=0;e<r.length;e++)i=i*.97+(Math.random()*2-1)*.03,r[e]=i*5+(Math.random()*2-1)*.05;let a=e.sampleRate>>2;for(let e=0;e<a;e++){let t=e/a;r[e]=r[e]*t+r[r.length-a+e]*(1-t)}}let r=e.createBufferSource();r.buffer=n,r.loop=!0,r.loopEnd=5.75;for(let[t,n,i,a]of[[420,.45,.8,.16],[2300,.35,.5,.5]]){let o=e.createBiquadFilter(),s=e.createGain(),c=e.createOscillator(),l=e.createGain();o.type=`bandpass`,o.frequency.value=t,o.Q.value=n,s.gain.value=i,c.frequency.value=t>1e3?.11:.07,l.gain.value=i*a,c.connect(l).connect(s.gain),c.start(),r.connect(o).connect(s).connect(h2)}return r.start(),{out:m2,bed:h2}}(p2,p2.destination),setInterval(()=>{p2?.state===`running`&&!_2&&function(){if(!p2||!m2||x2||(g2>.04&&Math.random()<.22&&o4(260+Math.random()*420,520+Math.random()*700,.05+Math.random()*.05,.004+Math.random()*.006),!v2)||(S2+=.25)<a4)return;S2=0,a4=9+Math.random()*17;let e=n4[v2][+!!y2].filter(e=>!b2||r4.includes(e));e.length&&(b2&&(a4*=1.8),S2-=i4(p2,m2,e[Math.floor(Math.random()*e.length)],.012+Math.random()*.012,Math.random()*1.5-.75))}()},250))}document.addEventListener(`visibilitychange`,()=>{p2&&(document.hidden?p2.suspend():p2.resume())});function T2(e){g2=Math.max(.018,e),p2&&h2&&h2.gain.setTargetAtTime(g2,p2.currentTime,.9)}function E2(e,t=!1,n){v2=e,y2=t,b2=n===`winter`}var e4=e=>{x2=e,e&&(S2=0)},t4={canyonWren:()=>{let e=0;return Array.from({length:12},(t,n)=>{let r=5600*.932**n,i=[e,r,r*.84,.1+n*.007,.8+(n<2?-.3:0)];return e+=.13+n*.017,i})},chickadee:()=>[[0,3950,3750,.38,1],[.5,3390,3360,.19,.9],[.72,3380,3340,.24,.85]],mountainChickadee:()=>[[0,4300,4220,.3,1],[.42,3720,3680,.22,.9],[.74,3700,3660,.24,.85]],pewee:()=>[[0,3500,3750,.32,1],[.34,3300,2950,.16,.6],[.52,2950,4050,.52,.95]],dove:()=>[[0,470,640,.34,.6],[.34,640,480,.5,.75],[1.15,488,476,.5,.95],[1.95,488,476,.5,1],[2.75,486,474,.52,.95]],cricket:()=>Array.from({length:14},(e,t)=>[0,1,2].map(e=>[t*.62+e*.034,4450,4430,.022,.32*Math.sin((t+.7)/14.5*Math.PI)])).flat()},n4={canyon:[[`canyonWren`],[`canyonWren`,`cricket`]],freestone:[[`chickadee`],[`chickadee`]],hollow:[[`pewee`],[`pewee`,`cricket`]],meadow:[[`mountainChickadee`],[`mountainChickadee`]],creek:[[`dove`],[`dove`,`cricket`]],north:[[`chickadee`],[`chickadee`]],shoals:[[`pewee`,`dove`],[`cricket`,`pewee`]]},r4=[`chickadee`,`mountainChickadee`,`canyonWren`];function i4(e,t,n,r=.014,i=0){let a=e.createBiquadFilter(),o=e.createStereoPanner(),s=e.createGain();a.type=`lowpass`,a.frequency.value=5200,o.pan.value=i,s.gain.value=r*(n===`dove`||n===`cricket`?2.2:1),a.connect(s).connect(o).connect(t);let c=0;for(let[t,r,i,o,s]of t4[n]()){let n=e.createOscillator(),l=e.createGain(),u=e.currentTime+.05+t,d=Math.min(.05,o*.3);n.frequency.setValueAtTime(r,u),n.frequency.exponentialRampToValueAtTime(i,u+o),l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(s,u+d),l.gain.setValueAtTime(s,u+o*.55),l.gain.linearRampToValueAtTime(0,u+o),n.connect(l).connect(a),n.start(u),n.stop(u+o+.02),c=Math.max(c,t+o)}return c}var a4=4;function o4(e,t,n,r=.12,i=`sine`){if(!p2||!m2||_2)return;let a=p2.createOscillator(),o=p2.createGain(),s=p2.currentTime;a.type=i,a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(t,s+n),o.gain.setValueAtTime(r,s),o.gain.exponentialRampToValueAtTime(8e-4,s+n),a.connect(o).connect(m2),a.start(),a.stop(s+n)}var s4=e=>{try{navigator.vibrate?.(e)}catch{}};function c4(e,t=0){if(!p2||!m2||_2)return;let n=m2,r=[0,2,4,7,9,12,14,16,19,21],i=e=>523.25*2**(r[Math.min(r.length-1,e)]/12),a=p2.currentTime;(e===0?[t]:e===1?[0,2,4]:[0,2,3,5,7]).forEach((t,r)=>{let o=p2.createOscillator(),s=p2.createOscillator(),c=p2.createGain(),l=a+r*(e===2?.11:.075),u=e===0?.5:1.1;o.type=`sine`,s.type=`sine`,o.frequency.value=i(t),s.frequency.value=i(t)*2.76;let d=p2.createGain();d.gain.value=.16,c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(e===0?.05:.07,l+.008),c.gain.exponentialRampToValueAtTime(2e-4,l+u),o.connect(c),s.connect(d).connect(c),c.connect(n),o.start(l),s.start(l),o.stop(l+u),s.stop(l+u)})}var l4=localStorage,u4=`hwt.guest`,d4=`hwt-guest.`,f4=l4.getItem(u4)===`1`,p4=f4?d4:`hwt.`,m4=[`hwt.mute`,`hwt.detail`,u4],h4=e=>{for(let t of Object.keys(l4))t.startsWith(e)&&!m4.includes(t)&&l4.removeItem(t)},g4={get:e=>l4.getItem(p4+e),set:(e,t)=>l4.setItem(p4+e,t),drop:e=>l4.removeItem(p4+e)};function _4(){h4(d4),l4.setItem(u4,`1`),location.reload()}var v4={pace:1.15,forgive:1,strike:1,...JSON.parse(g4.get(`tune`)??`{}`)},y4={every:.14},b4={on:g4.get(`guide`)!==`0`},x4={dimple:.45,fly:.35,back:.8,nose:.85,splash:1.1,plop:1.4,none:0,eat:1.3,bolt:1.2},S4=1.4,C4=7,w4={every:.7,lasts:.45,speed:7.5},T4=.4,E4=class{run;node;view;hooks;lesson;rv;fish;phase=`idle`;me;vel={x:0,y:0};aim={x:24,y:40};drift=null;fightS=null;t=0;drain=0;casts=0;moved=!1;mended=!1;paths=[];picked=-1;frozen=!1;slow=1;floats=[];rings=[];rises=new Map;hold=!1;holdX=0;haul=0;bt=0;need=0;out=.5;take=null;look=null;grab=null;flip=null;future=null;hint=null;shown=!1;strip=0;stripT=0;sunk=0;ticking=!1;snagged=null;rolled=!1;taken=!1;left=99;clock=0;paused=!1;fx;mates;vacant=new Map;dog=!1;landed=[];bumps=0;bumpsTo=10;dist=0;wary=1;glare=!1;doomed=null;told=new Set;ghost=null;quality=1;tapped=!1;judged=new Set;acc=0;was=[];futureAt=0;hinted=!1;lastY=0;wadeTo=null;pace=0;balked=!1;step=0;down=null;thumb=null;used=!1;holdX0=0;holdY0=0;r=N(1);clickT=0;constructor(e,t,n,r,i=!1){this.run=e,this.node=t,this.view=n,this.hooks=r,this.lesson=i;let a=t.kind===`boss`,o=g[e.sky],s=Se(e),c={...s,wood:e.first?t.row?s.wood*.6:0:s.wood};this.fx=i?{...b}:M(e);let l=!i&&e.here?.id===t.id&&`left`in e.here?e.here:null,u=this.omen=l?.omen??e.omen;this.left=l?.left??ht(e,t),this.clock=l?.clock??120,this.came=l?.came??e.earned,this.rv=function(e){let t=e.lies??3,n=null;for(let r=0;r<12;r++){let i=pv({...e,seed:e.seed+r*104729,lies:t+3}),a=Ty(i),o=[],s=[];for(let e of i.lies){if(o.length>=t)break;let n=Ey(i,e,a,.2);n&&n.drag<.22&&(o.push(e),s.push(n))}let c={...i,lies:o,mask:a,ways:s,found:e2(i,a)};if(o.length>=Math.min(2,t))return c;(!n||o.length>n.lies.length)&&(n=c)}return n}({kind:t.kind,seed:t.seed,flow:i?1:o.flow,lies:a?2:i?3:t.mode===`calm`?4:5,...i?{}:{water:c,up:pt(t)}}),this.mates={level:pt(t),...i?{}:{water:c}},this.fish=function(e,t,n){let r=N(e.seed+404);return e.lies.slice(0,n.fewer?Math.max(1,e.lies.length-1):99).map((i,a)=>_y(e,i,t,r,n,a===0))}(this.rv,N(t.seed+5),{...this.mates,boss:a?e.old:null,...i?{}:{big:t.big,fewer:u.fewer}}),this.first=this.fish,i||(this.wary=(u.wary??1)*(t.mode===`rise`?.6:1),this.glare=!!u.glasses,e.omen=t.mode===`rise`&&u.casts?{casts:u.casts}:{}),l&&this.restore(l),this.me={...i?d2.start:this.rv.start},i&&(this.fish=[this.fish[d2.fish]],Object.assign(this.fish[0],{inches:11,fussy:0})),this.r=N(t.seed+9),T2((.05+.05*o.flow)*{riffle:1.15,pocket:1.3,bend:.9,log:.95,flat:.5,boss:.75}[t.kind])}came=0;omen={};first=[];mark(){let e=this.first.flatMap((e,t)=>e.down||e.caught||e.refusals||e.rested?[[t,e.caught,e.down,e.rested,e.refusals,e.lastWhy]]:[]),t={id:this.node.id,came:this.came,left:this.left,clock:Math.ceil(this.clock/5)*5,casts:this.casts,landed:[...this.landed],omen:this.omen,spotted:this.spotted,studied:this.studied,quiet:this.quiet,fish:e};return this.run.here=t,JSON.stringify(t)}restore(e){this.casts=e.casts,this.landed=[...e.landed],this.spotted=e.spotted,this.studied=e.studied,this.quiet=e.quiet;for(let[t,n,r,i,a,o]of e.fish)this.first[t]&&Object.assign(this.first[t],{caught:n,down:r,rested:i,refusals:a,lastWhy:o});this.churns&&(this.fish=this.first.filter(e=>!e.caught&&!e.down))}get hatch(){return m[ot(this.run,this.node)]}get real(){return st(this.run,this.node)}get temp(){return function(e,t,n,r){let i={overcast:.6,bright:1,runoff:.45,low:1.12}[t],a=I((n-480)/510),o=I((n-1020)/240);return e.temp[0]+(e.temp[1]-e.temp[0])*i*(Math.sin(a*Math.PI/2)**1.5-o*.45)-r*.7}(Se(this.run),this.run.sky,this.run.minutes,this.node.row)}get old(){return this.fish.find(e=>e.old)??null}spotted=!1;lastNo={v:``,id:``,n:0};known(e){return!e.old||this.spotted||this.run.words.includes(`lie`)}watchFor(){let e=this.old;return!e||e.down||e.caught?``:this.waiting?(this.quiet=!0,`No sign of ${wt(e.old.name)}. Nothing that size moves in this much light.`):this.known(e)?``:(this.spotted=!0,`Then one heavy rise, and a wide slow ring. That is ${wt(e.old.name)}. You mark the place.`)}quiet=!1;studied=!1;study(){!this.studied&&!this.has(`turnrocks`)&&this.use(Math.min(ye.study,this.left-1)),this.studied=!0}get laid(){return this.churns?this.active:this.fish}get waiting(){let e=this.old;return!!e&&!e.down&&!e.caught&&e.old.quirk===`dusk`&&this.run.minutes<1110}has(e){return!this.lesson&&(Ce(this.run,e)||e===`glasses`&&this.glare)}get churns(){return!this.lesson&&(this.node.mode===`best3`||this.node.mode===`rise`||this.node.mode===`free`)}get counted(){return!this.lesson&&this.node.mode!==`rise`&&this.node.mode!==`free`}use(e){this.lesson||(this.counted&&(this.left=Math.max(0,this.left-e)),ft(this.run,ye.cast*e))}get rod(){return ry(this.me,this.phase===`drift`&&this.drift?ly(this.drift):this.aim,this.fx.tip)}get active(){return this.fish.filter(e=>!e.down&&!e.caught)}get helped(){return this.lesson||b4.on}get onSpot(){return Math.hypot(this.me.x-d2.stand.x,this.me.y-d2.stand.y)<1.6}get why(){return this.lesson&&!this.shown&&this.frozen&&this.phase===`drift`}busy(){return![`idle`,`drained`].includes(this.phase)}outlook(){let e=this.drift,t=this.future;if(!e||!t)return null;let n=this.meets(t);return n?n.drag<=this.limit(e):null}get dragLimit(){return this.drift?this.limit(this.drift):.4}line(){let e=this.drift;if(!e)return[];let t=I(this.acc/ty);return e.pts.map((e,n)=>{let r=this.was[n]??e;return{x:L(r.x,e.x,t),y:L(r.y,e.y,t)}})}pointerDown(e,t,n){if(this.phase===`landed`||this.phase===`drained`||this.phase===`snag`)return;if(this.down={x:e,y:t,t:this.t},this.used=!1,this.holdX0=e,this.holdY0=t,this.holdX=this.haul=0,this.hold=!0,this.thumb={x0:e,y0:t,x:e,y:t},this.phase===`back`){this.tapped=!0;return}if(this.phase===`drift`){this.why?(this.used=!0,this.shown=!0,this.endDrift()):this.take?.open&&(this.used=!0,this.hook(this.take.f));return}if(this.phase!==`idle`)return;let r=this.view,i=r.x(this.me.x,this.me.y,4),a=r.y(this.me.y),o=r.y(this.me.y,9);Math.hypot(e-i,t-I(t,o,a))<30?(this.phase=`wade`,this.pace=0,this.wadeTo={...this.me}):(this.phase=`aim`,this.setAim(e,t,n))}setAim(e,t,n){let r=this.view.back(e,t-(n?52:0)),i=Math.hypot(r.x-this.me.x,r.y-this.me.y),a=this.fx.reach,o=i>a?a/i:1;this.aim={x:I(this.me.x+(r.x-this.me.x)*o,0,48),y:I(this.me.y+(r.y-this.me.y)*o,1,77)}}snap(){this.lesson&&Math.hypot(this.aim.x-d2.land.x,this.aim.y-d2.land.y)<4.5&&(this.aim={...d2.land})}pointerMove(e,t,n){if(this.down){this.thumb={x0:this.holdX0,y0:this.holdY0,x:e,y:t},this.holdX=I((e-this.holdX0)/90,-1,1);{let e=(t-this.holdY0)/105;this.haul=I(Math.sign(e)*Math.max(0,Math.abs(e)-.1)*1.1,-1,1)}if(this.phase===`aim`&&this.setAim(e,t,n),this.phase===`wade`&&(this.wadeTo=this.view.back(e,t+(n?-8:0))),this.phase===`drift`&&this.drift&&!this.used&&!this.take&&Math.hypot(e-this.down.x,t-this.down.y)>12){let n=this.view.back(this.down.x,this.down.y),r=this.view.back(e,t),i=(r.x-n.x)*1.15,a=(r.y-n.y)*1.15,o=Math.min(1,C4/(Math.hypot(i,a)||1));this.grab||this.hooks.changed(),this.grab={x:i*o,y:a*o},this.futureAt=0}}}pointerUp(e=!1){let t=this.down,n=this.grab;this.down=null,this.hold=!1,this.haul=0,this.thumb=null,this.grab=null,t&&(this.phase===`wade`?(this.phase=`idle`,this.wadeTo=null,this.lesson&&Math.hypot(this.me.x-d2.stand.x,this.me.y-d2.stand.y)<3&&(this.me={...d2.stand})):this.phase===`aim`?e?this.phase=`idle`:this.cast():this.phase===`drift`&&!this.used&&this.drift&&(n?!e&&Math.hypot(n.x,n.y)>S4&&this.mend(n):!e&&this.t-t.t<.45&&!(this.lesson&&this.frozen)&&this.lift()),this.hooks.changed())}cast(){if(this.snap(),this.lesson&&(!this.onSpot||Math.hypot(this.aim.x-d2.land.x,this.aim.y-d2.land.y)>.1)){this.phase=`idle`,this.hooks.say(this.onSpot?`Aim for the gold target, upstream of the fish.`:`First wade to the gold spot.`,`clue`);return}if(Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y)<7||X(this.rv.depth,this.aim.x,this.aim.y)<.12){this.phase=`idle`,this.hooks.say(`Pick a landing spot on the water.`);return}this.dist=Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y);let e=this.woods(this.aim);this.rolled=!!e&&this.has(`roll`)&&this.dist<=32,this.doomed=e&&!this.rolled?e:null,this.rolled&&this.hooks.note(`behind`),this.phase=`back`,this.bt=0,this.tapped=!1,this.need=.62+this.dist*.015,this.out=(e=>.34+e*.016)(this.dist),o4(180,420,.25,.03,`triangle`)}woods(e){return this.lesson?null:yv(this.rv,this.me,e,this.fx.back)}log(e){return!this.lesson&&this.rv.logs.some(t=>_v(e.x,e.y,t)<t.r+.35)}catchOn(e,t,n,r){this.drift&&this.paths.push(this.drift.trail),this.drift=null,this.take=this.look=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.snagged={...t,up:n,what:e,tries:0},this.phase=`snag`,this.hold=!1,this.down=null,s4([30,40,30]),o4(260,120,.2,.1,`square`),this.hooks.say(r,`bad`),this.hooks.note(e===`willow`?`behind`:`snag`),this.hooks.snag(this.snagged),this.hooks.changed()}flick(){let e=this.snagged;if(!e)return!1;e.tries++;let t=this.has(`patient`)||(e.what===`willow`?this.r()<.5:this.me.y<e.y-1);return o4(300,700,.12,.08),t?this.unsnag(e.what===`willow`?`One sharp little flick, and it drops out of the leaves.`:`You were above it. It slides straight back out.`,`good`):(this.hooks.say(e.what===`willow`?`The branch shakes. The fly stays.`:`That sets it deeper. It went in from this side, so it comes out toward the other.`,`bad`),this.hooks.snag(e),this.dusk()),t}get canFetch(){let e=this.snagged;return!!e&&!!this.near(e,e.what===`willow`?7:5)}near(e,t){let n=null,r=t;for(let i=Math.max(4,Math.floor(e.y-t));i<Math.min(77,e.y+t);i++)for(let a=Math.max(1,Math.floor(e.x-t));a<Math.min(47,e.x+t);a++){if(!this.rv.mask[i*48+a])continue;let t=Math.hypot(a+.5-e.x,i+.5-e.y);t<r&&(r=t,n={x:a+.5,y:i+.5})}return n}fetch(){let e=this.snagged,t=e&&this.near(e,e.what===`willow`?7:5);if(e&&t){this.use(1),this.me=t,this.moved=!0;for(let e of this.active){let n=Math.hypot(e.x-t.x,e.y-t.y);n<16&&(e.lastWhy=`You walked over to unhook your fly`,this.scare(e,this.has(`feet`)?.3:1.1-n/20))}this.unsnag(`You wade over and pick it out by hand. Anything nearby has gone.`,``)}}breakOff(){this.snagged&&(this.unsnag(``,``),this.gone(`You point the rod at it, pull straight back and it breaks.`))}unsnag(e,t){this.snagged=null,this.phase=`idle`,this.hooks.snag(null),e&&this.hooks.say(e,t||void 0),this.hooks.changed(),this.dusk()}gone(e){if(this.lesson)return;let t=this.run.tied,n=et(this.run),r=W(this.run,t);this.hooks.say(`${e} ${n===`same`||r?`${r} left.`:n===`other`?`That was your last ${d[t].name}. You tie on the ${d[this.run.tied].name}.`:`That was your last fly.`}`,`bad`),this.hooks.changed(),n===`last`&&this.hooks.empty()}get up(){return this.counted?this.left<=0:this.node.mode===`rise`&&!this.lesson&&this.clock<=0}dusk(){this.up&&this.phase===`idle`&&this.hooks.done()}rest(){if(this.phase!==`idle`||this.left<=ye.rest)return;this.use(ye.rest);let e=0;for(let t of this.fish)t.alarm=0,t.down&&!t.caught&&!t.rested&&t.old?.quirk!==`once`&&(t.down=!1,t.rested=!0,t.refusals=0,t.nextRise=1,e++);this.hooks.say(e?`You sit very still. ${e===1?`A fish is`:`${e} fish are`} feeding again.`:`You sit very still. Everything settles.`,`good`),this.hooks.changed(),this.dusk()}wait(){if(this.phase===`idle`&&this.waiting){this.use(Math.min(ye.wait,this.left-1)),this.run.minutes=Math.max(this.run.minutes,Et);for(let e of this.fish)e.alarm=0;this.hooks.say(`The sun leaves the water. Something large moves up into the lane.`,`good`),this.hooks.changed()}}get opts(){return{slack:(this.has(`slack`)?1.24:ny.slack)+this.fx.slack,reach:this.has(`reach`)?4.5:0,tip:this.fx.tip,aloft:this.fx.aloft}}get how(){return{forgiving:this.has(`tippet`),size:this.run.size,real:this.real,picky:Se(this.run).picky}}get dim(){let e=this.run.minutes;return this.run.sky===`overcast`||this.run.sky===`runoff`||e<540||e>1080}limit(e){let t=ly(e).y,n=this.active.filter(e=>e.lie.laneY>t).sort((e,t)=>e.lie.laneY-t.lie.laneY)[0];return n?yy(n,{forgiving:this.has(`tippet`)})*v4.forgive:.4}meets(e){for(let t=1;t<e.path.length;t++)for(let n of this.active){let r=e.path[t-1],i=e.path[t],a=n.lie;if(r.y<a.laneY&&i.y>=a.laneY&&Math.abs(i.x-a.laneX)<vy(n))return{f:n,drag:Math.max(...e.path.slice(0,t+1).filter(e=>a.laneY-e.y<3).map(e=>e.drag))}}return null}mend(e){let t=this.drift,n=this.limit(t),r=fy(this.rv,t,this.me,n),i=fy(this.rv,t,this.me,n,e),a=i.clean-r.clean;if(this.lesson){let t=this.meets(i);if(!t||t.drag>n){this.hooks.say(e.y>-1?`That way, the fast water still has your line. Push it upstream, toward the top of the screen.`:`Almost. Push it a little farther, until the path ahead turns gold.`,`clue`);return}}this.flip={t:0,from:this.line(),push:e},ay(t,e.x,e.y,Math.hypot(e.x,e.y)),this.was=t.pts.map(e=>({...e})),this.mended=!0,this.hint=null,this.futureAt=0,this.hooks.note(`mend`),o4(300,520,.16,.05),s4(12);let o=Math.round(a);this.hooks.say(a>.6?`Good mend. ${o<2?`A second`:`${o} seconds`} more of clean drift.`:a<-.6?`Wrong way. Now the current will pull your fly sooner.`:r.clean>r.end-.3?`No harm done, but that drift was already clean.`:`That changed little. Look for the fast water that is pulling your line.`,a>.6?`good`:`clue`)}lift(){let e=this.take;if(e?.open)return this.hook(e.f);e&&(this.hooks.say(`Too soon. Let it turn down with the fly, then lift.`,`bad`),this.hooks.note(`strike`),this.scare(e.f,.25),this.take=null),this.endDrift()}endDrift(){this.drift&&(this.paths.push(this.drift.trail),this.paths.length>8&&this.paths.shift()),this.drift=null,this.take=null,this.look=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.sunk=this.strip=this.stripT=0,this.ticking=!1,this.phase=`idle`,this.hooks.changed(),this.dusk()}ring(e,t,n,r=0){this.rings.push({x:e,y:t,t:0,kind:n,big:r,fresh:!0})}scare(e,t){this.lesson||e.down||e.caught||(e.alarm+=t,e.alarm>=1&&this.has(`dog`)&&!this.dog&&!e.old?(this.dog=!0,e.alarm=.2,this.hooks.say(`The dog sighs and lies down on the bank. The fish decides it was nothing.`,`good`)):e.alarm>=1&&(e.down=!0,e.lastWhy||=`Spooked`,this.ring(e.x,e.y,`bolt`,1),o4(140,60,.3,.1)))}land(){let e=((1-this.quality)*2.8+Math.max(0,this.fx.slop-1)*.7)*(this.lesson?0:Math.min(1.6,this.fx.slop)),t=this.r()*6.28,n={x:this.aim.x+Math.cos(t)*e,y:this.aim.y+Math.sin(t)*e};if(this.drift=iy(this.rod,n,this.opts),this.was=this.drift.pts.map(e=>({...e})),this.acc=0,this.phase=`drift`,this.judged.clear(),this.lastY=n.y,this.casts++,this.mended=!1,this.hinted=!1,this.hint=null,this.future=null,this.futureAt=0,this.sunk=this.has(`tuck`)&&d[this.run.tied].sink?2:0,this.bumps=0,this.ticking=!1,this.bumpsTo=P(this.r,8,15),this.log(n))return this.use(1),this.catchOn(`log`,n,.6,`Your fly lands on the log, and stays there.`);this.ring(n.x,n.y,`fly`,1-this.quality),o4(900,500,.08,.05);for(let e of this.active)this.drift.pts.some((t,n)=>n<21&&n>4&&Math.hypot(t.x-e.x,t.y-e.y)<1.7)?(e.lastWhy=`You lined it`,this.scare(e,.5),this.hooks.say(`Your line fell right over a fish. Watch the angle.`,`bad`),this.hooks.note(`lining`)):Math.hypot(n.x-e.x,n.y-e.y)<2.5&&this.scare(e,(.12+(1-this.quality)*.4)*this.fx.slop);let r=this.active.find(e=>Math.abs(n.x-e.lie.laneX)<4&&n.y>e.lie.laneY-1&&n.y<e.lie.laneY+7);r&&(r.lastWhy=`Your fly landed behind its nose`,this.float(r,`Too close`),this.hooks.say(`Your fly landed too close to see. Aim 5 or 6 feet upstream of the rings and let it drift down.`,`clue`)),this.use(1),this.hooks.changed()}float(e,t){this.floats.push({x:e.lie.laneX,y:e.lie.laneY-1.5,t:0,text:t})}check(){let e=this.drift,t=ly(e),n=this.run.tied;if(!this.take&&!this.look)for(let r of this.active){let i=r.lie;if(this.judged.has(r)||!(this.lastY<i.laneY&&t.y>=i.laneY))continue;let a=Math.abs(t.x-i.laneX);if(this.judged.add(r),a>vy(r)){if(a<7){let e=Math.max(1,Math.round(a)),n=t.x<i.laneX?`left`:`right`;r.lastWhy=`Your fly passed ${e} ft to its ${n}`,this.float(r,`${e} ft ${n}`),this.hooks.say(`So close. A fish let your fly pass ${e} feet to the ${n}. Trout rarely move far to eat.`,`clue`),this.hooks.note(`lane`)}continue}let o=d[n],s=X(this.rv.depth,i.laneX,i.laneY);if(o.sink&&this.sunk<s*T4){r.lastWhy=`Your ${o.level===`swing`?`streamer`:`nymph`} had not sunk`,this.float(r,`Too high`),this.hooks.say(`It passed over its head. Your fly was ${Math.max(1,Math.round(this.sunk*12))} inches down in ${s.toFixed(1)} feet of water. Land it farther upstream.`,`clue`),this.hooks.note(`depth`);continue}let c=o.level===`swing`,l=r.old?.quirk===`dusk`&&this.run.minutes<1110,u=Sy(r,n,this.hatch,c?cy(e):cy(e)/v4.forgive,this.how),f=l?`asleep`:u===`take`&&c&&r.fussy>.3&&!this.dim&&B[r.species].eats!==`fish`?`chase`:u;if(f===`take`)this.take={f:r,t:0,open:!1},this.grab=null,r.lastWhy=`It ate, and you missed`;else{let e=f===`ignore`||f===`still`||f===`asleep`;r.lastWhy={drag:`Refused: drag`,fly:`Refused: wrong fly`,size:`Refused: wrong size`,chase:`Followed, then turned back`,still:`Your streamer hung still`,asleep:`Not feeding yet`,ignore:`Ignored your fly`}[f],this.look={f:r,t:0,away:!e},r.old&&(this.spotted=!0);let t=f===this.lastNo.v&&n===this.lastNo.id;this.lastNo={v:f,id:n,n:t?this.lastNo.n+1:1},this.lesson||this.hooks.say(this.lastNo.n>1&&(f===`ignore`||f===`fly`||f===`size`)?f===`size`?`The same answer. Same fly, other size.`:`The same answer as last time. Try something that isn't ${/^[AEIOU]/.test(d[n].name)?`an`:`a`} ${d[n].name}.`:Cy(f,n,this.hatch,this.run.size,this.real,r.species),`clue`),this.lesson||this.float(r,{drag:`Dragging`,fly:`Wrong fly`,size:`Wrong size`,chase:`Changed its mind`,still:`Make it move`,asleep:`Not feeding`,ignore:`Wrong fly`}[f]),this.hooks.note(f===`drag`?`drag`:f===`size`?`size`:c?`swing`:`match`),r.refusals+=+!e,this.scare(r,e?.06:r.old?.quirk===`once`&&r.refusals>1?2:.2)}break}!this.take&&e.t>1&&e.drag>1.1&&this.hooks.note(`drag`),this.lastY=t.y}hook(e){this.drift&&this.paths.push(this.drift.trail),this.take=null,this.look=null,this.drift=null,this.grab=null,this.flip=null,this.future=null,this.hint=null,this.phase=`fight`,s4(60),o4(220,660,.18,.14),this.hooks.note(`lane`),this.ring(e.lie.laneX,e.lie.laneY,`bolt`,1),e.x=e.lie.laneX,e.y=e.lie.laneY,this.fightS={f:e,tension:.45,stamina:1,run:1.1,next:0,dir:this.r()<.5?-1:1,slack:0,hot:0,len:Math.hypot(e.x-this.me.x,e.y-this.me.y),t:0,side:0,to:null,turned:0,jump:0,air:0},this.hooks.fight(this.fightS),this.hooks.changed()}refuge(e){let t=this.rv,n=[];for(let e of t.logs)for(let t of[.35,.65,.95])n.push({x:L(e.x0,e.x1,t),y:L(e.y0,e.y1,t)+.6,what:`the log`});for(let e of t.rocks)!e.submerged&&e.r>1&&n.push({x:e.x,y:e.y+e.r*.4,what:`the boulder`});for(let e of t.weeds)n.push({x:e.x,y:e.y,what:`the weed`});if(t.undercut){let r=t.undercut,i=I(e.y,r.y0+4,r.y1-4);n.push({x:r.side<0?t.left[i|0]+.5:t.right[i|0]-.5,y:i,what:`the bank`})}let r=t=>Math.hypot(t.x-e.x,t.y-e.y);return n.filter(e=>r(e)>3.5&&r(e)<20).sort((e,t)=>r(e)-r(t))[0]??null}stepFight(e){let t=this.fightS,n=t.f,r=B[n.species],i=I((n.inches-7)/20),a=this.lesson||this.run.first&&!this.node.row,o=a?0:n.old?n.old.quirk===`cover`?1.1:.45:r.cover*(this.run.first?.4:.7),s=t.jump,c=e*L(.3,1,I((t.t-.45)/.7));t.t+=e,t.next-=c,t.run-=c,t.jump=Math.max(0,t.jump-c);let l=I(this.me.y,0,79)|0,u=this.me.x<24?this.rv.left[l]+1.5-this.me.x:this.me.x-this.rv.right[l]+1.5;if(u>0&&t.t>.6){let e=this.me.x+(this.me.x<24?1:-1)*Math.min(u,3.4*c);this.rv.mask[l*48+(e|0)]&&(this.me={x:e,y:this.me.y})}let d=Math.max(0,u),f=Math.hypot(n.x-this.me.x,n.y-this.me.y)||1,p=(n.x-this.me.x)/f,m=(n.y-this.me.y)/f,h=-m,g=t.stamina<=0,_=f<8&&t.stamina>.3&&t.run<=0&&!t.to&&!a&&t.t>2;if((t.next<=0||_&&t.next>.2&&this.r()<c*2.5)&&!g){let e=_||this.r()<.35+i*.3+t.stamina*.2||o>1&&t.t<4;if(e){t.run=P(this.r,.7,1.3)+i*.9,t.dir=this.r()<.6?-t.dir:t.dir,s4(30),t.to=null;let e=this.r();e<o&&t.stamina>.18?(t.to=this.refuge(n),t.to&&(t.dir=(t.to.x-n.x)*h+(t.to.y-n.y)*p<0?-1:1,t.turned=0,t.run=9)):!a&&e>1-r.jump*.8&&t.stamina>.25&&(t.jump=1.45,t.run=1.45,this.ring(n.x,n.y,`bolt`,1))}t.next=P(this.r,1.3,2.6)*(n.old?.75:1)+(e?Math.min(3,t.run):0)}let v=t.run>0,y=this.hold?-this.holdX*t.dir:0,b=t.jump>0&&t.jump<.95,x=b?Math.sin((1-t.jump/.95)*Math.PI):0,S=y>.35?.42:1,C=this.hold?Math.max(0,this.haul):0,w=this.hold?Math.max(0,-this.haul):0;t.side=y,t.air=x*(1.2+i*2.2),s>=.95&&b&&(this.ring(n.x,n.y,`splash`,1),o4(200,700,.2,.12)),s>0&&t.jump===0&&(this.ring(n.x,n.y,`eat`,1),o4(500,100,.3,.14),this.hooks.note(`jump`));let T=b?this.hold?L(1.2+C*.2,.4,w):.34:(this.hold?.56+C*.27-w*.4:.13)+(v?(.26+i*.3)*(this.hold?S*(.76-w*.36+C*.5):.6)*(.45+t.stamina*.55):0)+(this.has(`tippet`)?.05:0);if(t.tension+=(T-t.tension)*Math.min(1,c*(b?7:4.5)),t.stamina-=c*this.fx.tire*t.tension*(.118-i*.068)*(1+Math.max(0,y)*1.1)*(n.old?.55:1+I((10-n.inches)/4)*.9),y>.4&&this.hooks.note(`side`),t.to){let e=t.to,r=e.x-n.x,a=e.y-n.y,o=Math.hypot(r,a)||1,s=I(y,-.4,1)*(this.has(`side`)?2:1);t.turned+=Math.max(0,s)*c;let l=(2.5+i*2.6)*(1-Math.min(1.1,Math.max(0,s)*.85))*(1+w*.35-C*.15);if(n.x+=r/o*l*c,n.y+=a/o*l*c,this.hooks.note(`cover`),t.turned>.75)t.to=null,t.run=0,t.next=P(this.r,1.2,2.2),this.hooks.say(`You turned it.`,`good`),s4(20);else if(o<1.3)return this.lose(`It got into ${e.what} and broke you off. Lean the other way, early.`,!0)}else{let e=v&&!g?0:g&&!this.hold?4:this.hold?(2.6*(1+C*.9)+(1-I(t.stamina))*4.5)*(1-w)-w*1.3:0,r=v?(4+i*5)*(1-C*.2):1,a=t.dir*r*(v?.75:.9)*(g?.3:1),o=(v&&f<48?r*.5:0)-e;n.x+=(p*o+h*a+X(this.rv.u,n.x,n.y)*.3)*c,n.y+=(m*o+p*a+X(this.rv.v,n.x,n.y)*.25)*c}let E=this.rv.left[I(n.y,0,79)|0]+1.5,D=this.rv.right[I(n.y,0,79)|0]-1.5;if(!t.to&&(n.x<E||n.x>D)&&(n.x=I(n.x,E,D),t.dir*=-1),n.y=I(n.y,6,Math.min(76,this.me.y+Math.abs(n.x-this.me.x)*.12)),(f=Math.hypot(n.x-this.me.x,n.y-this.me.y)||1)<4.5&&(n.x=this.me.x+(p||0)*4.5,n.y=this.me.y+(m||-1)*4.5,f=4.5),t.len=f,t.hot=t.tension>.92?t.hot+c*(t.t<2.6?.4:1):Math.max(0,t.hot-c*2),t.slack=t.tension<.2&&!v&&!g?t.slack+c:Math.max(0,t.slack-c*2),!b&&this.r()<c*(v?9:2)&&this.ring(n.x,n.y,v?`splash`:`dimple`,i),v||this.hold&&!v){this.clickT+=c;let e=v?.035+(1-t.stamina)*.03:.13-C*.05;this.clickT>e&&(this.clickT=0,o4(v?2300:1500,v?1900:1100,.016,v?.018:.022,`square`))}if(t.hot>(b?.58:.7)*this.fx.tender)return this.lose(b?`It fell back on a tight line, and the tippet broke. When it jumps, give it line.`:`It ran, you held on and the tippet snapped. When it wants to go, give it line.`,!0);if(t.slack>(this.has(`barbless`)?1.5:2.4))return this.lose(`The line went slack and the hook fell out. Keep a bend in the rod.`);!t.to&&!b&&t.stamina<.25&&f<(g?8:6)+d&&this.net(n)}net(e){let t=!this.lesson&&B[e.species].cold&&this.temp>=68,n={inches:e.inches,species:e.species,where:e.lie.why,old:e.old?.id??null,fly:this.run.tied,size:this.run.size,minutes:this.run.minutes,dist:Math.round(this.dist),mended:this.mended,helped:b4.on,nth:this.landed.length+1,rod:this.run.rod,big:e.big||void 0,left:this.counted?this.left:9};e.caught=!0,this.phase=`landed`,this.fightS=null,this.hooks.fight(null),this.landed.push(e.inches),this.counted&&this.node.mode!==`best3`&&this.left++,e.old&&(this.run.over=`won`),e.lastWhy=`Landed`,o4(440,880,.35,.12),s4([40,60,40]),this.hooks.note(`release`),t&&this.hooks.note(`warm`),e.x=e.lie.x,e.y=e.lie.y,this.hooks.landed(e,n,t),this.hooks.changed()}lose(e,t=!1){let n=this.fightS.f;n.down=!this.lesson,n.rested=!0,n.lastWhy=t?`Hooked, then broke you off`:`Hooked, then lost`,this.ring(n.x,n.y,`bolt`,1),n.x=n.lie.x,n.y=n.lie.y,this.fightS=null,this.phase=`idle`,this.hooks.fight(null),this.lesson||(this.run.streak=0),t&&this.has(`spool`)?(this.left+=+!!this.counted,this.hooks.say(`${e} You wind on fresh line. Nothing lost.`,`bad`)):t?this.gone(e):this.hooks.say(e,`bad`),o4(300,80,.4,.12),s4(120),this.hooks.changed(),this.dusk()}resume(){this.phase===`landed`&&(this.phase=`idle`,this.dusk())}finish(){this.phase=`drained`,this.hooks.note(`seam`)}get flow(){return this.frozen?0:v4.pace*this.slow}stopped(){if(!this.lesson)return!1;let e=this.drift;return this.phase===`back`?this.bt>=this.need&&!this.tapped:this.phase!==`drift`||!e?!1:this.shown?e.t>d2.wait&&!this.mended||!!this.take?.open:!!this.look&&this.look.t>.7}tick(e){let t=Math.min(.05,e);this.t+=t,this.vel={x:0,y:0};let n=this.drift;this.frozen=this.stopped(),this.slow+=((this.grab?this.helped?.1:.35:1)-this.slow)*Math.min(1,t*14);let r=t*(this.grab?this.slow:1),i=t*this.flow;for(let e of this.floats)e.t+=t;this.floats=this.floats.filter(e=>e.t<2.4),this.drain+=(+(this.phase===`drained`)-this.drain)*Math.min(1,t*2.6);for(let e of this.rings)e.t+=this.frozen?t*.15:r,e.y+=X(this.rv.v,e.x,e.y)*i,e.x+=X(this.rv.u,e.x,e.y)*i;this.rings=this.rings.filter(e=>e.t<2.2);for(let[e,t]of this.rises)(t.t+=r)>1.1&&this.rises.delete(e);if(this.flip&&(this.flip.t+=t)>.62&&(this.flip=null),this.phase===`drained`||this.phase===`landed`)return;let a=this.phase===`wade`&&this.wadeTo?this.wade(r):0;if(!(a<0)){if(this.phase!==`fight`&&(this.watch(r,a),this.churns&&this.refill(r),this.node.mode===`rise`&&!this.lesson&&!this.paused&&(this.clock=Math.max(0,this.clock-t),!this.clock&&(this.phase===`idle`||this.phase===`aim`||this.phase===`wade`))))this.phase=`idle`,this.wadeTo=null,this.down=null,this.hold=!1,this.hooks.done();else if(this.phase===`back`){this.frozen?this.bt=this.need:this.bt+=r;let e=this.bt-this.need;if(this.tapped||e>.5){let t=Math.abs(e),n=.17*this.fx.timing;if(this.quality=this.tapped?t<n?1:I(1-(t-n)*2,.3,.92):.4,this.casts<3&&this.hooks.say(this.quality===1?`Clean cast.`:e<0?`Early. The line had not straightened behind you.`:`Late. The line was already falling.`,this.quality===1?`good`:`clue`),this.doomed){let e=this.doomed;return this.doomed=null,this.use(1),this.catchOn(`willow`,e,6,`The line stops dead behind you. Willows.`)}this.phase=`forward`,this.bt=0,o4(420,180,.22,.03,`triangle`)}}else this.phase===`forward`?(this.bt+=r,this.bt>this.out&&this.land()):this.phase===`drift`&&n?this.stepDrift(n,r,i):this.phase===`fight`&&this.stepFight(r)}}stripping(e,t){if(this.lesson||d[this.run.tied].level!==`swing`||!this.down||this.grab||this.used&&!this.stripT||this.t-this.down.t<.2){this.strip=this.stripT=0;return}if(this.take){this.strip=0,this.take.open&&this.take.t>.55+B[this.take.f.species].pause&&(this.hooks.say(`You keep pulling, and it is on.`,`good`),this.hook(this.take.f));return}this.stripT||(this.used=!0,this.hooks.note(`swing`)),this.stripT+=t;let n=this.stripT%w4.every/w4.lasts;this.strip=n<1?Math.sin(n*Math.PI):0;let r=ly(e);Math.hypot(r.x-this.me.x,r.y-this.me.y)<7&&this.endDrift()}stepDrift(e,t,n){if(this.stripping(e,t),this.drift){for(this.acc+=n;this.acc>=.016666666666666666&&this.drift;){if(this.acc-=ty,this.was=e.pts.map(e=>({...e})),e.rod=this.rod,this.strip&&sy(e,this.strip*w4.speed*ty),oy(this.rv,e,ty),!this.lesson&&this.under(e))return;this.check()}if(this.look&&(this.look.t+=this.frozen?0:t)>1.3&&(this.look=null),this.take){let n=this.take;this.frozen||(n.t+=t);let r=.42+B[n.f.species].pause;!n.open&&n.t>r&&(n.open=!0,this.ring(ly(e).x,ly(e).y,`eat`,I((n.f.inches-8)/14)),o4(500,140,.16,.16),s4(35),this.hooks.changed()),n.t>r+1.05*v4.strike*this.fx.strike&&(this.hooks.say(`It ate and spat it out. Lift when you see the take.`,`bad`),this.hooks.note(`strike`),this.scare(n.f,.25),this.take=null)}if((this.helped||this.grab)&&!this.take&&this.t>this.futureAt){this.futureAt=this.t+y4.every;let t=this.limit(e);if(this.future=fy(this.rv,e,this.me,t,this.grab??void 0),this.helped&&!this.hinted&&d[this.run.tied].level!==`swing`&&e.t>(this.lesson?d2.wait:.3)){this.hinted=!0;let n=this.meets(this.future);n&&n.drag>t&&(!this.lesson||this.shown)&&(this.hint=this.lesson?{x:0,y:-5}:function(e,t,n,r){let i=fy(e,t,n,r).clean,a=null;for(let o=0;o<8;o++)for(let s of[3.5,6]){let c=o/8*Math.PI*2,l={x:Math.sin(c)*s,y:-Math.cos(c)*s},u=fy(e,t,n,r,l).clean-i;u>(a?.gain??.6)+.15&&(a={push:l,gain:u})}return a}(this.rv,e,this.me,t)?.push??null,this.hooks.changed())}}this.phase===`drift`&&!this.take&&!this.look&&uy(this.rv,e,this.me)&&this.endDrift()}}under(e){let t=d[this.run.tied],n=ly(e),r=X(this.rv.depth,n.x,n.y);return!this.take&&this.log(n)?(this.catchOn(`log`,n,.3,`The current carries your fly into the log, and the hook finds it.`),!0):t.sink?(this.sunk=Math.min(r,this.sunk+t.sink*ty*(1-Math.min(.75,e.drag*.5))),this.ticking=this.sunk>r-.12,this.ticking&&!this.take&&(this.bumps+=X(this.rv.speed,n.x,n.y)*ty),X(this.rv.weed,n.x,n.y)>.5&&this.sunk>r*.35&&!this.take?(this.hooks.say(`Weed on your hook. Clear it, and use the open lanes between the beds.`,`clue`),this.endDrift(),!0):(this.ticking&&this.bumps>1&&!this.told.has(`tick`)&&(this.told.add(`tick`),this.hooks.say(`Your fly is ticking along the bottom. Good. Tap to lift it before it sticks.`,`clue`)),this.bumps>this.bumpsTo&&!this.take&&(this.catchOn(`rock`,n,-r,`It ticked along the bottom one stone too long. Now it is stuck.`),!0))):!1}wade(e){let t=this.wadeTo.x-this.me.x,n=this.wadeTo.y-this.me.y,r=Math.hypot(t,n),i=0;if(r<=.4)return this.pace=0,0;this.pace+=(Math.min(function(e,t,n,r,i){let a=X(e.depth,t,n),o=X(e.u,t,n),s=X(e.v,t,n),c=Math.hypot(o,s),l=(o*r+s*i)/((c||1)*(Math.hypot(r,i)||1)),u=Ev(a,c);return Tv*ey(a)*(1-.3*u)*(1+.25*u*l)}(this.rv,this.me.x,this.me.y,t,n),r*1.8)-this.pace)*Math.min(1,e*4.5);let a=this.pace,o=(e,t)=>e>.5&&t>4&&e<47.5&&t<77&&this.rv.mask[(t|0)*48+(e|0)],s=this.me.x+t/r*a*e,c=this.me.y+n/r*a*e,l={...this.me};if(o(s,c)?(this.me={x:s,y:c},i=a):Math.abs(t)>.2&&o(s,this.me.y)?this.me.x=s:Math.abs(n)>.2&&o(this.me.x,c)?this.me.y=c:this.pace=0,i=Math.hypot(this.me.x-l.x,this.me.y-l.y)/Math.max(e,1e-4),!this.balked&&!o(s,c)){let e=(c|0)*48+(s|0),t=this.rv.depth[e]??0,n=Ev(t,this.rv.speed[e]??0)>=1;(n||t>2.6)&&(this.balked=!0,this.hooks.say(n?`Too strong to stand in. Deep is fine and fast is fine, but not both.`:`Too deep to wade. Go around, or cast from here.`,`clue`))}return e>0&&(this.vel={x:(this.me.x-l.x)/e,y:(this.me.y-l.y)/e}),this.step+=i*e,this.step>3&&(this.step=0,this.moved=!0,this.pickUp(),this.hooks.changed(),X(this.rv.depth,this.me.x,this.me.y)>0&&(this.ring(this.me.x,this.me.y,`dimple`,0),o4(200,130,.09,.04))),i}pickUp(){let e=this.rv.found;if(this.lesson||this.taken||!e||Math.hypot(e.x-this.me.x,e.y-this.me.y)>3)return;this.taken=!0;let t=N(this.node.seed+21),n=f.filter(e=>!xe(this.run).includes(e)),r=F(t,n.length?n:f);Te(this.run,r,2),this.hooks.found(r)}refill(e){let t=this.node.mode===`rise`;for(let n of this.rv.lies){if(this.active.some(e=>e.lie===n)){this.vacant.delete(n);continue}let r=(this.vacant.get(n)??P(this.r,t?2:5,t?5:12))-e;if(r>0){this.vacant.set(n,r);continue}this.vacant.delete(n);let i=_y(this.rv,n,this.r,this.r,this.mates,this.r()<.3);i.nextRise=.6,this.fish.push(i),this.fish=this.fish.filter(e=>!e.down||e.lie!==n)}}watch(e,t){let n=g[this.run.sky].wary*this.wary*(this.lesson?1:Se(this.run).sight);for(let r of this.active){let i=wy(r,this.me.x,this.me.y,t,n*this.fx.calm,this.has(`feet`))*e;if(r.alarm=Math.max(0,r.alarm-e*.018),i>0){let e=r.alarm;this.scare(r,i),r.down?(r.lastWhy=`You waded too close`,this.hooks.say(`A dark shape shoots away. It saw or felt you coming.`,`bad`),this.hooks.note(`approach`)):e<.55&&r.alarm>=.55&&this.hooks.say(`A fish nearby is getting nervous. Stop, or back away.`,`clue`)}if(this.frozen||(r.nextRise-=e*(1-r.alarm*.7)),r.nextRise<=0&&this.take?.f!==r&&this.look?.f!==r){let e=this.hatch.rise,t=I((r.inches-8)/16);r.nextRise=(this.node.mode===`rise`?.45:1)*P(this.r,3.2,6.5)*(e===`plop`?2:1)+r.fussy*1.5,this.rises.set(r,{t:0,kind:e}),e!==`none`&&this.ring(r.lie.laneX,r.lie.laneY,e,t),(e===`splash`||e===`plop`)&&o4(420,160,.1,.04)}}}ghosted(){let e=[this.aim.x,this.aim.y,this.active.length+(this.spotted?.5:0)].map(e=>Math.round(e*2)).join()+this.run.tied;if(this.ghost?.key===e)return this.ghost;let t=iy(ry(this.me,this.aim,this.fx.tip),this.aim,this.opts),n=d[this.run.tied],r=Math.hypot(this.aim.x-this.me.x,this.aim.y-this.me.y),i=`No fish on this path`,a=!1,o=!1,s=this.aim.y,c=this.has(`tuck`)&&n.sink?2:0,l=this.woods(this.aim),u=l&&this.has(`roll`)&&r<=32;for(;!uy(this.rv,t,this.me)&&t.t<9;){if(t.rod=ry(this.me,ly(t),this.fx.tip),oy(this.rv,t,ty),this.log(ly(t))){i=`It will catch on the log`,o=!0;break}let e=ly(t);c=Math.min(X(this.rv.depth,e.x,e.y),c+n.sink*ty*(1-Math.min(.75,t.drag*.5)));let r=ly(t),l=this.active.find(e=>this.known(e)&&s<e.lie.laneY&&r.y>=e.lie.laneY&&Math.abs(r.x-e.lie.laneX)<7);if(s=r.y,l){if(Math.abs(r.x-l.lie.laneX)>vy(l))i=r.x<l.lie.laneX?`A bit more to the right`:`A bit more to the left`;else{let e=X(this.rv.depth,l.lie.laneX,l.lie.laneY),r=n.level===`swing`;a=r?cy(t)>=xy:cy(t)<yy(l,{forgiving:this.has(`tippet`)})*v4.forgive,i=a?r?`It will swing past the fish`:`Clean drift to the fish`:r?`Hold to pull it past the fish`:`It will drag. Plan to mend`,n.sink&&c<e*T4&&(a=!1,i=`No time to sink. Aim farther upstream`);break}}}return i===`No fish on this path`&&this.active.some(e=>this.known(e)&&Math.abs(this.aim.x-e.lie.laneX)<4&&this.aim.y>=e.lie.laneY-1&&this.aim.y<e.lie.laneY+7)&&(i=`Too close. Aim farther upstream`),X(this.rv.depth,this.aim.x,this.aim.y)<.12&&(i=`Dry rock. Aim for water`,a=!1),l&&!u?(i=`Branches behind you`,a=!1,o=!0):u&&a&&(i=`Clean, with a roll cast`),this.ghost={trail:t.trail,verdict:i,good:a,bad:o,key:e,at:l&&!u?l:null}}},e3={verts:5982,tris:9636,p:0,n:47856,u:71784,si:95712,sw:119640,i:143568,bones:[{name:`Pelvis`,up:-1,at:[0,89.52,0]},{name:`Spine`,up:0,at:[0,101.54,-.16]},{name:`Spine1`,up:1,at:[0,116.85,-.86]},{name:`Spine2`,up:2,at:[0,132.12,-1.97]},{name:`Neck`,up:3,at:[0,152.08,-1.22]},{name:`Head`,up:4,at:[0,158.71,.81]},{name:`L_Clavicle`,up:3,at:[7.28,145.94,-2.36]},{name:`L_UpperArm`,up:6,at:[21.04,142.81,-2.54]},{name:`L_Forearm`,up:7,at:[41.61,122.99,-1.92]},{name:`L_Hand`,up:8,at:[58.76,104.56,8.09]},{name:`R_Clavicle`,up:3,at:[-7.28,145.94,-2.36]},{name:`R_UpperArm`,up:10,at:[-21.04,142.81,-2.54]},{name:`R_Forearm`,up:11,at:[-41.61,122.99,-1.92]},{name:`R_Hand`,up:12,at:[-58.76,104.56,8.09]},{name:`L_Thigh`,up:0,at:[8.84,89.52,0]},{name:`L_Calf`,up:14,at:[10.95,49.7,1.63]},{name:`L_Foot`,up:15,at:[11.7,10.16,-1.45]},{name:`R_Thigh`,up:0,at:[-8.84,89.52,0]},{name:`R_Calf`,up:17,at:[-10.95,49.7,1.63]},{name:`R_Foot`,up:18,at:[-11.7,10.16,-1.45]}]},t3=[`hat`,`shirt`,`vest`,`waders`],n3=(e,t,n,r,i,a,o,s,c,l,u,d=1)=>({id:e,name:t,price:n,rank:r,hat:i,band:a,shirt:o,check:s,vest:c,waders:l,boots:u,plaid:d}),r3={river:n3(`river`,`River clothes`,0,1,`#a8926a`,`#43291c`,`#c4ad82`,`#43291c`,`#6d6b45`,`#5d5a45`,`#3a3026`),meadow:n3(`meadow`,`Meadow`,60,1,`#8c9a6a`,`#4a5a2c`,`#e7dcc0`,`#7d8f55`,`#57683a`,`#7a6a4c`,`#4a3a28`),cutthroat:n3(`cutthroat`,`Slash of red`,90,2,`#7a5a34`,`#b8331d`,`#b8402a`,`#3a120c`,`#8a6a34`,`#6a5c40`,`#33261c`),ranger:n3(`ranger`,`Trail crew`,90,2,`#6b5a3a`,`#2c2216`,`#a89c78`,`#6b5a3a`,`#3f4a2e`,`#4a4a38`,`#2c2420`,0),heron:n3(`heron`,`Heron`,120,3,`#5f7684`,`#26343e`,`#c9d4d8`,`#5f7684`,`#4a5f6e`,`#54616a`,`#2a3238`,2),hopper:n3(`hopper`,`Hopper season`,120,3,`#c9a24a`,`#5a3a18`,`#d8b85a`,`#8a5a1c`,`#8a6a2c`,`#8c7a50`,`#4a3620`),dusk:n3(`dusk`,`Dusk`,150,4,`#4a4668`,`#c98a6a`,`#8a6f94`,`#3c3458`,`#3c4468`,`#46485c`,`#26242e`),snow:n3(`snow`,`First snow`,150,5,`#e6e4da`,`#8a3a2a`,`#d9d6ca`,`#8a3a2a`,`#8a3a2a`,`#6a7078`,`#3a3a3e`),harvest:n3(`harvest`,`Harvest`,180,5,`#8a4a22`,`#2c1a10`,`#c9702c`,`#5a2410`,`#5a3a22`,`#6a5638`,`#2f2218`),brookie:n3(`brookie`,`Brook trout`,220,6,`#38462c`,`#e0893a`,`#d8662c`,`#38462c`,`#2f3f2c`,`#3a4438`,`#f0ece0`,2),ink:n3(`ink`,`Moonless`,240,7,`#22262a`,`#8a9298`,`#34393f`,`#5a6268`,`#1c2024`,`#2a2e33`,`#131517`,0),storm:n3(`storm`,`Storm coming`,240,8,`#3a4a52`,`#e9b44c`,`#5a6c74`,`#2a363c`,`#e0b23a`,`#3a464c`,`#20282c`,0),rainbow:n3(`rainbow`,`Rainbow`,300,9,`#7c8c80`,`#c8566a`,`#d98a94`,`#7c8c80`,`#7e9088`,`#6c7a78`,`#3a4444`,2),canary:n3(`canary`,`Easy to find`,300,10,`#f07a2a`,`#22262a`,`#f0c02a`,`#c98a1c`,`#f07a2a`,`#3a4450`,`#22262a`,0),golden:n3(`golden`,`Golden trout`,400,11,`#d9a52c`,`#b8301c`,`#e0a83a`,`#b8301c`,`#a8281c`,`#7a5a24`,`#4a2a14`,2),legend:n3(`legend`,`Part of the river`,600,13,`#5f7a6a`,`#9fc4d2`,`#a8bcae`,`#4c6a5c`,`#3f5f58`,`#4a6660`,`#2c3c38`,1)},i3={brim:{id:`brim`,name:`Felt hat`,price:0,rank:1},cap:{id:`cap`,name:`Ball cap`,price:40,rank:1},bucket:{id:`bucket`,name:`Bucket hat`,price:60,rank:2},wide:{id:`wide`,name:`Wide brim`,price:80,rank:3},beanie:{id:`beanie`,name:`Wool hat`,price:80,rank:4},straw:{id:`straw`,name:`Straw hat`,price:120,rank:6}},a3=Object.keys(r3),o3=Object.keys(i3),s3=[`#f6d3b8`,`#e8b792`,`#d09a72`,`#a9734d`,`#7c4f33`,`#553424`],c3=(e,t)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e)),l3=.45,u3=class{feet=[1,-1].map(e=>({side:e,x:0,y:0,yaw:0,t:1,lift:0,pitch:0,fx:0,fy:0,fyaw:0}));weight=.5;landed=null;lead=-1;last=-1;rest=1;set=!1;home(e,t,n,r,i){let a=e.side*i.wide,o=e.side*i.ahead*.5,s=Math.cos(r),c=Math.sin(r);return{x:t+a*s+o*c,y:n-a*c+o*s}}step(e,t,n,r,i,a,o,s,c=0,l=0){if(this.landed=null,!this.set||Math.hypot(this.feet[0].x-t,this.feet[0].y-n)>5){this.set=!0;for(let e of this.feet)Object.assign(e,this.home(e,t,n,a,o),{yaw:a,t:1,lift:0,pitch:0});this.weight=.5}let u=Math.hypot(r,i),d=this.lead<0?1:I(1.7/(u*1.3+.01),.6,1),f=L(.42,.5,s)*d,p=L(.07,.15,s)*d,m=f+p*2,h=u?r/u:0,g=u?i/u:0;if(u<.3||s<.28)this.lead=-1;else if(this.lead<0&&s>.36){let e=this.feet.map(e=>(e.x-t)*c+(e.y-n)*l+((e.x-t)*h+(e.y-n)*g)*1.5);this.lead=e[0]>e[1]?0:1}let _=this.feet.find(e=>e.t<1);if(_){_.t=Math.min(1,_.t+e/(u>.3?f:.36));let c=_.t,l=this.home(_,t,n,a,o),d=(1-c)*f+m/2;if(l.x+=r*d,l.y+=i*d,this.lead>=0){let e=this.feet[+(_===this.feet[0])],t=(l.x-e.x)*h+(l.y-e.y)*g,n=this.feet[this.lead]===_?Math.max(t,l3)+.4:Math.min(t,-.45);l.x+=h*(n-t),l.y+=g*(n-t)}let p=1-(1-c)**2.2*(1+1.2*c);_.x=L(_.fx,l.x,p),_.y=L(_.fy,l.y,p),_.yaw=L(_.fyaw,c3(_.fyaw,a),p);let v=I(Math.hypot(_.x-_.fx,_.y-_.fy)+.35);_.lift=Math.sin(Math.PI*c**.8)*L(.5,.34,s)*v,_.pitch=Math.sin(Math.PI*Math.min(1,c*1.7))*.55*(1-c)*v,c>=1&&(_.lift=_.pitch=0,this.landed=_,this.rest=0)}else{this.rest+=e;let r=this.feet.map(e=>{let r=this.home(e,t,n,a,o);return Math.hypot(e.x-r.x,e.y-r.y)+Math.abs(c3(0,e.yaw-a))*.35}),i=u>.3,s=r[0]>r[1]?0:1;if(i&&this.last>=0&&r[1-this.last]>.12&&(s=1-this.last),this.rest>p&&r[s]>(i?this.rest>.5?.1:Math.max(.2,u*m/2*.8):.34)||r[s]>1.5){let e=this.feet[s];e.t=0,e.fx=e.x,e.fy=e.y,e.fyaw=e.yaw,this.last=s}}let v=this.feet.find(e=>e.t<1),y=v?v.side>0?0:1:u>.3&&this.last>=0?this.last===0?.62:.38:.5;this.weight+=(y-this.weight)*(1-Math.exp(-e*9))}},d3=`
precision highp float;
uniform sampler2D tMask,tSky,tA,tB; uniform vec4 uBox; uniform vec3 uSun,uCast,uSunCol,uSkyCol,uBounce,uHorizon,uZenith,uFog,uScatter,uAbsorb,uLeaf,uTurf,uStony; uniform float uSnow,uFogK,uMist,uSheen,uSoft,uTime,uMirror;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(mat2(.8,.6,-.6,.8)*p*2.1+7.)*.32+vn(mat2(.54,-.84,.84,.54)*p*4.3+3.)*.18; }
vec2 wuv(vec2 p){ return (p-uBox.xy)*uBox.zw; }
vec2 alongSun(vec3 P){ return P.xz-uCast.xz/uCast.y*max(P.y,0.); }
/** x: sun through the trees, y: sun past the rocks, z: open sky overhead */
vec3 shade(vec3 P){ vec2 m=texture(tMask,wuv(alongSun(P))).rg; float s=.28+.72*texture(tSky,wuv(P.xz)).r; return vec3(mix(m.x,.82,uSoft*.8),mix(m.y,.75,uSoft*.8),s); }
/** Far water and trees fade into the air; low mist drifts on the river. */
vec3 air(vec3 c,vec2 p,float up){
  float d=max(0.,-4.-p.y), f=1.-exp(-d*uFogK/88.); float m=fb(p*.035+vec2(uTime*.05,uTime*.03))*.65+fb(p*.09-vec2(uTime*.07,0.))*.35;
  float low=uMist*smoothstep(.34,.72,m)*exp(-max(up,0.)*.16)*(.03+.97*smoothstep(26.,-40.,p.y)); f=1.-(1.-f)*(1.-low*.85); return mix(c,uFog*(.92+.12*m),clamp(f,0.,.97)); }
`,Z={tMask:{value:null},tSky:{value:null},tA:{value:null},tB:{value:null},uBox:{value:new mo},uSun:{value:new q(-.62,.6,-.5)},uCast:{value:new q(-.62,.8,-.5)},uSunCol:{value:new J},uSkyCol:{value:new J},uBounce:{value:new J},uHorizon:{value:new J},uZenith:{value:new J},uFog:{value:new J},uFogK:{value:.5},uMist:{value:.2},uScatter:{value:new J},uAbsorb:{value:new q},uSheen:{value:1},uSoft:{value:0},uLeaf:{value:new J},uTurf:{value:new q(1,1,1)},uStony:{value:new q(1,1,1)},uSnow:{value:0},uTime:{value:0},uMirror:{value:1},uLean:{value:.45},uTurn:{value:new xa(1,0)},uExposure:{value:1},uShadowTint:{value:new J},uLightTint:{value:new J},uContrast:{value:1},uSat:{value:1},uVignette:{value:.3},uGrain:{value:.03},uBloom:{value:.1}},f3=e=>new J(e),p3=new J,m3=null;function h3(e,t){let n=u.light.keys,r=I(e,n[0].at,n[n.length-1].at),i=Math.max(0,n.findIndex((e,t)=>t<n.length-1&&r<=n[t+1].at)),a=n[i],o=n[i+1],s=I((r-a.at)/(o.at-a.at)),c=u.light.sky[t],l=e=>L(a[e],o[e],s),d=(e,t)=>e.copy(f3(a[t])).lerp(p3.copy(f3(o[t])),s),f=l(`sunHeight`)*Math.PI/180;Z.uSun.value.set(-.78*Math.cos(f),Math.sin(f),-.62*Math.cos(f)).normalize();let p=Math.max(f,.86);if(Z.uCast.value.set(-.78*Math.cos(p),Math.sin(p),-.62*Math.cos(p)).normalize(),d(Z.uSunCol.value,`sun`).multiplyScalar(l(`sunPower`)*c.sun),d(Z.uSkyCol.value,`sky`).multiplyScalar(l(`skyPower`)*c.ambient),d(Z.uFog.value,`fog`),d(Z.uHorizon.value,`horizon`),d(Z.uZenith.value,`zenith`),d(Z.uShadowTint.value,`shadows`),d(Z.uLightTint.value,`lights`),Z.uBounce.value.copy(Z.uSunCol.value).multiplyScalar(.07).add(p3.copy(Z.uSkyCol.value).multiplyScalar(.2)),Z.uFogK.value=l(`fogPower`)*c.fog,Z.uMist.value=l(`mist`)*c.mist,Z.uSoft.value=c.soft,Z.uExposure.value=l(`exposure`)*c.exposure,Z.uScatter.value.copy(f3(c.water)),Z.uAbsorb.value.fromArray(u.water.absorb).multiplyScalar(c.murk),Z.uSheen.value=u.water.sheen,Z.uLeaf.value.copy(f3(c.leaf)),m3){Z.uScatter.value.lerp(p3.copy(f3(m3.water)),.82),Z.uAbsorb.value.multiplyScalar(m3.clear);let[e,t,n]=m3.leaf;Z.uLeaf.value.r*=e,Z.uLeaf.value.g*=t,Z.uLeaf.value.b*=n;let r=m3.warm*.1;Z.uSunCol.value.r*=1+r,Z.uSunCol.value.b*=1-r,Z.uFogK.value*=m3.relief===`forest`?1.25:m3.relief===`chaparral`?.7:1}Z.uContrast.value=u.grade.contrast,Z.uSat.value=u.grade.saturation,Z.uVignette.value=u.grade.vignette,Z.uGrain.value=u.grade.grain,Z.uBloom.value=u.grade.glow}var g3=e3.bones.map(e=>new q(...e.at)),_3=e3.bones.map(e=>e.up),v3=q,y3=(e=0,t=0,n=0)=>new v3(e,t,n),b3=1.5,x3=6/178*b3,S3=(g3[14].distanceTo(g3[15])+g3[15].distanceTo(g3[16]))*.985,C3=e=>e<0?e*b3:e,w3=(e,t,n,r=0,i=0,a=0)=>({rod:y3(...e),line:y3(...t),lean:n,twist:r,crouch:i,side:a}),T3={idle:w3([30,108,32],[-18,104,26],.06),aim:w3([30,122,44],[-20,112,30],.12,.05,2),back:w3([40,176,4],[-26,118,26],-.12,.25,0,.04),forward:w3([30,140,62],[-30,98,14],.26,-.18,4),drift:w3([28,122,54],[-6,110,42],.12,-.04,3),mend:w3([36,158,40],[-14,112,34],.02,.12,2),fight:w3([22,146,34],[4,128,36],-.2,.05,8),eyes:w3([9,137,47],[-13,120,40],.04,.02,3),landed:w3([40,128,10],[-10,58,56],.5,.1,34),wade:w3([32,134,26],[-42,90,30],.15,0,2.5)},E3=`in vec4 si,sw; out vec3 vP,vN,vB; out vec2 vU; out float vK; uniform mat4 uB[${g3.length}]; uniform float uFlat;
void main(){ vec3 p=position.xyz*200.; vB=p; if(aK>6.5) p.z+=5.; if(abs(aK-2.)<.4) p+=normal.xyz*(1.5*smoothstep(-.6,1.4,vestAt(p))+1.1*smoothstep(.6,-.8,p.y-97.)*smoothstep(20.,60.,p.y)); if((abs(aK-2.)<.4||aK<.4)&&abs(p.x)>19.&&uv.x<.5){ vec2 w=sleeve(p); float in_=smoothstep(1.,10.,w.x)*smoothstep(54.5,50.,w.x); p+=normal.xyz*in_*(.9+1.5*exp(-pow((w.x-29.)/9.,2.))+1.1*exp(-pow((w.x-45.)/6.,2.))+1.5*(crease(w)-.45)); } mat4 m=uB[int(si.x)]*sw.x+uB[int(si.y)]*sw.y+uB[int(si.z)]*sw.z+uB[int(si.w)]*sw.w; vec4 w=modelMatrix*(m*vec4(p,1.)); vN=normalize(mat3(modelMatrix)*(mat3(m)*normal.xyz)); if(uFlat<.5&&w.y<0.){ float d=-w.y; w.y*=${(1/b3).toFixed(3)}; w.x+=sin(d*4.+uTime*2.6+w.z*2.)*.07*smoothstep(0.,.8,d); } vP=w.xyz; vU=uv; vK=aK; if(uFlat>.5){ float h=max(w.y-.05,0.); w.x-=uCast.x/uCast.y*h; w.z-=uCast.z/uCast.y*h; w.y=0.; } gl_Position=projectionMatrix*viewMatrix*w; }`,e6=`float vestAt(vec3 b){ float ax=abs(b.x), arm=mix(14.6,18.6,smoothstep(148.,128.,b.y)); arm=mix(arm,30.,smoothstep(127.,119.,b.y)); float e=min(arm-ax,min(b.y-99.,152.-b.y-ax*.1)); if(b.z>1.) e=min(e,ax-(b.y-121.)*.30); return e; }
// the sleeve: x is centimetres down the arm from the shoulder (elbow 28, wrist 54), y is the angle round it
vec2 sleeve(vec3 b){ vec2 q=vec2(abs(b.x)-21.,b.y-142.8); float a=dot(q,vec2(.707,-.707)), out_=dot(q,vec2(.707,.707)); return vec2(a,atan(b.z-mix(-2.5,8.,smoothstep(28.,56.,a)),out_+1.)); }
float crease(vec2 w){ return vn(vec2(w.x*.42+sin(w.y)*1.3,cos(w.y)*1.4+3.))*.6+vn(vec2(w.x*.95-cos(w.y)*1.1,sin(w.y)*1.8+9.))*.4; }`,t6=`in vec3 vP,vN,vB; in vec2 vU; in float vK; out vec4 o; uniform sampler2D tSkin; uniform vec3 uWear[9]; uniform vec3 uEye,uSkin,uCheck; uniform int uPlaid,uHat; uniform float uDim,uShow,uWet,uDip,uEyes;
float seam(float d,float w){ return 1.-smoothstep(w*.4,w,abs(d)); }
vec3 check(vec3 c,vec2 q){ if(uPlaid==0) return c; if(uPlaid==2) q.x=2.6; vec2 f=abs(fract(q/5.2)-.5)*5.2,w=max(fwidth(q),vec2(.02)); vec2 l=smoothstep(vec2(.62)+w,vec2(.62)-w,f)*smoothstep(3.,.8,max(w.x,w.y)); vec2 t=smoothstep(vec2(.12)+w,vec2(.12)-w,abs(f-1.35))*smoothstep(.8,.2,max(w.x,w.y)); if(uPlaid==2){ l.x=0.; t.x=0.; l.y*=1.5; } return mix(c,uCheck*1.5*(.6+.8*dot(c,vec3(.5))),clamp(l.x*.42+l.y*.42+(t.x+t.y)*.25,0.,.72)); }
/** Shirt sleeve: folds that run round the arm, a cuff, and a lit nap instead of a shine. */
vec3 cloth(vec3 b,inout vec3 N){ vec2 s=sleeve(b); float f=crease(s), h=.8; vec3 g=vec3(crease(sleeve(b+vec3(h*sign(b.x),0.,0.)))-f,crease(sleeve(b+vec3(0.,h,0.)))-f,crease(sleeve(b+vec3(0.,0.,h)))-f)/h; N=normalize(N-g*1.1);
  vec3 c=check(uWear[2]*(.58+.62*f),vec2(s.x,s.y*4.6)); float cuff=smoothstep(49.2,49.8,s.x); c=mix(c,uWear[2]*(.86+.14*f),cuff*.7); c*=1.-.45*seam(s.x-49.4,.5)-.35*seam(s.x-53.,.35); return c; }
void main(){ int k=int(vK+.5); if(k==1) k=vK<1.?0:2; if(k==3) k=4; bool top=k==5||k==6||k==7||k==8||(vB.y>143.&&abs(vB.x)<24.); if(top&&uEyes>.98) discard; if(uEyes>.5&&vB.x<-17.&&sleeve(vB).x>54.6) discard; vec3 N=normalize(vN),E=normalize(uEye-vP); if(!gl_FrontFacing) N=-N; vec3 t=texture(tSkin,vU).rgb; float l=dot(t,vec3(.3,.55,.15)); vec3 c=t*.62, b=vB; if(k==0){ if(b.y>170.) discard; c*=uSkin; } float gloss=0.; if(k==0){ float hi=max(t.r,max(t.g,t.b)),lo=min(t.r,min(t.g,t.b)); c=mix(c,vec3(.035,.022,.014),vU.x<.5?0.:smoothstep(.16,.06,hi-lo)*smoothstep(.22,.34,hi)*smoothstep(3.,-1.,b.z)); if(vU.x<.5&&abs(b.x)>17.){ float on=smoothstep(54.2,53.4,sleeve(b).x); vec3 M=N,sl=cloth(b,M); N=normalize(mix(N,M,on)); c=mix(c,sl*.5,on); c=mix(c,uWear[2]*.16,smoothstep(-.02,.03,t.b-t.r)*(1.-on)); } else if(vU.x<.5) c=check(uWear[2]*(.62+.6*l),b.xy)*.5; if(vU.x>=.5) c=mix(c,vec3(.040,.025,.015)*(.7+.6*vn(vec2(b.x*2.6,b.y*.5))),smoothstep(1.5,-1.5,b.z)*smoothstep(156.,159.5,b.y)); }
  if(k==2){ float w=max(fwidth(b.y),.05), ve=vestAt(b), ax=abs(b.x); bool back=b.z<1.; float fold=vn(vec2(b.x*.16+b.z*.1,b.y*.11))*.6+vn(vec2(b.x*.35,b.y*.42+b.z*.2))*.4, weave=vn(b.xy*3.1+b.z*2.)*.5+vn(b.xy*7.)*.5;
    N=normalize(N+vec3(vn(b.xy*.22)-.5,vn(b.yx*.19+7.)-.5,vn(b.zy*.2+3.)-.5)*.26);
    vec3 shirt=uWear[2]*(.62+.42*fold+.35*l); shirt*=1.-.16*seam(fract(b.x*.19+b.y*.02)-.5,.13)-.12*seam(fract(b.y*.19)-.5,.13);
    vec3 wad=uWear[1]*(.70+.40*fold+.12*weave); wad*=1.-.3*seam(b.x-sign(b.x)*(b.y>84.?0.:11.5),.5); wad=mix(wad,uWear[4]*.8,smoothstep(w,-w,abs(b.y-97.)-1.7)); wad=mix(wad,wad*.72,smoothstep(3.,-3.,b.y-46.)*.5); gloss=.10;
    vec3 vest=uWear[3]*(.72+.30*fold+.22*weave); float ln=back?max(seam(b.y-138.,.55),max(seam(max(ax-11.5,abs(b.y-113.)-9.5),.55),seam(b.y-118.,.4)*step(ax,11.5))):max(seam(max(abs(ax-10.5)-5.,abs(b.y-126.)-5.5),.5),max(seam(max(abs(ax-10.)-6.5,abs(b.y-108.)-6.),.5),seam(ax-.4,.5))); vest*=1.-.38*ln; vest=mix(vest,uWear[3]*.52,smoothstep(1.5,.7,ve));
    if(ax>17.&&b.y>99.) shirt=cloth(b,N); else shirt=check(uWear[2]*(.66+.40*fold+.22*l),vec2(b.x,b.y));
    c=mix(shirt,wad,smoothstep(w,-w,b.y-99.)); float iv=smoothstep(-w,w,ve); c=mix(c,vest,iv); c*=1.-.42*(1.-iv)*smoothstep(-2.6,0.,ve); gloss*=1.-iv; }
  else if(k==4) c=uWear[4]*(.7+.6*l); else if(k==5){ c=uWear[5]*(.80+.30*vn(b.xz*.9)+.12*vn(b.xz*5.)); float th=atan(b.x,b.z-3.); if(uHat==4){ float rib=.5+.5*cos(th*44.); c*=.70+.34*rib+.18*step(b.y,173.); } if(uHat==5){ float q=length(vec2(b.x,b.z-3.)); c*=.74+.30*smoothstep(.2,.8,.5+.5*sin(q*5.2))*(.7+.6*vn(vec2(th*26.,q*.8))); } } else if(k==7) c=uWear[7]*(.7+.5*vn(vec2(b.x*2.,b.y*.5))); else if(k>5) c=uWear[k];
  if(k<5){ float wl=uWet+.10*(vn(b.xz*.35+b.y*.05)-.5), wt=smoothstep(wl+.10,wl-.10,vP.y); c*=mix(1.,.66,wt); gloss+=.08*wt; } if(k>0) c*=.50; vec3 s=shade(vP); float sun=mix(s.x,1.,.35); float d=max(0.,dot(N,uSun)*.88+.12); float ao=k==8?1.:mix(.62,1.,clamp(N.y*.5+.6,0.,1.));
  vec3 col=c*(uSunCol*d*sun*.82+uSkyCol*(.62+.42*N.y)*ao*1.35+uBounce*2.0*(1.-N.y)); float ne=dot(N,E), rim=pow(1.-max(0.,ne),3.)*smoothstep(-.30,.0,ne)*smoothstep(-.75,.0,N.y); col+=(uHorizon*.12+uSunCol*.08*sun*max(0.,dot(N,normalize(vec3(uSun.x,.3,uSun.z)))))*rim; col+=uSunCol*gloss*pow(max(0.,dot(N,normalize(uSun+E))),18.)*sun; float a=1.;
  float lap=vP.y+.16*(vn(vP.xz*3.2+vec2(uTime*.7,-uTime*.5))-.5), under=smoothstep(.10,-.10,lap); vec3 T=exp(min(vP.y,0.)*1.4*uAbsorb), low=col*T*.72+uScatter*(uSkyCol*.55+uSunCol*.25*s.x)*(1.-T); col+=(uSkyCol*.018+uSunCol*.006*sun)*smoothstep(.22,.0,lap)*uDip; col=mix(col,low,under); a=mix(1.,mix(.80,.34,smoothstep(0.,-1.9,vP.y)),under); if(top) a*=1.-uEyes; o=vec4(air(col,vP.xz,vP.y)*uDim,a*uShow); }`,n6=e=>e===`river`?{...r3.river,...u.angler,check:u.angler.band}:r3[e],r6=e=>{let t=u.angler,n=n6(e.hat),r=n6(e.waders);return[`#ffffff`,r.waders,n6(e.shirt).shirt,n6(e.vest).vest,r.boots,n.hat,n.band,t.net,t.mesh].map(e=>new J(e))},i6=3,a6=[`brim`,`wide`,`cap`,`bucket`,`beanie`,`straw`];function o6(e,t,n,r){let i=r-i6,a=Math.hypot(t,i),o=Math.atan2(t,i),s=Math.max(0,a-12),c=R(11.5,14,a)*(1-R(177,179,n)),l=(e,t)=>[Math.sin(o)*e,t,Math.cos(o)*e+i6];return e===`wide`?l(a+s*.62*c,n-s*.05*c):e===`straw`?n>176&&a<13?l(Math.min(a*1.06,12.6),Math.min(n,181.5)):l(a+s*.42*c,n-s*.16*c):[t,n,r]}var s6=26,c6=[`cap`,`bucket`,`beanie`];function l6(e,t,n){let r=n/25*Math.PI*2,i=(e,t)=>[Math.sin(r)*e,t,Math.cos(r)*e*1.1+2],a=(e,n,r,a)=>{let o=t/e*Math.PI/2;return i(Math.sin(o)*n,r+Math.cos(o)*a)};if(e===`beanie`)return t<=17?a(17,12.5,171.5,13.8):t===18?i(12.6,174.6):i(13.2+Math.sin((t-19)/5*Math.PI)*.5,175.2-(t-19)/5*5.4);if(e===`bucket`){if(t<=8)return i(t/8*10.4,182.2-(t/8)**3*.9);if(t<=14){let e=(t-8)/6;return i(10.4+e*2.3,181.3-e*9)}let e=(t-14)/10;return i(12.7+e*6.4,172.3-e*6.2+e*e*.8)}if(t<=16)return a(16,12.4,171,13);let o=(t-16)/8,s=R(.35,.8,Math.cos(r)),c=Math.sin(r);return i(12.4+o*9.5*s,171-o*(2.2+c*c*5)*s)}function u6(e,t,n){let r=new Map,i=Array.from(n,(t,n)=>{let i=`${t>6?t:0}|${[0,1,2].map(t=>Math.round(e[n*4+t]/25)).join()}`;return r.has(i)||r.set(i,r.size),r.get(i)}),a=new Float32Array(r.size*3),o=new Float32Array(n.length*3),s=t=>new v3(e[t*4],e[t*4+1],e[t*4+2]);for(let e=0;e<t.length;e+=3){let n=s(t[e]),r=s(t[e+1]).sub(n).cross(s(t[e+2]).sub(n)).multiplyScalar(1e-6);for(let n=0;n<3;n++){let o=i[t[e+n]]*3;a[o]+=r.x,a[o+1]+=r.y,a[o+2]+=r.z}}return i.forEach((e,t)=>{let n=Math.hypot(a[e*3],a[e*3+1],a[e*3+2])||1;for(let r=0;r<3;r++)o[t*3+r]=a[e*3+r]/n}),o}var d6=class{has={hat:`river`,shirt:`river`,vest:`river`,waders:`river`,style:`brim`,skin:1};shape;recolour(){this.wear(this.has)}wear(e){let t=this.has.style,n=this.u,r=n6(e.shirt);this.has={...e};let i=r6(e);n.uWear.value.forEach((e,t)=>e.copy(i[t])),n.uPlaid.value=r.plaid,n.uCheck.value.set(r.check),n.uHat.value=a6.indexOf(e.style);let a=new J(s3[1]),o=new J(s3[e.skin]??s3[1]);if(n.uSkin.value.set(o.r/a.r,o.g/a.g,o.b/a.b),e.style===t)return;let{xyz:s,plain:c,kind:l,g:u}=this.shape,d=c6.includes(e.style),f=[],p=this.shape.tri;for(let t=0;t<l.length;t++)if(l[t]===5||l[t]===6){let n=f.length,r=[0,1,2].map(e=>c[t*4+e]/163.835),i=l[t]===5&&d?l6(e.style,Math.floor(n/s6),n%s6):d?[r[0]*(e.style===`bucket`?1.13:.6),e.style===`bucket`?172.4+(r[1]-171.4)*.6:r[1],(r[2]-3)*(e.style===`bucket`?1.1:.6)+2.4]:o6(e.style,r[0],r[1],r[2]);l[t]===5&&f.push(t);for(let e=0;e<3;e++)s[t*4+e]=Math.round(i[e]*163.835)}if(d){let e=Array.from(p).filter((e,t,n)=>l[n[t-t%3]]!==5);for(let t=0;t<24;t++)for(let n=0;n<25;n++){let r=f[t*s6+n],i=f[(t+1)*s6+n],a=f[t*s6+n+1],o=f[(t+1)*s6+n+1];e.push(r,i,a,a,i,o)}p=new Uint16Array(e)}u.setIndex(new ul(p,1)),u.attributes.position.needsUpdate=!0,u.attributes.normal.set(u6(s,p,l)),u.attributes.normal.needsUpdate=!0}group=new Ss;bones=g3.map(()=>new yo);pos=g3.map(e=>e.clone());rot=g3.map(()=>new Sa);now={...T3.idle,rod:T3.idle.rod.clone(),line:T3.idle.line.clone()};yaw=Math.PI;u;show(e){this.u.uShow.value=e,this.group.visible=e>.02}eyes(e){this.u.uEyes.value=e}get inside(){return this.u.uEyes.value}get sight(){return this.floor+160*x3}grip=y3();line=y3();wrist=y3();fore=y3();butt(e){let t=e.clone().normalize(),n=t.dot(this.fore),r=Math.sqrt(Math.max(0,1-n*n));return this.grip.clone().addScaledVector(t,-.05056179775280899*(n>0?L(3,15,R(.55,.95,r)):15))}constructor(e,t){let n=new eu,r=e.angler,i=e3.verts,a=new Int16Array(r,e3.p,i*4),o=new Float32Array(i),s=new Int16Array(i*4);for(let e=0;e<i;e++)o[e]=a[e*4+3],s.set([a[e*4],a[e*4+1],a[e*4+2],0],e*4);n.setAttribute(`position`,new ul(s,4,!0)),n.setAttribute(`aK`,new ul(o,1)),n.setAttribute(`normal`,new ul(u6(s,new Uint16Array(r,e3.i,e3.tris*3),o),3)),n.setAttribute(`uv`,new ul(new Uint16Array(r,e3.u,i*2),2,!0)),n.setAttribute(`si`,new ul(new Uint8Array(r,e3.si,i*4),4)),n.setAttribute(`sw`,new ul(new Uint8Array(r,e3.sw,i*4),4,!0)),n.setIndex(new ul(new Uint16Array(r,e3.i,e3.tris*3),1)),this.shape={xyz:s,tri:new Uint16Array(r,e3.i,e3.tris*3),kind:o,plain:s.slice(),g:n};let c=r6(this.has);this.u={...Z,tSkin:{value:e.tex[`angler-skin`]},uB:{value:this.bones},uWear:{value:c},uSkin:{value:new q(1,1,1)},uCheck:{value:new J(u.angler.band)},uPlaid:{value:1},uHat:{value:0},uEye:t,uDim:{value:1},uShow:{value:1},uWet:{value:0},uDip:{value:0},uFlat:{value:0},uEyes:{value:0}};let l=(e,t)=>{let r=new rd(n,new cf({glslVersion:ia,uniforms:{...this.u,uFlat:{value:e}},vertexShader:`${d3}in float aK;${e6}${E3}`,fragmentShader:d3+(e?`out vec4 o; uniform float uShow; void main(){ o=vec4(.0,.025,.03,.60*uShow); }`:e6+t6),side:2,transparent:!0,...t}));return r.frustumCulled=!1,this.group.add(r),r};l(1,{depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilFunc:517,stencilRef:1,stencilZPass:ta}).renderOrder=0,l(0,{colorWrite:!1}).renderOrder=2.9,l(0,{}).renderOrder=3}aimBone(e,t,n,r){this.pos[e].copy(t);let i=r.clone().sub(g3[e]).normalize(),a=n.clone().sub(t).normalize();this.rot[e].setFromUnitVectors(i,a)}reach(e,t,n,r,i,a){let o=g3[e].distanceTo(g3[t]),s=g3[t].distanceTo(g3[n]),c=i.clone().sub(r),l=I(c.length(),Math.abs(o-s)+1,o+s-.4);c.normalize();let u=(o*o-s*s+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-u*u)),f=a.clone().addScaledVector(c,-a.dot(c)).normalize(),p=r.clone().addScaledVector(c,u).addScaledVector(f,d),m=r.clone().addScaledVector(c,l);return this.aimBone(e,r,p,g3[t]),this.aimBone(t,p,m,g3[n]),this.pos[n].copy(m),m}gait=new u3;going={x:0,y:0};hipY=g3[0].y;floor=0;soaked=0;tilt=[0,0];shin=[y3(),y3()];legs=[null,null];get stepped(){return this.gait.landed}pose(e,t,n,r,i,a,o=0,s=1){let c=this.going,l=1-Math.exp(-e*8);c.x+=(i.x-c.x)*l,c.y+=(i.y-c.y)*l;let u=Math.hypot(c.x,c.y),d=R(.3,1.2,u),f=Math.max(0,-a.ground(n.x,n.y)),[p,m]=a.flow(n.x,n.y),h=Math.hypot(p,m),g=f>.05?Ev(f,h):0,_=T3[u>.4?`wade`:t]??T3.idle,v=this.now,y=1-Math.exp(-e*(t===`forward`?24:t===`back`?11:u>.4?5:9));v.rod.lerp(_.rod,y),v.line.lerp(_.line,y);for(let e of[`lean`,`twist`,`crouch`,`side`])v[e]=L(v[e],_[e],y);let b=Math.atan2(r.x-n.x,r.y-n.y)-this.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw+=b*(1-Math.exp(-e*(u>.4?3.4:6))),this.u.uDim.value=s;let x=Z.uTime.value,S=Math.sin(x*1.6)*.012,C=new Sa,w=new ns,T=Math.cos(this.yaw),E=Math.sin(this.yaw);this.gait.step(e,n.x,n.y,c.x,c.y,this.yaw,{wide:L(17,L(11,15,g),d)*x3,ahead:L(22,4,d)*x3},g,p/(h||1),m/(h||1));let D=C3(a.ground(n.x,n.y));this.floor+=(D-this.floor)*(Math.abs(D-this.floor)>2?1:1-Math.exp(-e*6));let O=this.gait.feet,k=O.map(e=>((e,t)=>({x:((e-n.x)*T-(t-n.y)*E)/x3,z:((e-n.x)*E+(t-n.y)*T)/x3}))(e.x,e.y)),A=O.map(e=>(C3(a.ground(e.x,e.y))-this.floor)/x3),j=this.gait.weight,ee={x:L(k[1].x,k[0].x,j),z:L(k[1].z,k[0].z,j)},M=I((k[0].z-k[1].z)/60,-1,1)*d,N=-M*.24,P=y3(I(ee.x*.22,-5,5),0,I(ee.z*.34,-9,9)-v.lean*14),F=g3[0].y-1.5-v.crouch;O.forEach((t,n)=>{let r=t.t<1?t.pitch:I((P.z-k[n].z-8)/26)*.75*d;this.tilt[n]+=(r-this.tilt[n])*(1-Math.exp(-e*13))}),O.forEach((e,t)=>{if(e.t<1&&e.t<.75)return;let n=g3[e.side>0?14:17],r=g3[e.side>0?16:19],i=this.tilt[t],a=Math.hypot(k[t].x-P.x-n.x,k[t].z+i*5-P.z);F=Math.min(F,A[t]+r.y+Math.sin(i)*15+Math.sqrt(Math.max(900,S3*S3-a*a)))}),this.hipY+=(F-this.hipY)*(1-Math.exp(-e*11)),P.y=this.hipY;let te=g*.24/(h||1),z=(-p*T+m*E)*te,B=(-p*E-m*T)*te,V=(j-.5)*.03*d;this.pos[0].copy(P),this.rot[0].setFromEuler(w.set(v.lean*.3+B*.5+d*.03,v.twist*.3+N,-z*.5+V));for(let e of[1,2,3]){let t=_3[e];this.pos[e].copy(g3[e]).sub(g3[t]).applyQuaternion(this.rot[t]).add(this.pos[t]),this.rot[e].copy(this.rot[t]).multiply(C.setFromEuler(w.set(v.lean*.3+B*.2+(e===3?S-o*.1:0),-v.twist*.35-N*.5,v.side*.3-z*.2-V*.4)))}for(let e of[4,5,6,10]){let t=_3[e];this.pos[e].copy(g3[e]).sub(g3[t]).applyQuaternion(this.rot[t]).add(this.pos[t]),this.rot[e].copy(this.rot[t]),e===5&&this.rot[e].multiply(C.setFromEuler(w.set(.16+d*.16-v.lean*.6-B,v.twist*.5+N*.5+Math.sin(x*.37)*.12,z)))}let ne=y3(P.x*.8,(P.y-g3[0].y+1.5+v.crouch)*.8,(P.z+v.lean*14)*.8),re=(e,t,n,r,i)=>{let a=_3[e],o=g3[e].clone().sub(g3[a]).applyQuaternion(this.rot[a]).add(this.pos[a]),s=this.reach(e,t,n,o,y3(-r.x,r.y-v.crouch*.6+S*40,r.z).add(ne),y3(i*.75,-.8,-.45));return this.rot[n].copy(this.rot[t]),s},ie=v.line.clone().add(y3(-d*g*9,d*(g*7+Math.abs(M)*3),-M*11)),ae=re(11,12,13,v.rod,-1),oe=re(7,8,9,ie,1);O.forEach((e,t)=>{let[n,r,i]=e.side>0?[14,15,16]:[17,18,19],a=g3[n].clone().sub(g3[0]).applyQuaternion(this.rot[0]).add(this.pos[0]),o=y3(k[t].x,A[t]+g3[i].y+e.lift/x3+Math.sin(this.tilt[t])*15,k[t].z+this.tilt[t]*5+g3[i].z);this.reach(n,r,i,a,o,y3(e.side*.22,0,1)),this.rot[i].setFromEuler(w.set(this.tilt[t],e.yaw-this.yaw,0,`YXZ`)),w.order=`XYZ`}),this.bones.forEach((e,t)=>e.compose(this.pos[t],this.rot[t],y3(1,1,1)).multiply(new yo().makeTranslation(-g3[t].x,-g3[t].y,-g3[t].z))),this.group.position.set(n.x,this.floor,n.y),this.group.scale.setScalar(x3),this.group.rotation.set(0,this.yaw,0),this.group.updateMatrixWorld(!0);let se=this.group.matrixWorld;this.fore.copy(ae).sub(this.pos[12]).normalize(),this.grip.copy(ae).addScaledVector(this.fore,8).applyMatrix4(se),this.fore.transformDirection(se),this.wrist.copy(ae).applyMatrix4(se),this.line.copy(oe).applyMatrix4(se),[[14,15,16],[17,18,19]].forEach((t,n)=>{let[r,i,a]=t.map(e=>this.pos[e].clone().applyMatrix4(se)),[o,s]=i.y>0?[i,a]:[r,i],c=this.shin[n];if(s.y>-.05){this.legs[n]=null;return}let l=s.clone().lerp(o,I(-s.y/(o.y-s.y))),u=this.legs[n],d=1-Math.exp(-e*12),f=l.distanceTo(c)>1||e<=0;this.legs[n]={x:l.x,y:l.z,vx:u&&!f?L(u.vx,(l.x-c.x)/e,d):0,vy:u&&!f?L(u.vy,(l.z-c.z)/e,d):0},c.copy(l)}),this.soaked=Math.max(this.soaked-e*.012,f*b3+.18),this.u.uWet.value=this.floor+this.soaked,this.u.uDip.value=R(.02,.12,f)}},f6=`in vec3 aPrev,aNext; in vec4 aCol; in vec2 aSide; out vec4 vC; out float vS; out vec3 vP; uniform vec2 uRes; uniform float uFlat;
vec3 f(vec3 p){ return uFlat>.5?vec3(p.x-uCast.x/uCast.y*p.y,0.,p.z-uCast.z/uCast.y*p.y):p; }
void main(){ mat4 m=projectionMatrix*viewMatrix; vec4 a=m*vec4(f(aPrev),1.),b=m*vec4(f(position),1.),c=m*vec4(f(aNext),1.); vec2 d=(c.xy/c.w-a.xy/a.w)*uRes; d=normalize(d+vec2(1e-6,0.)); vec2 n=vec2(-d.y,d.x); b.xy+=n*aSide.x*aSide.y/uRes*b.w; vC=aCol; vS=aSide.x; vP=position; gl_Position=b; }`,p6=`in vec4 vC; in float vS; in vec3 vP; out vec4 o; uniform float uFlat,uGlow,uDim; void main(){ if(uFlat>.5){ o=vec4(.0,.03,.03,.34*uDim*vC.a*smoothstep(1.,.3,abs(vS))); return; } vec3 s=shade(vP); float round_=sqrt(max(0.,1.-vS*vS)); vec3 L=uSkyCol*.8+uSunCol*mix(.35,1.,s.x)*(.35+.65*smoothstep(1.,-.7,vS))*.7; vec3 c=vC.rgb*mix(L,vec3(1.25),uGlow)*(.55+.45*round_); o=vec4(air(c,vP.xz,vP.y),vC.a*uDim); }`,m6=class{max;mesh;shadow;g=new eu;a;m;constructor(e,t,n=0,r=4){this.max=e;let i=t=>new ul(new Float32Array(e*2*t),t).setUsage(ra);this.a={position:i(3),aPrev:i(3),aNext:i(3),aCol:i(4),aSide:i(2)};for(let[e,t]of Object.entries(this.a))this.g.setAttribute(e,t);let a=[];for(let t=0;t<e-1;t++)a.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);this.g.setIndex(a),this.m=[0,1].map(e=>new cf({glslVersion:ia,uniforms:{...Z,uRes:t,uFlat:{value:e},uGlow:{value:n},uDim:{value:1}},vertexShader:d3+f6,fragmentShader:d3+p6,transparent:!0,side:2,depthWrite:!1,depthTest:e===0})),this.mesh=new rd(this.g,this.m[0]),this.shadow=new rd(this.g,this.m[1]),this.mesh.renderOrder=r,this.shadow.renderOrder=0,this.mesh.frustumCulled=this.shadow.frustumCulled=!1}set(e,t,n){let r=Math.min(e.length,this.max),{position:i,aPrev:a,aNext:o,aCol:s,aSide:c}=this.a;if(this.mesh.visible=this.shadow.visible=r>1,!(r<2)){for(let l=0;l<r;l++){let u=e[l],d=e[Math.max(0,l-1)],f=e[Math.min(r-1,l+1)],p=u.c??t;for(let e of[0,1]){let t=l*2+e;i.setXYZ(t,u.x,u.up,u.y),a.setXYZ(t,d.x,d.up,d.y),o.setXYZ(t,f.x,f.up,f.y),s.setXYZW(t,p.r,p.g,p.b,u.a??1),c.setXY(t,e?1:-1,u.w*n)}}for(let e of Object.values(this.a))e.needsUpdate=!0;this.g.setDrawRange(0,(r-1)*6)}}hide(){this.mesh.visible=this.shadow.visible=!1}dim(e){for(let t of this.m)t.uniforms.uDim.value=e}},h6=q,g6=6/178*b3,_6=[],v6=(e,t,n,r,i)=>_6.push({a:e,b:t,r:n,q:r,k:i}),y6=[3.2,1.3,-.55,-2.25],b6=[.9,.94,.9,.78],x6=[2.3,.1,-7];y6.forEach((e,t)=>{let n=b6[t],r=t===3?.92:1,i=[3.05,1.55-t*.22,e+.1],a=[3.15*r,-1.35*r,e+.35],o=[.75,-2.55*r,e+.3],s=[-1.75,-1.25,e+.2];v6([2.1+t*.25,.75-t*.6,-6.6],i,1.25,n*1.12,.95),v6(i,a,n*1.1,n,.3),v6(a,o,n,n*.92,.22),v6(o,s,n*.92,n*.8,.2)}),v6([1.5,.9,-6],[1.25,1.75,-2.7],1.55,1.25,1.1),v6([1.25,1.75,-2.7],[.55,2.3,.3],1.2,.98,.45),v6([.55,2.3,.3],[.05,2.02,3],.98,.8,.2),v6([1.7,.4,-7],[1.8,.5,-15],1.9,2.2,.9),v6([2.8,-.4,-7],[2.8,-.3,-15],1.8,2.2,.9);var S6=(e,t,n,r)=>{let i=e.b[0]-e.a[0],a=e.b[1]-e.a[1],o=e.b[2]-e.a[2],s=t-e.a[0],c=n-e.a[1],l=r-e.a[2],u=I((s*i+c*a+l*o)/(i*i+a*a+o*o));return Math.hypot(s-i*u,c-a*u,l-o*u)-L(e.r,e.q,u)};function C6(e,t,n){let r=9;for(let i of _6){let a=S6(i,e,t,n),o=i.k,s=I(.5+.5*(r-a)/o);r=L(r,a,s)-o*s*(1-s)}return Math.max(r,1.24-Math.hypot(e,t)-(n<-6?9:0))}function w6(e,t,n,r){let i=[],a=[],o=[];e.forEach(([o,s],c)=>{let l=e[Math.max(0,c-1)],u=e[Math.min(e.length-1,c+1)],d=u[0]-l[0],f=u[1]-l[1],p=Math.hypot(d,f)||1;for(let e=0;e<=t;e++){let c=e/t*Math.PI*2,l=Math.cos(c),u=Math.sin(c),m=d/p,h=-f/p;i.push(...n?[r[0]+o,r[1]+u*s,r[2]+l*s]:[r[0]+l*s,r[1]+u*s,r[2]+o]),a.push(...n?[h,u*m,l*m]:[l*m,u*m,h])}});let s=t+1;for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let t=n*s+e;o.push(t,t+1,t+s,t+1,t+s+1,t+s)}return{pos:i,nor:a,tri:o}}var T6=[0,-5.4,-12.2],E6=`in float aK; out vec3 vP,vN,vB; out float vK; uniform mat3 uBend; void main(){ vec3 p=position,n=normal; if(aK<.5){ float w=smoothstep(-4.,-9.,p.z); vec3 piv=vec3(${x6.join(`,`)}); p=mix(p,uBend*(p-piv)+piv,w); n=normalize(mix(n,uBend*n,w)); } vB=position; vK=aK; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*w; }`,eb=`in vec3 vP,vN,vB; in float vK; out vec4 o; uniform vec3 uEye,uSkin,uFrame; uniform float uShow,uSpin;
float ell(vec3 p,vec3 c,vec3 r){ return length((p-c)/r); }
void main(){ vec3 N=normalize(vN),E=normalize(uEye-vP),b=vB,c; float gloss=.05,pw=16.; int k=int(vK+.5);
 if(k==0){ float n=fb(b.xy*1.3+b.z*.9),fine=vn(vec2(b.z*3.1,b.y*3.+b.x*3.)); c=uSkin*(.84+.22*n+.08*fine);
  float knob=0.; ${y6.map((e,t)=>`knob=max(knob,smoothstep(1.5,.4,ell(b,vec3(3.9,${(1.75-t*.22).toFixed(2)},${(e+.1).toFixed(2)}),vec3(1.)))); knob=max(knob,.8*smoothstep(1.3,.4,ell(b,vec3(4.0,-1.5,${(e+.35).toFixed(2)}),vec3(1.))));`).join(` `)} knob=max(knob,.7*smoothstep(1.5,.5,ell(b,vec3(.6,3.2,.3),vec3(1.)))); c*=mix(vec3(1.),vec3(1.10,.86,.80),knob); c*=1.-.16*knob*smoothstep(.35,.75,vn(vec2(b.z*2.2,(b.y+b.x)*7.)));
  float nail=smoothstep(1.06,.94,ell(b,vec3(.05,2.95,2.75),vec3(.62,.42,.92))); c=mix(c,uSkin*1.22+vec3(.05,.035,.03),nail); gloss=mix(.07,.28,nail); pw=mix(14.,46.,nail); }
 else if(k==1){ float g=vn(b.xy*3.+b.z*1.7),ring=smoothstep(.10,.0,abs(fract(b.z/1.27)-.5)*1.27); c=vec3(.46,.285,.145)*(.84+.24*g); c*=1.-.14*ring; c*=1.-.26*smoothstep(.70,.86,vn(vec2(b.z*4.6,atan(b.y,b.x)*7.))); }
 else if(k==2){ c=vec3(.13,.055,.026)*(.7+.6*vn(vec2(b.z*.6,atan(b.y,b.x)*6.))); gloss=.5; pw=40.; }
 else { vec2 q=b.yz-vec2(${T6[1]},${T6[2]}); float r=length(q),a=atan(q.x,q.y)+uSpin; c=uFrame*(.8+.3*vn(vec2(r*9.,a*.6))); bool face=abs(vN.y)<2.&&r<3.75&&abs(b.x)>1.2; if(face){ vec2 h=vec2(fract(a/6.2832*8.)-.5,0.); float hole=length(vec2(h.x*r*.785,r-2.5))-.55; c=mix(c,vec3(.012),smoothstep(.05,-.05,hole)); c*=1.-.5*smoothstep(.12,.0,abs(r-3.55)); } if(k==4) c=vec3(.62,.54,.34)*(.8+.3*vn(vec2(b.x*8.,a*3.))); gloss=k==4?.08:.45; pw=30.; }
 vec3 s=shade(vP); float sun=mix(s.x,1.,.35),d=max(0.,dot(N,uSun)*.88+.12); float tuck=k==0?smoothstep(-3.8,.6,b.y+.35*b.x)*.55+.45:1.; if(k==1) tuck=mix(.45,1.,smoothstep(3.6,5.6,abs(b.z-.6)+max(0.,b.y)*.6));
 vec3 col=c*(uSunCol*d*sun*.82+uSkyCol*(.62+.42*N.y)*1.35+uBounce*2.*(1.-N.y))*tuck; if(k==0) col+=c*vec3(.9,.25,.12)*uSunCol*sun*.18*smoothstep(-.5,.2,dot(N,uSun))*smoothstep(.45,-.1,dot(N,uSun));
 col+=(uHorizon*.10)*pow(1.-max(0.,dot(N,E)),3.)*tuck+uSunCol*gloss*pow(max(0.,dot(N,normalize(uSun+E))),pw)*sun*tuck; o=vec4(col,uShow); }`,tb=class{mesh;u;spin=0;constructor(e){let t=[{...function(){let e=[-3.3,-4.2,-14.4],t=[25,24,54],n=(e,n,r)=>e+t[0]*(n+t[1]*r),r=new Float32Array(t[0]*t[1]*t[2]),i=new Int32Array(r.length).fill(-1),a=[],o=[],s=[];for(let i=0;i<t[2];i++)for(let a=0;a<t[1];a++)for(let o=0;o<t[0];o++)r[n(o,a,i)]=C6(e[0]+o*.36,e[1]+a*.36,e[2]+i*.36);for(let s=0;s<t[2]-1;s++)for(let c=0;c<t[1]-1;c++)for(let l=0;l<t[0]-1;l++){let t=0,u=0,d=0,f=0,p=e=>r[n(l+(e&1),c+(e>>1&1),s+(e>>2))];for(let[e,n]of[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){let r=p(e),i=p(n);if(r<0==i<0)continue;let a=r/(r-i);t++,u+=L(e&1,n&1,a),d+=L(e>>1&1,n>>1&1,a),f+=L(e>>2,n>>2,a)}if(!t)continue;let m=e[0]+(l+u/t)*.36,h=e[1]+(c+d/t)*.36,g=e[2]+(s+f/t)*.36,_=new h6(C6(m+.05,h,g)-C6(m-.05,h,g),C6(m,h+.05,g)-C6(m,h-.05,g),C6(m,h,g+.05)-C6(m,h,g-.05)).normalize();i[n(l,c,s)]=a.length/3,a.push(m,h,g),o.push(_.x,_.y,_.z)}let c=[1,t[0],t[0]*t[1]];for(let e=1;e<t[2]-1;e++)for(let a=1;a<t[1]-1;a++)for(let o=1;o<t[0]-1;o++){let t=n(o,a,e);for(let e=0;e<3;e++){if(r[t]<0==r[t+c[e]]<0)continue;let n=c[(e+1)%3],a=c[(e+2)%3],o=[i[t],i[t-n],i[t-n-a],i[t-a]];o.some(e=>e<0)||s.push(o[0],o[1],o[2],o[0],o[2],o[3])}}return{pos:a,nor:o,tri:s}}(),k:0},{...w6([[-8.2,0],[-8.2,1.2],[-7.4,1.32],[-5,1.22],[-1,1.3],[2,1.24],[5,1.12],[7,.98],[8.6,.74],[8.7,.5],[9.4,.42],[12,.36],[12,0]],20,!1,[0,0,0]),k:1},{...w6([[-16.4,0],[-16.4,1.05],[-15.9,1.15],[-9,1.12],[-8.2,1.18]],18,!1,[0,0,0]),k:2},{...w6([[-1.75,0],[-1.75,3.7],[-1.6,4.1],[-1.35,4.15],[-1.2,3.75]],36,!0,T6),k:3},{...w6([[1.2,3.75],[1.35,4.15],[1.6,4.1],[1.75,3.7],[1.75,0]],36,!0,T6),k:3},{...w6([[-1.25,3.45],[0,3.6],[1.25,3.45]],36,!0,T6),k:4},{...w6([[-3.1,0],[-3.1,.5],[-2.4,.62],[-1.75,.45]],12,!0,[0,T6[1]+2.4,T6[2]+1.2]),k:1},{...w6([[-.6,.5],[.6,.5]],8,!0,[0,-1.5,T6[2]]),k:3}],n=[],r=[],i=[],a=[];for(let e of t){let t=n.length/3;for(let t of e.pos)n.push(t);for(let t of e.nor)r.push(t);for(let t=0;t<e.pos.length/3;t++)i.push(e.k);for(let n of e.tri)a.push(n+t)}let o=new eu;o.setAttribute(`position`,new pl(n,3)),o.setAttribute(`normal`,new pl(r,3)),o.setAttribute(`aK`,new pl(i,1)),o.setIndex(a),this.u={...Z,uEye:e,uSkin:{value:new J},uFrame:{value:new J(`#3a4a4c`)},uShow:{value:0},uSpin:{value:0},uBend:{value:new Ta}},this.mesh=new rd(o,new cf({glslVersion:ia,uniforms:this.u,vertexShader:d3+E6,fragmentShader:d3+eb,side:2,transparent:!0})),this.mesh.renderOrder=3.1,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.matrixAutoUpdate=!1,this.tint(1)}tint(e){this.u.uSkin.value.set(s3[e]??s3[1]).multiplyScalar(.62),this.u.uFrame.value.set(u.angler.boots)}hide(){this.mesh.visible=!1}hold(e,t,n,r,i,a){let o=n.clone().normalize(),s=r.clone().cross(o).normalize(),c=o.clone().cross(s),l=e.clone();for(let[e,t]of[[c,x6[0]],[s,x6[1]],[o,x6[2]]])l.addScaledVector(e,-t*g6);this.mesh.matrix.makeBasis(c,s,o).scale(new h6(g6,g6,g6)).setPosition(l),this.mesh.matrixWorldNeedsUpdate=!0,this.mesh.visible=i>.02,this.u.uShow.value=R(0,1,i),this.spin+=a,this.u.uSpin.value=this.spin;let u=new h6(-t.dot(c),-t.dot(s),-t.dot(o)),d=new Sa().setFromUnitVectors(new h6(.05,.02,-1).normalize(),u.normalize());return this.u.uBend.value.setFromMatrix4(new yo().makeRotationFromQuaternion(d)),l}},nb=-160,rb=new mo(-44,nb,1/136,1/256),ib=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function ab(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return L(L(ib(n,r),ib(n+1,r),o),L(ib(n,r+1),ib(n+1,r+1),o),s)}var ob=(e,t)=>ab(e,t)*.55+ab(e*2.1+7,t*2.1+3)*.3+ab(e*4.3+1,t*4.3+9)*.15,sb=class{rv;L;R;filled;mean;deep;s;constructor(e){this.rv=e;let t=N(e.seed+71),n=(e.left[0]+e.right[0])/2,r=(e.right[0]-e.left[0])/2,i=(e.left[0]+e.right[0]-e.left[4]-e.right[4])/8;this.s=e.seed%997,this.L=new Float32Array(257),this.R=new Float32Array(257);let a=t()<.5?-1:1,o=11+t()*5,s=27+t()*6;for(let t=0;t<257;t++){let c=t+nb;if(c<0){let e=-c,l=n+i*9*(1-Math.exp(-e/9))+a*o*(1-Math.cos(e/s))*R(0,30,e)*.8,u=L(r,13.5,R(0,60,e))*(1+.1*Math.sin(e/11));this.L[t]=l-u,this.R[t]=l+u}else{let n=Math.min(79,c);this.L[t]=e.left[n],this.R[t]=e.right[n]}}let c=this.filled=e.depth.slice(),l=new Uint8Array(3840),u=0,d=0,f=0;for(let t=0;t<80;t++)for(let n=0;n<48;n++){let r=t*48+n,i=n+.5,a=t+.5;i<=e.left[t]||i>=e.right[t]||(c[r]===0||e.rocks.some(e=>Math.hypot(i-e.x,a-e.y)<e.r+.4)?l[r]=1:(u+=e.speed[r],f+=c[r],d++))}this.mean=u/d,this.deep=f/d;for(let e=0;e<60;e++)for(let e=1;e<79;e++)for(let t=1;t<47;t++){let n=e*48+t;l[n]&&(c[n]=(c[n-1]+c[n+1]+c[n-48]+c[n+48])/4||this.deep)}}row(e,t){let n=I(t-nb,0,e.length-1.001),r=Math.floor(n);return L(e[r],e[r+1],n-r)}left(e){return this.row(this.L,e)}right(e){return this.row(this.R,e)}sd(e,t){let n=Math.min(e-this.left(t),this.right(t)-e);return n+(ob(e*.42+this.s,t*.42)-.5)*2.1*R(7,1,Math.abs(n))}depth(e,t,n=this.sd(e,t)){if(n<=0)return 0;let r=this.left(t),i=this.right(t),a=I((e-r)/(i-r));return L(this.deep*1.15*(.25+1.1*(Math.min(a,1-a)*2)**.7),t>-8?Math.max(.25,X(this.filled,I(e,r+.8,i-.8),I(t,.5,79))):0,R(-8,0,t))*R(-.2,1.7,n)}ground(e,t){let n=this.sd(e,t);if(n>0)return-this.depth(e,t,n)+(ob(e*.9,t*.9)-.5)*.3*R(0,1.5,n);let r=-n,i=this.rv.undercut,a=i&&(e<(this.left(t)+this.right(t))/2?-1:1)===i.side?R(i.y0-6,i.y0+4,t)*(1-R(i.y1-4,i.y1+8,t)):0,o=I(ab(t*.05+this.s,e<24?3:9)*1.5-.25),s=L(L(8,4,o),1.2,a),c=L(1.1,2,o)+a*.6;return R(0,1.6,r)*.22+R(L(1,.1,Math.max(a,o*.7)),s,r)*c+(Math.max(0,r-9)/10)**1.35*3.4+(ob(e*.35,t*.35)-.5)*1.3*R(1,6,r)}flow(e,t){let n=I(t,.5,75),r=I(e,.5,47.5),i=R(-10,0,t),a=this.left(t),o=this.right(t),s=I((e-a)/(o-a)),c=this.mean*1.25*R(0,.22,Math.min(s,1-s));return[L(c*((this.left(t+2)+this.right(t+2)-this.left(t-2)-this.right(t-2))/8),X(this.rv.u,r,n),i),L(c,X(this.rv.v,r,n),i)]}textures(){let e=new Float32Array(557056),t=new Float32Array(557056),n=rm.toHalfFloat;for(let n=0;n<512;n++)for(let r=0;r<272;r++){let i=-44+(r+.5)/2,a=nb+(n+.5)/2,o=(n*272+r)*4,s=this.sd(i,a);if(t[o]=s,s<-3)continue;let[c,l]=this.flow(i,a),u=I(i,.5,47.5),d=I(a,.5,75),f=R(-10,0,a),p=R(.52,.74,ob(a*.06+this.s,i*.012))*(.3+.7*R(.35,.65,ob(i*.28+7,a*.09)))*.55*R(0,4,s);e[o]=c,e[o+1]=l,e[o+2]=this.depth(i,a,s),e[o+3]=L(p,X(this.rv.white,u,d)*R(82,66,a),f),t[o+1]=X(this.rv.seam,u,d)*f,t[o+2]=X(this.rv.food,u,d)*f,t[o+3]=X(this.rv.weed,u,d)*f}return[e,t].map(e=>{let t=new ad(Uint16Array.from(e,n),272,512,Tn,_n);return t.minFilter=t.magFilter=sn,t.needsUpdate=!0,t})}},cb=`out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,lb=`${d3}in vec3 vP; out vec4 o;
uniform sampler2D tPlate,tMirror,tWave,tFoamTex,tCaust,tFoam; uniform vec2 uRes; uniform vec3 uEye; uniform vec4 uRing[10]; uniform vec4 uLeg[2],uFly; uniform float uGlass,uDrain,uFoamHint,uSeamHint,uFlowT,uCalm,uLow; uniform vec2 uTurn;
vec2 turned(vec2 q){ return vec2(q.x*uTurn.x+q.y*uTurn.y,-q.x*uTurn.y+q.y*uTurn.x); }
vec3 wave(vec2 u){ return texture(tWave,u).xyz*2.-1.; }
void main(){
  vec2 p=vP.xz,q=wuv(p); vec4 B=texture(tB,q); if(B.x<-.35) discard; vec4 A=texture(tA,q); vec2 v=A.xy; float dep=A.z,white=A.w,sp=length(v),t=uFlowT; vec2 uv=gl_FragCoord.xy/uRes, dir=v/max(sp,.05);
  float ft=length(vec2(dFdx(p.x),dFdx(p.y))); // feet per pixel: fades out detail too fine to draw
  // two copies of each ripple pattern take turns being carried downstream
  float Pd=2.1,ph=vn(p*.11)*1.7, a1=fract(t/Pd+ph),a2=fract(a1+.5),m=abs(1.-2.*a1); vec2 s1=p-v*a1*Pd,s2=p-v*a2*Pd; float r1=floor(t/Pd+ph),r2=floor(t/Pd+ph+.5);
  vec2 j1=vec2(h1(vec2(r1,3.)),h1(vec2(r1,8.))),j2=vec2(h1(vec2(r2,5.)),h1(vec2(r2,1.)))+.4;
  vec3 w1=mix(wave(s1/15.+j1),wave(s2/15.+j2),m), w2=mix(wave(s1.yx/6.3+j1.yx),wave(s2.yx/6.3+j2.yx),m).yxz, w3=wave(p/27.+vec2(t*.012,t*.02));
  float quick=smoothstep(.5,3.4,sp), rough=mix(.10,1.,quick)*(1.-.35*uGlass), thin=smoothstep(.02,.5,dep);
  vec3 w4=mix(wave(s1/2.3+j1.yx),wave(s2/2.3+j2.yx),m)*.55*rough; vec2 n=(w1.xy*.62+w2.xy*.62)*rough+w3.xy*.10;
  // standing waves: stay put while the water runs through them
  vec2 st=vec2(dot(p,vec2(-dir.y,dir.x))/7.5,dot(p,dir)/2.9); vec3 sw=wave(st*.5+vec2(sin(t*.9+p.x*.3)*.02,t*.03)); float chop=smoothstep(.12,.6,white)+quick*.22; n+=(dir*sw.y+vec2(-dir.y,dir.x)*sw.x*.35)*chop*.75;
  vec2 e=vec2(.8*uBox.z,.8*uBox.w); float gx=texture(tA,q+vec2(e.x,0)).w-texture(tA,q-vec2(e.x,0)).w, gy=texture(tA,q+vec2(0,e.y)).w-texture(tA,q-vec2(0,e.y)).w; n+=vec2(gx,gy)*.55;
  float ringF=0.; for(int i=0;i<10;i++){ vec4 R=uRing[i]; if(R.w<=0.) continue; vec2 d=p-R.xy; float l=length(d),r=R.z*2.1; if(l>r+1.2) continue; float env=exp(-pow((l-r*.72)/(.34*r+.16),2.))*exp(-R.z*1.35), k=cos((l-r)*6.2831/(.42+.26*R.z)); n+=d/max(l,.05)*k*env*R.w*.95; ringF+=max(0.,k)*env*R.w; }
  float tear=0.; for(int i=0;i<2;i++){ // each of the angler's legs parts the current: water piles up in front, a V trails behind, and the slick between is calm. zw: the river's speed past that leg
    vec4 G=uLeg[i]; float ws=length(G.zw); if(ws<.02) continue; vec2 d=p-G.xy,fl=G.zw/ws; if(dot(d,d)>70.) continue; float al=dot(d,fl),cr=dot(d,vec2(-fl.y,fl.x)),l=length(d); ws=min(ws*.42,1.35);
    float rag=vn(vec2(cr*3.1,al*1.7-uTime*(1.5+ws*2.))+float(i)*9.), V=exp(-pow((abs(cr)-.40-max(al,0.)*.27)/(.20+.075*max(al,0.)),2.))*smoothstep(-.5,.2,al)*exp(-max(al,0.)/(1.5+1.5*ws))*(.35+1.1*rag); float bow=exp(-pow((l-.52)/.17,2.))*smoothstep(.15,-.4,al); float slick=exp(-pow(cr/(.30+al*.12),2.))*smoothstep(.0,.5,al)*exp(-max(al,0.)/2.2); n*=1.-.55*slick*min(ws,1.);
    n+=vec2(-fl.y,fl.x)*sign(cr)*V*ws*.5-fl*bow*ws*.7; n+=d/max(l,.1)*cos(l*8.5-uTime*5.)*exp(-pow((l-.8)/.42,2.))*.22*ws; n+=(vec2(vn(p*3.3+uTime*1.3),vn(p.yx*3.3-uTime*1.1))-.5)*slick*ws*.55; tear+=(V*1.1+bow*.9+slick*rag*1.3)*ws*smoothstep(.12,.9,ws); ringF+=(V*.5+bow*.5)*ws; }
  if(uFly.w>.01){ vec2 d=p-uFly.xy; float an=uFly.z; vec2 f=vec2(cos(an),sin(an)); float al=dot(d,f),cr=dot(d,vec2(-f.y,f.x)); float V=exp(-pow((abs(cr)-al*.42)/.12,2.))*smoothstep(-.1,.2,al)*exp(-max(al,0.)/1.9); n+=vec2(-f.y,f.x)*sign(cr)*V*uFly.w*1.4; ringF+=V*uFly.w*1.3; }
  n*=thin*(1.-uDrain)*(1.-.62*uCalm); vec3 N=normalize(vec3(-n.x*.5,1.,-n.y*.5));
  // the bed, bent and tinted by the water above it
  vec2 Ns=turned(N.xz); vec2 off=vec2(-Ns.x,Ns.y*mix(.8,.12,uLow))*min(dep,3.2)*mix(.6,1.25,quick)/(ft*uRes)*mix(1.,.45,uLow); vec4 bed=texture(tPlate,uv+off); if(bed.a<.9) bed=texture(tPlate,uv); vec4 raw=texture(tPlate,uv);
  vec3 s=shade(vec3(p.x,0.,p.y)); float sun=s.x*mix(s.y,1.,.3);
  float c1=texture(tCaust,p*.21+n*.02+vec2(t*.02,t*.05)).r,c2=texture(tCaust,p*.17+n*.02+vec2(-t*.03,t*.035)+.4).r, ca=min(c1,c2); bed.rgb*=1.+(ca*3.4-.45)*sun*(1.-uSoft)*smoothstep(.1,.8,dep)*exp(-dep*.32)*(1.-uDrain);
  float D=dep*(1.-uDrain); vec3 T=exp(-max(D-.12,0.)*uAbsorb*mix(1.12,.86,uGlass)); vec3 light=uSkyCol*.55*s.z+uSunCol*.30*sun*(1.-uSoft*.4);
  vec3 col=bed.rgb*T*.93+uScatter*light*(1.-T);
  // sky and trees on the surface
  vec3 E=normalize(uEye-vP); float f=.028+.97*pow(1.-max(0.,dot(N,E)),4.2); vec2 ns=turned(n)*mix(1.,.7,uLow); vec4 mr=texture(tMirror,uv+vec2(ns.x*.030,-ns.y*.045)); vec3 sky=mix(uHorizon,uZenith,clamp(.42+n.y*.9+.25*(vn(p*.05+t*.03)-.5),0.,1.)); vec3 refl=mix(sky*1.05,mr.rgb,mr.a);
  float sheen=(f*2.3+.055*smoothstep(-.1,.9,-n.y+w1.z*.25)*rough*1.7)*uSheen*mix(1.,.35,uGlass)*(1.-uDrain)*smoothstep(0.,.35,dep); col=mix(col,refl,clamp(sheen,0.,mix(.62,.80,uLow)));
  col*=1.+clamp(dot(n,normalize(uSun.xz))*-.34-n.y*.12,-.38,.55)*rough*mix(.55,1.,sun)*(1.-uDrain); // lit and shaded faces of waves
  vec3 Hh=normalize(uSun+E); float gl=pow(max(0.,dot(normalize(vec3(-(n.x+w4.x)*1.05,1.,-(n.y+w4.y)*1.05)),Hh)),420.); col+=uSunCol*gl*3.2*sun*(1.-uSoft)*(1.-uSoft)*(1.-uGlass*.6)*(1.-uDrain);
  // foam: thick where the simulation makes it, torn into lace as it travels
  float fo=texture(tFoam,q).r; vec3 l1=mix(texture(tFoamTex,s1/vec2(10.,19.)+j1).rgb,texture(tFoamTex,s2/vec2(10.,19.)+j2).rgb,m),l2=mix(texture(tFoamTex,s1/vec2(4.6,8.)+j1.yx).rgb,texture(tFoamTex,s2/vec2(4.6,8.)+j2.yx).rgb,m); float lace=l1.r*.55+l2.g*.45;
  float den=clamp(fo*1.05+white*.72+ringF*.22+tear*.62,0.,.94); den+=.10*(l2.b-.5); float fm=smoothstep(1.0-den*.72,1.34-den*.80,lace+.10*sw.z*chop)*thin*(1.-uDrain); fm=max(fm,smoothstep(.72,1.,ringF)*.35); fm=max(fm,smoothstep(.55,1.3,tear*(.55+lace))*.55*thin*(1.-uDrain));
  vec3 fc=vec3(.90,.92,.90)*(uSunCol*.30*sun+vec3(dot(uSkyCol,vec3(.33)))*mix(vec3(1.),uSkyCol/max(uSkyCol.b,.01),.35)*1.05*mix(.6,1.,s.z))*(.50+.75*lace); float fine=smoothstep(.18,.74,l2.g*.6+l2.b*.5); fm*=(.40+.55*lace)*mix(.42,1.,fine); col=mix(col,fc,clamp(fm,0.,.86));
  col=mix(col,vec3(.98,.86,.55)*(uSkyCol+uSunCol*.3)*.9,uFoamHint*smoothstep(.45,.85,B.z)*smoothstep(.42,.66,lace)*.55*(1.-uDrain));
  col=mix(col,vec3(.50,.78,.92)*(uSkyCol+uSunCol*.25),uSeamHint*smoothstep(.38,.8,B.y)*(.32+.22*sin(dot(p,dir)*2.2-t*4.))*(1.-uDrain));
  if(uDrain>.01){ // the river taken away: depth drawn as contour lines, the way a survey would
    float dd=A.z*2.,w=fwidth(dd),ln=1.-smoothstep(w*.6,w*1.6,abs(fract(dd-.5)-.5)); float bold=1.-smoothstep(w*.4,w*1.3,abs(fract(dd*.5-.5)-.5)*2.); vec3 dry=raw.rgb*mix(vec3(1.05),vec3(.30,.54,.62),smoothstep(.3,4.4,A.z)); dry+=vec3(.012,.03,.034)*(uSkyCol+uSunCol*.4)*smoothstep(.12,.0,dot(raw.rgb,vec3(.33)))*smoothstep(.2,1.,A.z); dry+=vec3(.55,.72,.74)*(ln*.10+bold*.16)*smoothstep(.1,.5,A.z); col=mix(col,dry,uDrain); }
  col=mix(raw.rgb,col,mix(smoothstep(.0,.16,dep),1.,0.)); o=vec4(air(col,p,0.),1.); }`,ub=`${d3}in vec2 v; out vec4 o; uniform sampler2D tPrev; uniform float uDt; uniform vec4 uKick;
void main(){ vec2 p=uBox.xy+v/uBox.zw; vec4 B=texture(tB,v); if(B.x<-1.){ o=vec4(0.); return; } vec4 A=texture(tA,v); vec2 b=p-A.xy*uDt; float d=texture(tPrev,wuv(b)).r; vec2 e=vec2(.6)*uBox.zw; d=mix(d,(texture(tPrev,wuv(b)+vec2(e.x,0)).r+texture(tPrev,wuv(b)-vec2(e.x,0)).r)*.5,.02);
  float patchy=smoothstep(.35,.75,vn(p*.8+uTime*.6)); d+=uDt*(smoothstep(.30,.75,A.w)*1.5*patchy+smoothstep(.55,1.,B.y)*.05+smoothstep(.62,1.,B.z)*.035); d*=exp(-uDt*mix(.16,.42,smoothstep(0.,2.5,length(A.xy)))); d+=uKick.w*exp(-pow(length(p-uKick.xy)/uKick.z,2.)); o=vec4(clamp(d,0.,1.)); }`,db=`precision highp float; in vec2 v; out vec4 o; float h(float n){ return fract(sin(n*91.17)*43758.5); }
void main(){ vec2 g=vec2(0.); float H=0.; for(int i=0;i<46;i++){ float f=float(i),a=h(f)*6.2832,m=2.+floor(pow(h(f+50.),1.6)*17.); vec2 k=vec2(floor(cos(a)*m+.5),floor(sin(a)*m+.5)); float l=length(k); if(l<1.) continue; float am=1./pow(l,1.15),ph=dot(k,v)*6.2832+h(f+90.)*6.2832,s=sin(ph); H+=am*(1.-2.*abs(s)*.6)*.8; g+=k/l*am*l*(cos(ph)+.35*cos(2.*ph+1.)); } o=vec4(g*.055*.5+.5,H*.12+.5,1.); }`,fb=`precision highp float; in vec2 v; out vec4 o; vec2 h2(vec2 p,float n){ p=mod(p,n); p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
vec2 wor(vec2 p,float n){ p*=n; vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); float d=length(g+h2(i+g,n)-f); if(d<a){b=a;a=d;} else if(d<b) b=d; } return vec2(a,b); }
float vn(vec2 p,float n){ p*=n; vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i,n).x,h2(i+vec2(1,0),n).x,f.x),mix(h2(i+vec2(0,1),n).x,h2(i+vec2(1,1),n).x,f.x),f.y); }
void main(){ vec2 wv=v+vec2(vn(v,9.),vn(v+.3,9.))*.05; vec2 a=wor(wv,16.),b=wor(wv,31.),c=wor(v,64.); float hole=(1.-smoothstep(.0,.42,a.y-a.x))*.6+(1.-smoothstep(0.,.45,b.y-b.x))*.4, fine=(1.-smoothstep(0.,.5,b.y-b.x))*.5+(1.-smoothstep(0.,.5,c.y-c.x))*.5, cl=vn(wv,6.)*.42+vn(wv+.13,13.)*.30+vn(wv+.37,29.)*.18+vn(v,61.)*.10; cl=smoothstep(.22,.78,cl); float c2=vn(v+.5,9.)*.45+vn(wv+.71,22.)*.33+vn(v+.2,47.)*.22; c2=smoothstep(.22,.78,c2); o=vec4(cl*.78+hole*.22,c2*.7+fine*.3,1.-c.x,1.); }`,pb=`precision highp float; in vec2 v; out vec4 o; void main(){ vec2 p=mod(v*6.28318,6.28318)-250.,i=p; float c=1.,q=.005,t=23.4; for(int n=0;n<5;n++){ float k=t*(1.-(3.5/float(n+1))); i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x)); c+=1./length(vec2(p.x/(sin(i.x+k)/q),p.y/(cos(i.y+k)/q))); } c/=5.; c=1.17-pow(c,1.4); o=vec4(clamp(pow(abs(c),8.)*.9,0.,1.)); }`,mb=matchMedia(`(prefers-reduced-motion: reduce)`).matches,hb=[[.62,.38,.05],[.66,.22,.03],[.46,.07,.03],[.6,.46,.1],[.36,.19,.06]],gb=[-22,0,-70,92,34,164],_b=`in vec3 aAt; in vec3 aC; in vec4 aR; uniform float uKind; out vec2 vU; out vec3 vC; out float vA;
void main(){ vec3 lo=vec3(${gb.slice(0,3).map(e=>e.toFixed(1)).join(`,`)}), sz=vec3(${gb.slice(3).map(e=>e.toFixed(1)).join(`,`)}); float t=uTime, f=uKind>.5?1.35+aR.x*.8:2.1+aR.x*1.5;
  vec3 p=aAt*sz+vec3(t*(uKind>.5?1.1:.7),-t*f,t*.35); p=lo+mod(p,sz); p.x+=sin(t*(.7+aR.y)+aR.z*6.283)*(uKind>.5?1.6:.6); p.z+=cos(t*(.5+aR.y*.8)+aR.w*6.283)*(uKind>.5?1.1:.5);
  vec4 q=viewMatrix*vec4(p,1.); float far=-q.z, size=uKind>.5?.34+aR.y*.22:.10+aR.y*.13; size*=clamp(far*.05,.35,1.6); vec2 c=position.xy; if(uKind>.5){ float a=t*(1.+aR.x*2.)+aR.z*6.283; c.x*=.35+.65*abs(cos(t*(1.3+aR.w)+aR.y*6.)); c=mat2(cos(a),sin(a),-sin(a),cos(a))*c; }
  q.xy+=c*size; vU=position.xy*2.; vC=aC; vA=smoothstep(2.,6.,far)*smoothstep(0.,1.5,p.y); gl_Position=projectionMatrix*q; }`,vb=`float leaf(vec2 u){ float w=.62*sqrt(max(0.,1.-u.y*u.y))*(1.-.35*u.y); return smoothstep(w,w-.16,abs(u.x))*step(abs(u.y),1.); }`,yb=`in vec2 vU; in vec3 vC; in float vA; uniform float uKind; ${vb}
void main(){ float a=uKind>.5?leaf(vU):smoothstep(1.,.25,length(vU)); if(a*vA<.02) discard; vec3 L=uKind>.5?uSunCol*.55+uSkyCol*.7:uSunCol*.16+uSkyCol*.72; o=vec4(vC*L,a*vA*(uKind>.5?1.:.85)); }`,bb=`in vec4 aP; in vec3 aC; out vec2 vU; out vec3 vC; out vec3 vG; void main(){ float c=cos(aP.w),s=sin(aP.w); vec2 q=mat2(c,s,-s,c)*position.xy*aP.z; vec3 p=vec3(aP.x+q.x,.035,aP.y+q.y); vU=position.xy*2.; vC=aC; vG=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,xb=`in vec2 vU; in vec3 vC; in vec3 vG; ${vb} void main(){ float a=leaf(vU); if(a<.05) discard; vec3 s=shade(vG); float rib=smoothstep(.10,.02,abs(vU.x)); o=vec4(vC*(1.-.25*rib)*(uSunCol*s.x*s.y*.62+uSkyCol*s.z*.75),a); }`,Sb=class{group=new Ss;air=null;lie=null;at=new Float32Array;spin=[];r=N(1);set(e){for(let e of[this.air,this.lie])e&&(this.group.remove(e),e.geometry.dispose(),e.material.dispose());this.air=this.lie=null;let t=e.place?.air,n=this.r=N(e.seed+88);if(!t)return;let r=e=>{let t=new mp;return t.setAttribute(`position`,new pl([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e,t},i=(e,t,n,r)=>e.setAttribute(t,new od(n,r)),a=(e,n,r)=>{let i=new rd(e,new cf({glslVersion:ia,uniforms:{...Z,uKind:{value:+(t===`leaves`)}},vertexShader:d3+n,fragmentShader:`${d3}out vec4 o; ${r}`,transparent:!0,depthWrite:!1,side:2}));return i.frustumCulled=!1,this.group.add(i),i},o=e=>new Float32Array(Array.from({length:e},()=>t===`leaves`?hb[Math.floor(n()*hb.length)]:[1,1,1]).flat());if(!mb){let e=t===`leaves`?46:900,s=r(e);i(s,`aAt`,new Float32Array(Array.from({length:e*3},n)),3),i(s,`aR`,new Float32Array(Array.from({length:e*4},n)),4),i(s,`aC`,o(e),3),this.air=a(s,_b,yb),this.air.renderOrder=9}if(t===`leaves`){let t=r(34);this.at=new Float32Array(136),this.spin=Array.from({length:34},()=>(n()-.5)*.9);for(let t=0;t<34;t++)this.at.set([0,0,.42+n()*.34,n()*6.283],t*4),this.drop(t,e,-20+n()*104);i(t,`aP`,this.at,4),i(t,`aC`,o(34),3),this.lie=a(t,bb,xb),this.lie.renderOrder=-4}this.rv=e}rv=null;drop(e,t,n){let r=Math.max(0,Math.min(79,n|0)),i=t.left[r],a=t.right[r];this.at[e*4]=i+1+this.r()*(a-i-2),this.at[e*4+1]=n}step(e,t){if(!this.lie||!this.rv||e<=0)return;let n=this.at,r=this.rv;for(let i=0;i<n.length;i+=4){let[a,o]=t.flow(n[i],n[i+1]);n[i]+=a*e,n[i+1]+=o*e,n[i+3]+=this.spin[i/4]*e*Math.min(1,Math.hypot(a,o)),(n[i+1]>86||Math.hypot(a,o)<.02)&&(n[i+1]>86?this.drop(i/4,r,-20-this.r()*8):this.r()<e*.05&&this.drop(i/4,r,this.r()*60-20))}this.lie.geometry.getAttribute(`aP`).needsUpdate=!0}},Cb=new yo,wb=new Sa,Tb=new ns,Eb=new q,e8=new q,t8=(e,t,n={},r={})=>new cf({glslVersion:ia,uniforms:{...Z,...n},vertexShader:d3+e,fragmentShader:`${d3}out vec4 o;${t}`,side:2,...r}),n8={depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201},r8=`out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,i8=`in vec3 vP; in vec3 vN; uniform sampler2D tPeb,tPebN,tFor,tForN,tMea,tMeaN;
struct Skin { vec3 c; vec3 n; };
Skin skin(sampler2D a,sampler2D b,vec2 p,float ft){ // the same scan laid twice at odd angles, so it never looks tiled
  vec2 u=vec2(p.x,-p.y)/ft, w=mat2(.819,.574,-.574,.819)*u*.77+.37; float k=smoothstep(.36,.64,fb(p*.13+ft)); vec3 n1=texture(b,u).xyz,n2=texture(b,w).xyz; n1.xy=n1.xy*2.-1.; n2.xy=n2.xy*2.-1.; n2.xy=mat2(.819,-.574,.574,.819)*n2.xy; return Skin(mix(texture(a,u).rgb,texture(a,w).rgb,k),mix(n1,n2,k)); }
void main(){
  vec2 p=vP.xz; float h=vP.y,sd=texture(tB,wuv(p)).x,t=max(0.,-sd),n=fb(p*.5),big=fb(p*.09+4.); vec3 Ng=normalize(vN);
  Skin P=skin(tPeb,tPebN,p,9.),F=skin(tFor,tForN,p,8.),G=skin(tMea,tMeaN,p,7.);
  vec3 peb=P.c*mix(vec3(1.05,1.,.92),vec3(.92,1.,1.02),big); peb=mix(peb,vec3(dot(peb,vec3(.33)))*vec3(1.05,1.,.9),.35);
  peb*=uStony; float wet=smoothstep(.34+.2*n,.04,h); vec3 stone=peb*mix(1.25,.62,wet);
  if(h<0.){ float al=smoothstep(.35,.7,fb(p*.35+2.))*smoothstep(.2,1.6,-h); stone=mix(peb*.95,peb*vec3(.72,.74,.44),al*.7); float silt=smoothstep(.52,.72,fb(p*.16+9.))*smoothstep(.6,2.,-h); stone=mix(stone,vec3(.21,.18,.12)*(.8+.4*P.n.z),silt*.55);
    float wd=texture(tB,wuv(p)).w; if(wd>.02){ vec2 fl=texture(tA,wuv(p)).xy; fl/=max(length(fl),.05); vec2 q=vec2(dot(p,vec2(-fl.y,fl.x)),dot(p,fl)); q.x+=.35*sin(q.y*.9+vn(p*.4)*5.); float st=vn(vec2(q.x*5.2,q.y*.75)),s2=vn(vec2(q.x*11.,q.y*1.3+4.)),edge=smoothstep(.22,.62,wd+.55*(st-.5)); vec3 gr=mix(vec3(.045,.085,.022),vec3(.20,.30,.075),st*.65+s2*.45); gr=mix(gr,vec3(.33,.36,.13),smoothstep(.70,.95,s2)*.5); stone=mix(stone,gr*1.25,edge*.94); } }
  float gw=smoothstep(.0,.34,h-.32-.5*(n-.5)+(P.n.z-.5)*-.35); vec3 soil=F.c*vec3(.95,.88,.74), turf=G.c*mix(vec3(.82,.95,.66),vec3(1.12,1.02,.66),smoothstep(.4,.7,big)); turf*=mix(vec3(1.),uLeaf/dot(uLeaf,vec3(.333)),.2); turf=mix(turf,vec3(dot(turf,vec3(.33)))*vec3(1.,1.04,.8),.45);
  float forest=smoothstep(6.,16.,t+8.*(big-.5)); soil*=.8; turf*=vec3(.52,.62,.50)*uTurf; float gr=smoothstep(.5,1.1,h+.9*(n-.5)+(G.n.z-.5)*.6)*(1.-forest*.75); vec3 land=mix(soil,turf,gr); vec3 c=mix(stone,land,gw);
  float sn=0.; if(uSnow>0.){ float m=fb(p*.55+11.); sn=smoothstep(.14,-.10,fb(p*.17+30.)-uSnow+.06)*smoothstep(.14,.46,h+.55*(m-.5)+(P.n.z-.5)*.4)*(1.-.35*gr*smoothstep(.62,.8,G.n.z)*(1.-uSnow*.6)); c=mix(c,vec3(.60,.66,.74)*(.93+.14*m),sn); }
  vec3 nt=mix(P.n,mix(F.n,G.n,gr),gw)*(1.-.72*sn); vec3 N=normalize(vec3(Ng.x,Ng.y,Ng.z)+vec3(nt.x,0.,-nt.y)*mix(.85,.7,gw)+vec3(vn(p*.9)-.5,0.,vn(p*.9+40.)-.5)*.34*sn);
  vec3 s=shade(vP); float cav=mix(mix(.55,1.1,mix(P.n.z,.75,gw)),1.,sn), sun=max(0.,dot(N,uSun))*s.x*s.y;
  vec3 L=uSunCol*sun+uSkyCol*(.35+.65*N.y)*s.z*cav+uBounce*cav*.6; c*=L; // the water shader takes over from here for anything below the surface
  vec3 H=normalize(uSun+normalize(vec3(0.,.86,.5))); c+=uSunCol*pow(max(0.,dot(N,H)),60.)*wet*step(0.,h)*s.x*s.y*.25; c+=uZenith*wet*step(0.,h)*.05*s.z;
  o=vec4(c,h<0.?1.:0.); }`,a8=`out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; out float vK;
void main(){ vec3 q=position.xyz*1.2; vec4 w=instanceMatrix*vec4(q,1.); vP=w.xyz; mat3 m=mat3(instanceMatrix); vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])); vN=normalize(m*(normal.xyz/s)); vU=uv; vC=instanceColor; vK=clamp(q.y*.9+.55,0.,1.); w.y*=uMirror; gl_Position=projectionMatrix*viewMatrix*w; }`,o8=`in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC; in float vK; uniform sampler2D tC,tN; uniform float uMoss;
void main(){
  if(uMirror<0.&&vP.y<0.) discard; vec3 N=normalize(vN),t=texture(tN,vU).xyz; vec3 dx=dFdx(vP),dy=dFdy(vP); vec2 ux=dFdx(vU),uy=dFdy(vU); vec3 T=dx*uy.y-dy*ux.y,Bt=dy*ux.x-dx*uy.x; float inv=1./(max(dot(T,T),dot(Bt,Bt))+1e-9); float sg=sign(ux.x*uy.y-ux.y*uy.x);
  vec2 nx=(t.xy*2.-1.)*1.1; N=normalize(N+(T*nx.x+Bt*nx.y)*sqrt(inv)*sg);
  vec3 c=texture(tC,vU).rgb*vC*mix(vec3(1.),uStony,.8); float n=fb(vP.xz*1.7+vP.y*1.3), wet=smoothstep(.42+.25*n,.08,vP.y); float lu=dot(c,vec3(.3,.5,.2)); c=mix(c,vec3(lu)*vec3(1.05,1.,.95),uMoss>0.?.72:.2); if(uMoss>.2) c=c/(c+.18)*.60; 
  c=mix(c,c*vec3(.70,.80,.40)*1.25,uMoss*smoothstep(.45,.75,N.y*.6+n*.6)*(1.-wet));
  if(vP.y<0.) c=mix(c,c*vec3(.75,.78,.5),.6*smoothstep(0.,-1.2,vP.y)); else c*=mix(1.12,.60,wet);
  if(uSnow>0.){ float sn=min(1.,uSnow*1.3)*smoothstep(.42,.72,normalize(vN).y*.7+N.y*.3+.4*(n-.5))*smoothstep(.22,.62,vP.y); c=mix(c,vec3(.60,.66,.74),sn); }
  vec3 s=shade(vP); float ao=smoothstep(-.2,.55,vK)*.6+.4; float sun=max(0.,dot(N,uSun))*s.x*smoothstep(0.,.25,vK+.1);
  vec3 L=uSunCol*sun+uSkyCol*(.42+.58*N.y)*ao*t.z*mix(1.,s.z,.5)+uBounce*(1.2-N.y)*.8; c*=L;
  if(vP.y>0.){ vec3 H=normalize(uSun+normalize(vec3(0.,.86,.5))); c+=uSunCol*pow(max(0.,dot(N,H)),mix(14.,70.,wet))*mix(.02,.35,wet)*s.x; c+=uHorizon*wet*pow(1.-max(0.,dot(N,normalize(vec3(0.,.8,.6)))),3.)*.25; }
  o=vec4(c,vP.y<0.?1.:0.); }`,s8=`in vec4 iPos; in vec4 iC01; in vec4 iC2; in vec3 iW; in vec3 iH; in vec3 iF; in vec4 iTint; out vec2 vU; out vec3 vG; out vec4 vT; out float vY; uniform vec3 uEye; uniform float uLean;
void main(){
  vec3 P=iPos.xyz, d=normalize(uEye-P); float g=d.y,v=sqrt(1.-g*g)+uLean*g,e=degrees(atan(g,v)); int b=e<36.?0:e<48.5?1:2;
  vec2 c=b==0?iC01.xy:b==1?iC01.zw:iC2.xy; float w=iW[b]*iPos.w,h=iH[b]*iPos.w*length(vec2(g,v)),f=iF[b];
  vU=c+position.xy*vec2(iC2.z,iC2.w)+vec2(iC2.z*.5,0.); vG=P; vT=iTint; vY=position.y; P.y*=uMirror; vec4 q=viewMatrix*vec4(P,1.); q.xy+=vec2(position.x*w,(position.y-f)*h*uMirror); q.z+=w*.22; vG.y+=max(0.,position.y-f)*h/v; gl_Position=projectionMatrix*q; }`,c8=`in vec2 vU; in vec3 vG; in vec4 vT; in float vY; uniform sampler2D tCard,tCardL; uniform float uRand,uKind;
void main(){
  vec4 t=texture(tCard,vU); vec2 z=fwidth(vU)*2048.; float a=t.a*(1.+max(0.,log2(max(z.x,z.y)))*.28); if(a<(uRand<0.?.5:.12+.8*fract(h1(floor(gl_FragCoord.xy))+uRand))) discard;
  vec3 l=texture(tCardL,vU).rgb, c=t.rgb; float lu=dot(c,vec3(.3,.55,.15)); c=mix(c,vec3(lu)*vec3(1.02,1.04,.74),uKind>.5?.68:.42)*vT.rgb*(uKind>.5?1.9:1.); if(uSnow>0.) c=mix(c,vec3(.50,.56,.64),uSnow*smoothstep(.42,.86,l.g+.25*(l.b-.5))*smoothstep(.05,.5,vY)*(uKind>.5?.5:.72)); vec3 s=shade(vG); float hi=smoothstep(0.,.55,vY); float sun=l.b*mix(.72,1.,hi);
  float open=uKind>.5?s.x:mix(1.,s.x,.25); vec3 L=uSunCol*sun*1.55*open*mix(1.,.6,uSoft)+uSkyCol*l.g*mix(.5,1.15,hi)*(uKind>.5?mix(.6,1.,s.z):1.)*1.35+uBounce*.9;
  vec3 lit=c*L+c*c*uSunCol*l.g*open*1.1*(1.-uSoft*.6); // leaves glow a little when the sun is behind them
  o=vec4(lit,vT.a*hi*.45); }`,l8=`in vec4 iPos; in vec4 iC01; in vec4 iC2; in vec3 iW; in vec3 iH; in vec3 iF; out vec2 vU; uniform vec3 uRay;
void main(){ vec2 d=-normalize(uRay.xz+1e-5),s=vec2(-d.y,d.x); float len=(position.y-iF.x)*iH.x*iPos.w*length(uRay.xz)/uRay.y; vU=iC01.xy+position.xy*iC2.zw+vec2(iC2.z*.5,0.); vec2 g=iPos.xz-uRay.xz/uRay.y*max(iPos.y,0.)+d*len+s*position.x*iW.x*iPos.w; gl_Position=vec4(wuv(g)*2.-1.,0.,1.); }`,u8=`in vec2 vU; uniform sampler2D tCard; uniform vec4 uOut; void main(){ if(texture(tCard,vU).a<.4) discard; o=uOut; }`,d8=`uniform vec3 uRay; void main(){ vec4 w=instanceMatrix*vec4(position.xyz*1.2,1.); vec2 g=w.xz-uRay.xz/uRay.y*w.y; if(w.y<-.6) g=w.xz; gl_Position=vec4(wuv(g)*2.-1.,0.,1.); }`;function f8(e,t,n=2048){let r=new mp,i=e.length;r.setAttribute(`position`,new pl([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=i;let a=new Float32Array(i*4),o=new Float32Array(i*4),s=new Float32Array(i*4),c=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*3),d=new Float32Array(i*4);e.forEach((e,r)=>{let i=t[e.name],f=e=>[i[e].x/n,1-(i[e].y+i[e].h)/n];a.set([e.x,e.up,e.y,e.s],r*4),o.set([...f(0),...f(1)],r*4),s.set([...f(2),i[0].w/n,i[0].h/n],r*4);for(let e=0;e<3;e++)c[r*3+e]=i[e].fw,l[r*3+e]=i[e].fh,u[r*3+e]=i[e].foot;d.set([...e.tint,e.sway],r*4)});for(let[e,t,n]of[[`iPos`,a,4],[`iC01`,o,4],[`iC2`,s,4],[`iW`,c,3],[`iH`,l,3],[`iF`,u,3],[`iTint`,d,4]])r.setAttribute(e,new od(t,n));return r}var p8=[[2.5,1.15,2.5],[2.7,2.2,3.1],[2.6,2.15,3]],m8=[[2.5,1.45,.3],[2.6,1,.24],[2.1,1.6,.4],[2.2,.52,.22],[1.5,1.35,.55]],h8=[[1.25,.86,.7],[1.05,.82,.66],[1.4,.72,.5]],g8=class{R;rv;scene=new rc;junk=[];sunCast=new rc;stoneCast=new rc;ray={value:new q};out1={value:new mo(1,0,0,1)};out3={value:new mo(.7,0,0,1)};out2={value:new mo(0,1,0,1)};land;fields;sun=this.maskTarget();sky=this.maskTarget(512);tmp=this.maskTarget(1024,un);ground;eye;rand;constructor(e,t,n,r,i,a){this.R=e,this.rv=n,this.eye=r,this.rand=i;let o=this.land=new sb(n),s=N(n.seed+401);this.fields=o.textures(),Z.uBox.value.copy(rb),this.ground=new rd(this.terrain(),this.keep(t8(r8,i8,{tPeb:{value:t.tex.pebbles},tPebN:{value:t.tex[`pebbles-n`]},tFor:{value:t.tex.forest},tForN:{value:t.tex[`forest-n`]},tMea:{value:t.tex.meadow},tMeaN:{value:t.tex[`meadow-n`]}}))),this.ground.frustumCulled=!1,this.scene.add(this.ground),this.stones(t,s),this.flora(t,s,a),this.use(),this.skylight()}keep(e){return this.junk.push(e),e}maskTarget(e=1024,t=_n){return new go(e,Math.round(e*(96-nb)/136),{type:t,depthBuffer:!1,minFilter:sn,magFilter:sn})}use(){Z.tA.value=this.fields[0],Z.tB.value=this.fields[1],Z.tMask.value=this.sun.texture,Z.tSky.value=this.sky.texture}terrain(){let e=[],t=[];for(let t=-44;t<=92;t+=t>-2&&t<50?.5:1.5)e.push(t);for(let e=nb;e<=96;e+=e>-20?.5:1.25)t.push(e);let n=e.length,r=t.length,i=new Float32Array(n*r*3),a=new Uint32Array((n-1)*(r-1)*6),o=0;for(let a=0;a<r;a++)for(let r=0;r<n;r++)i.set([e[r],this.land.ground(e[r],t[a]),t[a]],(a*n+r)*3);for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;a.set([r,r+n,r+1,r+1,r+n,r+n+1],o),o+=6}let s=this.keep(new eu);return s.setAttribute(`position`,new ul(i,3)),s.setIndex(new ul(a,1)),s.computeVertexNormals(),s}stones(e,t){let n=this.land,r=this.rv,i={},a=(e,t)=>(i[e]??=[]).push(t),o=()=>{let e=P(t,.82,1.18),n=P(t,-.05,.05);return[e+n,e,e-n]},s=[`rock_moss_set_01:2`,`rock_moss_set_01:3`,`rock_moss_set_01:0`,`rock_moss_set_01:1`,`rock_moss_set_01:5`,`rock_moss_set_02:0`,`rock_moss_set_02:2`,`rock_moss_set_02:5`,`rock_moss_set_02:6`],c=Object.keys(e.stones).filter(t=>e.stones[t].low),l=(n,r,i,s,c,l)=>{let u=e.stones[n].size,d=s*2/u[0],f=s*2/u[2],p=(d+f)/2,m=p*I((c-l+s*.25)/(u[1]*p),.7,1.5),h=u[1]*m;a(n,{x:r,y:c-h/2,z:i,sx:L(p,d,.75),sy:m,sz:L(p,f,.75),ry:t()*6.28,rx:P(t,-.12,.12),rz:P(t,-.12,.12),c:o()})};for(let e of r.rocks){let r=n.depth(e.x,e.y),i=s[Math.floor(t()*s.length)];if(e.submerged)l(i,e.x,e.y,e.r*1.05,-Math.max(.42,r*.3),-r);else{l(i,e.x,e.y,e.r*1.12,.3+e.r*P(t,.42,.62),-r);for(let n=0;n<3;n++)if(t()<.6){let n=P(t,-.4,3.5),i=e.r*P(t,.95,1.15),a=e.r*P(t,.2,.36);l(s[Math.floor(t()*s.length)],e.x+Math.cos(n)*i,e.y+Math.sin(n)*i,a,t()<.5?a*.5:-.15,-r)}}}for(let e=0;e<26;e++){let e=P(t,-125,-5),r=n.left(e),i=n.right(e),a=P(t,r+1,i-1),o=P(t,.7,1)*P(t,.8,3.4),c=n.depth(a,e);l(s[Math.floor(t()*s.length)],a,e,o,t()<.75?.2+o*.5:-.2,-c)}for(let e=0;e<520;e++){let e=P(t,-110,92),i=t()<.5?-1:1,a=ab(e*.14+i*20,2.5);if(a<.42)continue;let o=P(t,-.25,3.4)*(.4+a),u=i<0?n.left(e)-o:n.right(e)+o,d=t()**2.2*1.7*a*1.3+.22,f=n.ground(u,e);r.logs.some(t=>Math.abs(e-t.y0)<2&&Math.abs(u-t.x0)<3)||l((d<.6?c:s)[Math.floor(t()*(d<.6?c:s).length)],u,e,d,f+d*P(t,.35,.75),f-d*.2)}for(let e=0;e<2600;e++){let e=t()<.75?P(t,-6,90):P(t,-70,0),r=P(t,n.left(e)-4,n.right(e)+4),i=n.ground(r,e);if(i>.45||t()>R(.3,.62,ob(r*.13+5,e*.1)))continue;let a=.1+t()**3*.5;l(c[Math.floor(t()*c.length)],r,e,a,i+a*P(t,.25,.7),i-a*.4)}for(let n of r.logs){let r=n.x1-n.x0,i=n.y1-n.y0,o=Math.hypot(r,i)+5,s=Math.atan2(i,r),c=e.stones[`dead_tree_trunk_02:0`].size,l=n.r/(c[1]/2);a(`dead_tree_trunk_02:0`,{x:(n.x0+n.x1)/2-Math.cos(s)*2.2,y:.35,z:(n.y0+n.y1)/2-Math.sin(s)*2.2,sx:o/2,sy:l*.95,sz:l*.95,ry:-s,rx:.4,rz:.05,c:[1,.95,.9]});for(let e=0;e<4;e++){let r=P(t,.45,.95);a(`dry_branches_medium_01:${e%3}`,{x:L(n.x0,n.x1,r),y:.7,z:L(n.y0,n.y1,r),sx:2.2,sy:2.2,sz:P(t,1.6,2.6),ry:-s+P(t,.5,2.4),rx:P(t,-.7,.1),rz:0,c:[.9,.85,.8]})}}for(let e=0;e<16;e++){let r=P(t,-40,86),i=t()<.5?-1:1,o=P(t,.6,5),s=i<0?n.left(r)-o:n.right(r)+o;a(`dry_branches_medium_01:${e%3}`,{x:s,y:n.ground(s,r)+.12,z:r,sx:1.7,sy:1.7,sz:P(t,1.4,2.8),ry:t()*6.28,rx:0,rz:t()*6,c:[1.1,1.05,1]})}let u=new J,d={},f=this.keep(t8(d8,`uniform vec4 uOut; void main(){ o=uOut; }`,{uRay:this.ray,uOut:this.out2},n8));for(let[t,n]of Object.entries(i)){let r=e.stones[t],i=d[r.set]??=this.keep(t8(a8,o8,{tC:{value:e.tex[r.set]},tN:{value:e.tex[`${r.set}-n`]},uMoss:{value:r.set.startsWith(`rock`)?.75:.1}})),a=this.keep(new md(r.geo,i,n.length));if(a.frustumCulled=!1,n.forEach((e,t)=>{a.setMatrixAt(t,Cb.compose(Eb.set(e.x,e.y,e.z),wb.setFromEuler(Tb.set(e.rx,e.ry,e.rz,`YXZ`)),e8.set(e.sx,e.sy,e.sz))),a.setColorAt(t,u.setRGB(...e.c))}),this.scene.add(a),!r.low){let e=this.keep(new md(r.geo,f,n.length));e.instanceMatrix=a.instanceMatrix,e.frustumCulled=!1,this.stoneCast.add(e)}}}flora(e,t,n){let r=this.land,i=[],a=[],o=e=>{let t=L(66,44,R(70,-60,e))*Math.PI/180;return(Math.cos(t)+n*Math.sin(t))/Math.sin(t)},s=(e,t,n,i,a)=>{let s=n*o(t);for(let n=0;n<=1;n+=.1){let o=t-s*n,c=i/2*(1-n*.9),l=a+R(6,-40,o)*9;if(r.sd(e<24?e+c:e-c,o)>l)return!0}return!1},c=(e,t,n)=>t<0?r.left(e)-n:r.right(e)+n,l=(e,n)=>P(t,e,n),u=()=>{let e=l(1.5,2.3),t=l(-.08,.12);return[e*(.95+t),e*1.08,e*(.82-t)]},d=this.rv.place,f=this.rv.wood,p=d?.fir??1,m=d?.broad??1,h=d?.turned??0,g=d?.bare??0,_=d?.bloom??0,v=(e,n)=>{let r=t();if(r<h){let n=m8[Math.floor(t()**1.15*m8.length)],r=e*l(.85,1.1);return[n[0]*r,n[1]*r,n[2]*r]}if(r<g){let n=h8[Math.floor(t()*h8.length)],r=e*l(.7,.95);return[n[0]*r,n[1]*r,n[2]*r]}if(t()<_){let n=p8[Math.floor(t()*p8.length)];return[n[0]*e,n[1]*e,n[2]*e]}return n};for(let n=0;n<2600*Math.min(1,p)&&i.length<420*p;n++){let n=nb+6+(122-nb)*t(),a=t()<.5?-1:1,o=2.5+t()**.8*46,d=c(I(n,nb,96),a,o);if(d<-50||d>98)continue;let f=l(20,36)+o*.35;if(s(d,n,f,f*.55,.6)||i.some(e=>Math.hypot(e.x-d,e.y-n)<4.2+o*.03))continue;let p=e.trees.fir0[1];i.push({x:d,y:n,up:r.ground(I(d,-44,92),I(n,nb,95))-.4,s:f/(p.fh*.86),name:`fir${Math.floor(t()*3)}`,tint:u(),sway:.35})}let y=Z.uLeaf.value,b=(y.r+y.g+y.b)/3,x={r:y.r/b,g:y.g/b,b:y.b/b},S=i.length+40*m+(d&&m>1?150*m:0);for(let e=0;e<500*Math.max(1,m*2)&&i.length<S;e++){let e=l(-100,90),n=c(e,t()<.5?-1:1,l(3,d&&m>1?44:16)),a=l(12,22);if(s(n,e,a,a,.4)||i.some(t=>Math.hypot(t.x-n,t.y-e)<5)||t()>.4*Math.max(.5,m))continue;let o=l(1,1.5)*(d?.relief===`forest`?.86:1);i.push({x:n,y:e,up:r.ground(n,e)-.3,s:a/4.6,name:`broad0`,tint:v(o,[o*L(1,x.r,.55),o*L(1,x.g,.5),o*L(1,x.b,.35)]),sway:.8})}for(let[e,n]of[[-1,f.left],[1,f.right]])for(let i=.5;i<80;i+=.85)if(n[i|0])for(let n=0;n<2;n++){let n=l(1.5,6.5),o=c(i,e,n),u=l(4.6,8.2);for(;u>2&&s(o,i,u,u*.9,.55);)u*=.8;if(u<=2)continue;let f=l(.7,1.15)*(d?.relief===`forest`?.72:1);a.push({x:o,y:i,up:r.ground(o,i)-.15,s:u/1.9,name:`shrub${Math.floor(t()*5)}`,tint:v(f,[f*L(1,x.r,.45),f*L(1,x.g,.5),f*L(.9,x.b,.5)]),sway:.9})}let C=f.left.some(e=>e)||f.right.some(e=>e)||(d?.broad??1)<.5;for(let e=0;e<1500;e++){let e=l(-90,92),n=t()<.5?-1:1,i=c(e,n,1.4+t()*12),o=l(2.2,5.5);if(C&&e>-4&&e<84&&o>2.8||ab(e*.07+n*9,7)<((d?.broad??1)<.5?.66:.4)||s(i,e,o,o*.9,.25)||a.some(t=>Math.hypot(t.x-i,t.y-e)<1.7))continue;let u=l(.8,1.35);a.push({x:i,y:e,up:r.ground(i,e)-.15,s:o/1.9,name:`shrub${Math.floor(t()*5)}`,tint:v(u,[u*L(1,x.r,.45),u*L(1,x.g,.5),u*L(.9,x.b,.5)]),sway:.9})}let w=a.length+2200*Math.min(1.35,d?.grass??1),T=.06*(d?.fern??1),E=.52-((d?.dry??.5)-.5)*.34;for(let e=0;e<9e3&&a.length<w;e++){let e=t()<.8?l(-20,94):l(-80,0),n=c(e,t()<.5?-1:1,.7+t()**1.5*15),i=-r.sd(n,e),o=r.ground(n,e);if(o<.32||t()>R(.25,.55,ob(n*.2+3,e*.2)))continue;let u=t(),d=ob(n*.07+20,e*.07)>E,f=l(.9,1.5),p=u<T&&i>(T>.1?1.2:3)?`fern${Math.floor(t()*3)}`:d&&u<.62?`straw${Math.floor(t()*3)}`:`grass${Math.floor(t()*5)}`,m=p[0]===`f`?l(1.6,2.8):l(2.4,4.4);s(n,e,m*.4,m*.6,.15)||a.push({x:n,y:e,up:o-.08,s:m,name:p,tint:p[0]===`g`?[f*1.35,f*1.42,f*.95]:p[0]===`s`?[f*1.35,f*1.12,f*.72]:[f*.8,f*.9,f*.6],sway:.7})}let D=(t,n,r,i)=>{t.sort((e,t)=>e.y-t.y);let a=this.keep(f8(t,n)),o={value:e.tex[`${r}-a`]},s=new rd(a,this.keep(t8(s8,c8,{tCard:o,tCardL:{value:e.tex[`${r}-b`]},uRand:this.rand,uKind:{value:i},uEye:this.eye}))),c=new rd(a,this.keep(t8(l8,u8,{tCard:o,uRay:this.ray,uOut:i?this.out3:this.out1},n8)));s.frustumCulled=c.frustumCulled=!1,this.scene.add(s),this.sunCast.add(c)};D(i,e.trees,`trees`,0),D(a,e.plants,`plants`,1)}quad=new rd(new Ed(2,2),new cf({uniforms:{t:{value:this.tmp.texture},k:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 v; void main(){ gl_FragColor=(vec4(1.)-texture2D(t,v))*k; }`,blending:5,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1}));qs=new rc().add(this.quad);cam=new cp;gather(e,t,n){let r=this.R,i=n.reduce((e,t)=>e+t,0),a=r.autoClear;r.autoClear=!1,r.setClearColor(0,0),r.setRenderTarget(e),r.clear(),t.forEach((t,a)=>{this.ray.value.copy(t),r.setRenderTarget(this.tmp),r.clear(),r.render(this.sunCast,this.cam),r.render(this.stoneCast,this.cam),this.quad.material.uniforms.k.value=n[a]/i,r.setRenderTarget(e),r.render(this.qs,this.cam)}),r.setRenderTarget(null),r.autoClear=a}sunlight(){let e=Z.uCast.value,t=[],n=.035+Z.uSoft.value*.12;for(let r=0;r<14;r++){let i=r*2.4,a=Math.sqrt((r+.5)/14)*n;t.push(e.clone().add(Eb.set(Math.cos(i)*a,Math.sin(i)*a*.6,Math.sin(i*1.7)*a)).normalize())}this.out1.value.set(1,0,0,1),this.out2.value.set(0,1,0,1),this.out3.value.set(.7,0,0,1),this.gather(this.sun,t,t.map(()=>1)),this.use()}skylight(){let e=[],t=[];for(let n=0;n<22;n++){let r=.3+.7*((n+.5)/22),i=n*2.39996,a=Math.sqrt(1-r*r);e.push(new q(Math.cos(i)*a,r,Math.sin(i)*a)),t.push(r)}this.out1.value.set(.75,0,0,1),this.out2.value.set(1,0,0,1),this.out3.value.set(.25,0,0,1),this.gather(this.sky,e,t)}mirror(e){Z.uMirror.value=e?-1:1,this.ground.visible=!e}dispose(){for(let e of this.junk)e.dispose();for(let e of this.fields)e.dispose();for(let e of[this.sun,this.sky,this.tmp])e.dispose()}},_8=12,v8=`out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,y8=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},b8=class{canvas;kit;view;R;cam=new fp;live=new rc;weather=new Sb;near=!1;world=null;quality=1;eye={value:new q};rand={value:-1};quad=new rd(new Ed(2,2));qs=new rc().add(this.quad);flat=new cp;w=1;h=1;one;acc;old;mirror;main;foam=[];n=0;fade=1;shotKey=``;lightKey=``;t=0;W;water;lay;back;foamM;post;kick=new mo(0,0,1,0);roll=new q(0,1,0);constructor(e,t,n){this.canvas=e,this.kit=t,this.view=n;let r=this.R=new tv({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`});r.autoClear=!1,r.info.autoReset=!0,r.outputColorSpace=wi,r.toneMapping=0,r.setPixelRatio(1);let i=(e,t,n=!0)=>{let r=new go(t,t,{depthBuffer:!1,generateMipmaps:n,wrapS:en,wrapT:en,minFilter:n?ln:sn,magFilter:sn,anisotropy:4});return this.pass(new cf({glslVersion:ia,vertexShader:v8,fragmentShader:e}),r),r.texture};this.W={...Z,tPlate:{value:null},tMirror:{value:null},tFoam:{value:null},tWave:{value:i(db,512)},tFoamTex:{value:i(fb,512)},tCaust:{value:i(pb,256)},uRes:{value:new xa},uEye:this.eye,uRing:{value:Array.from({length:10},()=>new mo)},uLeg:{value:[new mo,new mo]},uFly:{value:new mo},uGlass:{value:0},uDrain:{value:0},uFoamHint:{value:0},uSeamHint:{value:0},uFlowT:{value:0},uCalm:{value:0},uLow:{value:0}};let a=new Ed(136,96-nb).rotateX(-Math.PI/2).translate(24,0,(nb+96)/2);this.water=new rd(a,new cf({glslVersion:ia,uniforms:this.W,vertexShader:cb,fragmentShader:lb,depthWrite:!1})),this.water.frustumCulled=!1,this.water.renderOrder=-5,this.live.add(this.water,this.weather.group);let o=(e,t,n={})=>new cf({glslVersion:ia,uniforms:t,vertexShader:v8,fragmentShader:e,depthTest:!1,depthWrite:!1,...n});this.lay=o(`precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform float k; void main(){ o=vec4(texture(t,v)); o.rgb=min(o.rgb,vec3(12.)); o*=k; }`,{t:{value:null},k:{value:1}},{blending:5,blendSrc:201,blendDst:201}),this.back=o(`${d3}in vec2 v; out vec4 o; uniform sampler2D tPlate,tOld,tDepth; uniform float uFade; uniform mat4 uInv; uniform float uAsp; uniform vec3 uEye;
      /** What is above the trees: a pale sky, slow cloud, and a line of hills. Only a camera near the water ever sees it. */
      vec3 heavens(vec3 D){ float up=max(D.y,0.), az=atan(D.x,-D.z); vec2 q=D.xz/(up+.16)*1.3+uTime*.006; float cl=smoothstep(.46,.78,fb(q)+.10*uSoft)*smoothstep(0.,.16,up); vec3 c=mix(uHorizon*1.04,uZenith*.96,smoothstep(.02,.72,up)); c=mix(c,vec3(1.02,1.,.97)*(.82+.18*fb(q*2.3)),cl*.62); float far=.155+.075*fb(vec2(az*2.1,3.))+.03*fb(vec2(az*9.,1.)), near=.085+.05*fb(vec2(az*4.3,9.))+.022*vn(vec2(az*60.,2.)); vec3 hill=mix(uFog*.95,uLeaf*.18*(uSkyCol+uSunCol*.2),.20); c=mix(c,hill,smoothstep(.012,-.012,D.y-far)); near+=.03*abs(fract(az*17.+vn(vec2(az*40.,5.)))-.5); c=mix(c,mix(uFog*.86,uLeaf*.12*(uSkyCol+uSunCol*.3),.36),smoothstep(.008,-.02,D.y-near)); return c; }
      void main(){ vec4 c=texture(tPlate,v); float s=c.a<.75?c.a:0.; vec2 u=v; if(s>.01) u.x+=s*(sin(uTime*1.25+v.x*26.+v.y*17.)+.5*sin(uTime*2.7+v.x*61.))*.0028; c=texture(tPlate,u); if(uFade<1.) c=mix(texture(tOld,u),c,uFade); float d=texture(tDepth,v).r; vec4 w=uInv*vec4(v*2.-1.,d*2.-1.,1.); w/=w.w; o=vec4(d>.999999?heavens(normalize(w.xyz-uEye)):air(c.rgb,vec2(w.x,w.z),w.y),1.); gl_FragDepth=d; }`,{...Z,tPlate:{value:null},tOld:{value:null},tDepth:{value:null},uFade:{value:1},uInv:{value:new yo},uAsp:{value:1},uEye:this.eye},{depthTest:!0,depthWrite:!0,depthFunc:1}),this.foamM=o(ub,{...Z,tPrev:{value:null},uDt:{value:.016},uKick:{value:this.kick}}),this.post=o(`precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform vec2 uRes; uniform vec3 uRoll; uniform float uExposure,uContrast,uSat,uVignette,uGrain,uBloom,uTime,uDim; uniform vec3 uShadowTint,uLightTint;
      vec3 film(vec3 x){ x*=.95; return clamp((x*(2.2*x+.16))/(x*(2.1*x+.74)+.16),0.,1.); }
      float g(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 r=v-.5; r.x*=uRes.x/uRes.y; r=vec2(r.x*cos(uRoll.x)-r.y*sin(uRoll.x),r.x*sin(uRoll.x)+r.y*cos(uRoll.x))*uRoll.y; r.x*=uRes.y/uRes.x; r+=.5; vec3 c=texture(t,r).rgb; vec3 b=textureLod(t,r,3.5).rgb*.45+textureLod(t,r,5.).rgb*.35+textureLod(t,r,6.5).rgb*.2; c=mix(c,b,uBloom); c+=max(b-.9,0.)*uBloom*2.2; c*=uExposure; c=film(c);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); c=mix(c,c*uLightTint,smoothstep(.35,1.,l)); c+=uShadowTint*.10*(1.-smoothstep(0.,.45,l)); c=(c-.22)*uContrast+.22; vec2 q=v-vec2(.5,.52); q.x*=.82; c*=1.-uVignette*smoothstep(.22,.78,dot(q,q)*2.1); c=max(c,0.); c=pow(c,vec3(1./2.2)); c+=(g(v*uRes+fract(uTime)*91.)-.5)*uGrain; o=vec4(c*uDim,1.); }`,{...Z,t:{value:null},uRes:this.W.uRes,uDim:{value:1},uRoll:{value:this.roll}})}pass(e,t){this.quad.material=e,this.R.setRenderTarget(t),this.R.render(this.qs,this.flat)}resize(e,t){this.w=Math.max(2,Math.round(e)),this.h=Math.max(2,Math.round(t)),this.R.setSize(this.w,this.h,!1);for(let e of[this.one,this.acc,this.old,this.mirror,this.main])e?.dispose();let n=_n,r=(e,t)=>new go(Math.round(this.w*e),Math.round(this.h*e),{type:n,minFilter:sn,magFilter:sn,...t});this.one=r(1,{}),this.one.depthTexture=new Sd(this.w,this.h,hn),this.acc=r(1,{depthBuffer:!1}),this.old=r(1,{depthBuffer:!1}),this.mirror=r(.5,{}),this.main=r(1,{samples:4,stencilBuffer:!0,generateMipmaps:!0,minFilter:ln}),this.W.uRes.value.set(this.w,this.h),this.shotKey=``,this.n=0}load(e,t){this.world?.dispose(),function(e){m3=e,Z.uTurf.value.fromArray(e?.turf??[1,1,1]),Z.uStony.value.fromArray(e?.stone??[1,1,1]),Z.uSnow.value=e?.snow??0}(e.place),h3(t.day,t.sky),this.world=new g8(this.R,this.kit,e,this.eye,this.rand,bv),this.world.sunlight(),this.weather.set(e),this.lightKey=this.key(t),this.n=0,this.fade=1,this.shotKey=``;for(let e of this.foam)e.dispose();this.foam=[0,1].map(()=>new go(340,640,{type:_n,depthBuffer:!1,minFilter:sn,magFilter:sn})),this.R.setClearColor(0,0);for(let e of this.foam)this.R.setRenderTarget(e),this.R.clear();for(let e=0;e<160;e++)this.stepFoam(.1)}stepFoam(e){let t=this.foamM.uniforms;t.uDt.value=e,t.tPrev.value=this.foam[0].texture,Z.uTime.value+=1e-4,this.pass(this.foamM,this.foam[1]),this.foam.reverse(),this.kick.w=0,this.W.tFoam.value=this.foam[0].texture}key(e){return`${Math.round(e.day*60)}|${e.sky}`}relight(){this.lightKey=``}aim(e=0,t=0){let n=this.view,r=this.cam;r.position.set(n.cx,n.H,n.z),this.eye.value.copy(r.position),r.rotation.set(-n.pitch,-n.yaw,0,`YXZ`),r.updateMatrix(),Z.uLean.value=n.lean,Z.uTurn.value.set(Math.cos(n.yaw),Math.sin(n.yaw)),this.W.uLow.value=n.aloft?0:1-R(9,40,n.H);let i=n.aloft?n.H*.35:Math.max(.4,(n.H-14)*.33),a=Math.max(330,n.H*9),o=i*n.lens,s=i*n.tanV,c=e*2*o/this.w,l=t*2*s/this.h;r.projectionMatrix.makePerspective(-o+c,o+c,s+l,-s+l,i,a),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1;let u=new yo().set(1,0,0,0,0,1,0,0,0,-n.lean,1,0,0,0,0,1);r.matrixWorldInverse.copy(r.matrix).invert().multiply(u),r.matrixWorld.copy(r.matrixWorldInverse).invert()}plate(){let e=this.R,t=this.world,n=this.n;this.rand.value=n?y8(n,5):-1,this.aim(n?y8(n,2)-.5:0,n?y8(n,3)-.5:0),e.setClearColor(0,0),e.setRenderTarget(this.one),e.clear(),e.render(t.scene,this.cam),n===0&&(t.mirror(!0),e.setRenderTarget(this.mirror),e.clear(),e.render(t.scene,this.cam),t.mirror(!1)),n===0&&(e.setRenderTarget(this.acc),e.clear()),this.lay.uniforms.t.value=this.one.texture,this.lay.uniforms.k.value=1,this.pass(this.lay,this.acc),this.n++}frame(e,t,n=e,r=1){if(!this.world)return;let i=this.R,a=this.view;this.t+=e,Z.uTime.value=this.t,this.W.uFlowT.value+=n;let o=this.key(t),s=a.key;h3(t.day,t.sky);let c=s!==this.shotKey;c&&(this.shotKey=s,this.n=0,this.fade=1),o!==this.lightKey&&(this.lightKey=o,this.world.sunlight(),!c&&this.n&&([this.acc,this.old]=[this.old,this.acc],this.oldN=this.n,this.fade=0),this.n=0),this.n<_8&&this.plate(),this.fade=Math.min(1,this.fade+(this.n>5?e*1.4:0)),this.norm(),this.aim();let l=this.W;l.tPlate.value=this.mean.texture,l.tMirror.value=this.mirror.texture,l.uGlass.value=t.glass,l.uDrain.value=t.drain,l.uFoamHint.value=t.foam,l.uSeamHint.value=t.seams,l.uCalm.value=t.calm??0,n>0&&(this.stepFoam(Math.min(.05,n)),this.weather.step(Math.min(.05,n),this.world.land)),this.weather.group.visible=!this.near&&t.drain<.02,Z.uTime.value=this.t;let u=this.back.uniforms;u.tPlate.value=this.mean.texture,u.tOld.value=this.mean.texture,u.uFade.value=1,u.tDepth.value=this.one.depthTexture,u.uInv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),i.setRenderTarget(this.main),i.setClearColor(0,1),i.clear(),this.pass(this.back,this.main),i.render(this.live,this.cam),this.post.uniforms.t.value=this.main.texture,this.post.uniforms.uDim.value=r,this.pass(this.post,null)}mean=null;oldN=1;stamp=``;avg=new cf({glslVersion:ia,vertexShader:v8,fragmentShader:`precision highp float; in vec2 v; out vec4 o; uniform sampler2D a,b; uniform float ka,kb,f; void main(){ o=texture(a,v)*ka; if(f<1.) o=mix(texture(b,v)*kb,o,f); }`,uniforms:{a:{value:null},b:{value:null},ka:{value:1},kb:{value:1},f:{value:1}},depthTest:!1,depthWrite:!1});norm(){this.mean&&this.mean.width===this.w&&this.mean.height===this.h||(this.mean?.dispose(),this.mean=new go(this.w,this.h,{type:_n,depthBuffer:!1,minFilter:sn,magFilter:sn}),this.stamp=``);let e=`${this.n}|${this.fade.toFixed(3)}|${this.shotKey}|${this.lightKey}`;if(e===this.stamp)return;this.stamp=e;let t=this.avg.uniforms;t.a.value=this.acc.texture,t.b.value=this.old.texture,t.ka.value=1/this.n,t.kb.value=1/this.oldN,t.f.value=this.fade,this.pass(this.avg,this.mean)}rings(e){let t=this.W.uRing.value;for(let n=0;n<10;n++){let r=e[e.length-1-n];r?t[n].set(r.x,r.y,r.t,r.big):t[n].w=0}}legs(e){e.forEach((e,t)=>{let n=this.W.uLeg.value[t];if(!e||!this.world){n.set(0,0,0,0);return}let r=this.world.land.flow(e.x,e.y);n.set(e.x,e.y,r[0]-e.vx,r[1]-e.vy)})}fly(e,t,n,r){this.W.uFly.value.set(e,t,n,r)}},x8={x:[.0317,.865],c:[.4667,.4668,.4673,.4682,.4697,.472,.4753,.4792,.4833,.4874,.4915,.4952,.4981,.5007,.5033,.5054,.507,.5085,.5097,.5096,.5086,.5076,.5073,.5075,.5091,.5105,.5104,.5109,.5118,.5129,.5081,.4991,.5036,.5043,.5084,.5171,.5161,.5065,.5082,.5067,.5044,.5012,.4967,.5006,.4986,.4839,.4749,.4663,.4584,.459,.4671,.4682,.4663,.4666,.4676,.4681,.4672,.4657,.4653,.4659,.4669,.4678,.4684,.4686],h:[0,.0083,.0294,.0443,.059,.0728,.0842,.0918,.0995,.1073,.1153,.1235,.1318,.14,.1476,.1543,.1606,.1672,.1749,.1828,.1912,.1991,.2045,.2099,.2164,.2208,.2227,.2254,.228,.2307,.2388,.2489,.2444,.2438,.245,.243,.241,.2343,.2161,.2117,.2078,.2003,.1912,.1902,.1851,.1729,.1626,.1546,.1486,.1409,.1288,.1126,.1033,.1024,.104,.1036,.097,.0839,.0679,.0523,.0379,.0246,.0069,0],p:[[.4967,.5917]]},S8={whitefish:{asp:.3455,x:[.0152,.8686],c:[.605,.605,.6049,.6057,.609,.6093,.6052,.6003,.5943,.5905,.5875,.5831,.5774,.5713,.5648,.5583,.5531,.5471,.5399,.5355,.5323,.5301,.5287,.5276,.5265,.5261,.5254,.5252,.525,.5254,.5254,.5256,.5278,.5309,.5342,.5368,.5385,.54,.5402,.5405,.5406,.5398,.5379,.5363,.5334,.531,.5291,.5275,.5242,.5207,.5184,.5171,.5181,.5191,.5201,.5174,.5168,.5141,.5127,.5126,.5125,.5124,.5123,.5123,.5123,.5123,.5123,.5123,.5123,.5123,.5123,.5123],h:[.004,.0048,.0143,.0292,.0432,.0573,.07,.0795,.0899,.0977,.1051,.1141,.1244,.1355,.1474,.1594,.1698,.1794,.1875,.196,.2042,.2106,.2182,.2253,.2312,.2357,.2397,.2429,.2457,.2478,.2492,.2503,.2486,.2454,.2415,.2371,.2326,.2279,.2244,.2213,.2185,.215,.2103,.2055,.1994,.1929,.1866,.1804,.1712,.162,.1524,.1421,.1286,.1156,.1032,.0952,.091,.0891,.0882,.0872,.0861,.0852,.0826,.0791,.0761,.0734,.0712,.0693,.0679,.0668,.0662,.066],head:.1987,tail:.8219,eye:[.0825,.5155,.0179],fins:[{k:3,box:[.3539,.0219,.5255,.3678],on:[.3963,.2892]},{k:3,box:[.697,.3347,.7764,.4684],on:[.722,.3835]},{k:3,box:[.6406,.5877,.7764,.8833],on:[.6678,.6915]},{k:4,box:[.7926,.2074,.9924,.8015],on:[.8089,.5092]},{k:2,box:[.4267,.7008,.5331,.9807],on:[.4397,.7418]},{k:1,box:[.1911,.5342,.3344,.723],on:[.2009,.6663]}]},grayling:{asp:.4482,x:[.0149,.8977],c:[.5488,.548,.5453,.5409,.5359,.532,.5301,.528,.5271,.5244,.5227,.5216,.52,.5183,.5154,.5116,.5086,.5041,.4991,.4963,.4963,.4967,.4973,.4985,.5001,.5015,.5028,.5041,.5058,.5075,.5086,.508,.5079,.5086,.5096,.5115,.5145,.5174,.5206,.5232,.5254,.5286,.5321,.5353,.5372,.5383,.5384,.5378,.5366,.5354,.5339,.5336,.5339,.5347,.5359,.5372,.5384,.5392,.5392,.5394,.5403,.5401,.54,.5398,.5395,.5393,.5391,.5389,.5387,.5387,.5386,.5386],h:[.004,.0042,.0091,.0172,.0275,.0379,.0466,.0566,.0661,.0752,.0841,.0928,.1018,.1115,.1209,.1312,.1434,.1581,.1721,.1846,.1945,.2024,.2101,.2158,.2205,.224,.2266,.2277,.2273,.2249,.2225,.2191,.2151,.2115,.2081,.2052,.201,.196,.1906,.1859,.1816,.1762,.1706,.1654,.1594,.1537,.1473,.1403,.1328,.1255,.1179,.109,.1011,.0939,.0904,.0873,.0844,.0822,.081,.0796,.0776,.0749,.0724,.0699,.0667,.064,.0617,.0598,.0583,.0573,.0566,.0564],head:.2023,tail:.8483,eye:[.0862,.477,.019],fins:[{k:3,box:[.2796,.0083,.7986,.3917],on:[.3287,.2847]},{k:3,box:[.7141,.3982,.7905,.4661],on:[.7425,.4309]},{k:3,box:[.6336,.6033,.7825,.8765],on:[.6621,.6771]},{k:4,box:[.8152,.2905,.9905,.797],on:[.8345,.5386]},{k:2,box:[.4083,.6546,.5238,.9944],on:[.423,.6976]},{k:1,box:[.1739,.5623,.3411,.6995],on:[.1839,.6053]}]},smallmouth:{asp:.4073,x:[.011,.8701],c:[.5016,.5018,.5025,.5036,.5059,.5061,.5065,.5072,.5079,.5086,.5093,.5096,.5095,.5097,.5096,.5094,.5083,.5061,.5039,.5014,.4996,.4975,.4951,.4922,.4906,.4879,.4854,.4825,.48,.4778,.4772,.4768,.4767,.4763,.4757,.4764,.4775,.4792,.4819,.4848,.4873,.4902,.4907,.4903,.4883,.4858,.4826,.4793,.4794,.4766,.4778,.479,.4798,.4806,.4813,.482,.4827,.4832,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836,.4836],h:[.004,.0044,.0086,.0156,.0248,.0334,.0425,.0528,.0633,.0742,.0863,.0992,.1118,.1251,.1375,.1503,.162,.1735,.186,.1996,.2146,.23,.2447,.2584,.2694,.2778,.2848,.2894,.2936,.2976,.3008,.3036,.3053,.3068,.308,.3078,.3072,.306,.3037,.3011,.298,.2944,.2877,.277,.2633,.2454,.2242,.2001,.1706,.151,.1412,.1336,.1281,.1228,.1207,.1188,.1173,.1163,.1154,.1117,.1081,.1047,.1,.0945,.0896,.0853,.0817,.0787,.0764,.0747,.0737,.0734],head:.2713,tail:.8189,eye:[.114,.4297,.0171],fins:[{k:3,box:[.3183,.033,.5146,.217],on:[.3506,.1737]},{k:3,box:[.483,.0076,.7341,.3562],on:[.5213,.1886]},{k:3,box:[.5403,.5975,.7494,.9641],on:[.5701,.7755]},{k:4,box:[.7842,.1738,.9933,.7844],on:[.814,.4821]},{k:2,box:[.2695,.7352,.3756,.994],on:[.2896,.7725]},{k:1,box:[.2647,.4358,.3926,.6871],on:[.2744,.5599],move:[-.2549,.3114]}]}},C8=(e,t=5)=>{let n=e;for(let r=0;r<t;r++)n=n.map((t,r)=>r<2||r>e.length-2?t:(n[r-1]+2*t+n[r+1])/4);return n},w8={...x8,asp:.42,head:.262,tail:.806,eye:[.1075,.452,.0165]},T8={9:[`whitefish`,S8.whitefish],10:[`grayling`,S8.grayling],11:[`smallmouth`,S8.smallmouth]};for(let e of[w8,...Object.values(T8).map(e=>e[1])])e.c=C8(e.c,9),e.h=C8(e.h,9);function E8(e,t,n){let[r,i]=e.x,a=e.c.length,o=e.asp,s=Math.max(...e.h)*o,c=t=>{let n=Math.acos(I(1-2*(t-r)/(i-r),-1,1))/Math.PI*(a-1),s=Math.min(a-2,Math.floor(n)),c=n-s;return{c:(.5-(e.c[s]+(e.c[s+1]-e.c[s])*c))*o,h:(e.h[s]+(e.h[s+1]-e.h[s])*c)*o}},l=(e,t)=>{let n=(e-r)/(i-r);return s*.6*(t/s)**1.12*(1-.42*R(.5,1,n))*(1+.16*R(.02,.2,n)*(1-R(.25,.5,n)))*(1-.9*R(.86,1,n))},u=[],d=[],f=[],p=[],m=[],h=[];for(let e=0;e<=t;e++){let a=r+(i-r)*(1-Math.cos(Math.PI*e/t))/2,{c:s,h}=c(a),g=l(a,h);for(let e=0;e<=n;e++){let t=e/n*Math.PI*2,r=e<=n/2?1:-1,i=Math.cos(t),c=Math.sin(t),l=s+h*i,_=g*Math.sign(c)*Math.abs(c)**.86;d.push(a,l,_),f.push(0,0,0),p.push(a,.5-l/o),m.push(1-Math.abs(1-e/n*2),r,(1-Math.abs(1-e/n*2))*Math.PI*(h+g)*.5,0),u.push(0,0,0)}}let g=(e,t,n,r,i,a,s,c,l=[0,0])=>{let g=d.length/3;for(let h=0;h<=a;h++)for(let g=0;g<=i;g++){let _=e+(n-e)*g/i,v=t+(r-t)*h/a;d.push(...c(_,(.5-v)*o)),f.push(0,0,0),p.push(_+l[0],v+l[1]),m.push(0,1,0,1),u.push(...s)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=g+e*(i+1)+t,r=n+i+1;h.push(n,r,n+1,n+1,r,r+1)}},_=(e,t)=>[e,t,0],v=e=>[e.on[0],(.5-e.on[1])*o,e.k];if(e.fins)for(let t of e.fins.filter(e=>e.k>2))g(t.box[0],t.box[1],t.box[2],t.box[3],12,10,v(t),_);else g(.4,.03,.62,.32,10,8,[.42,.09,3],_),g(.68,.23,.8,.37,6,5,[.7,.07,3],_),g(.79,.2,.99,.75,14,12,[.82,.01,4],_),g(.665,.57,.815,.88,8,8,[.68,-.05,3],_);for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;h.push(r,r+1,i,r+1,i+1,i)}for(let t of[1,-1])if(e.fins)for(let n of e.fins.filter(e=>e.k<3)){let[e,r]=v(n),i=c(e);n.k===2?g(n.box[0],n.box[1],n.box[2],n.box[3],6,8,v(n),(e,n)=>{let r=c(e),i=Math.max(0,r.c-r.h*.8-n);return[e,n+i*.25,t*(l(e,r.h)*.35+i*.65)]}):g(n.box[0],n.box[1],n.box[2],n.box[3],10,8,v(n),(n,a)=>{let o=a-r,s=Math.max(0,n-e);return[e+s*.72,r+o*.62-s*.16,t*(l(e,i.h)*Math.sqrt(Math.max(.1,1-((r-i.c)/i.h)**2))*1.02+s*.72+o*.25)]},n.move)}else g(.485,.68,.6,.97,6,8,[.5,-.078,2],(e,n)=>{let r=c(e),i=Math.max(0,r.c-r.h*.8-n);return[e,n+i*.25,t*(l(e,r.h)*.35+i*.65)]}),g(.222,.52,.378,.75,10,8,[.236,-.059,1],(e,n)=>{let r=.236,i=-.14*o,a=c(r),s=e-r,u=n-i,d=Math.max(0,s);return[r+d*.72,i+u*.62-d*.16,t*(l(r,a.h)*.8+d*.72+u*.25)]});let y=new eu;y.setAttribute(`position`,new pl(d,3)),y.setAttribute(`uv`,new pl(p,2)),y.setAttribute(`aS`,new pl(m,4)),y.setAttribute(`aF`,new pl(u,3)),y.setIndex(h),y.computeVertexNormals();let b=y.attributes.normal;for(let e=0;e<=t;e++){let t=e*(n+1),r=t+n,i=b.getX(t)+b.getX(r),a=b.getY(t)+b.getY(r),o=b.getZ(t)+b.getZ(r),s=Math.hypot(i,a,o)||1;b.setXYZ(t,i/s,a/s,o/s),b.setXYZ(r,i/s,a/s,o/s)}return y}var ex=`in vec4 aS; in vec3 aF; uniform float uHead; out vec3 vP,vN,vL; out vec2 vU; out vec4 vS; uniform float uBeat,uAmp,uCurl,uLen,uIdle;
vec2 turn(vec2 p,vec2 o,float a){ p-=o; return o+vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a)); }
void main(){ vec3 q=position; float x=q.x-.18, k=smoothstep(-.1,1.,x); float ph=uBeat-x*5.2, w=uAmp*(.012+.10*k*k), b=sin(ph)*w+uCurl*x*x, db=-cos(ph)*5.2*w+2.*uCurl*x; vec3 T=normalize(vec3(1.,0.,db)); 
  if(uIdle>.01){ // what a trout holding still does, seen from the side: front fins scull, soft fins ripple, gill covers lift, a swept tail looks shorter
    if(aS.w>.5){ float sd=sign(position.z); if(aF.z<1.5){ float s=sin(uBeat*.8+sd*.6); q.xy=turn(q.xy,aF.xy,(.16+.26*s)*uIdle); q.z+=sd*(.012+.02*s)*uIdle*smoothstep(0.,.075,position.x-aF.x); }
      else if(aF.z<2.5) q.xy=turn(q.xy,aF.xy,sin(uBeat*.8+1.4+sd*.5)*.13*uIdle); else if(aF.z<3.5){ float up=abs(uv.y-.45)-.18; q.x+=sin(uBeat*1.1-uv.x*9.+up*7.)*max(up,0.)*.09*uIdle; } else q.x+=sin(uBeat-1.+abs(uv.y-.47)*5.)*.018*smoothstep(.84,1.,uv.x)*uIdle; }
    else { float g=exp(-pow((position.x-uHead+.057)/.035,2.))*smoothstep(.09,.0,abs(position.y+.015)); q.z+=sign(position.z)*g*.010*(.5+.5*sin(uTime*3.4))*uIdle; }
  }
  q.x-=.5*db*db*max(x-.1,0.)*.75; q.z+=b; vec3 n=normal; n=normalize(vec3(n.x-n.z*db,n.y,n.z+n.x*db)); if(aF.z>3.5) q.z+=sin(ph-.9)*w*.5*smoothstep(.84,1.,uv.x);
  vS=aS; vU=uv; vL=position; vN=normalize(mat3(modelMatrix)*n); vec4 p=modelMatrix*vec4(q-vec3(.45,0.,0.),1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,tx=`in vec3 vP,vN,vL; in vec2 vU; in vec4 vS; out vec4 o; uniform sampler2D tPlateT,tFins; uniform float uSeed,uBoss,uLen,uFade,uDeep,uDry,uFlat,uAwash; uniform float uTone,uParr,uDress; uniform int uKind; /* 0 brown, 1 rainbow, 2 cutthroat, 3 brook, 4 golden, 5 westslope, 6 cutbow, 7 tiger, 8 bull, 9 whitefish, 10 grayling, 11 smallmouth */
uniform float uHead,uTail; uniform vec3 uEyeAt;
#define CUT (uKind==2||uKind==5)
#define BOW (uKind==1||uKind==6)
 uniform vec3 uEye;
float n2(vec2 p){ return vn(p+uSeed*17.); }
/** A trout takes on the shade of the bottom it lives over: dark ones richer, pale ones silvered. */
vec3 shaded(vec3 c,float keep){ float dk=max(uTone,0.)*(1.-keep),pl=max(-uTone,0.)*(1.-keep); vec3 g=vec3(dot(c,vec3(.3,.55,.15))); c=mix(c,(g+(c-g)*1.38)*vec3(.44,.40,.36),dk); return mix(c,mix(g,c,.78)*1.22+vec3(.050,.052,.044),pl); }
vec4 spots(vec2 p,vec2 shift,float per,float cell,float red,float r0){ vec2 q=p/cell,i=floor(q); vec4 best=vec4(9.,0.,0.,0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=i+vec2(x,y); float a=h1(g+uSeed*3.1),b=h1(g+uSeed*7.7+4.),c=h1(g+uSeed*1.3+9.); vec2 mid=g+vec2(.22+.56*a,.22+.56*b), w=mid*cell-shift; float tc=w.y/1.1/per; // where its middle is: along the fish, and round from the back
  float keep=red>.5?.60*step(.305,w.x)*step(w.x,.79)*step(.35,tc)*step(tc,.63):BOW?mix(.84,.42,smoothstep(.15,.7,tc))*step(.25,w.x)*step(tc,uKind==6?.58:.70):uKind==5?mix(.02,.95,smoothstep(.34,.80,w.x+(.42-tc)*.55))*step(.24,w.x)*step(tc,.72):uKind==4?mix(.0,.85,smoothstep(.52,.84,w.x+(.30-tc)*.35))*step(tc,.46):uKind==2?mix(.10,.92,smoothstep(.34,.72,w.x))*step(.27,w.x)*step(tc,.66):uKind==10?.34*step(.20,w.x)*step(w.x,.50)*step(.18,tc)*step(tc,.62):uKind==3||uKind==8?.52*step(.30,w.x)*step(uKind==8?.10:.20,tc)*step(tc,.62):mix(.62,.34,smoothstep(.2,.6,tc))*mix(.5,1.,smoothstep(.95,.7,w.x))*step(.285,w.x)*step(tc,.60); if(c>keep) continue; vec2 d=q-mid; float r=r0*(.55+.75*h1(g+2.+uSeed)); float th=atan(d.y,d.x),wob=1.+.13*sin(th*2.+a*20.)+.07*sin(th*3.+b*20.); float l=length(d)/(r*wob); if(l<best.x) best=vec4(l,r,a,b); } return best; }
void main(){
  vec3 E=normalize(uEye-vP), Nn=normalize(vN); vec3 pl=texture(tPlateT,vec2(vU.x,1.-vU.y)).rgb; vec3 c; float wetK=1.,alpha=1.; float thru=0.;
  if(vS.w>.5){ float d=(texture(tFins,vec2(vU.x,1.-vU.y)).r-.5)*28.-1.1, a=smoothstep(-.6,.6,d/max(fwidth(d),.001)); if(a<.02) discard; if(dot(Nn,E)<0.) Nn=-Nn; c=pow(pl,vec3(1.35))*vec3(.92,.80,.56); c=mix(c,c*vec3(1.25,.72,.42),uBoss*.35);
    if(uKind==1) c=mix(vec3(dot(c,vec3(.33))),c,.45)*vec3(.92,1.,.92); if(CUT) c*=vec3(1.18,.78,.50); if(uKind==6) c*=vec3(1.08,.92,.78); if(uKind==4) c=mix(c,vU.y>.5?vec3(.78,.27,.05):vec3(.46,.33,.10),.72); if(uKind==7) c=mix(c,vU.y>.5?vec3(.80,.40,.08):c*vec3(1.1,.9,.6),.78); if(uKind==8) c=mix(c,vU.y>.5?vec3(.42,.34,.20):vec3(.20,.21,.13),.72);
    if(uKind==9) c=pow(pl,vec3(1.3))*mix(vec3(.50,.50,.44),vec3(.62,.58,.48),step(.5,vU.y));
    if(uKind==10){ float lt=pl.g; c=pow(pl,vec3(1.2))*vec3(.50,.50,.52); if(vU.y<.38&&vU.x<.82&&vU.x>.28){ float up=smoothstep(.02,.16,vU.x-.30); vec3 sail=mix(vec3(.070,.050,.085),vec3(.23,.20,.24),smoothstep(.10,.45,lt)); vec2 qp=vec2(vU.x,vU.y*.448); qp=vec2(qp.x*.92-qp.y*.39,qp.x*.39+qp.y*.92)*21.; float rw=floor(qp.y); qp.x+=.5*mod(rw,2.); vec2 di=floor(qp); float ds=length((fract(qp)-.5-.22*(vec2(h1(di+3.),h1(di+8.))-.5))*vec2(.72,1.)); sail=mix(sail,mix(vec3(.10,.42,.52),vec3(.62,.20,.13),step(.70,h1(di+uSeed*3.))),smoothstep(.27,.17,ds)*.85*step(h1(di+21.),.82)); c=mix(c,sail,up); c=mix(c,vec3(.60,.17,.10),smoothstep(5.5,2.5,d)*.75*up); } else if(vU.y>.68&&vU.x<.56) c=mix(c,vec3(.46,.26,.22),.35*step(.5,fract(vU.x*46.+vU.y*22.))); }
    if(uKind==11) c=pl*1.02; c=shaded(c,.25);
    if(uKind==3||uKind==4||uKind==7||uKind==8){ if(uKind==3){ /* the tail only reddens toward its lower edge */ float low=vU.x<.80?step(.5,vU.y)*mix(.70,.86,uDress):smoothstep(.40,1.,vU.y)*mix(.42,.72,uDress); c=mix(c*vec3(.80,.86,.62),mix(vec3(.72,.27,.09),vec3(.76,.17,.035),uDress),low); } if(uKind==4&&vU.y<.35) c=mix(c,vec3(.90,.62,.22),smoothstep(7.,2.,d)*.7); float fr=(texture(tFins,vec2(vU.x+.010,1.-vU.y)).r-texture(tFins,vec2(vU.x-.010,1.-vU.y)).r); if(vU.y>.5&&vU.x<.80&&fr>.0){ if(uKind==3) c=mix(c,vec3(.02,.015,.01),smoothstep(7.,4.6,d)); c=mix(c,vec3(.93,.90,.84),smoothstep(3.9,3.1,d)); } }
    if((BOW||CUT||uKind==4)&&vU.y<.75&&(vU.x>.80||vU.y<.35)){ vec2 sq=vec2(vU.x*52.,vU.y*24.),si=floor(sq); float sd=length(fract(sq)-.5-.3*(vec2(h1(si+uSeed),h1(si+4.+uSeed))-.5)); c=mix(c,vec3(.03),smoothstep(.27,.20,sd)*step(h1(si+uSeed*5.),.62)*.85); }
    alpha=a*mix(.74,.95,smoothstep(0.,9.,d)); thru=.55; }
  else {
    float t=vS.x,x=vL.x,arc=vS.z; vec2 p=vec2(x,arc*1.1+(vS.y>0.?0.:3.7)); float mott=n2(vec2(x*26.,arc*30.+vS.y*5.))*.6+n2(vec2(x*70.,arc*80.))*.4;
    vec3 back=vec3(.060,.052,.022),bronze=vec3(.215,.150,.060),gold=vec3(.43,.295,.115),butter=vec3(.58,.455,.235),cream=vec3(.70,.65,.53);
    if(uKind==0){ gold=mix(gold,vec3(.50,.290,.070),uDress); butter=mix(butter,vec3(.64,.36,.10),uDress); cream=mix(cream,vec3(.70,.46,.20),uDress); }
    if(uKind==1){ back=vec3(.052,.064,.034); bronze=vec3(.150,.170,.100); gold=vec3(.40,.41,.35); butter=vec3(.60,.60,.55); cream=vec3(.76,.75,.70); }
    if(uKind==2){ back=vec3(.105,.085,.030); bronze=vec3(.300,.215,.075); gold=vec3(.54,.375,.140); butter=vec3(.66,.47,.21); cream=vec3(.74,.60,.38); }
    if(uKind==3){ back=vec3(.030,.040,.020); bronze=vec3(.075,.085,.045); gold=vec3(.150,.140,.085); butter=mix(vec3(.40,.27,.12),vec3(.46,.17,.04),uDress); cream=vec3(.78,.68,.54); }
    if(uKind==4){ back=vec3(.150,.140,.050); bronze=vec3(.330,.270,.085); gold=vec3(.700,.480,.110); butter=vec3(.780,.450,.090); cream=vec3(.780,.260,.055); }
    if(uKind==5){ back=vec3(.085,.095,.042); bronze=vec3(.230,.215,.095); gold=vec3(.500,.420,.215); butter=vec3(.680,.480,.240); cream=vec3(.760,.440,.200); }
    if(uKind==6){ back=vec3(.070,.074,.030); bronze=vec3(.205,.195,.090); gold=vec3(.470,.420,.270); butter=vec3(.640,.560,.390); cream=vec3(.760,.700,.560); }
    if(uKind==7){ back=vec3(.085,.062,.024); bronze=vec3(.215,.150,.052); gold=vec3(.460,.325,.115); butter=vec3(.620,.390,.120); cream=vec3(.760,.520,.240); }
    if(uKind==8){ back=vec3(.052,.062,.036); bronze=vec3(.120,.135,.078); gold=vec3(.225,.230,.140); butter=vec3(.460,.420,.290); cream=vec3(.760,.720,.600); }
    if(uKind==9){ back=vec3(.105,.108,.078); bronze=vec3(.250,.255,.205); gold=vec3(.500,.505,.460); butter=vec3(.680,.680,.630); cream=vec3(.800,.790,.740); }
    if(uKind==10){ back=vec3(.050,.056,.066); bronze=vec3(.170,.172,.190); gold=vec3(.360,.345,.365); butter=vec3(.500,.465,.440); cream=vec3(.690,.655,.590); }
    c=mix(back,bronze,smoothstep(.10,.34,t+(mott-.5)*.10)); c=mix(c,gold,smoothstep(.32,.52,t)); c=mix(c,butter,smoothstep(.52,.70,t)); c=mix(c,cream,smoothstep(.72,.92,t)); c*=.78+.44*mott; c=mix(c,c*vec3(1.12,.80,.52),uBoss*smoothstep(.35,.8,t)*.6);
    if(BOW||uKind==4) c=mix(c,(uKind==4?vec3(.70,.13,.055):vec3(.60,.135,.130))*(.8+.4*mott),smoothstep(.36,.45,t+(mott-.5)*.05)*(1.-smoothstep(.52,.62,t+(mott-.5)*.05))*(uKind==6?.46:uKind==4?.82:.70)*smoothstep(.20,.32,x));
    if(uParr>.01){ float px=x/.057+uSeed,pi=floor(px); vec2 q=vec2((fract(px)-.5)*.057/(.0165+.004*h1(vec2(pi,uSeed*9.))),(t-.47-.02*(h1(vec2(pi,3.))-.5))/(.115+.03*h1(vec2(pi,7.)))); c=mix(c,vec3(.115,.120,.105),smoothstep(1.15,.55,length(q))*uParr*.62*smoothstep(.235,.27,x)*smoothstep(.83,.78,x)); }
    if(CUT) c=mix(c,vec3(.62,.24,.10),smoothstep(.42,.5,t)*(1.-smoothstep(.55,.66,t))*.28);
    if(uKind==3){ float w1=abs(n2(vec2(x*46.,arc*60.)+vS.y*3.)-.5),w2=abs(n2(vec2(x*82.,arc*70.)+9.)-.5); c=mix(c,vec3(.36,.36,.17),smoothstep(.075,.02,min(w1,w2*1.3))*(1.-smoothstep(.26,.42,t))*smoothstep(.22,.3,x)*.85); c=mix(c,mix(vec3(.80,.42,.17),vec3(.86,.18,.02),uDress),smoothstep(mix(.60,.38,uDress),mix(.80,.70,uDress),t)*(1.-smoothstep(.88,.97,t))*mix(.62,.97,uDress)); c=mix(c,vec3(.035,.022,.015),uDress*smoothstep(.90,.96,t)*.75); }
    if(uKind==7){ vec2 mp=vec2(x*17.,arc*24.)+vS.y*3.; mp+=1.1*vec2(n2(mp*1.7+4.),n2(mp*1.7+11.)); float m1=sin(19.*(n2(mp)+.35*n2(mp*2.1+5.))); float maze=smoothstep(-.35,.45,m1); c=mix(c,vec3(.060,.040,.014),(1.-maze)*.80*(1.-smoothstep(.62,.84,t))*smoothstep(.215,.27,x)); c=mix(c,vec3(.74,.54,.20),maze*.34*(1.-smoothstep(.6,.8,t))*smoothstep(.215,.27,x)); }
    if(uKind==10) c=mix(c,vec3(.38,.25,.32),.26*smoothstep(.30,.5,t)*(1.-smoothstep(.55,.75,t))*(.6+.8*n2(vec2(x*9.,arc*11.))));
    if(uKind==11){ c=pl*(.92+.16*mott); } // a bass is all from the plate: the bars, the scales and the pale belly
    c=shaded(c,.55*smoothstep(.58,.92,t));
    // scales: small overlapping plates that catch the light
    float big=uKind==9||uKind==10?.68:1.; vec2 sc=vec2(x*150.,arc*175.)*big; sc.x+=mod(floor(sc.y),2.)*.5; vec2 sf=fract(sc)-.5; float det=smoothstep(.016,.004,length(vec2(dFdx(x),dFdy(x)))), body=smoothstep(uHead-.027,uHead+.018,x)*(uKind==11?.25:1.); float edge=smoothstep(.28,.52,length(sf+vec2(.18,0.))); c*=1.-edge*(big<1.?.40:.26)*det*body; Nn=normalize(Nn+(vec3(sf.x*.34,0.,0.)-vec3(0.,sf.y*.20,0.))*det*body*(1.-smoothstep(.85,1.,t)));
    // black spots over the back and flank, red ones ringed with pale blue along the side
    float per=arc/max(t,.001); vec2 sh=p-vec2(x,arc*1.1); vec4 b=spots(p,sh,per,BOW?.0215:uKind==5?.0195:uKind==4?.0245:uKind==2?.0265:uKind==3?.040:uKind==8?.036:.031,0.,uKind==7?.0:BOW?.20:uKind==5?.215:uKind==4?.26:uKind==2?.25:uKind==3?.25:uKind==8?.20:uKind==10?.17:mix(.25,.32,uBoss)); float blk=smoothstep(1.12,.82,b.x), halo=uKind==0?smoothstep(1.9,1.2,b.x)*(1.-smoothstep(1.2,1.,b.x))*smoothstep(.2,.4,t):0.;
    c=mix(c,c*1.35+.07,halo*.55); c=uKind==3?mix(c,vec3(.62,.54,.25),blk*.75):uKind==8?mix(c,mix(vec3(.72,.62,.34),vec3(.78,.36,.20),step(.5,b.z)*smoothstep(.2,.45,t)),blk*.80):mix(c,vec3(.022,.017,.012),blk*(uKind==7||uKind==9||uKind==11?0.:uKind==10?.80:BOW?.86:.93));
    vec4 r=uKind==0||uKind==3?spots(p+5.3,sh+5.3,per,uKind==3?.066:.060,1.,uKind==3?.105:.135):vec4(9.); float rh=smoothstep(2.0,1.45,r.x),rd=smoothstep(1.1,.8,r.x); c=mix(c,uKind==3?vec3(.26,.38,.62):vec3(.46,.53,.55),rh*(uKind==3?.8:.6)); c=mix(c,vec3(.62,.075,.022),rd*.95);
    float line=smoothstep(.0045,.0012,abs(t-.475))*body*(uKind==11?0.:1.); c*=1.-line*.22*det;
    // the head is the engraver's, warmed to match
    float hk=1.-smoothstep(uHead-.057,uHead,x+.03*cos(t*3.4)); vec3 hc=pow(pl,vec3(1.45))*vec3(.98,.84,.55); hc=mix(hc,back*1.7,smoothstep(.24,.06,t)*.8); if(BOW||uKind==4){ hc=mix(vec3(dot(hc,vec3(.33))),hc,uKind==4?.9:.5)*(uKind==4?vec3(1.12,.92,.50):vec3(.94,1.,.92)); hc=mix(hc,uKind==4?vec3(.78,.24,.05):vec3(.62,.16,.15),smoothstep(.135,.175,x)*(1.-smoothstep(.24,.27,x))*smoothstep(.36,.46,t)*(1.-smoothstep(.58,.70,t))*.62); } if(CUT) hc*=uKind==5?vec3(1.02,.94,.68):vec3(1.10,.88,.62); if(uKind==8) hc=mix(vec3(dot(hc,vec3(.35,.5,.15))),hc,.28)*vec3(.66,.70,.54); if(uKind==7) hc=mix(hc*vec3(.92,.80,.55),vec3(.05,.035,.012),smoothstep(.2,-.5,sin(17.*n2(vec2(x*30.,arc*34.)+2.)))*.55*(1.-smoothstep(.45,.65,t))); if(uKind==9) hc=mix(pow(pl,vec3(1.25))*vec3(.82,.81,.74),back*1.5,smoothstep(.30,.08,t)*.75); if(uKind==10) hc=mix(pow(pl,vec3(1.2))*vec3(.60,.58,.57)*mix(vec3(1.),vec3(1.06,.90,1.02),.6),back*1.7,smoothstep(.30,.08,t)*.75); if(uKind==11) hc=pl; hc=shaded(hc,.45*smoothstep(.55,.85,t)); if(uKind==3) hc=mix(hc*vec3(.62,.62,.50),vec3(.62,.24,.08),smoothstep(.66,.82,t)*.6); c=mix(c,hc,hk);
    if(CUT||uKind==6) c=mix(c,uKind==6?vec3(.80,.25,.035):vec3(.72,.055,.020),smoothstep(.066,.085,x)*(1.-smoothstep(.170,.196,x))*smoothstep(.80,.835,t)*(1.-smoothstep(.90,.935,t))*(uKind==6?.78:.92));
    vec2 ey=vL.xy-uEyeAt.xy; float er=length(ey)/uEyeAt.z; if(hk>.3&&er<1.25){ vec3 iris=mix(vec3(.72,.50,.12),vec3(.30,.18,.05),smoothstep(.62,1.,er)); if(uKind==11) iris=mix(vec3(.52,.055,.020),vec3(.20,.022,.012),smoothstep(.62,1.,er)); if(uKind==9||uKind==10) iris=mix(vec3(.62,.58,.40),vec3(.26,.24,.18),smoothstep(.62,1.,er)); vec3 eye=mix(vec3(.004),iris,smoothstep(.50,.58,er)); c=mix(c,eye,smoothstep(1.08,.98,er)); wetK=mix(wetK,1.3,smoothstep(1.,.9,er)); }
    alpha=1.-smoothstep(uTail,uTail+.036,x);
  }
  vec3 s=shade(vec3(vP.x,max(vP.y,0.),vP.z)); float sun=mix(s.x*s.y,1.,uFlat*.55); float d=dot(Nn,uSun),wrap=max(0.,(d+.25)/1.25); vec3 L=uSunCol*(wrap+thru*max(0.,-d))*sun+uSkyCol*(.55+.45*Nn.y)*1.1+uBounce*1.4*(.5-.5*Nn.y); vec3 lit=c*L;
  vec3 H=normalize(uSun+E); float nh=max(0.,dot(Nn,H)),fr=pow(1.-max(0.,dot(Nn,E)),4.); float sheen=pow(nh,26.)*.16+pow(nh,150.)*1.1; if(vS.w<.5) sheen*=.65+.7*n2(vec2(vL.x*90.,vS.z*120.)); vec3 irid=.5+.5*cos(6.2831*(vec3(.0,.33,.67)+dot(Nn,E)*1.3+vL.x*1.5)); lit+=uSunCol*sheen*sun*wetK*mix(vec3(1.),irid,.25)*(vS.w>.5?.35:1.); lit+=mix(uHorizon,uZenith,.5)*fr*.30*(vS.w>.5?.3:1.);
  // seen through the river: deeper is greener and dimmer
  vec3 T=exp(-uDeep*uAbsorb*.9); lit=lit*T+uScatter*(uSkyCol*.55+uSunCol*.3*sun)*(1.-T); // half in and half out: whatever is under the surface is tinted, and lost in its shine
  if(uAwash>.5){ float lap=vP.y+.07*(vn(vP.xz*2.6+vec2(uTime*1.3,-uTime))-.5), un=smoothstep(.03,-.05,lap), dn=max(0.,-lap); vec3 A=exp(-dn*2.6*uAbsorb); vec3 w=lit*A*.62+uScatter*(uSkyCol*.6+uSunCol*.2*sun)*(1.-A); lit=mix(lit,w,un); lit+=uSkyCol*.12*smoothstep(.05,.0,abs(lap))*(vS.w>.5?.3:1.); alpha*=mix(1.,mix(.86,.30,smoothstep(0.,.62,dn)),un); }
  o=vec4(air(lit,vP.xz,0.),alpha*uFade); }`,nx=new Ed(1.15,1).rotateX(-Math.PI/2),rx=new Map,ix=class{feet;mesh;u;beat=0;constructor(e,t,n,r,i={}){this.feet=r;let{boss:a=!1,hero:o=!1,kind:s=0,tone:c=0,parr:l=0,dress:u=0}=i,[d,f]=T8[s]??[`trout`,w8],p=d+o,m=rx.get(p);m||rx.set(p,m=o?E8(f,96,64):E8(f,30,20)),this.u={...Z,tPlateT:{value:e.tex[`${d}-a`]},tFins:{value:e.tex[`${d}-m`]},uHead:{value:f.head},uTail:{value:f.tail},uEyeAt:{value:new q(f.eye[0],(.5-f.eye[1])*f.asp,f.eye[2])},uSeed:{value:t%1e3/1e3},uBoss:{value:a&&s===0?1:0},uKind:{value:s},uTone:{value:c},uParr:{value:l},uDress:{value:u},uLen:{value:r},uBeat:{value:0},uAmp:{value:1},uCurl:{value:0},uFade:{value:1},uDeep:{value:1},uDry:{value:0},uAwash:{value:0},uFlat:{value:+!!o},uIdle:{value:+!!o},uEye:n},this.mesh=new rd(m,new cf({glslVersion:ia,uniforms:this.u,vertexShader:d3+ex,fragmentShader:d3+tx,side:2,transparent:!0})),this.mesh.frustumCulled=!1,this.mesh.scale.set(r,r*(o?1:1.1),r*(o?1:1.5))}place(e,t,n,r,i=0){this.mesh.position.set(e,n,t),this.mesh.rotation.set(i,Math.PI/2-r-Math.PI,0,`YXZ`)}swim(e,t,n,r=0){this.beat+=e*t,this.u.uBeat.value=this.beat,this.u.uAmp.value+=(n-this.u.uAmp.value)*Math.min(1,e*6),this.u.uCurl.value+=(r-this.u.uCurl.value)*Math.min(1,e*5)}shadow=new rd(nx,new cf({glslVersion:ia,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{a:{value:.5}},vertexShader:`out vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`precision highp float; in vec2 v; out vec4 o; uniform float a; void main(){ float w=.62*sqrt(max(0.,1.-v.x*v.x))*(1.+.25*v.x); float d=length(vec2(v.x*.95,v.y/max(w,.12)*.62)); o=vec4(.01,.03,.03,a*smoothstep(1.,.15,d)); }`}));cast(e,t){let n=this.mesh.position,r=Z.uCast.value;this.shadow.position.set(n.x-r.x/r.y*e,0,n.z-r.z/r.y*e),this.shadow.rotation.set(0,this.mesh.rotation.y,0),this.shadow.scale.set(this.feet,1,this.feet*.36),this.shadow.material.uniforms.a.value=t,this.shadow.renderOrder=0}dispose(){this.shadow.removeFromParent(),this.shadow.material.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},ax=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ox=e=>new J(e),sx=e=>Math.atan2(Math.sin(e),Math.cos(e)),cx=e=>1.9+e*.16,lx={brown:0,rainbow:1,cutthroat:2,brook:3,golden:4,westslope:5,cutbow:6,tiger:7,bull:8,whitefish:9,grayling:10,smallmouth:11},ux=(e,t=0,n=!1)=>({dress:t,boss:!!e.old,hero:n,kind:lx[e.species],tone:e.tone,parr:e.species===`golden`?1:e.species===`bull`||e.species===`tiger`?0:.8*R(8.5,5.5,e.inches)}),dx=class{kit;view;stage;angler;hand;rod;line;leader;scene=null;back=null;fish=new Map;hero=null;drops=[];tip=new q(24,12,60);whip=new q;t=0;from=Cv;to=Cv;off;on;move=1;span=1;gaze=null;flyWas=null;wake={x:0,y:0};look={day:.2,sky:`bright`,glass:0,foam:0,seams:0,drain:0,calm:0};w=1;h=1;dpr=1;C={line:ox(u.angler.line),rod:ox(u.angler.rod),leader:ox(`#f1efe2`),hot:ox(u.colour.spot)};dim=1;dimTo=1;close=!1;here=1;cover=0;detail=I(Number(localStorage.getItem(`hwt.detail`)??1),.45,1);slow=0;n=0;settle=0;constructor(e,t,n){this.kit=t,this.view=n,this.stage=new b8(e,t,n);let r={value:new xa(1,1)};this.res=r,this.angler=new d6(t,this.stage.eye),this.hand=new tb(this.stage.eye),this.rod=new m6(36,r,0,5),this.line=new m6(64,r,.55,6),this.leader=new m6(20,r,.5,6);let i=this.stage.live;i.add(this.angler.group,this.hand.mesh);for(let e of[this.rod,this.line,this.leader])i.add(e.mesh,e.shadow),e.hide()}res;wear(e){this.angler.wear(e),this.hand.tint(e.skin)}rebrand(){this.C={line:ox(u.angler.line),rod:ox(u.angler.rod),leader:ox(`#f1efe2`),hot:ox(u.colour.spot)},this.angler.recolour(),this.stage.relight()}rebuild(){let e=this.scene?.rv??this.back?.rv;e&&this.stage.load(e,this.look)}hour(e,t){this.back&&(this.back.day=e,t&&(this.back.sky=t)),t&&(this.look.sky=t)}resize(e,t,n){this.w=e,this.h=t,this.dpr=n,this.fit()}fit(){let e=this.dpr*this.detail;this.stage.resize(this.w*e,this.h*e),this.res.value.set(this.w*e,this.h*e)}get px(){return this.dpr*this.detail}clear(){for(let e of this.fish.values())e.m.dispose();this.fish.clear(),this.hero?.m.dispose(),this.hero=null,this.drops=[],this.lays=[],this.rope.reset(),this.was=``,this.flyWas=null,this.stage.fly(0,0,0,0),this.stage.rings([])}open(e){this.clear(),this.scene=e,this.back=null,this.look={...this.look,day:this.day(e),sky:e.run.sky,drain:0,calm:0},this.stage.load(e.rv,this.look),this.dim=0,this.dimTo=1,this.close=!1,this.cover=0,this.C.rod=ox(e.lesson?u.angler.rod:S[e.run.rod].look[0]),this.school(e),this.tip.set(e.me.x,12,e.me.y-4),this.whip.set(0,0,0),this.cut({x:24,bottom:70,near:30,tilt:62}),this.go(Cv,1.5)}school(e){for(let t of e.fish)if(!this.fish.has(t)){let n=new ix(this.kit,Math.round(t.inches*100+t.x*10),this.stage.eye,cx(t.inches),ux(t,e.rv.place?.dress));this.stage.live.add(n.mesh,n.shadow),this.fish.set(t,{m:n,h:0,a:0,x:t.x,y:t.y})}if(this.fish.size>e.fish.length)for(let[t,n]of this.fish)!e.fish.includes(t)&&this.hero?.f!==t&&(n.m.dispose(),this.fish.delete(t))}backdrop(e,t,n,r,i,a,o=1){this.back?.rv!==e&&(this.clear(),this.stage.load(e,{...this.look,sky:t,day:n,drain:0}),this.dim=0),this.scene=null,this.back={rv:e,sky:t,day:n,shot:r,me:i,to:a},this.dimTo=o,this.cut(r),i&&this.tip.set(i.x+(a.x-i.x)*.3,9,i.y+(a.y-i.y)*.3)}shade(e){this.dimTo=e}day(e){return I((e.run.minutes-420)/(_e-420))}cut(e){this.from=this.to=e,this.gaze=null,this.move=1,this.view.set({...e})}go(e,t){ax&&(t=.01);let n=this.view;this.from=n.aloft?{...n.shot}:null,this.off=n.cam,this.to=e,this.on=n.camOf(e),this.gaze=null,this.move=0,this.span=t}peer(e,t){let n=e.fightS,r=e.me,i=n.f.x-r.x,a=n.f.y-r.y,o=Math.hypot(i,a)||1,s=this.angler.sight,c=I(Math.atan2(i,-a),-1.75,1.75),l=I(Math.atan2(s-n.air*.5,o)+.06,.2,.66),u=L(Sv,Sv*.74,I((o-12)/26));this.gaze||(this.gaze={yaw:c,pitch:l,lens:u,ty:c,tp:l,tl:u,vy:0,vp:0,roll:0},this.from=this.to=null,this.off=this.view.cam,this.move=0,this.span=ax?.01:1.05);let d=this.gaze,f=this.move<1;(f||Math.abs(c-d.ty)>.12||Math.abs(d.vy)>.05)&&(d.ty=c,d.tl=u),(f||Math.abs(l-d.tp)>.09||Math.abs(d.vp)>.05)&&(d.tp=l),Math.abs(d.tl-d.lens)>.002&&(d.lens+=(d.tl-d.lens)*Math.min(1,t*3)),d.vy+=((d.ty-d.yaw)*26-d.vy*9.6)*t,d.vp+=((d.tp-d.pitch)*26-d.vp*9.6)*t,Math.abs(d.vy)<.012&&Math.abs(d.ty-d.yaw)<.012?d.vy=0:d.yaw+=d.vy*t,Math.abs(d.vp)<.012&&Math.abs(d.tp-d.pitch)<.012?d.vp=0:d.pitch+=d.vp*t,this.on={x:r.x+Math.sin(d.yaw)*.1+Math.cos(d.yaw)*.12,H:s,z:r.y-Math.cos(d.yaw)*.1+Math.sin(d.yaw)*.12,yaw:d.yaw,pitch:d.pitch,lens:d.lens,lean:0},this.move>=1&&this.view.pose(this.on);let p=ax?0:(e.hold?e.holdX:0)*-.075+(n.run>0?Math.sin(this.t*31)*.006*n.tension:0);d.roll+=(p-d.roll)*Math.min(1,t*7)}get close_up(){return!!this.gaze}get arriving(){return this.move<1}land(e){let t=this.scene,n=t.me.x<24?1:-1,r={x:t.me.x+n*6,y:t.me.y-1},i=-9;for(let e=5;e<15;e+=1.5)for(let a=-1.2;a<=1.2;a+=.3){let o=t.me.x+n*Math.cos(a)*e,s=t.me.y+Math.sin(a)*e;if(o<3||o>45||s<14||s>70)continue;let c=X(t.rv.depth,o,s),l=Math.min(9,...t.rv.rocks.map(e=>Math.hypot(e.x-o,e.y-s)-e.r)),u=-Math.abs(c-.9)*1.6+Math.min(l,3.4)*1.3-e*.06-X(t.rv.speed,o,s)*.3;c>.35&&u>i&&(i=u,r={x:o,y:s})}let a=new ix(this.kit,Math.round(e.inches*100+e.x*10),this.stage.eye,1.4+e.inches*.125,ux(e,t.rv.place?.dress,!0));this.stage.live.add(a.mesh,a.shadow),this.hero={m:a,f:e,at:r,t:0,gone:0};let o=this.view,s=this.brow,c=I(.6+(e.inches-8)*.022,.6,.9);this.go(o.framing(r,s+(o.h-this.cover-s)*.52,o.w*c/(1.4+e.inches*.125),66),1.1)}drawHero(e){let t=this.hero;if(!t)return;let n=this.scene;t.gone===0&&n&&n.phase!==`landed`&&(t.gone=.001),t.t+=e;let r=t.m.u,i=t.gone;t.gone>0&&(t.gone+=e);let a=t.gone;i&&i<1&&a>=1&&(this.close=!1,this.go(Cv,1.5));let o=R(.15,1.3,a),s=Math.sin(t.t*1.7)*.03,c=L(.1+s,-.9,o),l=this.view.profile(t.at.y,c),u=R(0,.45,a),d=(1-u)*(ax?.3:1),f=.5+.5*Math.sin(t.t*.9+Math.sin(t.t*.37)*1.3),p=Math.sin(t.t*.9+Math.sin(t.t*.37)*1.3-1.1);t.m.place(t.at.x+t.m.feet*(.05*(1-u)+p*.022*d)+Math.sin(a*1.5)*o*1.2,t.at.y-o*o*13+Math.sin(t.t*.71+1)*.012*t.m.feet*d,c,L(Math.PI/2+Math.sin(t.t*.62)*.05*d,.12,R(0,.7,a)),L(l.roll+s,0,u)),t.m.mesh.rotation.z=Math.sin(t.t*.83)*.022*d,t.m.mesh.scale.y=t.m.feet*L(l.squash,1,u),t.m.swim(e,a?15:3.4+f*3.2,a?1.4:(.5+f*.65)*(ax?.5:1),a?0:Math.sin(t.t*.6)*.03),r.uDeep.value=o*1.4,r.uFade.value=Math.min(1,t.t*2.5)*(1-R(.9,1.6,a)),t.m.cast(1.1,.5*(1-o)*Math.min(1,t.t*2)),a>1.7&&(t.m.dispose(),this.hero=null)}framed(){let e=this.view;return(this.brow+(e.h-this.cover-this.brow)*.52)/e.h}get brow(){return this.view.h<700?18:50}get posing(){return!!this.hero}*seen(){for(let[e,t]of this.fish)t.a>.05&&(yield{f:e,x:t.x,y:t.y,up:t.m.mesh.position.y,a:t.a})}frame(e){let t=Math.min(.05,e),n=this.scene,r=this.look;if(this.t+=t,this.dim+=(this.dimTo-this.dim)*Math.min(1,t*5),this.move<1){this.move=Math.min(1,this.move+t/this.span);let e=(e=>1-(1-I(e))**3)(this.move);this.from&&this.to?this.view.mix(this.from,this.to,e):(this.view.swoop(this.off,this.on,this.move*this.move*(3-2*this.move)),this.move>=1&&(this.to?this.view.set({...this.to}):this.view.pose(this.on)))}{let e=this.gaze,n=this.stage.roll,r=e?e.roll*this.move:n.x*Math.max(0,1-t*9);n.x=Math.abs(r)<4e-4?0:r,n.y=1/(1+Math.abs(n.x)*(this.h/this.w)*.95)}if(n){this.stage.near=!!this.hero,n.phase===`fight`&&n.fightS?(this.close=!1,this.peer(n,t)):this.gaze&&n.phase!==`landed`&&this.go(Cv,1.2);let e=n.lesson&&n.onSpot&&!n.fish[0].caught&&[`idle`,`aim`,`back`,`forward`,`drift`].includes(n.phase);e!==this.close&&n.phase!==`landed`&&!this.hero&&(this.close=e,this.go(e?this.view.framing({x:26.6,y:43},this.view.h*.47,this.view.w/32,73):Cv,e?1.5:.9)),r.day+=(this.day(n)-r.day)*Math.min(1,t*2),r.drain=n.drain,r.glass=+!!n.has(`glasses`),r.foam=+!!n.has(`foam`),r.seams=+!!n.has(`seams`),n.phase===`landed`&&!this.hero&&this.land(n.fightS?.f??n.fish.filter(e=>e.caught).at(-1)),r.calm=L(r.calm??0,+(n.phase===`landed`),Math.min(1,t*4)),this.anglerIn(n,t),this.fishIn(n,t),this.splash(n,t)}else this.back&&this.still(this.back,t);this.drawHero(t),this.stage.frame(t,r,n?t*n.flow:t,this.dim),this.pace(e)}pace(e){if(this.arriving||document.hidden||e>.25){this.settle=0;return}if(++this.settle<30||(this.slow+=e,++this.n<75))return;let t=this.slow/this.n*1e3;this.slow=this.n=0,t>23&&this.detail>.5&&(this.detail=Math.max(.45,this.detail*(t>34?.72:.85)),localStorage.setItem(`hwt.detail`,this.detail.toFixed(2)),this.fit(),this.settle=0)}still(e,t){this.look.day+=(e.day-this.look.day)*Math.min(1,t*2),this.look.sky=e.sky,this.look.drain=this.look.glass=this.look.foam=this.look.seams=0,this.look.calm=0;let n=!!e.me;if(this.angler.show(+!!n),!e.me){this.rod.hide(),this.line.hide(),this.leader.hide();return}let r=e.me;this.angler.pose(t,`drift`,r,e.to,{x:0,y:0},this.stage.world.land),this.stage.legs(this.angler.legs);let i=Math.hypot(e.to.x-r.x,e.to.y-r.y),a=(e.to.x-r.x)/i,o=(e.to.y-r.y)/i;this.rodTo(new q(r.x+a*6.5,10.5+Math.sin(this.t*.7)*.15,r.y+o*6.5),4,t,.4);let s=[];for(let t=0;t<=30;t++){let n=t/30,r=(1-I(n/.35))**1.7,i=Math.sin(Math.PI*n)*(2.6+Math.sin(this.t*.3)*.4);s.push({x:L(this.tip.x,e.to.x,n)-o*i*.6,up:this.tip.y*r+.05,y:L(this.tip.z,e.to.y,n)+i,w:this.width(e.to.y,.085)})}this.line.set(s,this.C.line,this.px),this.leader.hide()}width(e,t,n=.62,r,i=0){let a=this.view.aloft?this.view.scale(e):this.view.scale(e,i,r);return Math.max(n,a>0?Math.min(60,t*a/2):0)}rodTo(e,t,n,r){{let r=t*1.7,i=n/4;for(let t=0;t<4;t++)this.whip.addScaledVector(e.clone().sub(this.tip),r*r*i).multiplyScalar(Math.exp(-1.3*r*i)),this.tip.addScaledVector(this.whip,i)}if(this.gaze||!this.view.aloft&&this.angler.inside>.55)return this.rodNear(r,n);this.hand.hide();let i=this.angler.grip,a=this.tip,o=[],s=new q().lerpVectors(i,a,.55).lerp(i.clone().lerp(e,.55),.7).add(new q(0,.8+r*4.6,0)),c=this.angler.butt(s.clone().sub(i));o.push({x:c.x,up:c.y,y:c.z,w:this.width(c.z,.2,1)},{x:i.x,up:i.y,y:i.z,w:this.width(i.z,.2,1),c:ox(`#c9a877`)});for(let e=1;e<=14;e++){let t=e/14,n=1-t;o.push({x:n*n*i.x+2*n*t*s.x+t*t*a.x,up:n*n*i.y+2*n*t*s.y+t*t*a.y,y:n*n*i.z+2*n*t*s.z+t*t*a.z,w:this.width(a.z,L(.13,.05,t),L(1.1,.55,t))})}this.rod.set(o,this.C.rod,this.px)}rodNear(e,t){let n=this.angler,r=this.view.cam.yaw,i=this.scene.fightS,a=this.tip,o=[],s=t=>new q().lerpVectors(t,a,.6).add(new q(0,.4+e*2.5,0)),c=s(n.grip).sub(n.grip).normalize(),l=i?(i.run>0?26:(this.scene.hold?this.scene.haul:0)*-9)*t:0,u=this.hand.hold(n.wrist,n.fore,c,new q(Math.cos(r),0,Math.sin(r)),I((n.inside-.5)*4)*this.here,l),d=s(u),f=ox(`#2a211a`),p=(e,t,n)=>o.push({x:e.x,up:e.y,y:e.z,w:this.width(e.z,t,.8,e.x,e.y),c:n}),m=u.clone().addScaledVector(c,.46);this.held.copy(u).addScaledVector(c,.17).y-=.09,this.guides.length=0;for(let e=0;e<=26;e++){let t=e/26,n=1-t,r=new q(n*n*m.x+2*n*t*d.x+t*t*a.x,n*n*m.y+2*n*t*d.y+t*t*a.y,n*n*m.z+2*n*t*d.z+t*t*a.z);p(r,L(.052,.016,t**.7),e%5==3?f:void 0),e%2==1&&this.guides.push(r)}this.rod.set(o,this.C.rod,this.px)}guides=[];held=new q;anglerIn(e,t){let n=e.phase,r=e.me,i=e.fightS,a=e.drift?e.line().at(-1):null,o=this.stage.world.land,s=i?i.f:a??e.snagged??e.aim,c=Math.hypot(s.x-r.x,s.y-r.y)||1,l=(s.x-r.x)/c,u=(s.y-r.y)/c,f=!!e.flip||!!e.grab,p=this.view.scale(r.y)/(this.view.w/Cv.near);this.here=this.hero?this.view.aloft?R(2.1,1.35,p):Math.max(0,this.here-t*3):Math.min(1,this.here+t*5),this.angler.show(this.here),this.angler.eyes(this.view.aloft?0:1-R(this.angler.sight+1.5,this.angler.sight+9,this.view.H));let m=n===`drained`?`idle`:n===`fight`?`eyes`:n===`snag`?`fight`:f?`mend`:n in T3?n:`idle`,h=Math.hypot(e.vel.x,e.vel.y);this.angler.pose(t,m,r,h>.4?this.heading(e,o):s,e.vel,o,i?.tension??(n===`snag`?.6:0),1-e.drain*.35),this.stage.legs(this.here>.1?this.angler.legs:[null,null]),this.boots(o);let g=e.fx.tip/7,_=(e,t,n=0)=>new q(r.x+l*e*g-u*n,6+(t-6)*L(1,g,.7),r.y+u*e*g+l*n),v=_(4.2,12.6),y=9,b=.12;if(n===`back`){let t=e.bt/e.need;v=t<.2?_(3.4,11.6):t<.34?_(.6,15):_(-3.2,14.4),y=t<.2?8:15,b=t<.4?.5:.15}else if(n===`forward`){let t=e.bt/e.out;v=t<.45?_(5.6,12):_(6.4,9.6),y=t<.45?24:9,b=.05}else if(n===`drift`){let t=e.rod,n=e.grab??e.flip?.push,r=e.flip?Math.sin(I(e.flip.t/(t2*.7))*Math.PI):e.grab?.35:0,i=+(d[e.run.tied].level===`swing`&&!r),a=i*e.strip*1.1;v=new q(t.x-l*a+(n?.x??0)*.45*r,9-i*3.4+a*.5+3.4*r,t.y+(n?.y??0)*.45*r),y=e.flip?18:9,b=.15+.3*r}else if(n===`fight`&&i){let t=this.angler.sight,n=e.hold?e.haul:-.35,r=i.tension;v=_(7-r*1.1-n*1.3,t+1.5-r*1.5+n*1,-.8+(e.hold?e.holdX:0)*1.9).add(new q(0,i.run>0?Math.sin(this.t*34)*.07*r:0,0)),v.y=Math.max(t-1.5,v.y),y=9,b=.15+r*.95}else n===`landed`?v=_(3,9):n===`snag`&&(v=_(3.6,11.6),b=.75);this.rodTo(v,y,t,b),this.lineIn(e,l,u,t);let x=(1-e.drain*.5)*this.here;for(let e of[this.rod,this.line,this.leader])e.dim(x);this.here<.02&&(this.rod.hide(),this.line.hide(),this.leader.hide())}heading(e,t){let n=e.me,r=I(Math.max(0,-t.ground(n.x,n.y))*Math.hypot(...t.flow(n.x,n.y))/3),i=Math.atan2(e.vel.x,-e.vel.y),a=L(Math.PI,1.95,r),o=I(i*L(1,.86,r),-a,a);return{x:n.x+Math.sin(o)*9,y:n.y-Math.cos(o)*9}}boots(e){let t=this.angler.stepped;if(!t||this.here<.5)return;let n=-e.ground(t.x,t.y);if(n<.05)return;this.stage.kick.set(t.x,t.y,.5,.22);let r=n<.9?5:2;for(let e=0;e<r;e++){let e=Math.random()*6.283,n=Math.random();this.drops.push({x:t.x+Math.cos(e)*.3,y:t.y+Math.sin(e)*.3,up:.05,vx:Math.cos(e)*(.5+n),vy:Math.sin(e)*(.4+n),vu:1.6+Math.random()*2,t:0,r:.035+Math.random()*.04})}}rope=new u2;was=``;since=0;lays=[];lineIn(e,t,n,r){let i=e.phase,a={x:this.tip.x,up:this.tip.y,y:this.tip.z},o=this.rope,s=o.goal,c=e.fightS,l=this.width(e.aim.y,.085),u=Math.hypot(e.aim.x-e.me.x,e.aim.y-e.me.y);if(this.leader.hide(),this.stage.fly(0,0,0,0),this.since+=r,i!==this.was){if(o.mark(),this.since=0,i===`back`)for(let e=6;e<47;e+=3){let r=o.from[e];if(r.up<.3)for(let e=0;e<2;e++)this.drops.push({x:r.x,y:r.y,up:.1,vx:-t*2*Math.random(),vy:-n*2*Math.random(),vu:2.5+Math.random()*3,t:0,r:.03+Math.random()*.04})}i===`fight`&&o.reset(),this.was=i}i!==`drift`&&(this.flyWas=null);let d=null,f=40,p=l;if(i===`back`)e.rolled?(function(e,t,n,r,i,a,o){let s=o.length-1;for(let c=0;c<=s;c++){let l=c/s,u=1-l,d=R(0,.7,i),f=e.x-n*5*d,p=e.y-r*5*d;o[c].x=u*u*e.x+2*u*l*f+l*l*(t.x+n*a),o[c].y=u*u*e.y+2*u*l*p+l*l*(t.y+r*a),o[c].up=Math.max(.06,u*u*e.up+2*u*l*1.5)}}(a,e.me,t,n,I(e.bt/e.need),Math.min(16,u*.6),s),o.step(r,34,24)):(function(e,t){let n=t.length-1,r=L(Math.max(6,c2(e.from)),e.long,R(.1,.55,e.k)),i=r*I((e.k-.34)/.66);for(let a=0;a<=n;a++){let o=a/n,s=o*r,c=i2(s,i),l=R(o*.5,o*.5+.5,e.k/.42),u=Math.max(0,i-s)/r/1.5151515151515151,d=e.tip.up+c.h-.35*Math.min(1,s/5)-Math.sin(Math.PI*o)*1.1*R(0,.5,u)-o*(e.late*6+e.late*e.late*18),f=e.from[a];t[a].x=L(f.x,e.tip.x-e.dx*c.d-e.dy*c.h*r2,l),t[a].y=L(f.y,e.tip.y-e.dy*c.d+e.dx*c.h*r2,l),t[a].up=Math.max(.06,L(f.up,d,l))}}({tip:a,dx:t,dy:n,k:I(e.bt/e.need),late:Math.max(0,e.bt-e.need),from:o.from,long:Math.min(19,6+u*.5)*e.fx.back},s),o.step(r,60,38));else if(i===`forward`){let t={tip:a,to:e.aim,k:I(e.bt/e.out),secs:e.out,long:Math.min(19,6+u*.5)*e.fx.back,reach:e.has(`reach`)?4.5:0};e.rolled?function(e,t,n){let r=n.length-1,i=Math.hypot(e.to.x-e.tip.x,e.to.y-e.tip.y)||1,a=(e.to.x-e.tip.x)/i,o=(e.to.y-e.tip.y)/i,s=I((e.k-.06)/.8)*1.26,c=e.reach*R(.35,.95,e.k);for(let l=0;l<=r;l++){let u=l/r,d=u*i,f=R(s+.02,s-.2,u),p=Math.exp(-(((u-s)/.12)**2))*4.2*(1-R(.7,1,e.k)*.6),m=L(Math.min(d,L(d,t*u,.9)),d,f),h=a2(d,e.tip.up,.35);n[l].x=e.tip.x+a*m,n[l].y=e.tip.y+o*m-c*Math.sin(Math.PI*u),n[l].up=Math.max(.06,h*L(.7,1,f)+p*R(0,.15,u))}}(t,Math.min(16,u*.6),s):function(e,t){let n=t.length-1,r=Math.hypot(e.to.x-e.tip.x,e.to.y-e.tip.y)||1,i=(e.to.x-e.tip.x)/r,a=(e.to.y-e.tip.y)/r,o=L(e.long,r,R(.08,.7,e.k)),s=o*I((e.k-.1)/.66),c=.66*e.secs/o,l=e.reach*R(.35,.95,e.k);for(let u=0;u<=n;u++){let d=u/n,f=d*o,p=i2(f,s),m=R(.6+d*.18,.8+d*.2,e.k),h=p.d>0?L(e.tip.up,2.4,Math.min(1,p.d/r)):e.tip.up-.5*Math.min(1,-p.d/6),g=Math.max(0,s-f)*c,_=a2(f,e.tip.up,.35),v=h+p.h*(1-.35*e.k)-8*g*g,y=p.h*r2*(1-m);t[u].x=e.tip.x+i*p.d-a*y,t[u].y=e.tip.y+a*p.d+i*y-l*Math.sin(Math.PI*d),t[u].up=Math.max(_,L(v,_,m*m))}}(t,s);let n=o.at.map(e=>e.up);o.step(r,64,44);for(let e=8;e<=47;e+=5)n[e]>.12&&o.at[e].up<=.12&&this.lays.push({x:o.at[e].x,y:o.at[e].y,t:0})}else if(i===`drift`&&e.drift){let t=e.line(),n=t.length,i=e.drift.seg,c=e.flip,l=c?I(c.t/t2):1,u=t[n-1],f=e.helped&&!c,p=X(e.rv.u,u.x,u.y),m=X(e.rv.v,u.x,u.y),h=I(e.drift.drag*.7),g=[];for(let r=0;r<=47;r++){let o=r/47,u=o*(n-1),d=Math.min(n-2,Math.floor(u)),_=u-d,v=u*i,y=c?o2(l,o):null,b=e=>({x:L(e[d].x,e[d+1].x,_),y:L(e[d].y,e[d+1].y,_)}),x=b(t),S=c?b(c.from):x,C=a2(v,a.up,h),w=s[r],T=(1-I(v/7.5))**1.8*.25;w.x=L(L(S.x,x.x,y?y.moved:1),a.x,T),w.y=L(L(S.y,x.y,y?y.moved:1),a.y,T),w.up=r?C+(y?y.up*4.4*Math.sin(Math.PI*o**.8):0):a.up,g.push(f?I((Math.hypot(X(e.rv.u,x.x,x.y)-p,X(e.rv.v,x.x,x.y)-m)-.55)/1.1)*I((v-5)/3)*I((e.drift.drag-.12)/.4):0)}Object.assign(s[0],a);let _=L(26,130,R(.05,.45,this.since));if(o.step(r,_,_,this.since>.12),d=e=>g[e]>.02?this.C.line.clone().lerp(this.C.hot,g[e]):void 0,this.flyWas&&e.flow>0){let t=.016*Math.max(.2,e.flow);this.wake.x+=((u.x-this.flyWas.x)/t-p-this.wake.x)*.12,this.wake.y+=((u.y-this.flyWas.y)/t-m-this.wake.y)*.12}this.flyWas=u;let v=e.drift.drag;e.drift.t>.45&&v>.25&&!e.take&&this.stage.fly(u.x,u.y,Math.atan2(-this.wake.y,-this.wake.x),I((v-.25)*1.5,0,1.3))}else if(i===`snag`&&e.snagged){let t=e.snagged;s2(a,{x:t.x,up:Math.max(.05,t.up),y:t.y},.4+.25*Math.sin(this.t*3),s,.05),o.step(r,30,40,!0)}else if(i===`fight`&&c){let e=+!this.view.aloft,t=this.fish.get(c.f),n={x:t?.nx??c.f.x,up:Math.max(-.2,t?.up??c.air),y:t?.ny??c.f.y},i=Math.hypot(a.x-n.x,a.up-n.up,a.y-n.y),u=c.tension>.6?(c.tension-.6)*.16:0;s2(a,n,I(.78-c.tension)**1.5*i*.42,s),o.step(r,34,34,!0),f=48;let d=o.at.map((t,n)=>{let r=n/47,i=t.up+Math.sin(r*22-this.t*60)*u*4*r*(1-r);return{x:t.x,up:i,y:t.y,w:e?this.width(t.y,.03,.85,t.x,i):l,c:c.tension>.86?this.C.hot:void 0}});if(this.line.set(d,this.C.line,this.px),e&&this.guides.length){let e=[this.angler.line,this.held,...this.guides.map(e=>e.clone().add(new q(0,-.07,0))),this.tip];this.leader.set(e.map(e=>({x:e.x,up:e.y,y:e.z,w:this.width(e.z,.024,.8,e.x,e.y),c:this.C.line})),this.C.line,this.px)}return}else if(i===`landed`){this.line.hide(),o.reset();return}else{let e=this.angler.line,i=Math.min(3.8,a.up-.6);for(let r=0;r<=47;r++){let o=r/47,c=4*o*(1-o);s[r].x=L(a.x,e.x,o)+t*c*1.5,s[r].y=L(a.y,e.z,o)+n*c*1.5,s[r].up=Math.max(.3,L(a.up,e.y,o)-c*i)}let c=L(6.5,17,R(.25,.9,this.since));o.step(r,c*1.4,c),this.since>.7&&(f=48),p=l*.8}let m=e=>{let t=o.at[e];return{x:t.x,up:t.up,y:t.y,w:e>f?p*.5:p,c:e>f?this.C.leader:d?.(e)}},h=[];for(let e=0;e<=Math.min(47,f);e++)h.push(m(e));if(this.line.set(h,this.C.line,this.px),f<47){let e=[];for(let t=f;t<=47;t++)e.push({...m(t),w:p*.5,c:this.C.leader});this.leader.set(e,this.C.leader,this.px)}}fishIn(e,t){let n=e.helped?.96:e.has(`glasses`)?.4:0;(this.fish.size!==e.fish.length||e.churns)&&this.school(e);for(let[r,i]of this.fish){let a=i.m,o=a.u,s=X(e.rv.depth,r.x,r.y),c=-Math.min(s*.6,1.5),l=e.fightS?.f===r,u=e.rises.get(r),d=r.down||r.caught?0:n,f=0,p=r.x,m=r.y,h=Math.sin(this.t*1.1+r.x)*.07,g=5+X(e.rv.speed,r.x,r.y)*1.8,_=.75,v=0,y=0;if(l){let t=e.fightS,n=Math.hypot(r.x-e.me.x,r.y-e.me.y)||1,i=(r.x-e.me.x)/n,a=(r.y-e.me.y)/n,o=-a,s=t.to?0:t.run>0?.62:-.25-.6*(1-I(t.stamina)),c=t.to,l=c?c.x-r.x:i*s+o*t.dir*.8,u=c?c.y-r.y:a*s+i*t.dir*.8;h=Math.atan2(l,-u)+Math.sin(this.t*7.3)*.16,d=1,f=1,g=t.run>0?23:11,_=t.run>0?1.7:1.2,v=Math.sin(this.t*5.1)*.22+(t.stamina<.2?.55:0),y=1}else if(e.take?.f===r){let t=.42+B[r.species].pause,n=Math.min(1,e.take.t/t),i=e.take.open?R(t+.08,t+1,e.take.t):0;p=L(r.x,r.lie.laneX,n),m=L(r.y,r.lie.laneY+.9,n),f=n*(1-i*.5),d=Math.max(d,.85*n),g=11}else if(e.look?.f===r&&e.look.away){let t=Math.sin(Math.min(1,e.look.t/1.3)*Math.PI);p=L(r.x,r.lie.laneX,t),m=L(r.y,r.lie.laneY+.9,t),f=t*.85,d=Math.max(d,.8*t),e.look.t>.6&&(h+=.9*t*Math.sign(r.x-r.lie.laneX||1)),g=9}else if(u){let e=Math.sin(I(u.t/1.1)*Math.PI);u.kind===`none`?(v=Math.sin(I(u.t/.6)*Math.PI)*1.1,d=Math.max(d,.55*e),y=e*.8):(p=L(r.x,r.lie.laneX,e),m=L(r.y,r.lie.laneY+.9,e),f=e*(u.kind===`dimple`?.6:.95),d=Math.max(d,.62*e),g=9)}d=Math.max(d,e.drain*(r.caught?.35:1)),e.phase===`landed`&&r.caught&&(d=0);let b=Math.min(1,t*(l?14:8));i.a+=(d-i.a)*Math.min(1,t*9),i.h+=sx(h-i.h)*Math.min(1,t*7),i.x+=(p-i.x)*b,i.y+=(m-i.y)*b;let x=i.a>.015;if(a.mesh.visible=a.shadow.visible=x,!x){i.x=p,i.y=m;continue}let S=l?e.fightS.air:0;a.place(i.x,i.y,l?S-a.feet*(e.fightS.run>0?.045:.085)+Math.sin(this.t*3.1)*.03:L(L(c,-.06,f),-s+.35,e.drain),i.h,S>.1?Math.sin(this.t*13)*.9:v),o.uAwash.value=+!!l,l&&(i.nx=i.x+Math.sin(i.h)*a.feet*.44,i.ny=i.y-Math.cos(i.h)*a.feet*.44,i.up=a.mesh.position.y),a.swim(t*(e.frozen?.25:1),g,_*(1-e.drain*.6),0),o.uFade.value=i.a,o.uDeep.value=L(I(s*(e.helped&&e.known(r)?.22:.42),.1,1.5)*(1-f)*(1-y),.02,e.drain),o.uFlat.value=Math.max(e.helped?.35:0,y),a.cast(L(s*.55,.4,e.drain),(e.helped?.8:.5)*i.a)}}splash(e,t){for(let t of e.rings)if(t.fresh){t.fresh=!1;let e=.7+t.big*.9,n={splash:16,plop:20,eat:18,bolt:26,nose:3,fly:2}[t.kind]??0;for(let r=0;r<n;r++){let n=Math.random()*6.283,r=Math.random();this.drops.push({x:t.x,y:t.y,up:.05,vx:Math.cos(n)*(.8+r*2.6)*e,vy:Math.sin(n)*(.6+r*1.8)*e,vu:(3+Math.random()*5.5)*Math.sqrt(e),t:0,r:.05+Math.random()*.09})}n>8&&this.stage.kick.set(t.x,t.y,.9*e,.6)}for(let e of this.drops)e.t+=t,e.vu-=20*t,e.x+=e.vx*t,e.y+=e.vy*t,e.up+=e.vu*t;this.drops=this.drops.filter(e=>e.up>0&&e.t<1.5);for(let n of this.lays)n.t+=t,n.x+=X(e.rv.u,n.x,n.y)*t*e.flow,n.y+=X(e.rv.v,n.x,n.y)*t*e.flow;this.lays=this.lays.filter(e=>e.t<.9),this.stage.rings([...this.lays.map(e=>({...e,big:.16})),...e.rings.filter(e=>e.kind!==`none`).map(t=>({x:t.x,y:t.y,t:t.t,big:x4[t.kind]*(.8+t.big*.7)*(1-e.drain)}))])}},fx={ask:`M8 5H6v16h12V5h-2M9 3.500h6v3H9zM9 11.500h6M9 15.500h4`,spring:`M12 21V11M12 11q0-5 5.500-6.500q1 6.500-5.500 6.500M12 15q0-4-5.500-5.500q-.500 5.500 5.500 5.500`,summer:`M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400`,fall:`M7 18Q4 6 19 5q1 14-12 13M4.500 21Q8 14 14 10.500`,winter:`M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500`,today:`M12 3.500v2.500M5 7l1.600 1.600M19 7l-1.600 1.600M7.500 13.500a4.500 4.500 0 0 1 9 0M3 13.500h18M5 17.500q3.500-2 7 0t7 0`,share:`M12 15V4M8 7.500L12 3.500l4 4M6 12H5v9h14v-9h-1`,pack:`M6 21V11a6 6 0 0 1 12 0v10zM9 5.500V5a3 3 0 0 1 6 0v.5M6 14.500h12M10.500 14.500v3h3v-3`,glasses:`M3 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0M13 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0M11 12q1-1 2 0M3 12l2-6M21 12l-2-6`,reach:`M4 20Q6 4 20 5M20 5l-4-2M20 5l-3 3.500`,slack:`M3 15q3-9 6 0t6 0 6-4`,roll:`M4 19V9a6 6 0 0 1 12 0c0 4-6 4-6 0a3 3 0 0 1 3-3M16 9q2 6 5 8`,feet:`M8 4c-3 1-3 6-2 9l1 3h4l0-5c1-4 0-8-3-7zM7 19h4M16 8c3 1 3 6 2 8l-1 2h-3l0-4c-1-3 0-7 2-6z`,side:`M4 20L20 8M20 8c1 6-3 9-7 9M9 13l-4-4`,patient:`M12 21c-5-3-8-6-8-10a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 4-3 7-8 10z`,tippet:`M4 5q14 0 8 7t8 7M20 19l-3-1M20 19l-1-3`,tuck:`M4 5h8a5 5 0 0 1 5 5v8M17 18l-3.500-3M17 18l3.500-3`,seams:`M7 3q4 6 0 9t0 9M15 3v18M18 6v12`,foam:`M6 14a3 3 0 1 0 .1 0M13 9a4 4 0 1 0 .1 0M17 17a2 2 0 1 0 .1 0`,rocks:`M3 18q1-7 6-7t6 7zM13 13q2-4 5-3t3 8h-5M5 8l3-3 3 2`,thermo:`M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z`,pin:`M12 21V11M12 11L6 5M12 11l6-6M12 11l-8 0M12 11l8 0M12 11V3`,shot:`M4 12a8 4 0 0 1 16 0v3a8 4 0 0 1-16 0zM4 12a8 4 0 0 0 16 0M9 12h.1M12 11h.1M15 12h.1`,bell:`M6 17c2-2 1-8 6-9 5 1 4 7 6 9zM12 8V5M10 20h4`,far:`M3 19h18M6 19L18 6M18 6h-5M18 6v5`,knees:`M6 7h12v7a6 6 0 0 1-12 0zM9 11h6M4 9h2M18 9h2`,stone:`M3 16q1-9 9-9t9 9q-9 4-18 0zM9 11q3-2 6 0`,thermos:`M8 8h8v13H8zM9 8V4h6v4M16 11h3v5h-3M8 13h8`,card:`M3 6h18v12H3zM13 6v12M15.500 9.500h3M5.500 10h5M5.500 13h4`,can:`M6 6a6 2.500 0 0 1 12 0v12a6 2.500 0 0 1-12 0zM6 6a6 2.500 0 0 0 12 0M9 13h6`,camera:`M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.500 3.500 0 1 0 .1 0`,tally:`M5 5v14M9 5v14M13 5v14M17 5v14M3 16L20 8`,notes:`M6 3h12v18H6zM9 8h6M9 12h6M9 16h3M4 7h3M4 12h3M4 17h3`,clock:`M12 6a7.500 7.500 0 1 0 .1 0M12 10v4l3 1.500M4 7l3-3M20 7l-3-3`,lamp:`M4 9h10v6H4zM14 9l6-4v14l-6-4M7 9V6h4v3`,spool:`M7 4h10M7 20h10M9 4v16M15 4v16M9 8h6M9 12h6M9 16h6M15 14l5 4`,hook:`M15 3v12a5 5 0 1 1-10 0M13 3h4`,net:`M12 13V21M5 4a7 9 0 0 0 14 0zM9 4v8M15 4v8M7 9h10`,char:`M7 8a2 2 0 1 0 .1 0M16 6a2.500 2.500 0 1 0 .1 0M13 14a3 3 0 1 0 .1 0M5 17h.1`,dog:`M5 21v-7l-2-4 3-5 3 3h4l4 5 4 1-1 4h-5v3M9 13h.1`,swap:`M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4`,tape:`M4 7h11a5 5 0 0 1 5 5v5H4zM10 7a5 5 0 0 0 0 10M14 17v-3M17 17v-3M20 17h2`,hat:`M3 17q9 4 18 0M6 17c0-8 2-10 6-9 4-1 6 1 6 9M7 14q5 2 10 0`,sling:`M12 3v5M9 8h6M5 12q7 9 14 0zM5 12h14`,last:`M5 3h14M5 21h14M7 3c0 6 10 6 10 18M17 3c0 6-10 6-10 18`,plus:`M12 5v14M5 12h14`,needle:`M20 4L9 15M20 4q2 0 0 2L10 16M9 15c-6 1-6 6-1 5s8-2 10-6`,cup:`M7 4h10v5a5 5 0 0 1-10 0zM7 6H4q0 5 4 5M17 6h3q0 5-4 5M12 14v4M8 20h8`,bolt:`M13 3L5 14h6l-1 7 8-11h-6z`,rod:`M4 20L20 4M7 17l2 2M15 9q4 6 1 11`,coffee:`M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 6q-1-1.500 0-3M12 6q-1-1.500 0-3`,dice:`M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5`,home:`M3 12l9-8 9 8M6 10v10h12V10M10 20v-6h4v6`,shirt:`M8 4L3 8l2 4 2-1v9h10v-9l2 1 2-4-5-4q-4 3-8 0z`,frame:`M4 5h16v14H4zM7 8h10v8H7z`,book:`M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11`,casts:`M4 20Q5 6 14 6q6 0 6 5v5M18 18a2 2 0 1 0 4 0`,patch:`M12 3l8 3v6q0 6-8 9-8-3-8-9V6zM8.500 12l2.500 2.500 4.500-5`,cash:`M4 7h16v10H4zM12 9.500a2.500 2.500 0 1 0 .1 0M7 10v4M17 10v4`,drift:`M3 9q4.500-4 9 0t9 0M3 15q4.500-4 9 0t9 0`};function px(e,t,n,r=150){let i=26+n*9.6,a=i*.17,o=``;for(let e=0;e<5;e++){let n=.3+e/5*.7,r=8+i*n,s=31-a*n;o+=`<path d="M${(r-2).toFixed(1)} ${(s+.4).toFixed(1)}l4-.7" stroke="${t}" stroke-width="3.200"/><circle cx="${r.toFixed(1)}" cy="${(s+3.2).toFixed(1)}" r="1.500" fill="none" stroke="#aab4b2"/>`}return`<svg class="rodart" viewBox="0 0 160 42" width="${r}" height="${Math.round(r*.2625)}" aria-hidden="true"><path d="M8 31L${(8+i).toFixed(1)} ${(31-a).toFixed(1)}" stroke="${e}" stroke-width="2.600" stroke-linecap="round"/><path d="M8 31L30 27.300" stroke="#d9b98a" stroke-width="5.500" stroke-linecap="round"/><path d="M5 31.500l5-.9" stroke="${t}" stroke-width="5.500"/><circle cx="14" cy="36" r="4.600" fill="none" stroke="#aab4b2" stroke-width="2"/>${o}</svg>`}var mx=e=>`./world/fly-${e}.webp`,hx={};function gx(e){let t=hx[e]??=Object.assign(new Image,{src:mx(e)});return t.complete&&t.naturalWidth?t:null}var _x=(e,t=72)=>`<img class="flyart" src="${mx(e)}" width="${t}" height="${Math.round(t*2/3)}" alt="">`,vx=(e=64,t=``)=>`<svg class="mark ${t}" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30.500" fill="none" stroke="currentColor" stroke-width="1.100" opacity=".32"/><circle cx="32" cy="32" r="22.500" fill="none" stroke="currentColor" stroke-width="1.600" opacity=".62"/><circle cx="32" cy="32" r="14.500" fill="var(--halo)"/><path d="M32.400 23.200c5.300-.300 8.700 3.500 8.800 8.500.100 5.400-3.700 9.300-9 9.300-5.500 0-9.200-3.800-9.300-8.900-.100-5.200 4.200-8.600 9.500-8.900z" fill="var(--spot)"/></svg>`,yx={riffle:`M-7-4q3.5-3 7 0t7 0M-7 1q3.5-3 7 0t7 0M-7 6q3.5-3 7 0t7 0`,pocket:`M-5-1a2.6 2.6 0 1 0 .1 0M4-6a2 2 0 1 0 .1 0M4 2a2.8 2.8 0 1 0 .1 0`,bend:`M-5-7q10 2 6 8t4 7`,log:`M-7 4L7-4M-1 .5l-1-5M3-1.7l3 3`,flat:`M-7-3H7M-5 2H5`,elder:`M-3.5-3a3.6 3.6 0 1 1 4.6 3.6q-1 .5-1 2.4m0 3v.2`,find:`M0-7v8M0 5.500v.1M-8 7.500L0-9.500L8 7.500z`,boss:`M-10 0q8-8 16 0 3-3 5-4v8q-2-1-5-4-8 8-16 0`},bx=(e,t,n,r=1,i=`#fbf3d7`)=>`<path transform="translate(${t} ${n}) scale(${r})" d="${yx[e]}" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,xx={...fx,sound:`M4 9v6h4l5 4V5L8 9zM16.500 9q2.500 3 0 6M19 6.500q4.500 5.500 0 11`,mute:`M4 9v6h4l5 4V5L8 9zM17 9.500l5 5m0-5l-5 5`,help:`M9 9a3.200 3.200 0 1 1 4.200 3.100q-1.200.500-1.200 2.300m0 3.200v.1`,eye:`M2 12q10-13 20 0-10 13-20 0zM12 9a3 3 0 1 0 .1 0`,study:`M10 4a6 6 0 1 0 .1 0M14.500 14.500L20 20`,on:`M5 19L19 5M10 5h9v9`,back:`M14 5l-7 7 7 7`,skill:`M12 3l2.600 5.700 6.200.700-4.600 4.200 1.300 6.100L12 16.600 6.500 19.700l1.300-6.100L3.200 9.400l6.200-.700z`,flies:`M14 3v11a4.500 4.500 0 1 1-9 0v-3l3 2.500M14 6l5-2M14 9l5 0`,word:`M4 5h16v11H11l-4 4v-4H4z`,big:`M2 12q8-8 15-1l5-4v10l-5-4q-7 7-15-1zM7 11.500v.1`,lock:`M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3`,check:`M5 12.500l4.500 4.500L19 7`,rest:`M12 3a9 9 0 1 0 .1 0M12 7.500V12l3 2`,water:`M3 9q4.500-4 9 0t9 0M3 15q4.500-4 9 0t9 0`,temp:`M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z`,aim:`M12 4a8 8 0 1 0 .1 0M12 8.500a3.500 3.500 0 1 0 .1 0`},Sx=(e,t=24)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${xx[e]}"/></svg>`,Cx=()=>({v:2,trips:0,trout:0,inches:0,lost:0,points:0,tin:0,flies:[...p],life:{},olds:{},waters:{},patches:[],cards:[],rods:{},own:{outfits:[`river`],styles:[`brim`]},wear:{hat:`river`,shirt:`river`,vest:`river`,waders:`river`,style:`brim`,skin:2},rod:`five`,wins:0}),wx=[`Day ticket`,`Bank sitter`,`Wet boots`,`Regular`,`Wader`,`Early riser`,`River hand`,`Good company`,`Old hand`,`Quiet water`,`Guide`,`River keeper`,`Local legend`,`Part of the river`],Tx=e=>58+e*54,Ex=e=>{let t=0;for(let n=1;n<e;n++)t+=Tx(n);return t},e5=e=>{let t=1;for(;e>=Ex(t+1);)t++;return t},t5=e=>wx[Math.min(wx.length,e)-1],n5=e=>e5(e.points),r5=(e,t)=>n5(e)>=V[t].rank,i5=(e,t)=>r5(e,t)&&de(t).length>1&&(V[t].olds.some(t=>e.olds[t.id])||(e.waters[t]?.trips??0)>=3),a5=(e,t,n)=>e.times?.[`${t}:${n}`]??0,o5=e=>Math.min(6,3+Math.floor(n5(e)/3)),s5={dry:{name:`On top`,text:`Land one on a floating fly`,done:e=>d[e.k.fly].level===`surface`},mend:{name:`Straightened out`,text:`Mend the line, and land the fish that eats`,done:e=>e.k.mended},nymph:{name:`Down deep`,text:`Land one on a fly that sinks`,done:e=>d[e.k.fly].level===`under`},three:{name:`Three from one`,text:`Land three from one spot`,done:e=>e.k.nth>=3},rock:{name:`Front porch`,text:`Land one from in front of a rock, not behind it`,done:e=>e.k.where===`In front of the rock`},streak:{name:`On a roll`,text:`Land five in a row without losing one`,done:e=>e.streak>=5},far:{name:`Across the river`,text:`Land one hooked over 35 feet away`,done:e=>e.k.dist>35},close:{name:`Heron`,text:`Land one hooked within 14 feet`,done:e=>e.k.dist<=14},evening:{name:`Last light`,text:`Land one after half past six`,done:e=>e.k.minutes>=1110},bigone:{name:`Too good for here`,text:`Land a very big fish on an ordinary stretch`,done:e=>e.big},board:{name:`Top of the board`,text:`Win a best three`},rush:{name:`Hatch chaser`,text:`Land four in one big hatch`,done:e=>e.mode===`rise`&&e.k.nth>=4},sweep:{name:`Every last one`,text:`Land every fish at a spot`},swing:{name:`The chase`,text:`Land one on a swung Woolly Bugger`,done:e=>e.k.fly===`bugger`},sizes:{name:`Eyelash`,text:`Land one on a size 20 hook or smaller`,done:e=>e.k.size>=20},alone:{name:`By eye`,text:`Land one with the guide switched off`,done:e=>!e.k.helped},ten:{name:`Ten-fish day`,text:`Land ten on one trip`,done:e=>e.today.length>=10},kept:{name:`Lost nothing`,text:`Finish a trip with six fish landed and no flies lost`},rods:{name:`Rod collector`,text:`Land a fish on five different rods`,done:(e,t)=>Object.keys(t.rods).length>=5},spring:{name:`High water`,text:`Land one in spring`,done:e=>e.time===`spring`},fall:{name:`Falling leaves`,text:`Land one in fall`,done:e=>e.time===`fall`},winter:{name:`Cold hands`,text:`Land one in winter`,done:e=>e.time===`winter`},year:{name:`All year round`,text:`Land one in all four seasons`,done:(e,t)=>Object.keys(ce).every(e=>ne.some(n=>a5(t,n,e)))},hundred:{name:`One hundred`,text:`Land one hundred fish`,done:(e,t)=>t.trout>=100}},c5=Object.keys(s5),l5=e=>e.replace(/^[A-Z](?=[a-z])/,e=>e.toLowerCase());function u5(e,t){return e.patches.includes(t)?[]:(e.patches.push(t),[{kind:`patch`,id:t,text:s5[t].name}])}function d5(e,t){let n=n5(e);return e.points+=t,e.tin+=t,{was:n,now:n5(e)}}var f5=(e,t)=>{try{return JSON.parse(g4.get(e)??`null`)??t}catch{return t}},p5=f5(`trip`,null),m5=f5(`season`,null),Q={run:(e=>e?.v===6&&!!e.nodes&&!!e.box&&!!e.old&&!!e.water&&Array.isArray(e.caught)&&Array.isArray(e.kit)&&(e.at===null||!!e.nodes[e.at])&&(!e.here||!!e.nodes[e.here.id]))(p5)?p5:null,career:m5?.v===2?{...Cx(),...m5}:Cx(),scene:null,show:null,over:null,view:new wv,fight:null,awake:!0,last:null,chosen:null,fresh:[],stretch:0,aside:null,learned:g4.get(`learned`)===`1`,notes:new Set(f5(`notes`,[])),taught:new Set(f5(`taught`,[])),photo:null},h5=document.querySelector(`#app`),g5=document.querySelector(`#ui`),_5=e=>document.querySelector(e),v5=e=>{g5.innerHTML=e},$=(e,t)=>g5.querySelectorAll(e).forEach(e=>e.addEventListener(`click`,()=>{w2(),t(e)}));function y5(e,t=!1){let n=g5.querySelector(`#over`)??g5,r=document.createElement(`div`);return r.className=`shade ${t?`clear`:``}`,r.innerHTML=`<div class="sheet ${t?`catch`:``}">${e}</div>`,n.append(r),r}var b5=()=>{let e=Q.run?.free?Q.aside:Q.run;e?g4.set(`trip`,JSON.stringify(e)):g4.drop(`trip`),g4.set(`season`,JSON.stringify(Q.career))},x5=e=>{Q.taught.add(e),g4.set(`taught`,JSON.stringify([...Q.taught]))},S5=e=>g4.get(`photo.${e}`),C5=(e,t)=>{try{g4.set(`photo.${e}`,t)}catch{}},w5=e=>`$${e}`,T5=(e,t)=>`${e} ${e===1?t:/fly$/.test(t)?t.replace(/fly$/,`flies`):/trout|fish$/.test(t)?t:`${t}s`}`,E5=[`no`,`one`,`two`,`three`,`four`,`five`],e7=30,t7=20,n7=(e,t)=>e.filter(t).length,r7=e=>{let t=new Map;for(let n of e)n.spot&&t.set(n.spot,(t.get(n.spot)??0)+1);return Math.max(0,...t.values())};function i7(e){let t=e.ask,n=e.caught;if(!t)return 0;let r={kind:()=>n7(n,e=>e.species===t.who),long:()=>n7(n,e=>e.inches>=t.size),float:()=>n7(n,e=>d[e.fly].level===`surface`),sink:()=>n7(n,e=>d[e.fly].sink>0),rock:()=>n7(n,e=>/rock/.test(e.where)),mend:()=>n7(n,e=>e.mended),spots:()=>new Set(n.map(e=>e.spot)).size,flies:()=>new Set(n.map(e=>e.fly)).size,three:()=>r7(n),far:()=>n7(n,e=>e.dist>e7),near:()=>n7(n,e=>e.dist<=t7)}[t.id]();return Math.min(t.n,r)}function a7(e){let t=E5[e.n],n=`${t} fish`;return{kind:()=>`${t} ${B[e.who].name.toLowerCase().replace(/^arctic/,`Arctic`)}`,long:()=>`a fish of ${e.size} inches or more`,float:()=>`${n} on dry flies`,sink:()=>`${n} on flies that sink`,rock:()=>`${n} from beside a rock`,mend:()=>`${n} that ate after a mend`,spots:()=>`a fish from ${t} different spots`,flies:()=>`fish on ${t} kinds of fly`,three:()=>`${t} fish from one spot`,far:()=>`${n} from over ${e7} feet away`,near:()=>`${n} from within ${t7} feet`}[e.id]()}function o7(e){let t=N(e.seed+4040),n=Se(e),r=n.species.filter(e=>e[1]>=.2&&e[1]<.95),i=xe(e),a=[{id:`long`,n:1,size:Math.round(n.inches[0]+(n.inches[1]-n.inches[0])*.72),pays:18},{id:`spots`,n:4,pays:20},{id:`three`,n:3,pays:16},{id:`mend`,n:2,pays:16},{id:`near`,n:3,pays:15}];for(let[e]of r)a.push({id:`kind`,who:e,n:2,pays:16});return n.shape.rocks>=.9&&a.push({id:`rock`,n:3,pays:15}),n.shape.width>=1&&(S[e.rod].fx.reach??b.reach)>33&&a.push({id:`far`,n:2,pays:18}),i.length>2&&a.push({id:`flies`,n:3,pays:18}),i.some(e=>d[e].sink>0)&&a.push({id:`sink`,n:2,pays:15}),i.some(e=>d[e].level===`surface`)&&a.push({id:`float`,n:3,pays:15}),{...F(t,a),done:!1}}var s7=e=>Ce(e,`postcard`)?2:1,c7=[`Dot`,`Walt`,`Ines`,`Big Ron`,`June`,`Teller`,`Marguerite`,`Lefty`,`Old Paul`,`Sunny`,`Wren`,`Cap`,`Nadine`,`Moss`,`Hattie`];function l7(e,t){let n=N(t.seed+61),r=Se(e),i=r.inches[0]+(r.inches[1]-r.inches[0])*(.3+.34*(t.row/5));return te(n,c7).slice(0,3).map((e,t)=>({name:e,inches:Math.round(i*[P(n,2.95,3.2),P(n,2.35,2.8),P(n,1.3,2.1)][t]*2)/2})).sort((e,t)=>t.inches-e.inches)}var u7=e=>[...e].sort((e,t)=>t-e).slice(0,3).reduce((e,t)=>e+t,0);function d7(e,t,n){let r={name:`You`,inches:u7(n),you:!0},i=[...l7(e,t),r].sort((e,t)=>t.inches-e.inches||(e.you?-1:1));return{list:i,place:i.indexOf(r)+1}}var f7=[24,14,8,0],p7=(e,t)=>e.hatches.flat().reduce((e,n)=>e+(m[n].match[t]??0),0),m7=(e,t)=>{let n=pe(e,t);return n===V[e]?n.gift:[...f].sort((e,t)=>p7(n,t)-p7(n,e))[0]};function h7(e,t,n){let r=pe(t,n),i=f.filter(t=>e.flies.includes(t)),a=Math.min(o5(e),i.length),o=e=>p7(r,e)+(e===r.gift&&!r.chill?2:0),s=[...i].sort((e,t)=>o(t)-o(e)),c=s.slice(0,a),l=s.find(e=>d[e].level===`under`);return l&&!c.includes(l)&&a>1&&(c[a-1]=l),{flies:i,room:o5(e),choice:i.length>a,pack:{flies:c,rod:g7(e).includes(e.rod)?e.rod:`five`}}}var g7=e=>C.filter(t=>S[t].rank<=n5(e)),_7=e=>ne[Math.floor(N(e*7+5)()*ne.length)],v7=e=>{let t=de(_7(e));return t[Math.floor(N(e*13+9)()*t.length)]},y7=7,b7=(e,t)=>e.daily?y7:n5(t),x7=(e,t,n,r)=>function(e,t,n,r){let i=ct({seed:e,water:t,time:r,pack:n}),a=N(e+1),o=Se(i),s=F(a,[0,1,2,3]);return i.nodes={free:{id:`free`,row:F(a,[1,2,3]),col:0,kind:F(a,o.kinds),mode:`free`,seed:Math.floor(a()*1e9),next:[],prize:`cash`,big:a()<.5,hatch:F(a,o.hatches[s]),small:a()<o.small}},i.free=!0,i.at=`free`,i.minutes=[8,11,14.5,18][s]*60,i.cash=0,Ee(i,it(i)),i}(t,n,h7(e,n,r).pack,r);function S7(e,t,n){e.cash+=n,e.earned+=n,d5(t,n),C7(e,t)}function C7(e,t){e.daily&&e.counts&&(t.days={...Object.fromEntries(Object.entries(t.days??{}).slice(-20)),[e.daily]:e.earned})}var w7=e=>2+e.rolls;function T7(e,t,n){let r=N(n.seed+401+n.rolls*97),i=b7(e,t),a=C.filter(t=>t!==e.rod&&S[t].rank<=i+1);n.cards=_t(e,r,3,i,n.free?.cards??[]),n.rod=a.length&&r()<.7?F(r,a):null,n.flies=vt(e,n.seed+13+n.rolls*7,2)}var E7=(e,t)=>Math.round(t*(1+.3*(nt(e)?.row??0))),e9=(e,t)=>E7(e,A(t)),t9=e=>E7(e,5),n9=e=>E7(e,4),r9=e=>e.kit.length>=e.pockets,i9=e=>e.pockets>=8?0:[18,32,50][e.pockets-5],a9=(e,t)=>(E[t].pay||E[t].times)&&!e.fancy.includes(t)?E7(e,Math.round(A(t)*1.5)):0,o9=(e,t)=>Math.max(0,S[t].price-j(S[e.rod].price));function s9(e,t,n){return r9(e)||e.kit.includes(n)?!1:(e.kit.push(n),t.cards.includes(n)||t.cards.push(n),!0)}function c9(e,t,n,r=!1){let i=e.stop;return!i||!r&&e.cash<e9(e,n)||!s9(e,t,n)?!1:(r?i.free=null:(e.cash-=e9(e,n),i.cards=i.cards.filter(e=>e!==n)),!0)}var l9=(e,t)=>j(A(t))*(e.fancy.includes(t)?2:1);function u9(e,t){e.kit.includes(t)&&(e.kit=e.kit.filter(e=>e!==t),e.cash+=l9(e,t),e.fancy=e.fancy.filter(e=>e!==t))}function d9(e,t,n=3){Te(e,t,n),W(e,e.tied)||Ee(e,t)}function f9(e,t,n=!1){let r=e.stop,i=t9(e);return!r||!n&&e.cash<i?!1:(n?r.free=null:(e.cash-=i,r.flies=r.flies.filter(e=>e!==t)),d9(e,t),!0)}function p9(e,t){t.lost+=e.lost,e.caught.length>=6&&!e.lost&&e.gains.push(...u5(t,`kept`));let n=t.waters[e.water]??={trips:1,trout:0,best:0,top:0},r=e.earned>n.top&&n.top>0;return n.top=Math.max(n.top,e.earned),e.counts||=!!e.daily&&t.days?.[e.daily]===void 0,C7(e,t),{was:t.points-e.earned,now:t.points,best:[...e.caught].sort((e,t)=>t.inches-e.inches)[0]??null,record:r,gains:e.gains}}var m9=e=>`${e} casts fewer at the next spot`,h9=(e,t)=>{e.omen.casts=(e.omen.casts??0)-t},g9=(e,t)=>{if(e.kept.length)return`They are friendly enough, until they see the fly box in your hand. They know whose it is. They have nothing to tell you.`;let n=bt(e);if(n)return`${t} ${Tt(e,n)}`;let r=F(N(e.seed+e.path.length),f);return Te(e,r,2),`${t} You already know all there is to know about ${wt(e.old.name)}, so you leave with two of the ${d[r].name} instead.`},_9=(e,t)=>{for(let n=0;n<t;n++){let t=xe(e);if(t.reduce((t,n)=>t+W(e,n),0)<=2)break;let n=[...t].sort((t,n)=>W(e,n)-W(e,t))[0],r=d[n].sizes.find(t=>e.box[be(n,t)]>0);e.box[be(n,r)]--,e.lost++}e.box[be(e.tied,e.size)]||(e.lost--,e.box[be(e.tied,e.size)]=1,et(e))},v9=e=>e.time!==`winter`,y9=[`A moose in the willows`,`A cow moose, up to her knees in the side channel. A calf is behind her.`,`A moose with a calf is one of the more dangerous animals you will meet on a river. Give her all the room she wants.`],b9={canyon:[`A rattlesnake on the path`,`It is stretched out in the sun, right where the trail squeezes past a boulder. It has noticed you.`,`Rattlesnakes want to be left alone. Most bites happen to people who try to move one or step over it.`],meadow:[`A bear in the grass`,`A black bear, head down in the meadow, between you and the next bend. It has not looked up yet.`,`Let a bear know you are there, back away, and never run. Keep your food where it cannot reach it, even at noon.`],shoals:[`A copperhead on the ledge`,`Copper and brown, coiled among leaves the same color, one step from where your boot was going.`,`A copperhead holds still and trusts its color to hide it. Look before you put down a hand or a foot, and give any snake room.`],hollow:[`A bear, turning over logs`,`A black bear, busy with something in a rotten log, thirty yards up the bank.`,`Let a bear know you are there, back away, and never run. In the park you must stay at least 50 yards off.`]},x9=[{id:`company`,title:`Somebody is in your pool`,text:`One angler, halfway up it, casting well. They have not seen you.`,truth:`Whoever was there first has the water. Give them plenty of it, or ask.`,ways:[{label:`Walk well around them`,price:m9(2),go:e=>(h9(e,2),e.omen.wary=.55,{text:`They lift a hand. You come back to the river far above, on water nobody has touched today. The fish there are at ease.`})},{label:`Ask how it is going`,price:m9(1).replace(`casts`,`cast`),go:e=>(h9(e,1),{text:g9(e,`They are glad to stop for a minute.`)})},{label:`Step in just above them`,price:`Free, for now`,go:e=>(e.omen.wary=1.7,{text:`They reel in and leave without a word. Everything they stirred up has run upstream, ahead of you. The next fish will be nervous.`})}]},{id:`thunder`,title:`Thunder`,text:`Low, and not far off. The light has gone a strange yellow.`,truth:`Get off the water and into a car or a building, and stay there until 30 minutes after the last thunder. A graphite rod conducts.`,ok:v9,ways:[{label:`Leave the rod and wait in the truck`,price:m9(3),go:e=>(h9(e,3),e.sky=`overcast`,e.omen.wary=.6,{text:`The rain arrives as you shut the door. You wait until it has been quiet for half an hour. When you come back the river is grey and soft, and the trout have stopped worrying.`})},{label:`Fish on, it is miles away`,price:`A gamble`,go:e=>(h9(e,4),_9(e,3),{text:`It is not miles away. The next one hits the ridge and you run, and three flies stay behind on the rocks. It is an hour before your hands stop shaking.`})}]},{id:`kid`,title:`A kid on a rock`,text:`Eight or nine, with a borrowed rod and a knot the size of a grape. "Are there really fish in here?"`,truth:`Most people who fish were shown how by somebody who had the time.`,ok:v9,ways:[{label:`Show them how to cast`,price:m9(3),go:e=>(h9(e,3),{text:`By the end they can put it in the river three times out of five. Explaining it, you notice something you had been doing wrong for years. A grandparent on the bank wants to give you something.`,pick:`card`})},{label:`Give them a good fly`,price:`One fly`,go:e=>(_9(e,1),{text:g9(e,`They hold it like a jewel, and pay you with a secret.`)})},{label:`Wish them luck`,price:`Free`,go:()=>({text:`"There are," you say, and there are.`})}]},{id:`redd`,title:`A clean patch in the gravel`,text:`A pale oval in a side channel, two or three feet across, cleaner than the stones around it. Two cutthroat hang just above.`,truth:`That is a redd. Trout sweep the gravel clean and bury their eggs in it. A boot can crush them weeks after the fish have gone. Cutthroat do it in spring and early summer.`,ok:e=>e.time===`fall`?!!S9[e.water]:v9(e)&&(e.water===`freestone`||e.water===`north`),ways:[{label:`Climb out and go around`,price:m9(1).replace(`casts`,`cast`),go:e=>(h9(e,1),e.omen.wary=.7,{text:`You go up through the brush and come down well above. Neither fish moves. In a couple of years, some of what is under there will be worth meeting.`})},{label:`Wade straight across`,price:`Free`,go:e=>(e.omen.fewer=!0,{text:`Both fish bolt. The gravel is soft and gives under your boots. There will be fewer trout above here than there should be.`})}]},{id:`ice`,title:`Ice in the rod rings`,text:`The line will not run. Every ring on the rod has a small white collar, and the top one has closed.`,truth:`Drops from the line freeze in the rings when the air is colder than the river. Dip the rod in the water to thaw them. Snapping the ice off can break a ring.`,ok:e=>e.time===`winter`&&e.water!==`canyon`,ways:[{label:`Dip the rod and wait`,price:m9(1).replace(`casts`,`cast`),go:e=>(h9(e,1),e.omen.wary=.7,{text:`Half a minute and it runs free. Standing still that long, you hear how quiet it is, and nothing in the next pool has heard you at all.`})},{label:`Warm your hands at the truck`,price:m9(2),go:e=>(h9(e,2),{text:`Somebody there has had the same morning, and a stove going. They open their fly box while you thaw.`,pick:`flies`})},{label:`Snap the ice off`,price:`A gamble`,go:e=>(_9(e,2),{text:`It comes away, and so does the end of your line, with two flies on it. The rod got off lightly.`})}]},{id:`box`,title:`A fly box on a flat stone`,text:`Open, dry and full. There is a phone number inside the lid.`,truth:`Everybody loses a box once.`,ways:[{label:`Call the number`,price:m9(2),go:e=>(h9(e,2),{text:`The owner is one pool up, going through every pocket for the third time. "Take a few. Please. Any you like."`,pick:`flies`})},{label:`Keep it`,price:`Free, for now`,go:e=>{e.kept=te(N(e.seed+5),f).slice(0,3);for(let t of e.kept)Te(e,t,2);return{text:`Six good flies. It is a small river, though, and word travels up it faster than you do.`}}}]},{id:`kingfisher`,title:`A kingfisher drops`,text:`It falls off its branch like something thrown, and comes up with a fish as long as your finger.`,truth:`Danger to a trout comes from above, which is why they sit under broken water, wood and banks.`,ways:[{label:`Sit and watch where it hunts`,price:m9(2),go:e=>(h9(e,2),e.omen.glasses=!0,{text:`It works the same three places, over and over. You begin to see what it sees: dark shapes that are not stones. At the next spot, you will too.`})},{label:`Move while the fish are hiding`,price:`Free`,go:e=>(e.omen.wary=1.35,{text:`You make good time. But a fish that has just seen a kingfisher is looking up, and it will be looking at you.`})}]},{id:`trade`,title:`A drift boat on the gravel`,text:`A guide is eating a sandwich and not hurrying. "What have you got in there?"`,truth:`The flies that work this week are in the boxes of the people who were here last week.`,ok:e=>v9(e)&&e.water!==`canyon`&&e.water!==`hollow`&&e.water!==`meadow`,ways:[{label:`Trade three of yours for three of theirs`,price:`Three flies`,go:e=>(_9(e,3),{text:`You both think you got the better of it.`,pick:`flies`})},{label:`Ask what they have seen upriver`,price:m9(1).replace(`casts`,`cast`),go:e=>(h9(e,1),{text:g9(e,`They look around first, though there is nobody for a mile.`)})},{label:`Keep moving`,price:`Free`,go:()=>({text:`"Can't blame you," says the guide, and goes back to the sandwich.`})}]},{id:`beast`,title:``,text:``,truth:``,ok:v9,ways:[{label:`Back away and take the long way`,price:m9(2),go:e=>(h9(e,2),{text:`It costs you a scramble through the brush. It costs nobody anything else.`})},{label:`Sit down and wait for it to leave`,price:m9(3),go:e=>(h9(e,3),e.omen.wary=.55,{text:`You wait a good way off. In the end it goes, in its own time. The water above has been resting as long as you have.`})},{label:`Slip past, quietly`,price:`A gamble`,go:e=>(h9(e,3),_9(e,2),{text:`You are not as quiet as you think. You leave quickly, by way of the river, and lose two flies and the best part of an hour.`})}]}],S9={hollow:`Two brook trout hang`,freestone:`Two brown trout hang`,creek:`Two brown trout hang`},C9=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),w9=(e,t,n)=>[0,1,2].map(r=>e[r]+(t[r]-e[r])*n),T9=(e,t)=>{let n=(e.y0+e.y1)/2,r=1-t,i=r*r*r,a=3*r*r*t,o=3*r*t*t,s=t*t*t,c=Math.sin(t*Math.PI)*Math.sin(t*9+e.x0*.3+e.y1)*5;return[i*e.x0+a*e.x0+o*e.x1+s*e.x1+c,i*e.y0+a*n+o*n+s*e.y1]},E9=[{id:`start`,text:`Get below a ringed trout. Then cast about five feet above it.`,when:e=>e.guide&&e.S.phase===`idle`&&!e.S.casts&&e.ever<=1,done:e=>e.S.casts>0},{id:`study`,text:`It wants something else. Study shows you what they are eating.`,light:`#study`,when:e=>e.wrongFly&&e.S.phase===`idle`,done:e=>!e.wrongFly},{id:`move`,text:e=>e.S.active.length?`Stay for another, or move on.${e.S.node.mode===`calm`?` Casts you do not use are worth a dollar each.`:``}`:`That is everyone who was home. Time to move on.`,light:`#leave`,when:e=>e.S.counted&&e.S.phase===`idle`&&e.S.casts>0&&(e.caught>0||!e.S.active.length),done:e=>e.S.phase===`drained`},{id:`woods`,text:`There are branches behind you, and your line has to go there first. Step sideways, or turn the cast.`,when:e=>e.S.phase===`aim`&&e.guide&&e.S.ghosted().verdict.startsWith(`Branches`),done:e=>e.S.phase!==`aim`&&e.S.phase!==`idle`&&e.S.phase!==`wade`},{id:`guide`,text:`When you want to find the fish yourself, turn the guide off here.`,light:`#guide`,when:e=>e.stretch>=2&&e.S.phase===`idle`&&e.S.casts>2&&e.guide,done:e=>!e.guide},{id:`leaves`,text:`Watch a leaf go by. That is the speed your fly should be going.`,when:e=>e.S.phase===`idle`&&e.S.casts>0&&e.R.time===`fall`&&Se(e.R).place.air===`leaves`,done:e=>e.S.casts>3||e.R.time!==`fall`},{id:`cold`,text:`Cold fish will not move far for a meal. Drop it right on the line it is lying in, and let it sink.`,when:e=>e.S.phase===`idle`&&e.S.casts>1&&e.R.time===`winter`&&!e.caught,done:e=>e.caught>0},{id:`warm`,text:`The water is 68 degrees. A trout that fights now needs a long time to recover. Play them quickly, or leave them be.`,when:e=>e.S.phase===`idle`&&e.S.temp>=68&&Se(e.R).species.some(e=>B[e[0]].cold),done:e=>e.S.temp<68}],eS=0,tS=!1,nS=null,rS=0,iS=0,aS=Number(g4.get(`ever`)??0);function oS(e,t=!1){let n=Q.run;Q.fresh=[],Q.awake=!0,e4(!1),E2(n.water,n.minutes>1080,n.time),tS=!1,nS=null,iS=0;let r=!t&&!!n.here;t||(Q.stretch++,r||g4.set(`ever`,String(++aS))),v5(`<div class="hud"><button class="ico" id="mute" aria-label="Sound">${Sx(C2()?`mute`:`sound`)}</button><button class="ico" id="help" aria-label="How to fish">${Sx(`help`)}</button>${t?`<span style="flex:1"></span><button class="ico wide" id="skip">Skip lesson</button>`:`<button class="ico wide" id="guide">${Sx(`eye`)}Guide</button><div class="day ${e.mode}"><div class="time"></div>${e.mode===`rise`?`<div class="fuse"><i></i></div>`:`<div class="sun"><i></i><b></b></div>`}</div>`}</div>${e.mode===`best3`&&!t?`<div class="board"></div>`:``}
    <div class="say off"></div><div class="coach off"></div>
    <div class="fight" hidden><span></span><div class="meter"><u></u></div><div class="tired"><u></u></div><small></small></div><div class="snag" hidden></div>
    ${t?``:`<button class="extra" id="extra" hidden></button><div class="dock"><button id="study">${Sx(`study`)}<span>Study<small></small></span></button><button class="fly" id="fly"></button><button id="leave">${Sx(`on`)}<span>Move on<small></small></span></button></div>`}<div id="over"></div>`),Q.scene=new E4(n,e,Q.view,{say:sS,note:e=>{Q.notes.has(e)||(Q.notes.add(e),Q.fresh.push(e),g4.set(`notes`,JSON.stringify([...Q.notes])))},changed:lS,landed:t?rC:TS,fight:e=>{Q.fight=e,e4(!!e),_5(`.fight`).hidden=!e},done:()=>ES(!0),snag:gS,found:_S,empty:vS},t),Q.last=Q.scene.rv,Q.show.open(Q.scene),gx(n.tied),$(`#mute`,e=>{e.innerHTML=Sx((_2=!_2,localStorage.setItem(`hwt.mute`,_2?`1`:`0`),p2&&m2&&m2.gain.setTargetAtTime(+!_2,p2.currentTime,.12),_2?`mute`:`sound`))}),$(`#study`,yS),$(`#fly`,()=>bS()),$(`#leave`,()=>ES(!1)),$(`#help`,hS),$(`#skip`,()=>{tC(),ow()}),$(`#extra`,()=>{let e=Q.scene;e&&(e.waiting?e.wait():e.rest(),lS())}),$(`#guide`,()=>{b4.on=!b4.on,g4.set(`guide`,b4.on?`1`:`0`),sS(b4.on?`Guide on. You can see the fish and where your fly will drift.`:`Guide off. Now you read the water yourself.`),lS()}),lS(),r?sS(Q.scene.counted?`Back where you were, with ${T5(Q.scene.left,`cast`)} left.`:`Back where you were.`):e.kind===`boss`?sS(n.words.includes(`lie`)?`${n.old.name} is here, right where they said.`:`${n.old.name} is here somewhere. The guide has never seen it. Look for one heavy rise.`):e.mode===`rise`?sS(`Here they come. Two minutes, and the clock waits while you play a fish.`):e.mode===`best3`?sS(`Your three longest count. ${l7(n,e)[0].name} leads with ${l7(n,e)[0].inches} inches.`):e.big&&!t?sS(`There is a very big fish in here.`):e.mode===`free`&&sS(`Nothing to win and nowhere to be.`)}function sS(e,t=``){let n=g5.querySelector(`.say`);n&&(n.textContent=e,n.className=`say ${t}`,eS=performance.now()+1800+e.length*45)}var cS=e=>Q.taught.has(`see-${e}`)||Q.career.trips>1;function lS(){let e=Q.scene,t=Q.run;if(!e||!t||!g5.querySelector(`.hud`))return;if(e.lesson)return mS();tS=e.fish.some(e=>/Ignored|wrong/.test(e.lastWhy))?it(t)!==t.tied||we(t)&&at(t,t.tied)!==t.size:!1,Q.stretch>=2&&!cS(`guide`)&&x5(`see-guide`),(tS||Q.stretch>=3)&&!cS(`study`)&&x5(`see-study`);let n=e.node.mode;n!==`rise`&&(_5(`.time`).textContent=e.counted?T5(e.left,`cast`):mt(t.minutes),_5(`.day`).classList.toggle(`few`,e.counted&&e.left<=3),_5(`.sun b`).style.left=`${Math.min(100,(t.minutes-420)/(_e-420)*100)}%`),n===`best3`&&function(){let e=Q.scene,t=d7(Q.run,e.node,e.landed),n=g5.querySelector(`.board`);if(!n)return;let r=[...e.landed].sort((e,t)=>t-e).slice(0,3),i=t.list[t.place-2],a=`<div class="three">${[0,1,2].map(e=>`<b class="${r[e]?``:`none`}">${r[e]??``}</b>`).join(``)}</div><p><strong>${u7(e.landed)||0} inches</strong><span>${t.place===1?`You are on top`:`${i.name} has ${i.inches}`}</span></p>`;n.innerHTML!==a&&(n.innerHTML=a)}(),_5(`#leave small`).textContent=t.free?`Go home`:w5(t.cash),_5(`.dock`).classList.toggle(`off`,e.phase!==`idle`),_5(`#study`).hidden=!cS(`study`),_5(`#guide`).hidden=!cS(`guide`);let r=_5(`#fly`),i=`${t.tied}${t.size}${W(t,t.tied)}`;r.dataset.f!==i&&(r.dataset.f=i,r.innerHTML=`${_x(t.tied,54)}<span>${d[t.tied].name}<small>${we(t)?`Size ${t.size}, `:``}${W(t,t.tied)} left</small></span>`),_5(`#study small`).textContent=e.has(`turnrocks`)||e.studied||!e.counted?`Free`:T5(ye.study,`cast`),_5(`#guide`).setAttribute(`aria-pressed`,String(b4.on));let a=_5(`#extra`),o=!e.churns&&e.left>ye.rest+1&&e.fish.some(e=>e.down&&!e.caught&&!e.rested&&e.old?.quirk!==`once`),s=e.waiting&&(t.words.includes(`habit`)||e.quiet||e.old.lastWhy===`Not feeding yet`);a.hidden=e.phase!==`idle`||!(s||o),a.hidden||(a.innerHTML=`${Sx(`rest`,18)}${s?`Wait for the last light, ${T5(ye.wait,`cast`)}`:`Rest the water, ${T5(ye.rest,`cast`)}`}`),mS(),dS()}var uS=``;function dS(){let e=Q.scene,t=Q.run;if(!e||!t||e.lesson||t.free||t.over||e.phase===`drained`)return;let n=e.mark();n!==uS&&(uS=n,b5())}var fS=()=>({S:Q.scene,R:Q.run,C:Q.career,stretch:Q.stretch,ever:aS,guide:b4.on,wrongFly:tS,caught:Q.scene.landed.length}),pS=[``,`Wade`,`Cast`,`Time it`,`Watch it drag`,`Mend the line`,`Set the hook`];function mS(){let e=Q.scene,t=g5.querySelector(`.coach`);if(!e||!t)return;let n=0,r=``,i=``;if(e.lesson&&e.fish[0].caught)r=``;else if(e.lesson){let t=e.shown;(e.phase===`idle`||e.phase===`wade`)&&([n,r]=e.onSpot?t?[5,`Make the same cast again. This time you will fix the line before it pulls.`]:[2,`Press on the water, slide to the gold target and let go. The fly will drift down to the fish.`]:[1,`The white ring marks a trout, facing upstream. Drag your angler to the gold spot, behind it.`]),e.phase===`aim`&&([n,r]=[t?5:2,`Slide to the gold target, then let go.`]),e.phase===`back`&&([n,r]=[t?5:3,e.frozen?`Now! Tap anywhere to send the line forward.`:`The line is unrolling behind you. Wait for it.`]),e.phase===`forward`&&([n,r]=[t?5:3,`There it goes.`]),e.phase===`drift`&&([n,r]=t?e.take?.open?[6,`It ate your fly! Tap to set the hook.`]:e.mended?[5,`That slack has to run out before the current can pull. Your fly floats free.`]:e.grab?[5,e.outlook()?`The path is gold. Let go!`:`Keep going, up the screen, until the path turns gold.`]:e.frozen?[5,`Press your line and drag it upstream, the way the arrow shows. This is called a mend.`]:[5,`Here it comes.`]:[4,e.why?`The trout came up, looked and turned away. Real insects are never towed. Tap to try again.`:`Leave it alone and watch. Your line is lying across faster water.`])}else if(b4.on&&e.phase===`back`&&e.casts<(aS<=1?4:2)&&aS<=3&&(r=`Tap when the ring closes`),e.phase===`drift`&&d[e.run.tied].level===`swing`&&(e.stripT>1.6?x5(`strip`):Q.taught.has(`strip`)||e.take||e.stripT||(r=`Hold anywhere to pull the line in. Short strips make this fly swim.`)),b4.on&&e.phase===`drift`&&!e.take&&!e.grab&&e.hint&&(r=`The current will pull your fly. Drag the line ${e.hint.y<-1.5?`upstream`:e.hint.y>1.5?`downstream`:e.hint.x>0?`to the right`:`to the left`} to mend.`),!r&&!Q.show.arriving&&!Q.show.posing&&!g5.querySelector(`.shade`)){let t=fS();if(nS&&(nS.done(t)||e.t-rS>9)&&(nS=null,rS=e.t),!nS&&iS<2&&(e.t-rS>2||!iS)){let n=E9.find(e=>!Q.taught.has(e.id)&&e.when(t));n&&(nS=n,rS=e.t,iS++,x5(n.id))}nS&&(e.phase===`idle`||e.phase===`wade`||e.phase===`aim`)&&(r=typeof nS.text==`string`?nS.text:nS.text(t),i=nS.light??``)}g5.querySelectorAll(`.lit`).forEach(e=>{i&&e.matches(i)||e.classList.remove(`lit`)}),i&&g5.querySelector(i)?.classList.add(`lit`);let a=r&&n?`<b>${pS[n]}<i style="--at:${Math.round(n/6*100)}%"></i>${n} of 6</b>${r}`:r;t.dataset.h!==a&&(t.innerHTML=a,t.dataset.h=a),t.classList.toggle(`off`,!r),t.classList.toggle(`lesson`,e.lesson),t.classList.toggle(`high`,!g5.querySelector(`#extra[hidden]`)&&!!g5.querySelector(`#extra`))}function hS(){let e=Q.scene;if(!e||e.busy())return;let t=y5(`<h2>How to fish</h2>${[[`Wade`,`Drag your angler. Stay below the fish: they face upstream.`],[`Cast`,`Press on the water, slide to aim, let go. Then tap when the ring closes.`],[`Where to aim`,`Five or six feet upstream of the fish, so the fly drifts down to it.`],[`Mend`,`While the fly drifts, press the water and drag your line. Fast water between you and the fly? Drag it upstream. Slow water? Downstream. Gold dots mean a clean drift, red ones mean drag.`],[`Set the hook`,`When the red ring appears, tap.`],[`Fight`,`Hold, and slide. Back takes line, forward gives it, and side to side leans the rod. Give line when it runs or jumps. If it heads for cover, lean hard the other way.`],[`Read the rings`,`Noses: insects on top. Backs: just under. Splashes: caddis. Nothing: they are eating deep.`],[`Snags`,`A flick works from upstream of the snag. Otherwise go and get it, or break it off.`]].map(([e,t])=>`<p><strong class="term">${e}</strong>${t}</p>`).join(``)}<button class="btn" id="ok">Back to the water</button>`);$(`#ok`,()=>t.remove())}function gS(e){let t=Q.scene,n=Q.run,r=g5.querySelector(`.snag`);if(!r||(r.hidden=!e,!e))return;let i=t.me.y<e.y-1,a=e.what===`willow`,o=t.has(`patient`);r.innerHTML=`<strong>${a?`Your fly is in the willows`:e.what===`log`?`Your fly is stuck in the log`:`Your fly is stuck on the bottom`}</strong><div>
    <button data-g="flick" ${e.tries>1?`disabled`:``}>Flick it<small>${e.tries>1?`Not coming`:o?`It will come`:a?`Even chance`:i?`You are above it`:`You are below it`}</small></button>
    <button data-g="fetch" ${t.canFetch?``:`disabled`}>Go and get it<small>${t.canFetch?`One cast, scares fish`:`Too deep`}</small></button>
    <button data-g="snap">Break it off<small>${W(n,n.tied)>1?`Lose the fly`:`Your last one`}</small></button></div>`,$(`[data-g]`,e=>{let n=e.dataset.g;n===`flick`?t.flick():n===`fetch`?t.fetch():t.breakOff(),lS()})}function _S(e){let t=Q.career.flies.includes(e),n=y5(`${_x(e,230)}<h2>Somebody's ${d[e].name}</h2><p>Left here by an angler who did not want to get wet. There were two on the same tippet.</p>${t?``:`<p class="soft">Land a fish with it, and you will know how to tie it.</p>`}<button class="btn" id="ok">Put them in the box</button>`);$(`#ok`,()=>{n.remove(),lS()})}function vS(){let{fly:e,hat:t}=function(e,t){let n=e.hat,r=n?`adams`:it(e,t);return e.hat=!1,Te(e,r,2),Ee(e,r,at(e,r)),{fly:r,hat:n}}(Q.run,Q.career.flies),n=y5(`${_x(e,230)}<h2>${t?`Two in your hat`:`Tied on the bank`}</h2><p>${t?`Your box is empty. But there are always two old flies stuck in your hat.`:`Your box is empty again. You sit on a stone and tie a pair.`}</p><button class="btn" id="ok">Tie one on</button>`);$(`#ok`,()=>{n.remove(),lS()})}function yS(){let e=Q.scene,t=Q.run;if(!e||e.busy())return;let n=e.hatch,r=e.watchFor(),i=[...new Set(t.free?[]:ut(t).filter(e=>lt(e)&&e.kind!==`boss`).map(e=>m[e.hatch].insect.toLowerCase()))];e.study();let a=y5(`<h2>${n.insect}</h2><p>${n.clue}</p><p class="soft">${n.found}${we(t)?` They would fit a size ${e.real} hook.`:``}</p>${e.has(`thermo`)?`<p class="soft">The water is ${Math.round(e.temp)}°F.${i.length?` Upriver it will be ${i.join(`, or `)}.`:``}</p>`:``}${r?`<p class="fact">${r}</p>`:``}${e.old&&rt(t)?`<p class="fact">Then the small fish scatter, all at once. Whatever did that is not here for insects.</p>`:``}<button class="btn" id="box2">Open the fly box</button><button class="btn quiet" id="ok">Back to the water</button>`);$(`#ok`,()=>{a.remove(),lS()}),$(`#box2`,()=>{a.remove(),bS(!0)}),lS()}function bS(e=!1){let t=Q.scene,n=Q.run;if(!t||t.busy())return;let r=it(n),i=t.node.kind===`boss`?n.words.includes(`menu`)||t.studied:b4.on||e,a=we(n),o=st(n,t.node),s=e=>(e===n.tied?2:0)+(i&&e===r?1:0),c=y5(`<h2>Fly box</h2>${e?`<p class="soft">They are eating ${t.hatch.insect.toLowerCase()}${a?`, size ${o}`:``}.</p>`:``}${a&&!Q.taught.has(`size`)?`<p>These trout look closely. Size counts here, and a bigger number is a smaller hook.</p>`:``}${[...xe(n)].sort((e,t)=>s(t)-s(e)).map(e=>`<div class="opt ${n.tied===e?`on`:``}" data-row="${e}"><button class="pickfly" data-f="${e}">${_x(e)}<div><strong>${d[e].name}${i&&e===r?` <em>Best here</em>`:``}</strong><span>${d[e].copies}</span>${a?``:`<span class="true">${W(n,e)} left</span>`}</div></button>${a?`<div class="sizes">${d[e].sizes.map(t=>`<button data-f="${e}" data-s="${t}" ${n.box[be(e,t)]?``:`disabled`} aria-pressed="${n.tied===e&&n.size===t}">${((e,t)=>d[e].sizes.length<2?``:t===d[e].sizes[0]?`Large`:`Small`)(e,t)} ${t}<small>${n.box[be(e,t)]??0}</small></button>`).join(``)}</div>`:``}</div>`).join(``)}<button class="btn quiet" id="ok">Close</button>${n.free?``:`<button class="aside" id="all">Everything you carry</button>`}`);a&&x5(`size`),$(`#ok`,()=>c.remove()),$(`#all`,()=>{c.remove(),hC(!1)}),$(`.sheet button[data-f]`,e=>{let r=e.dataset.f,i=e.dataset.s?Number(e.dataset.s):xS(n,r);(r!==n.tied||i!==n.size)&&(Ee(n,r,i),r===`bugger`&&sS(`This one swims. Cast past the fish, then hold to pull it in.`)),c.remove();for(let e of t.fish)/Ignored|wrong/.test(e.lastWhy)&&(e.lastWhy=``);lS()})}var xS=(e,t)=>d[t].sizes.find(n=>e.box[be(t,n)]>0)??d[t].sizes[0],SS=(e,t,n,r)=>{let i=y5(`<div class="size"><h2>${t}</h2><span>${e.inches} inches</span></div>${n}${r}`,!0);return Q.show.cover=i.querySelector(`.sheet`).offsetHeight,i.style.opacity=`0`,i.style.transition=`opacity .5s .35s`,requestAnimationFrame(()=>{i.style.opacity=`1`}),i},CS=e=>{let t=e.pay;if(!t)return``;let n=t.lines.length;return`<div class="bill"><ul>${t.lines.length?`<li style="--i:0"><span>Its size, for this river</span><b>${w5(t.base)}</b></li>`:``}${t.lines.map((e,t)=>`<li class="${e.times?`times`:``}" style="--i:${t+1}"><span>${e.label}</span><b>${e.times?`×${e.times}`:`+${w5(e.dollars)}`}</b></li>`).join(``)}</ul><p style="--i:${n+1}"><span>The survey pays</span><b>${w5(t.total)}</b></p></div>`},wS=(e,t,n)=>{let r=e.ask,i=i7(e);return!r||!n.asked&&(r.done||i===t)?``:`<ul class="gains"><li class="${n.asked?`paid`:``}">${Sx(`ask`,20)}<span>${n.asked?`What the survey asked for`:`The survey asked for ${a7(r)}. ${i} of ${r.n}`}</span>${n.asked?`<b>${w5(n.asked)}</b>`:``}</li></ul>`};function TS(e,t,n){let r=Q.run,i=Q.career,a=i.life[e.species]?.inches??0,o=Q.scene,s=i7(r),c=function(e,t,n,r,i){let a=e.free?null:function(e,t,n,r){let i=Se(e),a=(i.inches[0]+i.inches[1])/2,o=Math.max(2,Math.round(n.inches*6/a)),s=!e.caught.some(e=>e.species===n.species),c=[],l={k:n,run:e,here:r.length+1,before:r,base:o,first:s,streak:e.streak+1};n.old&&c.push({label:`The old fish`,dollars:30}),n.big&&c.push({label:`A very big fish`,dollars:8}),s&&!n.old&&c.push({label:e.caught.length?`A new kind today`:`First of the day`,dollars:2}),l.streak>1&&c.push({label:`${l.streak} in a row`,dollars:Math.min(5,l.streak-1)});for(let t of e.kit){let n=(E[t].pay?.(l)??0)*(e.fancy.includes(t)?2:1);n&&c.push({label:E[t].name,dollars:n,card:t})}let u=o+c.reduce((e,t)=>e+(t.dollars??0),0);for(let t of e.kit){let n=E[t].times?.(l)??1;n>1&&(e.fancy.includes(t)&&n++,c.push({label:E[t].name,times:n,card:t}),u*=n)}return{base:o,lines:c,total:u}}(e,n,r,i);e.streak++,a&&(r.paid=a.total,e.cash+=a.total,e.earned+=a.total),r.spot=n.id,e.caught.push(r);let o=function(e,t,n){let r=n.k,i=[],a=(e,t,n)=>i.push({kind:e,id:t,text:n}),o=l5(B[r.species].name);e.trout++,e.inches+=r.inches,e.rods[r.rod]=(e.rods[r.rod]??0)+1;let s=e.waters[t]??={trips:1,trout:0,best:0,top:0};s.trout++,s.best=Math.max(s.best,r.inches);let c=`${t}:${n.time??`summer`}`;e.times={...e.times,[c]:(e.times?.[c]??0)+1};let l=e.life[r.species];l?(l.n++,r.inches>l.inches&&(Object.assign(l,{inches:r.inches,water:t,trip:e.trips}),l.n>3&&a(`record`,r.species,`Your biggest ${o} yet`))):(e.life[r.species]={n:1,inches:r.inches,water:t,trip:e.trips},a(`species`,r.species,`Your first ${o}`)),r.old&&(e.olds[r.old]||a(`old`,r.old,`An old fish, met`),e.olds[r.old]=Math.max(e.olds[r.old]??0,r.inches)),e.flies.includes(r.fly)||(e.flies.push(r.fly),a(`fly`,r.fly,`You can tie the ${d[r.fly].name} from now on`));for(let t of c5)!e.patches.includes(t)&&s5[t].done?.(n,e)&&i.push(...u5(e,t));return i}(t,e.water,{k:r,today:e.caught,streak:e.streak,lost:e.lost,big:!!r.big,mode:n.mode,time:e.time});e.gains.push(...o);let s=d5(t,a?.total??Math.max(1,Math.round(r.inches/8))),c=e.ask,l=c&&!c.done&&i7(e)>=c.n?c.pays:0;return l&&(c.done=!0,t.asks=(t.asks??0)+1,S7(e,t,l)),C7(e,t),{asked:l,pay:a,gains:o,was:s.was,now:n5(t)}}(r,i,o.node,t,o.landed.slice(0,-1)),l=c.gains;dS(),b5();let u=[...r.path].slice(0,-1).reverse().map(e=>r.nodes[e]).find(lt);u&&u.hatch!==o.node.hatch&&!Q.notes.has(`part`)&&(Q.notes.add(`part`),Q.fresh.push(`part`),g4.set(`notes`,JSON.stringify([...Q.notes])));let f=B[e.species],p=!Q.taught.has(`lie:${e.lie.why}`),m=l.some(e=>e.kind===`species`);p&&x5(`lie:${e.lie.why}`);let h=e.tone>0?`dark`:`pale`,g=Q.taught.has(h)?null:function(e,t){return t?e>.55?`It is dark, like the bottom it lives over. Fish like this can shift their color to match.`:e<-.3?`It is pale, like the clean stones it lives over. Fish like this can shift their color to match.`:null:null}(e.tone,e.home);g&&x5(h);let _=[...e.inches>a?[e.species]:[],...e.old?[e.old.id]:[]];_.length&&(Q.photo={keys:_,at:performance.now()+1500});let v=`<p>${p?`<strong>${e.lie.why}.</strong> ${e.lie.note}`:`<strong>${e.lie.why}.</strong>`}</p>${m?`<p class="soft">${f.note}</p>`:g?`<p class="soft">${g}</p>`:``}${n?`<p class="soft">The water is too warm. You hold it facing the current for a long time before it kicks.</p>`:``}${CS(c)}${wS(r,s,c)}${ew(l)}`;(c.pay?[0,...c.pay.lines]:[]).forEach((e,t)=>setTimeout(()=>c4(0,t),650+t*170));let y=SS(e,e.old?e.old.name:f.name,v,`<button class="btn" id="ok">Let it go</button>`),b=()=>{if(Q.photo)return void setTimeout(b,50);Q.scene===o&&(o.resume(),lS(),r.over?setTimeout(()=>ES(!1),1500):sS(Q.taught.has(`wet`)?`Gone.`:`Wet hands, a slow turn into the current, gone.`,`good`),x5(`wet`))};$(`#ok`,()=>{y.remove(),b()})}function ES(e){let t=Q.scene,n=Q.run;if(!t||!n||t.phase===`drained`)return;t.finish();let r=t.node,i=r.kind===`boss`,a=t.laid;if(g5.querySelector(`.snag`)?.remove(),n.free)return ow();let o=function(e,t,n,r,i,a){let o=n.mode===`calm`&&i.length?Math.max(0,r):0,s=o*s7(e),c=n.mode===`best3`&&i.length?d7(e,n,i):null,l=c?f7[c.place-1]:0,u=[];return c?.place===1&&(t.wins++,u.push(...u5(t,`board`))),a&&i.length>1&&u.push(...u5(t,`sweep`)),s+l&&S7(e,t,s+l),e.gains.push(...u),{spare:o,paid:s,place:c?.place??0,purse:l,gains:u}}(n,Q.career,r,e?0:t.left,t.landed,!t.churns&&t.landed.length===t.fish.length);o.paid+o.purse&&c4(1),n.here=null,i?n.over??=`done`:function(e,t,n,r){let i=N(n.seed+301),a=b7(e,t),o=[],s={id:n.id,seed:n.seed,rolls:0,cards:[],rod:null,flies:[],coffee:!0,free:null,news:o,made:r.made};if(r.landed){let c=r.won?`card`:n.mode===`rise`?`flies`:xt(e,n);if(c===`card`)s.free={kind:`card`,cards:_t(e,i,3,a,[],r.won||n.big?3.2:1.6),flies:[]};else if(c===`flies`)s.free={kind:`flies`,cards:[],flies:vt(e,n.seed)};else if(c===`word`){let t=bt(e);t&&o.push(`word:${t}`)}else S7(e,t,10),o.push(`Somebody liked how you fish: $10`)}if(Ce(e,`can`)){let t=Math.min(6,Math.floor(e.cash/5));t&&(e.cash+=t,o.push(`Coffee can: $${t}`))}if(Ce(e,`swap`)){let t=vt(e,n.seed+77,1)[0];Te(e,t,2),o.push(`Fly swap: two of ${d[t].name}`)}return T7(e,t,s),e.stop=s,s}(n,Q.career,r,{landed:t.landed.length>0,won:o.place===1,made:n.earned-t.came}),b5();let s=Q.taught.has(`drained`)?``:t.paths.length?`Solid lines are your drifts: gold ran true, red dragged. Fish eat inside the dashed boxes. `:`Fish eat inside the dashed boxes. `;x5(`drained`);let c=r.mode===`best3`&&t.landed.length?`<ol class="standings">${d7(n,r,t.landed).list.map(e=>`<li class="${e.you?`you`:``}"><span>${e.name}</span><b>${e.inches} in.</b></li>`).join(``)}</ol><p>${o.purse?`${[``,`First`,`Second`,`Third`,`Fourth`][o.place]} place pays <strong>${w5(o.purse)}</strong>.`:`No prize for last. They were lucky.`}</p>`:o.paid?`<p>${T5(o.spare,`cast`)} left over: <strong>${w5(o.paid)}</strong></p>`:``;v5(`<div class="sheet peek"><div class="row" style="align-items:center"><h2 style="flex:1">${r.mode===`rise`?e?`The hatch is over`:`You left them to it`:e?`That was your last cast`:`The river, drained`}</h2>${(r.mode===`calm`||i?a:[]).map((e,t)=>`<button class="pick" data-p="${t}" aria-label="Fish ${t+1}"><span class="dot">${t+1}</span></button>`).join(``)}</div>
    ${c}${r.mode===`calm`||i?`<p id="why" class="soft">${s}Tap a number to see what that fish was doing.</p>`:``}${Q.fresh.length?`<p>New in your journal: <strong>${Q.fresh.map(e=>v[e].name).join(`, `)}</strong></p>`:``}
    <button class="btn" id="on">${i?`Head home`:`To the truck`}</button></div>`),$(`[data-p]`,e=>{let n=Number(e.dataset.p),r=a[n];t.picked=n,_5(`#why`).innerHTML=`<strong>${r.old?r.old.name:B[r.species].name}, ${r.inches} inches.</strong> ${r.lie.why}. ${r.lie.note} <span style="color:var(--sunlit)">${r.lastWhy||`You never showed it a fly`}.</span>`}),$(`#on`,()=>i?tw():CC())}var eC=null;function tC(){return Q.scene?.lesson?(Q.learned=!0,g4.set(`learned`,`1`),Q.run=eC,eC=null,Q.scene=null,!0):!1}function nC(){eC=Q.run;let e=ct({seed:4,water:`canyon`,pack:{flies:[`adams`,`caddis`,`pheasant`],rod:`five`}});Q.run=e,e.sky=`bright`,e.minutes=585,oS(f2(),!0);let t=y5(`${_x(`adams`,250)}<h2>Catch your first fish</h2><p>A trout sits in one place, faces upstream and lets the river bring it food. Your job is to float a fake insect past its nose so naturally that it doesn't notice the string.</p><p class="soft">Six short steps, about two minutes. You can't scare this one.</p><button class="btn" id="ok">Show me</button>`);$(`#ok`,()=>t.remove())}function rC(e){let t=SS(e,`Your first trout`,`<p>You stood below it, landed the fly upstream, and mended so the current couldn't drag your line. That is most of fly fishing.</p>`,`<button class="btn" id="ok">Let it go, and go fishing</button><button class="btn quiet" id="home">Back to the title</button>`),n=e=>{t.remove(),Q.scene?.resume(),setTimeout(()=>{tC()&&e()},1500)};$(`#ok`,()=>n(()=>{Q.run?pC():cw()})),$(`#home`,()=>n(ow))}var iC={riffle:{name:`Riffle`,text:`Quick, broken, shallow water. Easy to approach. Look for the darker slots.`},pocket:{name:`Pocket water`,text:`Boulders everywhere, each with its own small current. Short casts, short drifts.`},bend:{name:`Bend pool`,text:`The current swings wide and digs in under the far bank.`},log:{name:`Fallen log`,text:`Cover, shade and a tricky current sweeping past the tip. Logs eat flies.`},flat:{name:`Glassy flat`,text:`Slow and clear. Fish have all day to look at your fly, and at you.`},elder:{name:`Old angler`,text:`Someone on a stump has a question for you. Answer well and take your pick.`},find:{name:`Something ahead`,text:`You can't make it out from here.`},boss:{name:`The last pool`,text:``}},aC={card:[`skill`,`A card, free`],flies:[`flies`,`Three flies`],word:[`word`,`Word of the old fish`],cash:[`cash`,`Ten dollars`]},oC={menu:`What it eats`,habit:`Its habit`,lie:`Where it lies`},sC=(e,t=!1)=>{let n=e.ask;return n?n.done?`${Sx(`check`,17)}<span>The survey has what it asked for</span>`:`${Sx(`ask`,17)}<span>${t?`Survey: `:`The survey asks for `}${a7(n)}${n.n>1?t?`, ${i7(e)} of ${n.n}`:`, ${i7(e)} so far`:``}${t?``:`.`} <b>${w5(n.pays)}</b></span>`:``},cC=e=>e.split(/(?<=[.!?]) /)[0],lC=null,uC=390,dC=600,fC=e=>{let t=dC-66,n=(t-Math.max(104,Math.min(158,dC*.262)))/5;return{x:e.kind===`boss`?195:58+e.col*91+Math.sin(e.row*2.1+e.col*1.7)*13,y:t-e.row*n+(e.kind===`boss`?0:Math.cos(e.col*2.3+e.row)*n*.1)}};function pC(){if(!Q.run)return ow();Q.scene=null,T2(0),b5();let e=Q.run;if(e4(!1),E2(e.water,e.minutes>1080,e.time),e.over)return tw();if(e.stop)return CC();if(e.here)return _C(e.nodes[e.here.id]);if(!ut(e).length)return e.over=`done`,tw();Q.awake=!1;let t=Se(e),n=h5.getBoundingClientRect();dC=Math.round((n.height-(n.height<=700?214:246))*(uC/n.width));let r=ut(e),i=g[e.sky],a=function(e){return Object.values(e.nodes).flatMap(t=>t.next.map(n=>{let r=fC(t),i=fC(e.nodes[n]);return{a:t.id,b:n,x0:r.x,y0:r.y,x1:i.x,y1:i.y,w:8.6-t.row*.75}}))}(e),o=fC(dt(e)),s=Object.values(e.nodes).filter(e=>e.row===0).map(e=>({...fC(e),w:9.2}));(lC?.seed!==e.seed||lC.high!==dC)&&(lC={seed:e.seed,high:dC,art:function(e,t,n,r,i,a,o){let s=o.relief,c=o.snow??0,l=o.turned??0,d=I(o.turf[1]/o.turf[0]-1.02,0,.4)*2.2,f=Math.round(e*1.6),p=Math.round(t*1.6),m=Math.ceil(e/5)+2,h=Math.ceil(t/5)+2,g=[],_=i%991,v=N(i+5),y=u.colour;for(let e of n)for(let t=0;t<=22;t++){let[n,r]=T9(e,t/22);g.push(n,r)}let b=new Float32Array(m*h);for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=1e9,r=t*5,i=e*5;for(let e=0;e<g.length;e+=2){let t=(g[e]-r)**2+(g[e+1]-i)**2;t<n&&(n=t)}b[e*m+t]=Math.sqrt(n)}let x=(e,t)=>{let n=I(e/5,0,m-1.01),r=I(t/5,0,h-1.01),i=n|0,a=r|0,o=n-i,s=r-a,c=a*m+i;return L(L(b[c],b[c+1],o),L(b[c+m],b[c+m+1],o),s)},S=new Float32Array((f+1)*(p+1));for(let e=0;e<=p;e++)for(let n=0;n<=f;n++){let r=n/1.6,i=e/1.6,a=1-i/t,o=x(r,i)+(ab(r*.09+_,i*.09)-.5)*7,c=1-Math.abs(ob(r*.017+_,i*.017)*2-1),l=ob(r*.075+_,i*.075),u=R(3,52,o),d={chaparral:1.12,forest:.72,valley:1,plain:.2}[s];S[e*(f+1)+n]=a*(s===`plain`?6:26)+u*(15+a*40)*(.4+c*c*.8)*d+u*l*(5+a*9)*(s===`forest`?1.7:s===`plain`?.5:1)+l*.9}let C=document.createElement(`canvas`);C.width=f,C.height=p;let w=C.getContext(`2d`),T=w.createImageData(f,p),E=T.data,D=a?[92,84,42]:[58,82,46],O=a?[74,66,36]:[32,56,40],k=a?[138,116,74]:[120,118,82],A=[142,138,126],j=[226,231,229],ee=C9(y.pool),M=C9(y.sunlit);if(s===`chaparral`&&(D.splice(0,3,112,104,62),O.splice(0,3,82,84,50),k.splice(0,3,158,138,98),A.splice(0,3,172,158,134),j.splice(0,3,190,176,150)),s===`forest`&&(D.splice(0,3,40,74,42),O.splice(0,3,28,58,38),k.splice(0,3,48,80,58),A.splice(0,3,74,98,88),j.splice(0,3,96,118,116)),s===`plain`&&(D.splice(0,3,124,122,70),O.splice(0,3,138,130,80),k.splice(0,3,160,146,98)),l){let e=s===`plain`?[186,142,62]:s===`forest`?[150,92,38]:[146,108,50];for(let[t,n]of[[D,.8],[O,.62],[k,.4]])t.forEach((r,i)=>{t[i]=L(r,e[i],n*l)})}if(s===`chaparral`)for(let e of[D,O,k])e.forEach((t,n)=>{e[n]=L(t,[82,112,52][n],d)});for(let e=0;e<p;e++)for(let t=0;t<f;t++){let n=e*(f+1)+t,r=S[n],i=(S[n+1]-r)*.62,a=(S[n+f+1]-r)*.62,o=1/Math.hypot(i,a,1),s=(i*.6+a*.5+.66)*o,l=1-e/p,u=1-o,d=r+(ab(t*.05,e*.05)-.5)*9,m=w9(D,O,R(6,22,d-l*22));m=w9(m,k,R(46,62,d)),m=w9(m,A,R(58,74,d+u*14)),m=w9(m,j,R(70,84,d-u*30)*.92),c&&(m=w9(m,[214,222,226],R(1.05,.55,u*1.5+ab(t*.045+40,e*.045)*(1.35-c))*(.35+c*.55)*R(3,8,x(t/1.6,e/1.6))));let h=I(s,0,1.25),g=.46+.86*h;m=w9(w9(ee,m,.42),m,R(.05,.62,h)).map(e=>e*g),m=w9(m,M,.13*R(.72,1.05,h));let _=R(.5,1,l)*.3+(1-R(4,34,x(t/1.6,e/1.6)))*.06,b=(e*f+t)*4;m=w9(m,C9(y.mist),_);let C=(v()-.5)*7;E[b]=m[0]+C,E[b+1]=m[1]+C,E[b+2]=m[2]+C,E[b+3]=255}w.putImageData(T,0,0),w.scale(1.6,1.6),w.lineCap=w.lineJoin=`round`;let P=(e,t,r=0,i=0)=>{w.strokeStyle=t;for(let t of n)for(let n=0;n<22;n++){let[a,o]=T9(t,n/22),[s,c]=T9(t,(n+1)/22);w.lineWidth=t.w*e,w.beginPath(),w.moveTo(a+r,o+i),w.lineTo(s+r,c+i),w.stroke()}},F=(e,t,n=0,i=0)=>{w.fillStyle=t,w.beginPath();for(let t=0;t<=40;t++){let a=t/40*Math.PI*2,o=1+.12*Math.sin(a*3+_)+.07*Math.sin(a*5);w.lineTo(r.x+Math.cos(a)*47*o*e+n,r.y+Math.sin(a)*25*o*e+i)}w.fill()};P(1.9,`rgba(12,26,22,.34)`,.8,1.2),F(1.12,`rgba(12,26,22,.4)`,1,1.6),P(1.35,`#a9a487`),F(1.05,`#a9a487`),P(1,`#1f5a58`),F(1,`#1b5254`),P(.5,`#3f8f8a`,-.5,-.4),F(.66,`#2c7473`,-3,-3),w.globalAlpha=.5,P(.13,`#dff0ea`,-.9,-.8),w.globalAlpha=1;let te=[];for(let n=0;n<{chaparral:1500,forest:7e3,valley:3400,plain:260}[s];n++){let n=v()*e,i=v()*t,a=x(n,i),o=S[Math.round(i*1.6)*(f+1)+Math.round(n*1.6)];a<9||(n-r.x)**2/3400+(i-r.y)**2/1e3<1||o>56+v()*12||ob(n*.05+_,i*.05+9)<(s===`forest`?.24:.4)+v()*.12||te.push([n,i,1.5+v()*1.7])}if(te.sort((e,t)=>e[1]-t[1]),s!==`valley`)for(let[e,t,n]of te){w.fillStyle=`rgba(8,20,16,.34)`,w.beginPath(),w.ellipse(e+n*.8,t+.2,n*1.15,n*.5,.2,0,7),w.fill();let r=v(),i=r<l*.8?[[`#7a4a1c`,`#c98a34`],[`#7c2f17`,`#bb5528`],[`#6d5a22`,`#c2a146`]][Math.floor(r*97%3)]:c&&r<.35+c*.4?[`#4a5a58`,`#dfe6e8`]:s===`forest`?r<.5?[`#24472f`,`#41683f`]:[`#2c5236`,`#517848`]:r<.6?[`#4a5631`,`#6f7a45`]:[`#5b5a35`,`#86814e`];w.fillStyle=i[0],w.beginPath(),w.arc(e,t-n*.6,n*.95,0,7),w.fill(),w.fillStyle=i[1],w.beginPath(),w.arc(e-n*.24,t-n*.86,n*.6,0,7),w.fill()}else for(let[e,t,n]of te){w.fillStyle=`rgba(8,20,16,.38)`,w.beginPath(),w.ellipse(e+n*.9,t+.3,n*1.1,n*.42,.2,0,7),w.fill();let r=v()<(l?.5*l:a?.28:0),i=!r&&c>0;w.fillStyle=r?`#8a6a2a`:v()<.5?`#1f3f2f`:`#294b34`,w.beginPath(),w.moveTo(e-n*.62,t),w.lineTo(e,t-n*2.3),w.lineTo(e+n*.62,t),w.fill(),w.fillStyle=r?l?`#d09a3a`:`#b08a3c`:i?`#dbe4e6`:`#4a6d44`,w.beginPath(),w.moveTo(e-n*.6,t),w.lineTo(e,t-n*2.3),w.lineTo(e-n*.05,t),w.fill()}return C}(uC,dC,[...a,...s.map(e=>({x0:e.x+(e.x-195)*.12,y0:dC+40,x1:e.x,y1:e.y,w:e.w}))],{x:o.x,y:o.y-4},e.seed,e.sky===`low`,t.place)}),Q.chosen&&e.nodes[Q.chosen]||(Q.chosen=r[0].id);let c=Q.chosen,l=``,d=e=>Array.from({length:19},(t,n)=>T9(e,n/18)).map((e,t)=>`${t?`L`:`M`}${e[0].toFixed(1)} ${e[1].toFixed(1)}`).join(``);for(let t of a){let n=e.path.includes(t.a)&&e.path.includes(t.b),r=t.a===e.at;n?l+=`<path d="${d(t)}" fill="none" stroke="var(--sunlit)" stroke-width="3.4" stroke-linecap="round"/>`:r&&(l+=`<path d="${d(t)}" fill="none" stroke="var(--foam)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 7"/>`)}let f=(e,t,n,r,i)=>`<g transform="translate(${e} ${t})"><circle r="9.5" fill="${r}" stroke="var(--spruce)" stroke-width="1.6"/><g transform="scale(.52) translate(-12 -12)">${Sx(n).replace(/<svg[^>]*>|<\/svg>/g,``).replace(`<path`,`<path fill="none" stroke="${i}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`)}</g></g>`,p=t=>t.kind===`boss`?e.old.name:iC[t.kind].name,h=t=>t.mode===`best3`?[`cup`,`Best three`]:t.mode===`rise`?[`bolt`,`Big hatch`]:aC[xt(e,t)];for(let t of Object.values(e.nodes)){let n=fC(t),i=r.includes(t),a=e.path.includes(t.id),o=t.id===c,s=t.kind===`boss`,u=s?21:i||o?16:12.5,d=p(t),m=i||s?u*1.42:u,g=a&&!o?`<circle cx="${n.x}" cy="${n.y}" r="7" fill="var(--sunlit)" stroke="var(--spruce)" stroke-width="2"/>`:i||s?`<circle cx="${n.x}" cy="${n.y}" r="${u*1.42}" fill="var(--halo)"/><circle cx="${n.x}" cy="${n.y}" r="${u}" fill="var(--spot)"/>${bx(t.kind,n.x,n.y,s?1.25:.98,`var(--foam)`)}`:`<circle cx="${n.x}" cy="${n.y}" r="${u}" fill="var(--spruce)" fill-opacity=".8" stroke="var(--mist)" stroke-opacity=".55" stroke-width="1.2"/>${bx(t.kind,n.x,n.y,.76,`var(--mist)`)}`,_=t.mode===`best3`||t.mode===`rise`,v=!a&&lt(t)&&!s?f(n.x+m*.78,n.y-m*.78,h(t)[0],_?`var(--halo)`:`var(--spruce)`,_?`var(--spruce)`:`var(--foam)`)+(t.big?f(n.x-m*.78,n.y-m*.78,`big`,`var(--sunlit)`,`var(--spruce)`):``):``;l+=`<g class="node" data-id="${t.id}" role="button" tabindex="0" aria-label="${d}${i?``:a?`, already fished`:`, not reachable yet`}">${i&&!o?`<circle class="pulse" cx="${n.x}" cy="${n.y}" r="${u*1.42}" fill="none" stroke="var(--foam)" stroke-width="1.600"/>`:``}${o?`<circle cx="${n.x}" cy="${n.y}" r="${m+5}" fill="none" stroke="var(--foam)" stroke-width="2.6"/>`:``}${g}${v}<circle class="hit" cx="${n.x}" cy="${n.y}" r="25" fill="transparent"/>${i||o||s?`<text x="${n.x}" y="${n.y+m+18}">${d}</text>`:``}</g>`}let _=e.nodes[c],v=r.includes(_),y=e.path.includes(_.id),b=(e.minutes-420)/(_e-420),x=lt(_),S=h(_),C=_.kind===`boss`?e.old.text:x?Q.taught.has(`map:${_.mode}`)&&Q.taught.has(`map:${_.kind}`)?cC(m[_.hatch].clue):_.mode===`best3`?`Three people have written their best three on the board by the road. Beat them.`:_.mode===`rise`?`Everything is coming up at once. It will not last, and it costs nothing to try.`:iC[_.kind].text:iC[_.kind].text,w=_.kind===`boss`?H.map(t=>`<span class="${e.words.includes(t)?`on`:`off`}">${e.words.includes(t)?Sx(`check`,15):``}${oC[t]}</span>`).join(``):x&&!y?`<span>${Sx(`casts`,16)}${_.mode===`rise`?`2 minutes`:T5(ht(v?e:{...e,omen:{}},_),`cast`)}</span><span class="${_.mode===`calm`?``:`blue`}">${Sx(S[0],16)}${S[1]}</span>${_.big?`<span class="gold">${Sx(`big`,16)}A very big fish</span>`:``}`:``;v5(`<div class="screen map"><header><div><h2>${t.name}${e.time?` <small class="when">${ce[e.time].name}</small>`:``}</h2>${e.ask?``:`<p>${x&&!y&&_.kind!==`boss`&&v?`${iC[_.kind].name}: ${cC(m[_.hatch].clue)}`:`${i.name}. ${i.text}`}</p>`}</div><div class="purse"><span class="cash">${w5(e.cash)}</span><button class="ico" id="menu">Bag</button></div>${e.ask?`<p class="ask-line">${sC(e,!0)}</p>`:``}</header>
    <div class="land" id="land"><svg viewBox="0 0 ${uC} ${dC}" preserveAspectRatio="xMidYMid slice">${l}</svg></div>
    <div class="foot"><h2>${p(_)}</h2><p class="soft">${C}</p>${w?`<p class="promise">${w}</p>`:``}
    <button class="btn" id="enter" ${v?``:`disabled`}>${v?_.kind===`elder`?`Say hello`:_.kind===`find`?`Go and see`:`Fish here`:y?`Already fished`:`Upriver from here`}</button></div></div>`),lC.art.style.filter=b>.72?`brightness(${1.05-(b-.72)*1.3}) saturate(.92)`:``,_5(`#land`).prepend(lC.art);let T=e=>{Q.chosen=e.dataset.id,pC()};g5.querySelectorAll(`.node`).forEach(e=>{e.addEventListener(`click`,()=>{w2(),T(e)}),e.addEventListener(`keydown`,t=>{t.key===`Enter`&&T(e)})}),$(`#menu`,()=>hC()),$(`#enter`,()=>function(e){(function(e,t){e.stop=null,e.here=null,e.at=t.id,e.path.push(t.id),e.minutes=Math.max(e.minutes,ve[t.row]??0)})(Q.run,e),Q.chosen=null,lt(e)&&(x5(`map:${e.mode}`),x5(`map:${e.kind}`)),_C(e)}(_))}var mC=(e,t=``,n=``)=>{let r=E[e];return`<button class="opt card ${r.rare}" data-c="${e}" ${n}><span class="face">${Sx(r.art,26)}</span><div><strong>${r.name}</strong><span>${r.text}</span>${Q.run?.fancy.includes(e)?`<span class="true">${ee(e)}</span>`:``}</div>${t}</button>`};function hC(e=!0){let t=Q.run,n=Q.career,r=S[t.rod],i=y5(`<h2>Your bag</h2>${t.ask?`<p class="ask-line">${sC(t)}</p>`:``}<p class="soft">${g[t.sky].name}. ${g[t.sky].text}</p><div class="opt rodrow">${px(...r.look,gC(t.rod),118)}<div><strong>${r.name}</strong><span>${r.good}. ${r.bad}.</span></div></div>
    ${t.kit.map(e=>mC(e,``,`disabled`)).join(``)||`<p class="soft">Nothing in your vest yet. The truck is parked just upriver.</p>`}
    <div class="tiny">${xe(t).map(e=>`<span>${_x(e,60)}<b>${W(t,e)}</b><i>${d[e].name}${n.flies.includes(e)?``:`<em>new to you</em>`}</i></span>`).join(``)}</div>${t.words.map(e=>`<p>${Tt(t,e)}</p>`).join(``)}<button class="btn" id="ok">${e?`Back to the map`:`Back`}</button>${e?`<button class="btn quiet" id="quit">Go home</button>`:``}`);$(`#ok`,()=>i.remove()),$(`#quit`,ow)}var gC=e=>({five:9,glass:7.5,bamboo:8,fast:9,euro:10.5,tenkara:12,seven:9})[e];function _C(e){if(lt(e))return oS(e);Q.run.here={id:e.id},b5(),e.kind===`elder`?bC(e):function(e){let t=Q.run,n=function(e,t){let n=te(N(e.seed+909),x9.filter(t=>!t.ok||t.ok(e))),r=Object.values(e.nodes).filter(e=>e.kind===`find`).sort((e,t)=>e.row-t.row||e.col-t.col).indexOf(t),i=n[Math.max(0,r)%n.length];if(i.id===`redd`&&e.time===`fall`)return{...i,text:i.text.replace(`Two cutthroat hang`,S9[e.water]),truth:i.truth.replace(`Cutthroat do it in spring and early summer.`,`Brook and brown trout do it in fall.`)};if(i.id!==`beast`)return i;let[a,o,s]=b9[e.water]??y9;return{...i,title:a,text:o,truth:s}}(t,e);aw(`here`),v5(`<div class="screen low"><h1>${n.title}</h1><p>${n.text}</p>${n.ways.map((e,t)=>`<button class="opt" data-i="${t}"><div><strong>${e.label}</strong><span>${e.price}</span></div></button>`).join(``)}</div>`),$(`[data-i]`,r=>{let i=n.ways[Number(r.dataset.i)].go(t,Q.career,e.seed);vC(),aw(`here`),v5(`<div class="screen low"><p class="tale">${i.text}</p><p class="fact">${n.truth}</p><button class="btn" id="on">${i.pick?`Take your pick`:`Head upriver`}</button></div>`),b5(),$(`#on`,()=>i.pick===`card`?xC(e.seed):i.pick===`flies`?SC(vt(t,e.seed)):pC())})}(e)}var vC=()=>{Q.run.here=null},yC=(e,t=``,n=``)=>{let r=W(Q.run,e);return`<button class="opt" data-f="${e}" ${n}>${_x(e,78)}<div><strong>${d[e].name}</strong><span>${d[e].copies}</span>${r?`<span class="true">You have ${r}</span>`:``}</div>${t}</button>`};function bC(e){let t=Q.run,n=F(N(e.seed),y);aw(`here`),t.kept.length?(v5(`<div class="screen low"><p>The old angler looks at the fly box in your hand for a long time.</p><h1 class="ask">“That one isn't yours.”</h1><button class="opt" id="give"><div><strong>Hand it over</strong><span>${T5(t.kept.length*2,`fly`)}, less any you have lost</span></div></button><button class="opt" id="on"><div><strong>Say nothing, and walk on</strong><span>Nobody up here will talk to you today</span></div></button></div>`),$(`#give`,()=>{(function(e){for(let t of e.kept)for(let n=0;n<2;n++){let n=d[t].sizes.find(n=>e.box[be(t,n)]>0);n&&e.box[be(t,n)]--}if(e.kept=[],!e.box[be(e.tied,e.size)]){let t=xe(e);t.length?Ee(e,it(e,t)):Te(e,e.tied,1)}})(t),bC(e)}),$(`#on`,()=>{vC(),pC()})):(v5(`<div class="screen low"><p>The old angler doesn't look up.</p><h1 class="ask">${n.q}</h1>${n.a.map((e,t)=>`<button class="opt" data-i="${t}"><strong>${e}</strong></button>`).join(``)}<div id="after"></div></div>`),$(`[data-i]`,t=>{let r=Number(t.dataset.i)===n.right;vC(),b5(),g5.querySelectorAll(`[data-i]`).forEach((e,i)=>{e.disabled=!0,e.classList.toggle(`right`,i===n.right),e.classList.toggle(`wrong`,e===t&&!r)}),_5(`#after`).innerHTML=`<p class="because">${r?`A nod. `:`A slow shake of the head. `}${n.because}</p><button class="btn" id="on">${r?`Take your pick`:`Head upriver`}</button>`,$(`#on`,()=>r?xC(e.seed):pC())}))}function xC(e){let t=Q.run,n=_t(t,N(e+3),3,b7(t,Q.career));if(!n.length||r9(t))return SC(vt(t,e));aw(`here`),v5(`<div class="screen low"><h1>Take one</h1>${n.map(e=>mC(e)).join(``)}</div>`),$(`[data-c]`,e=>{s9(t,Q.career,e.dataset.c),c4(1),pC()})}function SC(e){let t=Q.run;aw(`here`),v5(`<div class="screen low"><h1>Take three of a kind</h1>${e.map(e=>yC(e)).join(``)}</div>`),$(`[data-f]`,e=>{d9(t,e.dataset.f),pC()})}function CC(){let e=Q.run,t=e.stop,n=Q.career;if(!t)return pC();Q.scene=null,aw(`here`,.8),b5();let r=g5.querySelector(`.truck`)?.scrollTop??0,i=t.news.find(e=>e.startsWith(`word:`))?.slice(5),a=t.news.filter(e=>!e.startsWith(`word:`));if(i&&!e.told?.includes(i)){e.told=[...e.told??[],i],b5(),v5(`<div class="screen low"><small class="over">Word of ${wt(e.old.name)}</small><h1 class="ask">${Tt(e,i)}</h1><p class="promise">${H.map(t=>`<span class="${e.words.includes(t)?`on`:`off`}">${oC[t]}</span>`).join(``)}</p><button class="btn" id="on">To the truck</button></div>`),$(`#on`,CC);return}if(t.free){let r=t.free.kind===`card`&&r9(e);v5(`<div class="screen low"><small class="over">You landed a fish, so this is on the house</small><h1>Take one</h1>${r?`<p>Your vest is full. Give something up for one of these, or keep what you have.</p>`:``}${t.free.kind===`card`?t.free.cards.map(e=>mC(e)).join(``):t.free.flies.map(e=>yC(e)).join(``)}<button class="btn quiet" id="skip">${r?`Keep what I have`:`No thanks`}</button></div>`),$(`[data-c]`,t=>{let r=t.dataset.c;if(r9(e))return TC(r,()=>{c9(e,n,r,!0),c4(1),CC()});c9(e,n,r,!0),c4(1),CC()}),$(`[data-f]`,t=>{f9(e,t.dataset.f,!0),c4(1),CC()}),$(`#skip`,()=>{t.free=null,CC()});return}let o=t=>`<b class="price ${e.cash>=t?``:`dear`}">${t?w5(t):`Free`}</b>`,s=t.rod&&S[t.rod],c=ut(e),l=i9(e),u=(e.nodes[e.at]?.row??0)>0&&!Q.taught.has(`dearer`);u&&Q.taught.add(`dearer`),v5(`<div class="screen truck"><header><h2>The truck</h2><span class="cash">${w5(e.cash)}</span></header>${a.map(e=>`<p class="news">${Sx(`check`,17)}${e}</p>`).join(``)}${u?`<p class="soft">Prices climb with the river. It all has to be driven up here.</p>`:``}
    <div class="stall">${t.cards.map(t=>mC(t,o(e9(e,t)))).join(``)}
    ${s?`<button class="opt rodrow" id="rod">${px(...s.look,gC(s.id),92)}<div><strong>${s.name}</strong><span>${s.good}</span></div>${o(o9(e,s.id))}</button>`:``}
    <div class="pair">${t.flies.map(t=>`<button class="opt tile" data-f="${t}">${_x(t,60)}<div><strong>${d[t].name}</strong><span>3 flies</span></div>${o(t9(e))}</button>`).join(``)}${t.coffee?`<button class="opt tile" id="coffee"><span class="face">${Sx(`coffee`,24)}</span><div><strong>Coffee</strong><span>3 more casts next</span></div>${o(n9(e))}</button>`:``}</div></div>
    <button class="btn quiet small" id="again" ${e.cash>=w7(t)?``:`disabled`}>${Sx(`dice`,18)}What else have you got? ${w5(w7(t))}</button>
    <div class="vest"><p class="count"><strong>Your vest</strong><span>${e.kit.length} of ${e.pockets}</span>${l?`<button class="sew ${e.cash>=l?``:`dear`}" id="sew">${Sx(`plus`,15)}Pocket <b>${w5(l)}</b></button>`:``}</p><div class="pockets">${Array.from({length:e.pockets},(t,n)=>{let r=e.kit[n];return r?`<button class="slot ${E[r].rare} ${e.fancy.includes(r)?`fancy`:``}" data-v="${r}" aria-label="${E[r].name}">${Sx(E[r].art,26)}</button>`:`<span class="slot"></span>`}).join(``)}<button class="slot more" id="bag" aria-label="Everything you carry">${Sx(`pack`,24)}</button></div></div>
    <button class="btn" id="on">${c[0]?.kind===`boss`?`On to ${wt(e.old.name)}`:`Back to the river`}</button></div>`),g5.querySelector(`.truck`).scrollTop=r;let f=e=>{e.classList.remove(`nope`),e.offsetWidth,e.classList.add(`nope`)},p=()=>{c4(0),CC()};$(`.stall [data-c]`,t=>{let r=t.dataset.c;if(e.cash<e9(e,r))return f(t);if(r9(e))return TC(r,()=>{c9(e,n,r),p()});c9(e,n,r)&&p()}),$(`.stall [data-f]`,t=>f9(e,t.dataset.f)?p():f(t)),$(`#coffee`,t=>function(e){let t=e.stop,n=n9(e);return!t?.coffee||e.cash<n?!1:(e.cash-=n,t.coffee=!1,e.omen.casts=(e.omen.casts??0)+3,!0)}(e)?p():f(t)),$(`#again`,()=>{(function(e,t){let n=e.stop;return!n||e.cash<w7(n)?!1:(e.cash-=w7(n),n.rolls++,T7(e,t,n),!0)})(e,n)&&p()}),$(`#bag`,()=>hC(!1)),$(`#sew`,t=>{if(!function(e){let t=i9(e);return!t||e.cash<t?!1:(e.cash-=t,e.pockets++,!0)}(e))return f(t);c4(1),CC()}),$(`#on`,()=>{e.stop=null,pC()}),$(`#rod`,()=>{let n=S[t.rod],r=S[e.rod],i=o9(e,n.id),a=y5(`${px(...n.look,gC(n.id),260)}<h2>${n.name}</h2><p class="soft">${n.make}</p><ul class="trade"><li class="up">${n.good}</li><li class="down">${n.bad}</li></ul><p>${n.truth}</p><button class="btn" id="yes" ${e.cash>=i?``:`disabled`}>${i?`Trade ${wC(r.name)} and ${w5(i)}`:`Swap for ${wC(r.name)}`}</button><button class="btn quiet" id="ok">Keep what I have</button>`);$(`#ok`,()=>a.remove()),$(`#yes`,()=>{a.remove(),function(e,t){let n=e.stop,r=o9(e,t);return!n||n.rod!==t||e.cash<r?!1:(e.cash-=r,e.rod=t,n.rod=null,!0)}(e,n.id)&&p()})}),$(`[data-v]`,t=>{let n=t.dataset.v,r=E[n],i=a9(e,n),a=y5(`<div class="big face ${r.rare}">${Sx(r.art,46)}</div><h2>${r.name}</h2><p>${r.text.replace(/\.$/,``)}.</p>${e.fancy.includes(n)?`<p><strong class="term">${ee(n)}</strong></p>`:``}${r.truth?`<p class="fact">${r.truth}</p>`:``}${i?`<button class="btn" id="up" ${e.cash>=i?``:`disabled`}>Have it done up, ${w5(i)}<small>${r.pay?`It pays double after that`:`It multiplies once more after that`}</small></button>`:``}<button class="btn quiet" id="sell">Sell it for ${w5(l9(e,n))}</button><button class="btn ${i?`quiet`:``}" id="ok">Keep it as it is</button>`);$(`#ok`,()=>a.remove()),$(`#up`,()=>{(function(e,t){let n=a9(e,t);return!n||!e.kit.includes(t)||e.cash<n?!1:(e.cash-=n,e.fancy.push(t),!0)})(e,n)&&(a.remove(),c4(1),CC())}),$(`#sell`,()=>{a.remove(),u9(e,n),p()})})}var wC=e=>e.replace(/^[A-Z]/,e=>e.toLowerCase());function TC(e,t){let n=Q.run,r=y5(`<h2>No room for ${wC(E[e].name)}</h2><p class="soft">Which one goes back on the truck?</p>${n.kit.map(e=>mC(e,`<b class="price">+${w5(l9(n,e))}</b>`,`data-out`)).join(``)}<button class="btn quiet" id="ok">Never mind</button>`);$(`#ok`,()=>r.remove()),$(`[data-out]`,e=>{u9(n,e.dataset.c),r.remove(),t()})}var EC={fly:`flies`,species:`big`,record:`big`,old:`big`,patch:`patch`},ew=e=>e.length?`<ul class="gains">${e.map(e=>`<li>${e.kind===`fly`?_x(e.id,46):Sx(EC[e.kind],20)}<span>${e.kind===`patch`?`A patch: ${e.text}`:e.text}</span></li>`).join(``)}</ul>`:``;function tw(){let e=Q.run,t=Q.career,n=Se(e),r=p9(e,t),i=e.over===`won`,a=r.best,o=a&&S5(a.old??a.species);aw(Q.last?`here`:`home`),Q.run=null,b5();let s=function(e,t){let n=e5(e),r=e5(t),i=[];if(n===r)return i;let a=e=>e>n&&e<=r;for(let e of ne)a(V[e].rank)&&i.push({icon:`water`,text:`${V[e].name} is open`});for(let e of C)a(S[e].rank)&&i.push({icon:`rod`,text:`${S[e].name}, on the rack at the cabin`});let o=D.filter(e=>a(E[e].rank));return o.length&&i.push({icon:`skill`,text:`${o.length===1?E[o[0]].name:`${T5(o.length,`new card`)}`} at the truck`}),a3.filter(e=>a(r3[e].rank)).length+o3.filter(e=>a(i3[e].rank)).length&&i.push({icon:`shirt`,text:`New things in the closet`}),Math.floor(r/3)>Math.floor(n/3)&&r<=9&&i.push({icon:`flies`,text:`Room for one more pattern`}),i}(r.was,r.now);i5(t,e.water)&&!t.years?.includes(e.water)&&(t.years=[...t.years??[],e.water],s.push({icon:`today`,text:`${n.name} is open in other seasons now`}),b5());let c=r.gains.filter(e=>e.kind===`patch`||e.kind===`fly`||e.kind===`species`);v5(`<div class="screen low ending">${o?`<img class="proof" src="${o}" alt="${i?e.old.name:`Your best fish of the day`}">`:vx(46)}<h1>${i?`You met ${wt(e.old.name)}`:e.caught.length?`${e.old.name} is still up there`:`A quiet day`}</h1>
    <p>${a?`${T5(e.caught.length,`fish`)} from ${ge(e.water,e.time)}, the best ${a.inches} inches.`:`No fish today. You still know more than you did this morning.`}${r.record?` Your best trip here yet.`:``}</p>${e.daily?`<button class="btn quiet small" id="share">${Sx(`share`,18)}<span>Share today's river</span></button>`:``}
    <div class="till"><span>The survey paid you</span><b id="made">${w5(0)}</b></div>${Sw(r.was)}
    ${s.length?`<h3>New this season</h3><ul class="gains">${s.map(e=>`<li>${Sx(e.icon,20)}<span>${e.text}</span></li>`).join(``)}</ul>`:``}${c.length?ew(c.slice(0,5)):``}
    <div class="row"><button class="btn quiet" id="cabin">Cabin</button><button class="btn quiet" id="home">Go home</button></div><button class="btn" id="again">Go again</button></div>`),function(e,t){let n=g5.querySelector(`#made`),r=g5.querySelector(`.rankbar`);if(!n||!r)return;let i=performance.now()+350,a=Math.min(2600,700+(t-e)*9),o=0,s=r=>{if(!n.isConnected)return;let c=Math.min(1,Math.max(0,(r-i)/a)),l=1-(1-c)**2,u=Math.round(e+(t-e)*l);n.textContent=w5(u-e);let d=document.createElement(`div`);d.innerHTML=Sw(u);let f=Number(d.firstElementChild.dataset.n);o&&f>o&&c4(2),o=f,g5.querySelector(`.rankbar`).replaceWith(d.firstElementChild),c<1&&requestAnimationFrame(s)};requestAnimationFrame(s)}(r.was,r.now),$(`#share`,t=>nw(t,`Headwaters, today's river: ${ge(e.water,e.time)}. ${T5(e.caught.length,`fish`)}${a?`, best ${a.inches} inches`:``}, and the survey paid ${w5(e.earned)}. Same river for everybody until midnight.`)),$(`#again`,()=>cw()),$(`#cabin`,()=>{ww(`wall`)}),$(`#home`,ow)}async function nw(e,t){let n=location.origin+location.pathname,r=t=>{let n=e.querySelector(`span`);n&&(n.textContent=t)};try{navigator.share?await navigator.share({text:t,url:n}):(await navigator.clipboard.writeText(`${t} ${n}`),r(`Copied. Paste it anywhere`))}catch(e){e.name!==`AbortError`&&r(`This phone would not share it`)}}var rw={x:25,bottom:87,near:31,tilt:66},iw={};function aw(e,t=1,n=`summer`){Q.scene=null,T2(0),e4(!1),Q.run||E2(`canyon`),Q.awake=!0;let r=Q.run,i=r?(r.minutes-420)/(_e-420):.2,a=()=>iw.home??=pv({kind:`bend`,seed:12});if(e===`mirror`)return Q.show.backdrop(a(),`bright`,.3,Q.view.framing({x:32,y:56},Q.view.h*.6,Q.view.w/12.5,44),{x:32,y:58},{x:28,y:70},t);if(e===`here`&&Q.last)return Q.show.backdrop(Q.last,r?.sky??`bright`,i,{x:24,bottom:66,near:27,tilt:60},null,{x:19,y:41},t);if(e===`home`||e===`here`){let n=document.querySelector(`.title .gap + *`)?.getBoundingClientRect().top,r=e===`home`&&Q.career.years?.length?lw():`summer`,i=r===`summer`?a():iw[`home:${r}`]??={...a(),place:pe(`freestone`,r).place};return Q.show.backdrop(i,`bright`,.16,n?Q.view.framing({x:25,y:58},n-30,Q.view.w/37,64):rw,{x:32,y:58},{x:19,y:41},r===`winter`?t*.8:t)}let o=pe(e,n),s=iw[`${e}:${n}`]??=pv({kind:V[e].kinds[0],seed:40+ne.indexOf(e)*7,water:o});Q.show.backdrop(s,e===`hollow`&&n===`summer`?`overcast`:`bright`,V[e].show,{x:24,bottom:74,near:40,tilt:62},null,{x:19,y:41},t)}function ow(){if(Q.run?.over)return tw();Q.run?.free&&(Q.run=Q.aside,Q.aside=null),Q.show.wear(Q.career.wear);let e=Q.career,t=Q.run;v5(`<div class="screen title"><header>${vx(56)}<h1>${u.name}</h1><p>${e.trips?`${t5(n5(e))}<br>${T5(e.trout,`fish`)}${Object.keys(e.olds).length?`, ${T5(Object.keys(e.olds).length,`old fish`)} met`:``}`:u.line}</p></header><div class="gap"></div>
    ${Q.learned?t?`<button class="btn" id="go">Back to ${Se(t).name}</button><button class="btn quiet" id="new">Start another trip</button>`:`<button class="btn" id="new">Go fishing</button>`:`<button class="btn" id="learn">Catch your first fish</button><button class="btn quiet" id="new">I have fished before</button>`}
    ${e.trips?`<button class="opt today" id="daily"><span class="face">${Sx(`today`,26)}</span><div><strong>Today: ${ge(_7(uw()),v7(uw()))}</strong><span>${t?.daily===uw()?`You are halfway up it`:e.days?.[uw()]===void 0?`One river, the same for everybody`:`The survey paid you ${w5(e.days[uw()])}`}</span></div></button>`:``}
    ${Q.learned?`<div class="row"><button class="btn quiet" id="cabin">Cabin</button><button class="btn quiet" id="learn">Lesson</button><button class="btn quiet" id="tune">Tune</button></div>`:``}${f4?`<button class="aside" id="return">Guest game. End it</button>`:``}</div>`),aw(`home`),$(`#learn`,nC),$(`#go`,pC),$(`#new`,()=>{Q.learned||(Q.learned=!0,g4.set(`learned`,`1`)),cw()}),$(`#cabin`,()=>ww(`wall`)),$(`#tune`,xw),$(`#daily`,sw),$(`#return`,t=>{t.dataset.sure||!e.trout?(h4(d4),l4.removeItem(u4),location.reload()):(t.dataset.sure=`1`,t.textContent=`This guest's game will be forgotten. Tap again`)})}function sw(){let e=()=>{fw(),Q.run=function(e,t){let n=_7(t),r=m7(n,v7(t)),i=ct({seed:t*7+3,water:n,time:v7(t),pack:{flies:[...new Set([`adams`,`caddis`,`pheasant`,r])],rod:`five`}});return i.daily=t,i.counts=e.days?.[t]===void 0,C7(i,e),i.ask=o7(i),e.trips++,i}(Q.career,uw()),Q.aside=null,Q.chosen=null,Q.fresh=[],Q.last=null,Q.stretch=0,b5(),pC()},t=Q.run,n=pe(_7(uw()),v7(uw()));if(t?.daily===uw())return pC();let r=Q.career.days?.[uw()]!==void 0,i=y5(`<h2>${ge(n.id,v7(uw()))}</h2><p class="soft">${n.where}. ${n.text}</p><p>One river a day is the same for everybody: the same water, the same flies in the box, the same cards on the truck. ${r?`You have been down it once already, so this time is for fun.`:`Fish it, and compare notes with somebody.`}</p>${dw()}<button class="btn" id="yes">Fish it</button><button class="btn quiet" id="ok">Not now</button>`);$(`#ok`,()=>i.remove()),$(`#yes`,e)}function cw(){let e=ne.filter(e=>r5(Q.career,e));if(e.length===1&&!Q.career.trips)return mw(pw(e[0]),e[0]);bw()}var lw=()=>[`winter`,`spring`,`summer`,`fall`][Math.floor((new Date().getMonth()+1)%12/3)],uw=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()},dw=()=>Q.run?.path.length?`<p>You are halfway up ${ge(Q.run.water,Q.run.time)}. That trip ends here, and you keep what it paid.</p>`:``,fw=()=>{let e=Q.run;e&&!e.free&&!e.over&&e.path.length&&p9(e,Q.career)};function pw(e,t=`summer`){let n=`${e}:${t}`,[r,...i]=(g4.get(`today`)??``).split(`|`),a=r===String(uw())?i:[];return a.includes(n)?Math.floor(Math.random()*1e9):(g4.set(`today`,[uw(),...a,n].join(`|`)),uw()+ne.indexOf(e)*31+se.indexOf(t)*977)}function mw(e,t=`canyon`,n,r){fw();let{run:i,gift:a}=function(e,t,n,r,i){let a=ct({seed:t,water:n,time:i,pack:r,first:!e.trips||e.trips===1&&e.trout<3,met:Object.keys(e.olds)}),o=m7(n,i);(e.waters[n]??={trips:0,trout:0,best:0,top:0}).trips++,e.trips++,e.rod=r.rod;let s=e.flies.includes(o)?null:o;return s&&(e.flies.push(s),Te(a,s,4),a.first||Ee(a,it(a))),a.ask=a.first?null:o7(a),{run:a,gift:s}}(Q.career,e,t,n??h7(Q.career,t,r).pack,r);if(Q.run=i,Q.aside=null,Q.chosen=null,Q.fresh=[],Q.last=null,Q.stretch=0,b5(),pC(),a){let e=y5(`${_x(a,250)}<h2>${d[a].name}</h2><p>Everybody here carries one. ${d[a].story}</p><button class="btn" id="ok">Put some in the box</button>`);$(`#ok`,()=>e.remove())}}var hw=e=>{let t=e.map((e,t)=>t?e.toLowerCase():e);return t.length>1?`${t.slice(0,-1).join(`, `)} and ${t.at(-1)}`:t[0]},gw=`canyon`,_w={},vw={},yw=e=>i5(Q.career,e)?vw[e]??`summer`:`summer`;function bw(e){let t=Q.career,n=ne.filter(e=>r5(t,e));gw=e??n.find(e=>!t.waters[e])??gw;let r=yw(gw),i=pe(gw,r),a=i5(t,gw),o=a?he(gw):i.olds,s=3-(t.waters[gw]?.trips??0),c=r5(t,gw),l=t.waters[gw],u=i.species.filter(e=>e[1]>=.08).map(e=>B[e[0]].short);aw(gw,c?i.place.snow?.6:i.place.turned?.76:1:.5,r);let f=`${gw}:${r}`,p=h7(t,gw,r),m=_w[f]&&_w[f].flies.length<=p.room?{..._w[f],rod:g7(t).includes(t.rod)?t.rod:`five`}:p.pack;v5(`<div class="screen waters"><header><button class="ico" id="home" aria-label="Back">${Sx(`back`)}</button><h2>Choose your water</h2></header><div class="gap"></div>
    <div class="place"><small>${i.where}</small><h1>${i.name}</h1><p>${i.text}</p><p class="ask">${i.asks}</p>
    <ul class="facts"><li>${Sx(`big`,18)}<span>${hw(u)}, ${i.inches[0]} to ${Math.round(i.inches[1])} inches</span></li><li class="olds">${o.map(e=>t.olds[e.id]?`<b>${Sx(`check`,15)}${e.name}</b>`:`<i aria-label="An old fish you have not met"></i>`).join(``)}<span>${o.filter(e=>t.olds[e.id]).length} of ${o.length} old fish met</span></li>${l?.top?`<li>${Sx(`cash`,18)}Your best trip here: ${w5(l.top)}</li>`:``}${c&&!a&&l&&de(gw).length>1?`<li>${Sx(`fall`,18)}<span>Meet one, or fish here ${s>1?`${s} more times`:`once more`}, and it opens in other seasons</span></li>`:``}</ul></div>
    ${a?`<nav class="times" aria-label="Time of year">${de(gw).map(e=>`<button data-time="${e}" aria-pressed="${e===r}">${Sx(e,19)}<span>${ce[e].name}</span>${a5(t,gw,e)?``:`<i aria-label="New to you"></i>`}</button>`).join(``)}</nav>`:``}
    ${c?`<button class="opt take" id="pack">${px(...S[m.rod].look,gC(m.rod),84)}<div><strong>${S[m.rod].name}</strong><span>${m.flies.map(e=>d[e].name).join(`, `)}</span></div>${Sx(`pack`,20)}</button>`:``}
    <div class="row"><button class="btn" id="fish" ${c?``:`disabled`}>${c?`Start a trip`:`${Sx(`lock`,18)} Opens at rank ${i.rank}`}</button>${c&&t.trips?`<button class="btn quiet" id="just">Just fish</button>`:``}</div>
    <nav class="tabs ways">${ne.map(e=>`<button data-w="${e}" aria-pressed="${e===gw}" class="${r5(t,e)?``:`shut`}">${r5(t,e)?``:Sx(`lock`,13)}<span>${V[e].name}</span></button>`).join(``)}</nav></div>`),_5(`.ways [aria-pressed=true]`).scrollIntoView({inline:`center`,block:`nearest`}),$(`#home`,ow),$(`[data-w]`,e=>bw(e.dataset.w)),$(`#fish`,()=>{let e=()=>mw(pw(gw,r),gw,m,r);if(!Q.run?.path.length)return e();let t=y5(`<h2>Start a new trip?</h2>${dw()}<button class="btn" id="yes">Start a new trip</button><button class="btn quiet" id="ok">Not now</button>`);$(`#yes`,e),$(`#ok`,()=>t.remove())}),$(`#just`,()=>function(e,t){Q.run?.free||(Q.aside=Q.run),Q.run=x7(Q.career,Math.floor(Math.random()*1e9),e,t),Q.stretch=0,Q.last=null,oS(Q.run.nodes.free)}(gw,r)),$(`#pack`,()=>function(e,t,n){let r=h7(Q.career,e,n),i=new Set(t.flies),a=g7(Q.career),o=t.rod;aw(e,.6,n);let s=()=>{v5(`<div class="screen pack"><header><button class="ico" id="back" aria-label="Back">${Sx(`back`)}</button><h2>Pack for ${ge(e,n)}</h2></header>
      <p class="count"><strong>Rod</strong><span>${a.length} on the rack</span></p><div class="list">${a.map(e=>`<button class="opt rodrow" data-r="${e}" aria-pressed="${o===e}">${px(...S[e].look,gC(e),92)}<div><strong>${S[e].name}</strong><span>${S[e].good}. ${S[e].bad}.</span></div></button>`).join(``)}</div>
      <p class="count"><strong>Flies</strong><span>${i.size} of ${r.room}</span></p><div class="grid">${r.flies.map(e=>`<button data-f="${e}" aria-pressed="${i.has(e)}">${_x(e,92)}<span>${d[e].name}</span></button>`).join(``)}</div><div class="gap"></div>
      <button class="btn" id="go" ${i.size?``:`disabled`}>Done</button></div>`);let t=()=>{let e=_5(`.screen`).scrollTop;s(),_5(`.screen`).scrollTop=e};$(`#back`,()=>bw(e)),$(`[data-r]`,e=>{o=e.dataset.r,t()}),$(`[data-f]`,e=>{let n=e.dataset.f;i.has(n)?i.delete(n):(i.size>=r.room&&i.delete([...i][0]),i.add(n)),t()}),$(`#go`,()=>{_w[`${e}:${n}`]={flies:[...i],rod:o},Q.career.rod=o,b5(),bw(e)})};s()}(gw,m,r)),$(`[data-time]`,e=>{vw[gw]=e.dataset.time,bw(gw)})}function xw(){let e=[[`pace`,`Current speed`,.6,1.8],[`forgive`,`Forgiveness for drag`,.6,2],[`strike`,`Time to set the hook`,.5,2]],t=v4;v5(`<div class="screen tune solid"><h1>Tune</h1><p class="soft">Adjust the feel, then tell me which numbers you liked.</p>${e.map(([e,n,r,i])=>`<label><span>${n}: <b>${t[e].toFixed(2)}</b></span><input type="range" min="${r}" max="${i}" step="0.05" value="${t[e]}" data-k="${e}"></label>`).join(``)}<button class="btn quiet" id="reset">Reset these numbers</button>${f4?``:`<button class="btn quiet" id="lend">Let someone new play<small>Your own game is kept</small></button>`}<button class="btn quiet" id="fresh">${f4?`Start again for someone else`:`Erase my game and start again`}</button><button class="btn" id="b">Back</button></div>`),document.querySelectorAll(`.tune input`).forEach(e=>e.addEventListener(`input`,()=>{t[e.dataset.k]=Number(e.value),e.parentElement.querySelector(`b`).textContent=Number(e.value).toFixed(2),g4.set(`tune`,JSON.stringify(v4))})),$(`#reset`,()=>{g4.drop(`tune`),Object.assign(v4,{pace:1.15,forgive:1,strike:1}),xw()}),$(`#b`,ow),$(`#lend`,_4),$(`#fresh`,e=>{e.dataset.sure?(h4(p4),location.reload()):(e.dataset.sure=`1`,e.textContent=f4?`Forget this guest's game? Tap again`:`Erase every fish, patch and outfit? Tap again`)})}var Sw=e=>{let t=e5(e),n=Ex(t),r=Ex(t+1);return`<div class="rankbar" data-n="${t}"><p><strong>${t5(t)}</strong><span>Rank ${t}</span></p><div><i style="width:${Math.round((e-n)/(r-n)*100)}%"></i></div><small>${w5(r-e)} to rank ${t+1}</small></div>`},Cw=[[`wall`,`Wall`,`frame`],[`closet`,`Closet`,`shirt`],[`rods`,`Rods`,`rod`],[`book`,`Book`,`book`]];function ww(e=`wall`,t=ow){let n=Q.career;Q.show.wear(n.wear),e===`closet`?aw(`mirror`):aw(`home`,.3);let r={wall:Tw,closet:rT,rods:iT,book:aT}[e]();v5(`<div class="screen cabin ${e}"><header><button class="ico" id="back" aria-label="Back">${Sx(`back`)}</button><h2>Cabin</h2><span class="cash" aria-label="In the tin">${w5(n.tin)}</span></header><nav class="tabs">${Cw.map(([t,n,r])=>`<button data-t="${t}" aria-pressed="${t===e}">${Sx(r,19)}<span>${n}</span></button>`).join(``)}</nav>${e===`closet`?`<div class="gap"></div>`:``}<div class="page">${r}</div></div>`),$(`#back`,t),$(`[data-t]`,e=>ww(e.dataset.t,t)),e===`closet`&&function(e){let t=Q.career,n=()=>{let t=g5.querySelector(`.pegs`)?.scrollLeft??0;b5(),ww(`closet`,e);let n=g5.querySelector(`.pegs`);n&&(n.scrollLeft=t)},r=e=>{e.classList.remove(`nope`),e.offsetWidth,e.classList.add(`nope`)},i=(e,i,o,s)=>{if(o>n5(t)||t.tin<i)return r(e);i&&!e.dataset.sure?(g5.querySelectorAll(`.peg[data-sure]`).forEach(e=>{delete e.dataset.sure}),e.dataset.sure=`1`,e.querySelector(`span:last-child`).textContent=`Buy, ${w5(i)}?`,a(e)):(t.tin-=i,c4(1),s(),n())},a=e=>{let n=e.dataset.o,r=e.dataset.y;Q.show.wear(n?{...t.wear,hat:n,shirt:n,vest:n,waders:n}:{...t.wear,style:r})};$(`[data-p]`,t=>{eT=t.dataset.p,ww(`closet`,e)}),$(`[data-k]`,e=>{t.wear.skin=Number(e.dataset.k),n()}),$(`[data-o]`,e=>{let r=e.dataset.o,a=()=>{for(let e of eT===`all`?t3:[eT])t.wear[e]=r};if(t.own.outfits.includes(r))return a(),n();i(e,r3[r].price,r3[r].rank,()=>{t.own.outfits.push(r),a()})}),$(`[data-y]`,e=>{let r=e.dataset.y;if(t.own.styles.includes(r))return t.wear.style=r,n();i(e,i3[r].price,i3[r].rank,()=>{t.own.styles.push(r),t.wear.style=r})})}(t),e===`rods`&&$(`[data-r]`,e=>{n.rod=e.dataset.r,b5(),c4(0),ww(`rods`,t)}),$(`[data-f]`,e=>{let t=d[e.dataset.f],n=y5(`${_x(t.id,250)}<h2>${t.name}</h2><p>${t.story}</p><p class="soft">It copies: ${t.copies[0].toLowerCase()}${t.copies.slice(1)}.</p><button class="btn" id="ok">Back</button>`);$(`#ok`,()=>n.remove())}),$(`[data-pic]`,e=>{let t=e.dataset.pic,r=B[t],i=n.life[t],a=ne.flatMap(he).find(e=>e.id===t),o=y5(`<img class="proof" src="${S5(t)}" alt=""><h2>${a?.name??r.name}</h2><p>${a?`${n.olds[t]} inches. ${a.text}`:`${i.inches} inches, from ${V[i.water].name}. ${T5(i.n,`fish`)} landed.`}</p>${a?``:`<p class="fact">${r.note}</p><p><strong class="term">Look for it here</strong>${r.home}</p>`}<button class="btn" id="ok">Back to the wall</button>`);$(`#ok`,()=>o.remove())})}function Tw(){let e=Q.career,t=e=>`--r:${[-1.1,.7,-.5,1.2,-.8,.4][e%6]}deg`,n=(e,n,r,i,a,o=!1)=>{let s=n?S5(e):null;return`<figure class="hang ${n?``:`no`} ${o?`wide`:``}" style="${t(a)}"><button class="frame" ${s?`data-pic="${e}"`:`disabled`}>${s?`<img src="${s}" alt="${r}">`:`<span>${Sx(`big`,o?46:34)}</span>`}</button><figcaption><strong>${r}</strong><span>${i}</span></figcaption></figure>`},r=Object.keys(B).map(t=>({k:t,b:e.life[t]})),i=r.filter(e=>e.b&&S5(e.k)).sort((e,t)=>t.b.inches-e.b.inches)[0];return`${Sw(e.points)}<div class="logs">${i?n(i.k,!0,B[i.k].name,`${i.b.inches} inches. Your best`,0,!0):``}<div class="hangs">${r.filter(e=>e!==i).map((e,t)=>n(e.k,!!e.b,B[e.k].name,e.b?`${e.b.inches} in. ${e.b.n} landed`:(e=>ne.filter(t=>V[t].species.some(t=>t[0]===e)).map(e=>V[e].name).slice(0,2).join(` or `))(e.k),t+1)).join(``)}</div></div>
    <h3>Old fish</h3><div class="logs"><div class="hangs three">${ne.filter(t=>e.waters[t]||V[t].rank<=n5(e)).flatMap(t=>he(t).filter(n=>!n.time||e.olds[n.id]||i5(e,t)).map((r,i)=>n(r.id,!!e.olds[r.id],r.name,e.olds[r.id]?`${e.olds[r.id]} in.`:`${V[t].name}${r.time?`, ${ce[r.time].name.toLowerCase()}`:``}`,i))).join(``)}</div></div>
    <h3>Patches</h3><div class="sash">${c5.map((t,n)=>{let r=e.patches.includes(t);return`<div class="patch ${r?``:`no`}" style="--h:${n*47%360}"><b>${Sx(r?Ew[t]??`patch`:`lock`,24)}</b><strong>${s5[t].name}</strong><span>${s5[t].text}</span></div>`}).join(``)}</div>`}var Ew={dry:`pin`,mend:`bell`,nymph:`shot`,three:`tally`,rock:`stone`,streak:`bolt`,far:`far`,close:`feet`,evening:`last`,bigone:`big`,board:`cup`,rush:`bolt`,sweep:`net`,swing:`swap`,sizes:`hook`,alone:`eye`,ten:`notes`,kept:`flies`,rods:`rod`,hundred:`skill`,spring:`spring`,fall:`fall`,winter:`winter`,year:`today`},eT=`all`,tT={all:`Outfits`,style:`Hat shape`,hat:`Hat`,shirt:`Shirt`,vest:`Vest`,waders:`Waders`},nT=(e,t)=>{let n=r3[e];return`<span class="swatch">${(t===`all`?[n.hat,n.shirt,n.vest,n.waders]:t===`hat`?[n.hat,n.band]:t===`shirt`?[n.shirt,n.check]:[n[t]]).map(e=>`<i style="background:${e}"></i>`).join(``)}</span>`};function rT(){let e=Q.career,t=n5(e),n=e.wear,r=e.own.outfits,i=eT===`style`?``:(eT===`all`?a3:r).map(e=>{let i=r3[e],a=r.includes(e),o=i.rank>t,s=eT===`all`?t3.every(t=>n[t]===e):n[eT]===e;return`<button class="peg ${o&&!a?`shut`:``}" data-o="${e}" aria-pressed="${s}">${nT(e,eT)}<strong>${i.name}</strong><span>${a?s?`Wearing`:`Yours`:o?`Rank ${i.rank}`:w5(i.price)}</span></button>`}).join(``),a=eT===`style`?o3.map(r=>{let i=i3[r],a=e.own.styles.includes(r),o=i.rank>t;return`<button class="peg ${o&&!a?`shut`:``}" data-y="${r}" aria-pressed="${n.style===r}"><strong>${i.name}</strong><span>${a?n.style===r?`Wearing`:`Yours`:o?`Rank ${i.rank}`:w5(i.price)}</span></button>`}).join(``):``;return`<div class="skins" role="group" aria-label="Skin">${s3.map((e,t)=>`<button data-k="${t}" aria-pressed="${n.skin===t}" aria-label="Skin ${t+1}"><i style="background:${e}"></i></button>`).join(``)}</div><nav class="chips">${[`all`,`style`,...t3].map(e=>`<button data-p="${e}" aria-pressed="${e===eT}">${tT[e]}</button>`).join(``)}</nav><div class="pegs">${i}${a}</div>`}function iT(){let e=Q.career,t=g7(e);return`<p class="soft">The one you pick goes in the truck with you. Every rod is good at something and bad at something else.</p><div class="rack">${C.map(n=>{let r=S[n],i=t.includes(n);return`<button class="opt rodcard ${i?``:`shut`}" data-r="${n}" ${i?``:`disabled`} aria-pressed="${e.rod===n}">${px(...i?r.look:[`#5f7672`,`#5f7672`],gC(n),210)}<div><strong>${r.name}</strong><span>${i?r.make:`Rank ${r.rank}`}</span>${i?`<span class="up">${r.good}</span><span class="down">${r.bad}</span>`:``}${e.rods[n]?`<span class="soft">${T5(e.rods[n],`fish`)} so far</span>`:``}</div></button>`}).join(``)}</div>`}function aT(){let e=Q.career,t=D.filter(t=>e.cards.includes(t)),n=D.length-t.length,r=Object.keys(v).length-Q.notes.size;return`<h3>Flies you can tie</h3><div class="grid">${f.map(t=>e.flies.includes(t)?`<button data-f="${t}">${_x(t,92)}<span>${d[t].name}</span></button>`:`<button class="no" disabled><div class="none"></div><span>Not yet</span></button>`).join(``)}</div><p class="soft">Land a fish on a new one and it is yours.</p>
    <h3>Cards you have carried</h3><div class="list">${t.map(e=>`<div class="opt card ${E[e].rare}"><span class="face">${Sx(E[e].art,24)}</span><div><strong>${E[e].name}</strong><span>${E[e].text}</span>${E[e].truth?`<span class="true">${E[e].truth}</span>`:``}</div></div>`).join(``)}</div>${n?`<p class="soft">${n} more to find.</p>`:``}
    <h3>Things you have seen</h3><div class="list">${Object.keys(v).filter(e=>Q.notes.has(e)).map(e=>`<div class="opt"><div><strong>${v[e].name}</strong><span>${v[e].text}</span></div></div>`).join(``)}</div>${r?`<p class="soft">${T5(r,`more thing`)} to notice.</p>`:``}
    <p class="tallyline">${T5(e.trips,`trip`)}, ${T5(e.trout,`fish`)}, ${Math.round(e.inches/12)} feet of them end to end.</p>`}var oT={"On the seam behind the rock":`Seam behind a rock`,"In front of the rock":`Cushion before a rock`,"Under the cut bank":`Cut bank`,"In a slot in the riffle":`Deep slot`,"On a current seam":`Current seam`,"In the main feeding lane":`Feeding lane`,"Beside the weed bed":`Edge of the weed`,"Beside the log":`Beside the log`,"In the soft edge":`Soft edge`,"In the slow, deep water":`Slow and deep`},sT=(e,t,n)=>{let r=(e,t)=>parseInt(e.slice(1+t*2,3+t*2),16);return`rgb(${[0,1,2].map(i=>Math.round(L(r(e,i),r(t,i),I(n)))).join()})`},cT=class{c;V;show;bugs=[];r=N(7);last=0;constructor(e,t,n){this.c=e,this.V=t,this.show=n}clear(e){this.c.setTransform(e,0,0,e,0,0),this.c.clearRect(0,0,this.V.w,this.V.h)}draw(e,t){let n=this.c,r=1-e.drain,i=Math.min(.05,e.t-this.last);this.last=e.t,this.clear(t),n.lineCap=n.lineJoin=`round`,n.textAlign=`center`,this.insects(e,i*e.flow,r),this.spray(),n.globalAlpha=this.show.arriving&&e.phase!==`landed`?.35:1,e.phase!==`landed`&&!this.show.posing&&(e.helped&&r>.5&&(this.marks(e),this.lanes(e)),e.drain>.05&&this.drained(e),e.phase===`aim`&&this.aiming(e),e.phase===`back`&&this.timing(e),e.phase===`drift`&&this.drifting(e),e.phase===`fight`&&this.running(e),e.phase===`snag`&&this.stuck(e),this.lost(e),!e.helped&&r>.5&&this.whispered(e),e.lesson&&!e.fish[0].caught&&this.targets(e)),n.globalAlpha=1,n.font=w(`text`,15,700);for(let t of e.floats)n.globalAlpha=Math.min(1,2.4-t.t)*r,this.outlined(t.text,this.x(t),this.y(t)-14-t.t*11,x(`foam`),4);n.globalAlpha=1,e.phase!==`idle`||!e.helped||e.lesson||!e.run.first||e.moved||e.casts||this.show.arriving||this.show.posing||this.tag(`Drag to wade`,this.V.x(e.me.x,e.me.y)+(e.me.x<24?82:-82),this.V.y(e.me.y,4))}x(e){return this.V.x(e.x,e.y)}y(e,t=0){return this.V.y(e.y,t,e.x)}outlined(e,t,n,r,i){let a=this.c;a.lineWidth=i,a.strokeStyle=x(`spruce`,.82),a.strokeText(e,t,n),a.fillStyle=r,a.fillText(e,t,n)}tag(e,t,n,r=x(`spruce`,.84),i=x(`foam`)){let a=this.c;a.font=w(`text`,13.5,600);let o=a.measureText(e).width+20,s=I(t,o/2+8,this.V.w-o/2-8);a.fillStyle=r,a.beginPath(),a.roundRect(s-o/2,n-13,o,26,13),a.fill(),a.fillStyle=i,a.fillText(e,s,n+4.8)}path(e){let t=this.c;t.beginPath(),e.forEach((e,n)=>n?t.lineTo(this.x(e),this.y(e)):t.moveTo(this.x(e),this.y(e)))}arrow(e,t,n,r,i){let a=this.c,o=Math.atan2(r-t,n-e);a.beginPath(),a.moveTo(e,t),a.lineTo(n,r),a.moveTo(n-Math.cos(o-.6)*i,r-Math.sin(o-.6)*i),a.lineTo(n,r),a.lineTo(n-Math.cos(o+.6)*i,r-Math.sin(o+.6)*i),a.stroke()}oval(e,t,n){this.c.beginPath(),this.c.ellipse(e,t,n,n*.86,0,0,7)}running(e){let t=e.fightS,n=this.c;if(!t||this.show.arriving)return;let r=t.air*.7,i=this.x(t.f),a=this.y(t.f,r),o=this.V.w,s=this.V.h;if(t.to){let r=I(this.x(t.to),26,o-26),c=this.y(t.to),l=.5+.5*Math.sin(e.t*11),u=t.dir>0?-1:1,d=t.side>.35;n.setLineDash([5,7]),n.lineWidth=2.6,n.strokeStyle=x(`spot`,.9),n.beginPath(),n.moveTo(i,a),n.lineTo(r,c),n.stroke(),n.setLineDash([]),n.strokeStyle=x(`spot`),n.lineWidth=3,this.oval(r,c,15+l*5),n.stroke();let f=I(i+u*40,60,o-60),p=I(a+74,150,s-240);n.strokeStyle=x(`spruce`,.65),n.lineWidth=13,this.arrow(f,p,f+u*(56+l*12),p,18),n.strokeStyle=x(d?`sunlit`:`foam`),n.lineWidth=6.5,this.arrow(f,p,f+u*(56+l*12),p,18)}let c=e.thumb,l=c?I(c.x0,72,o-46-26):o*.5,u=c?I(c.y0,200,s-180):s-214,d=c?Math.hypot(c.x-c.x0,c.y-c.y0):0,f=d>46?46/d:1,p=!!c,m=t.jump>0||t.run>0&&!t.to?-1:+(t.run<=0&&!t.to);n.lineWidth=2,n.strokeStyle=x(`foam`,p?.34:.2),n.fillStyle=x(`spruce`,.16),n.beginPath(),n.arc(l,u,46,0,7),n.fill(),n.stroke();for(let t of[-1,1]){let r=m===t,i=r?.95:.4,a=u+t*55,o=r?4*Math.sin(e.t*8):0;n.strokeStyle=x(r?`sunlit`:`foam`,i),n.lineWidth=r?3.6:2.4,n.beginPath(),n.moveTo(l-9,a+t*o-t*6),n.lineTo(l,a+t*o+t*2),n.lineTo(l+9,a+t*o-t*6),n.stroke(),n.font=w(`text`,13.5,r?750:600),this.outlined(t<0?`Give line`:`Take line`,l,a+t*22+(t<0?0:7),x(r?`sunlit`:`foam`,r?1:.72),4)}n.fillStyle=x(`foam`,p?.6:.26),n.beginPath(),n.arc(l+(c?(c.x-c.x0)*f:0),u+(c?(c.y-c.y0)*f:0),17,0,7),n.fill(),t.jump>0&&(n.font=w(`display`,34),this.outlined(`Give it line!`,I(i,92,o-92),Math.max(150,a-64),x(`sunlit`),7))}stuck(e){let t=e.snagged,n=this.c;if(!t)return;let r=I(this.x(t),22,this.V.w-22),i=I(this.V.y(t.y,t.up),90,this.V.h-168),a=.5+.5*Math.sin(e.t*6),o=this.V.x(e.me.x,e.me.y,5),s=this.V.y(e.me.y,5);n.strokeStyle=x(`foam`,.75),n.lineWidth=1.6,n.beginPath(),n.moveTo(o,s),n.quadraticCurveTo((r+o)/2,Math.max(i,s)-6,r,i),n.stroke(),n.strokeStyle=x(`spot`,.95),n.lineWidth=3,n.beginPath(),n.arc(r,i,12+a*5,0,7),n.stroke(),n.fillStyle=x(`spot`),n.beginPath(),n.arc(r,i,4,0,7),n.fill()}lost(e){let t=e.rv.found,n=this.c;if(!t||e.taken||e.lesson||e.drain>.1||e.phase===`fight`)return;let r=this.x(t),i=this.y(t,t.what===`willow`?3:.8),a=(.5+.5*Math.sin(e.t*2.1))**6,o=5+a*9,s=Math.hypot(t.x-e.me.x,t.y-e.me.y)<12;n.fillStyle=`#d8512c`,n.beginPath(),n.arc(r,i,2.6,0,7),n.fill(),n.strokeStyle=`rgba(255,240,196,${.35+a*.6})`,n.lineWidth=1.6,n.beginPath();for(let e=0;e<4;e++){let t=e*Math.PI/2;n.moveTo(r+Math.cos(t)*2,i+Math.sin(t)*2),n.lineTo(r+Math.cos(t)*o,i+Math.sin(t)*o)}n.stroke(),s&&e.phase!==`drift`&&this.tag(`A lost fly`,r,i-22)}whispered(e){let t=e.old,n=this.c;if(!t||t.down||t.caught||!e.run.words.includes(`lie`)||e.phase===`fight`)return;let r=this.x(t),i=this.y(t);n.setLineDash([4,6]),n.lineWidth=2,n.strokeStyle=x(`sunlit`,.85),this.oval(r,i,cx(t.inches)*this.V.scale(t.y)*.6),n.stroke(),n.setLineDash([])}plumb(e,t,n){let r=this.c,i=e.drift?e.line().at(-1):null,a=i?X(e.rv.depth,i.x,i.y):0;if(!d[e.run.tied].sink||a<.2||e.take)return;let o=12+Math.min(4.5,a)*9,s=I(e.sunk/a),c=t+17,l=n-6,u=s>=.4,f=e.ticking?Math.sin(e.t*40)*1.2:0;r.strokeStyle=x(`spruce`,.6),r.lineWidth=7,r.beginPath(),r.moveTo(c,l),r.lineTo(c,l+o),r.stroke(),r.strokeStyle=x(`foam`,.55),r.lineWidth=2,r.beginPath(),r.moveTo(c,l),r.lineTo(c,l+o),r.moveTo(c-5,l+o),r.lineTo(c+5,l+o),r.stroke(),r.fillStyle=e.ticking?x(`spot`):x(u?`sunlit`:`foam`),r.beginPath(),r.arc(c+f,l+o*s,4,0,7),r.fill()}insects(e,t,n){let r=this.show.posing?`none`:e.hatch.rise,i=e.hatch.id===`trico`,a=e.hatch.id===`stone`?1.7:e.real>=18?.8:1;if(!(r===`nose`||r===`splash`||r===`back`||i&&r!==`none`)){this.bugs=[];return}let o=this.c,s=e.rv;for(;this.bugs.length<26;){let t=(this.bugs.length<20&&e.t,this.r()*80),n=24,r=-1,i=I(t|0,1,78);for(let e=0;e<6;e++){let e=L(s.left[i]+1,s.right[i]-1,this.r()),a=X(s.food,e,t)+this.r()*.35;a>r&&(r=a,n=e)}this.bugs.push({x:n,y:t,t:0,life:P(this.r,7,16),f:this.r()})}for(let e of this.bugs){e.t+=t,e.x+=X(s.u,e.x,e.y)*t,e.y+=Math.max(.04,X(s.v,e.x,e.y))*t;let c=Math.min(1,e.t,e.life-e.t)*n;if(c<=.02||X(s.depth,e.x,e.y)<.2)continue;let l=Math.min(8,this.V.scale(e.y,0,e.x)*.62)*a;if(l<=0)continue;let u=this.x(e),d=this.y(e);o.globalAlpha=c*.9,o.fillStyle=`rgba(8,24,24,.35)`,o.beginPath(),o.ellipse(u+l*.3,d+l*.2,l*.45,l*.16,.4,0,7),o.fill(),i?(o.fillStyle=`#eef0ea`,o.fillRect(u-l*.34,d-.7,l*.68,1.4),o.fillStyle=`#2b2620`,o.fillRect(u-.8,d-l*.12,1.6,l*.3)):(r===`splash`?(o.fillStyle=`#c8a878`,o.beginPath(),o.moveTo(u-l*.5,d),o.quadraticCurveTo(u-l*.1,d-l*.62,u+l*.55,d-l*.05)):(o.fillStyle=`#5a5440`,o.fillRect(u-l*.4,d-l*.12,l*.8,l*.14),o.fillStyle=`#e9e7da`,o.beginPath(),o.moveTo(u-l*.12,d-l*.1),o.quadraticCurveTo(u-l*.3,d-l*1.15,u+l*.3,d-l*1.2),o.quadraticCurveTo(u+l*.3,d-l*.5,u+l*.12,d-l*.1)),o.fill())}this.bugs=this.bugs.filter(e=>e.y<80&&e.t<e.life),o.globalAlpha=1}spray(){let e=this.c;for(let t of this.show.drops){let n=this.V.scale(t.y,t.up,t.x);if(n<=0||n>420)continue;let r=this.V.x(t.x,t.y,t.up),i=this.V.y(t.y,t.up,t.x),a=Math.min(9,Math.max(.7,t.r*n));e.globalAlpha=I(1.4-t.t*1.1)*.95,e.fillStyle=`#f4f8f6`,e.beginPath(),e.ellipse(r,i,a*.8,a*(1+Math.min(.9,Math.abs(t.vu)*.08)),0,0,7),e.fill()}e.globalAlpha=1}marks(e){let t=this.c;if(e.phase!==`fight`)for(let n of this.show.seen()){if(n.f.down||n.f.caught||!e.known(n.f))continue;let r=this.V.x(n.x,n.y,n.up),i=this.y(n,n.up),a=cx(n.f.inches)*this.V.scale(n.y)*.66,o=(.62+.14*Math.sin(e.t*2+n.f.x))*n.a;t.lineWidth=4,t.strokeStyle=x(`spruce`,.22*o),this.oval(r,i,a),t.stroke(),t.lineWidth=1.5,t.strokeStyle=x(`foam`,o),this.oval(r,i,a),t.stroke()}}lanes(e){let t=this.c,n=this.V,r=e.phase,i=[],a=t.globalAlpha;if(r!==`fight`){for(let o of e.active){if(!e.known(o))continue;let s=o.lie,c=n.scale(s.laneY),l=n.x(s.laneX,s.laneY),u=n.y(s.laneY-6.5),d=n.y(s.laneY+.4),f=vy(o)*c,p=t.createLinearGradient(0,u,0,d);p.addColorStop(0,x(`sunlit`,0)),p.addColorStop(1,x(`sunlit`,.26)),t.globalAlpha=a,t.fillStyle=p,t.beginPath(),t.moveTo(l-f*.55,u),t.lineTo(l+f*.55,u),t.quadraticCurveTo(l+f*1.04,d-10,l+f*.74,d),t.quadraticCurveTo(l,d+6,l-f*.74,d),t.quadraticCurveTo(l-f*1.04,d-10,l-f*.55,u),t.fill(),t.lineWidth=2;for(let n=0;n<3;n++){let r=(e.t*.42+n/3)%1,i=L(u,d-4,r);t.strokeStyle=x(`foam`,Math.sin(r*Math.PI)*.75),t.beginPath(),t.moveTo(l-5,i-3.5),t.lineTo(l,i),t.lineTo(l+5,i-3.5),t.stroke()}let m=n.y(o.y)+cx(o.inches)*n.scale(o.y)*.57+20,h=i.every(e=>Math.abs(e[0]-l)>130||Math.abs(e[1]-m)>32);o.alarm>.3?i.push([l,m,`Nervous`,!0]):r===`idle`&&!e.lesson&&h&&i.push([l,m,o.old?o.old.name:oT[s.why]??s.why,!1])}t.globalAlpha=a;for(let[e,t,n,r]of i)r?this.tag(n,e,t,x(`spot`,.92)):this.tag(n,e,t)}}targets(e){let t=e.phase,n=this.c,r=.5+.5*Math.sin(e.t*4),i=(e,t)=>{let i=this.x(e),a=this.y(e);n.fillStyle=x(`sunlit`,.24),this.oval(i,a,t),n.fill(),n.strokeStyle=x(`sunlit`),n.lineWidth=3,this.oval(i,a,t+r*5),n.stroke()};t!==`idle`&&t!==`wade`||e.onSpot||(i(d2.stand,19),this.tag(`Stand here`,this.x(d2.stand),this.y(d2.stand)-40,x(`sunlit`),x(`spruce`))),(t===`idle`||t===`aim`)&&e.onSpot&&(i(d2.land,15),t===`idle`&&this.tag(`Aim here`,this.x(d2.land),this.y(d2.land)-32,x(`sunlit`),x(`spruce`)))}trail(e,t,n=2.3,r=!1){let i=this.c,a=0;for(let o=1;o<e.length;o++){let s=this.x(e[o-1]),c=this.y(e[o-1]),l=this.x(e[o]),u=this.y(e[o]),d=Math.hypot(l-s,u-c);for(;a<=d;a+=9){let f=d?a/d:0,p=r?1-I((e[o].drag-.3)/.3):I((e[o].drag-t*.6)/(t*.6)),m=L(s,l,f),h=L(c,u,f);i.fillStyle=x(`spruce`,.5),i.beginPath(),i.arc(m,h+.8,n+1.2,0,7),i.fill(),i.fillStyle=sT(`#ffd977`,`#ff5533`,p),i.beginPath(),i.arc(m,h,n,0,7),i.fill()}a-=d}}aiming(e){let t=this.c,n=this.x(e.aim),r=this.y(e.aim);if(e.helped){let t=e.ghosted();t.at||this.trail(t.trail,e.active.length?.4:.6,2.3,d[e.run.tied].level===`swing`),e.lesson||this.tag(t.verdict,n,r-36,t.good?x(`sunlit`):t.bad?x(`spot`,.94):x(`spruce`,.88),t.good?x(`spruce`):x(`foam`)),t.at&&this.caught(e.me,t.at)}t.strokeStyle=x(`spruce`,.55),t.lineWidth=4.5,this.oval(n,r,13),t.stroke(),t.strokeStyle=x(`foam`),t.lineWidth=2.2,this.oval(n,r,13),t.stroke(),t.fillStyle=x(`foam`),t.beginPath(),t.arc(n,r,2.6,0,7),t.fill()}caught(e,t){let n=this.c,r=this.V.x(e.x,e.y,8),i=this.V.y(e.y,8),a=this.V.x(t.x,t.y,6),o=this.V.y(t.y,6);n.setLineDash([6,6]),n.lineWidth=2.4,n.strokeStyle=x(`spot`,.95),n.beginPath(),n.moveTo(r,i),n.lineTo(a,o),n.stroke(),n.setLineDash([]),n.lineWidth=4;for(let e of[-1,1])n.beginPath(),n.moveTo(a-8,o-8*e),n.lineTo(a+8,o+8*e),n.stroke()}timing(e){let t=this.c,n=this.V.x(e.me.x,e.me.y,6),r=this.V.y(e.me.y,6),i=e.bt-e.need,a=Math.abs(i)<.17;t.lineWidth=7,t.strokeStyle=x(`spruce`,.4),t.beginPath(),t.arc(n,r,34,0,7),t.stroke(),t.lineWidth=2,t.strokeStyle=x(`foam`,.75),t.beginPath(),t.arc(n,r,34,0,7),t.stroke(),t.lineWidth=a?5:2.5,t.strokeStyle=a?x(`sunlit`):x(`foam`,.7),t.beginPath(),t.arc(n,r,34+Math.max(0,-i)*95,0,7),t.stroke()}fly(e,t){let n=this.c,r=this.x(t),i=this.y(t),a=d[e.run.tied].sink>0,o=Math.max(15,this.V.scale(t.y)*1.9),s=n.createRadialGradient(r,i,0,r,i,o*.95);if(s.addColorStop(0,`rgba(255,250,230,.5)`),s.addColorStop(1,`rgba(255,250,230,0)`),n.fillStyle=s,n.fillRect(r-o,i-o,o*2,o*2),a&&e.take?.open)return;if(a){n.fillStyle=x(`spruce`,.35),n.beginPath(),n.ellipse(r+3,i+3,5.4,3.2,0,0,7),n.fill();let t=n.createRadialGradient(r-1.8,i-2.2,.4,r,i,5.6);t.addColorStop(0,`#ffd8c2`),t.addColorStop(.35,`#ff6b35`),t.addColorStop(1,`#a72c12`),n.fillStyle=t,n.beginPath(),n.arc(r,i,5.2,0,7),n.fill(),this.plumb(e,r,i);return}let c=gx(e.run.tied);c?(n.save(),n.translate(r,i-o*.12),e.me.x>t.x&&n.scale(-1,1),n.drawImage(c,-o*.75,-o*.5,o*1.5,o),n.restore()):(n.fillStyle=x(`foam`),n.beginPath(),n.arc(r,i,4,0,7),n.fill())}drifting(e){let t=this.c,n=e.line(),r=n.length,i=n[r-1];if(!r)return;let a=n[13],o=e.future,s=!!e.grab,c=this.x(i),l=this.y(i);if(e.why)return this.why(e,n);if(o&&!e.take&&!e.look&&(e.helped||s)&&(!e.lesson||e.shown)){let r=e.outlook();if((s||e.hint)&&this.currents(e,n,.95),s&&o.line.length){t.setLineDash([7,6]),t.lineWidth=5,t.strokeStyle=x(`spruce`,.45),this.path(o.line.slice(3)),t.stroke(),t.lineWidth=2.4,t.strokeStyle=r===!1?`#ff7a5c`:x(`foam`),this.path(o.line.slice(3)),t.stroke(),t.setLineDash([]);let n=o.line[13],i=this.x(n),a=this.y(n),s=r===!0||r===null&&o.clean>o.end-.3;t.fillStyle=x(s?`sunlit`:r===!1?`spot`:`foam`),t.beginPath(),t.arc(i,a,11,0,7),t.fill(),t.strokeStyle=x(`spruce`,.8),t.lineWidth=2,t.stroke(),this.trail(o.path,e.dragLimit),this.tag(s?`Clean. Let go`:r===!1?`Still drags`:`${Math.max(1,Math.round(o.clean))} s clean`,i,a-30,s?x(`sunlit`):x(`spruce`,.88),x(s?`spruce`:`foam`))}else this.trail(o.path,e.dragLimit,2,d[e.run.tied].level===`swing`),e.hint&&this.nudge(e,a,e.hint)}this.fly(e,i),e.take?.open&&(t.strokeStyle=x(`spot`),t.lineWidth=4,t.beginPath(),t.arc(c,l,24+Math.sin(e.t*24)*3,0,7),t.stroke(),t.font=w(`display`,34),this.outlined(`Tap now!`,I(c,74,this.V.w-74),l-42,x(`sunlit`),7))}nudge(e,t,n){let r=this.c,i=e.t*.62%1,a=i<.7?1-(1-i/.7)**3:1,o=i<.12?i/.12:i>.82?(1-i)/.18:1,s=this.x(t),c=this.y(t),l={x:t.x+n.x,y:t.y+n.y},u=this.x(l),d=this.y(l);r.strokeStyle=x(`spruce`,.6),r.lineWidth=9,this.arrow(s,c,u,d,13),r.strokeStyle=x(`sunlit`),r.lineWidth=4.5,this.arrow(s,c,u,d,13),r.globalAlpha=o;let f=L(s,u,a),p=L(c,d,a);r.fillStyle=x(`foam`,.35),r.beginPath(),r.arc(f,p,21,0,7),r.fill(),r.strokeStyle=x(`foam`),r.lineWidth=2.5,r.beginPath(),r.arc(f,p,14,0,7),r.stroke(),r.globalAlpha=1}currents(e,t,n){let r=this.c,i=t[t.length-1],a=e.rv,o=e=>({u:X(a.u,e.x,e.y),v:X(a.v,e.x,e.y)}),s=o(i),c=Math.hypot(s.u,s.v);r.globalAlpha=n;for(let e of[7,10,13,16,19,25]){let n=t[e],i=o(n),a=Math.hypot(i.u,i.v);if(a<.15)continue;let s=this.x(n)+(e===25?16:0),l=this.y(n)+7,u={x:n.x+i.u*1.15,y:n.y+i.v*1.15},d=this.x(u)+(e===25?16:0),f=this.y(u)+7,p=I((a-c-.25)/.9);r.strokeStyle=x(`spruce`,.5),r.lineWidth=5.5,this.arrow(s,l,d,f,6.5),r.strokeStyle=sT(x(`foam`),`#ff5533`,p),r.lineWidth=2.8,this.arrow(s,l,d,f,6.5)}r.globalAlpha=1}why(e,t){let n=t[t.length-1],r=e.rv,i=13,a=0;for(let e=6;e<22;e++){let n=Math.hypot(X(r.u,t[e].x,t[e].y),X(r.v,t[e].x,t[e].y));n>a&&(a=n,i=e)}this.trail(e.drift.trail,e.dragLimit),this.currents(e,t,1),this.fly(e,n);let o=this.x(t[i])>this.x(n);this.tag(`1. Fast water took your line`,this.x(t[i])+(o?30:-30),this.y(t[i])+52,x(`spot`,.95)),this.tag(`2. The line dragged your fly`,this.x(n),this.y(n)-34,x(`spot`,.95))}drained(e){let t=this.c,n=this.V,r=e.drain;t.strokeStyle=x(`halo`),t.lineWidth=1.5;for(let i=4;i<78;i+=4.4)for(let a=2;a<48;a+=3.6){let o=X(e.rv.u,a,i),s=X(e.rv.v,a,i);if(Math.hypot(o,s)<.12||X(e.rv.depth,a,i)<.3)continue;let c=(e.t*.5+a*.37)%1,l={x:a+o*c*.7,y:i+s*c*.7};t.globalAlpha=r*.6*Math.sin(c*Math.PI),t.beginPath(),t.moveTo(this.x(l),this.y(l)),t.lineTo(n.x(l.x+o*.75,l.y+s*.75),n.y(l.y+s*.75)),t.stroke()}t.globalAlpha=r;for(let t of e.paths)this.trail(t,.45,2);e.laid.forEach((r,i)=>{let a=n.x(r.lie.laneX,r.lie.laneY),o=n.scale(r.lie.laneY),s=n.y(r.lie.laneY-5);t.strokeStyle=x(`foam`,.9),t.lineWidth=1.5,t.setLineDash([5,5]),t.beginPath(),t.roundRect(a-vy(r)*o,s,vy(r)*2*o,n.y(r.lie.laneY)-s,6),t.stroke(),t.setLineDash([]),this.spot(a+(r.x<24?-1:1)*(vy(r)*o+18),n.y(r.lie.laneY-2),e.picked===i?18:14,String(i+1))}),t.globalAlpha=1}spot(e,t,n,r){let i=this.c;i.fillStyle=x(`halo`),i.beginPath(),i.arc(e,t,n,0,7),i.fill(),i.fillStyle=x(`spot`),i.beginPath(),i.arc(e,t,n*.72,0,7),i.fill(),i.fillStyle=x(`foam`),i.font=w(`text`,13,800),i.fillText(r,e,t+4.6)}get helping(){return b4.on}};(function(e=document.documentElement){let t=e.style,n=u.type;for(let[e,n]of Object.entries(u.colour))t.setProperty(`--${e}`,n);for(let e of[`display`,`text`])t.setProperty(`--${e}`,`"${n[e].family}", ${e===`display`?`Georgia, serif`:`system-ui, sans-serif`}`),t.setProperty(`--${e}-weight`,String(n[e].weight)),t.setProperty(`--${e}-style`,n[e].style),t.setProperty(`--${e}-track`,`${n[e].tracking}em`);t.setProperty(`--size`,`${n.size}px`);for(let[e,n]of Object.entries(u.shape))t.setProperty(`--r-${e}`,`${n}px`)})();var lT=_5(`#gl`),uT=_5(`#ink`),dT=Q.view,fT=1;function pT(){let e=h5.getBoundingClientRect();fT=Math.min(2,devicePixelRatio||1),dT.resize(e.width,e.height),uT.width=Math.round(e.width*fT),uT.height=Math.round(e.height*fT),Q.show?.resize(e.width,e.height,fT)}var mT=e=>{let t=uT.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};uT.addEventListener(`pointerdown`,e=>{e.isPrimary&&(w2(),uT.setPointerCapture(e.pointerId),Q.show.posing||(Q.scene?.pointerDown(...mT(e),e.pointerType===`touch`),lS()))}),uT.addEventListener(`pointermove`,e=>{e.isPrimary&&Q.scene?.pointerMove(...mT(e),e.pointerType===`touch`)});for(let e of[`pointerup`,`pointercancel`])uT.addEventListener(e,t=>{t.isPrimary&&Q.scene?.pointerUp(e===`pointercancel`)});var hT=performance.now();function gT(e){let t=(e-hT)/1e3;hT=e;let n=Q.scene;if(n){let r=n.phase;n.tick(t),Q.scene===n&&(n.phase===r?mS():lS()),function(e){let t=g5.querySelector(`.say`);t&&e>eS&&t.classList.add(`off`);let n=Q.scene;if(n&&(n.paused=!!g5.querySelector(`.shade`),n.node.mode===`rise`&&!n.lesson)){let e=g5.querySelector(`.time`),t=`${Math.floor(Math.ceil(n.clock)/60)}:${String(Math.ceil(n.clock)%60).padStart(2,`0`)}`;e&&e.textContent!==t&&(e.textContent=t,_5(`.fuse i`).style.width=`${n.clock/120*100}%`)}let r=Q.fight;if(!r||!g5.querySelector(`.meter`))return;_5(`.meter u`).style.left=`${Math.min(99,r.tension*100)}%`,_5(`.tired u`).style.width=`${Math.max(0,r.stamina)*100}%`;let i=r.dir>0?`left`:`right`,a=_5(`.fight`),o=!!n?.hold,[s,c]=r.jump>0?[`It jumps! Slide forward`,`A tight line breaks when it falls back.`]:r.to?[r.side>.35?`It is turning. Keep leaning`:`It wants ${r.to.what}! Lean ${i}`,o?`Slide hard the other way.`:`Hold, and slide hard the other way.`]:r.stamina<=0?[`It is beaten. Bring it in`,`Slide back to take line.`]:r.run>0?[`It is running! Give it line`,o?`Slide forward, or let go.`:`It is tiring.`]:[o?r.side>.4?`Good angle`:`Slide back to take line, and lean ${i}`:`Hold to pull`,`${Math.round(r.len)} feet out. Keep the marker in the green.`];_5(`.fight span`).textContent!==s&&(_5(`.fight span`).textContent=s),_5(`.fight small`).textContent!==c&&(_5(`.fight small`).textContent=c),a.classList.toggle(`hot`,r.jump>0||!!r.to&&r.side<=.35)}(e)}Q.awake&&(Q.show.frame(t),Q.photo&&e>Q.photo.at&&(Q.show.posing?function(){let e=lT.width,t=lT.height,n=Q.show.framed(),r=document.createElement(`canvas`);r.width=360,r.height=240;let i=e*.96,a=i*2/3;r.getContext(`2d`).drawImage(lT,(e-i)/2,Math.max(0,Math.min(t-a,n*t-a/2)),i,a,0,0,360,240);let o=r.toDataURL(`image/jpeg`,.82);for(let e of Q.photo.keys)C5(e,o);Q.photo=null}():Q.photo=null),Q.scene?Q.over.draw(Q.scene,fT):Q.over.clear(fT)),requestAnimationFrame(gT)}(async function(){v5(`<div class="screen load">${vx(64)}<h1>${u.name}</h1><div class="bar"><i></i></div></div>`);let e=_5(`.load .bar i`);try{let[t]=await Promise.all([lv(t=>{e.style.width=`${Math.round(t*100)}%`}),l()]);pT(),Q.show=new dx(lT,t,dT),Q.over=new cT(uT.getContext(`2d`),dT,Q.show),pT(),addEventListener(`resize`,pT)}catch(e){console.error(e),v5(`<div class="screen load">${vx(64)}<h2>The river would not load</h2><p style="max-width:30ch">${`gpu`in navigator||document.createElement(`canvas`).getContext(`webgl2`)?`Check your connection, then try again.`:`This browser cannot draw it. An up-to-date Safari, Chrome or Firefox can.`}</p><button class="btn" id="again">Try again</button></div>`),$(`#again`,()=>location.reload());return}ow(),hT=performance.now(),requestAnimationFrame(gT)})();