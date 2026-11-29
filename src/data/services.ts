import type { Service } from './types';

// Service pages. Slugs that already exist on floodmitigators.com are kept so
// search rankings carry over; the rest are new.

export const services: Service[] = [
  {
    slug: 'french-drain-installation-houston',
    name: 'Yard & French drains',
    navName: 'French drains',
    group: 'install',
    icon: 'i-french',
    photo: 'french-drain',
    diagram: 'french-drain',
    metaTitle: 'French Drain Installation in Houston, TX',
    metaDescription:
      'French drains designed for Houston clay. Virtual or onsite assessment, a clear install scope, our own crew, and a 3-year parts & labor limited warranty.',
    eyebrow: 'French drains · Houston, TX',
    headline: ['Water that sits in the yard', 'needs somewhere to go.'],
    lede: 'A French drain collects water from the surface and the soil around it, then carries it off your lot. We design each run around how water actually moves across your yard.',
    summary: 'Move water away from your home and keep your yard usable.',
    intro: [
      'Houston’s heavy clay soil takes in water slowly, and much of the city is close to flat. After a hard rain, water that can’t soak in and can’t run off just sits: in the lawn, in the side yard, in the flowerbeds and against the slab. A day later it’s still there, and the grass in that spot never quite recovers.',
      'A French drain gives that water a path. It’s a sloped trench lined with filter fabric, filled with washed gravel and bedded around a perforated pipe. Water from the surface and from the surrounding soil drops into the gravel, enters the pipe and flows downhill to a safe outlet, such as a curb outlet, a pop-up emitter or a sump basin.',
      'The hard part isn’t the trench. It’s knowing where the water comes from, where the run should go and where it can leave the property. That’s what your assessment answers. Our crew then builds the run to the plan, restores the turf and tests it with water before we leave. If water comes from more than one place, the drain is designed together with downspout lines or grading so every source has a way out.',
    ],
    signs: [
      'Standing water in the lawn a day or more after rain',
      'Soggy, spongy turf in the same spots every storm',
      'Water collecting along the foundation or slab',
      'Side yards that stay muddy for days',
      'Mulch and soil washing out of flowerbeds',
      'Runoff coming over from a neighbor’s lot',
    ],
    howItWorks: [
      { title: 'Water enters the trench', body: 'Rain soaks through the turf cap and groundwater seeps in from the clay around the trench.' },
      { title: 'Gravel moves it down', body: 'Washed gravel lets water fall quickly to the bottom while filter fabric keeps soil out of the stone.' },
      { title: 'The pipe carries it', body: 'A perforated pipe set on a steady slope collects the water and moves it along the run.' },
      { title: 'It leaves at the outlet', body: 'The line ends at a curb outlet, pop-up emitter or sump basin, well away from the house.' },
    ],
    included: [
      'Route, depth and slope designed for your lot',
      'Filter fabric, washed gravel and perforated pipe',
      'Catch basins and downspout tie-ins where needed',
      'Outlet to the curb, a pop-up emitter or a sump',
      'Turf and bed restoration over the trench',
      'Water test before we leave',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Map the water', body: 'We walk your property to inspect where water collects, where it comes from and where it can leave.' },
      { title: 'Design the run', body: 'We lay out the trench path, slope, pipe and outlet, and agree a fixed install scope before work starts.' },
      { title: 'Build and test', body: 'Our crew digs to grade, installs fabric, gravel and pipe, restores the yard and runs water through it.' },
    ],
    faqs: [
      { q: 'What is a French drain?', a: 'A trench filled with gravel around a perforated pipe. Water from the surface and the surrounding soil enters the trench, drops into the pipe and is carried to an outlet away from your home.' },
      { q: 'Do French drains work in Houston clay?', a: 'Yes, when they’re designed for it. Clay drains slowly, so the system can’t rely on the soil to soak water up. It has to collect water where it gathers and move it by slope or pump to a real outlet.' },
      { q: 'Where does the water go?', a: 'Usually to the street through a curb outlet, to a pop-up emitter in a lower part of the yard, or to a sump basin when no outlet sits low enough. Your plan names the outlet before anything is dug.' },
      { q: 'Will a French drain stop street or bayou flooding?', a: 'A French drain manages water on your lot. Floodwater from the street or a bayou can overwhelm the outlet. During the onsite assessment we explain what a proposed system can handle and where its limits are.' },
      { q: 'Do French drains need maintenance?', a: 'Very little. Filter fabric keeps most sediment out. If a line slows over the years from roots or silt, hydro jetting clears it without digging.' },
    ],
    related: ['sump-pump-installation-houston', 'downspout-catch-basin-houston', 'grading-drainage-houston'],
  },
  {
    slug: 'sump-pump-installation-houston',
    name: 'Sump pump systems',
    navName: 'Sump pumps',
    group: 'install',
    icon: 'i-pump',
    photo: 'sump-pump',
    diagram: 'sump-pump',
    metaTitle: 'Sump Pump Systems for Houston Yards',
    metaDescription:
      'Yard sump pump systems for Houston lots that sit lower than the street. Sized to the lift, installed by our own crew, with a 3-year limited warranty.',
    eyebrow: 'Sump pump systems · Houston, TX',
    headline: ['When gravity can’t move it,', 'we pump it out.'],
    lede: 'Some lots sit lower than every place water could drain. A yard sump system collects that water in a buried basin and pumps it out to the street.',
    summary: 'Pumps water out when the yard sits too low to drain on its own.',
    intro: [
      'A drain only works if water can flow downhill to somewhere. On plenty of Houston lots, the back yard sits lower than the street, the alley and the neighbor’s yard. Water that collects there has no gravity path out, so it waits for the clay to soak it up. In a heavy rain, that can take days, and the whole time it sits against the foundation and drowns the grass.',
      'A yard sump system solves the elevation problem. Drains and low spots feed a buried basin by gravity. When the water level rises, a float switch starts the pump, which pushes water through a solid discharge line to the curb or another safe outlet. A check valve keeps the line from draining back into the basin. Everything is buried except the service lid.',
      'Sizing is where most sump systems go wrong. The pump has to lift water a certain height and push it a certain distance, and it has to keep up with what your drains deliver in a hard storm. We work that out from your lot during the assessment, then our crew installs and tests the whole system. If you already have a pump that keeps failing, the assessment looks at why.',
    ],
    signs: [
      'Your yard sits lower than the street or curb',
      'A low corner floods in every heavy rain',
      'Existing drains back up or never empty',
      'Water reaches the foundation even with gutters and drains',
      'An old pump runs constantly, cycles or has failed',
    ],
    howItWorks: [
      { title: 'Drains feed the basin', body: 'Yard drains, catch basins and low spots slope to a buried basin set below grade.' },
      { title: 'The float starts the pump', body: 'As water rises in the basin, a float switch turns the pump on and off automatically.' },
      { title: 'A check valve holds it', body: 'The valve stops pumped water from running back into the basin when the pump shuts off.' },
      { title: 'Discharge to a safe outlet', body: 'A solid line carries the water to the curb or another outlet away from the house.' },
    ],
    included: [
      'Pump sized to the lift and the flow',
      'Buried basin with a service lid',
      'Float switch and check valve',
      'Solid discharge line to the outlet',
      'Tie-in to new or existing yard drains',
      'Running test and walkthrough',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Measure the problem', body: 'Your assessment shows how low the wet area sits and where water could be pumped to.' },
      { title: 'Size the system', body: 'We match the pump, basin and discharge line to the lift and flow, and fix the install scope.' },
      { title: 'Install and run it', body: 'Our crew sets the basin, wires and plumbs the pump, then fills it and watches it cycle.' },
    ],
    faqs: [
      { q: 'Do I need a sump pump or a French drain?', a: 'If water can flow downhill from the problem area to the street or another outlet, a gravity drain is usually enough. If the wet area sits lower than every outlet, a pump has to lift the water out. Many yards use both.' },
      { q: 'Can you replace or repair an existing yard pump?', a: 'Yes. We replace failed pumps and floats, and fix discharge lines that are clogged, crushed or draining back into the yard.' },
      { q: 'What happens if the power goes out?', a: 'A standard pump needs power to run. If your lot depends heavily on the pump, bring it up in your assessment so the plan accounts for it.' },
      { q: 'Where does the pumped water go?', a: 'Usually to the street through the curb. The discharge point is set in your plan so water isn’t pushed onto a neighbor’s lot.' },
    ],
    related: ['french-drain-installation-houston', 'channel-drain-houston', 'drain-cleaning-services-houston'],
  },
  {
    slug: 'grading-drainage-houston',
    name: 'Grading & runoff',
    navName: 'Grading & runoff',
    group: 'install',
    icon: 'i-grade',
    photo: 'grading',
    diagram: 'grading',
    metaTitle: 'Yard Grading & Runoff Control in Houston',
    metaDescription:
      'Regrading, swales and runoff control for Houston yards so water flows away from the foundation. Planned for your property, built by our own Houston crew.',
    eyebrow: 'Grading & runoff · Houston, TX',
    headline: ['Shape the ground so water', 'runs away, not toward you.'],
    lede: 'The cheapest drain is a slope that works. We reshape the yard so rain moves away from the slab and toward a place it can leave.',
    summary: 'Shape your lot so water runs away from the foundation.',
    intro: [
      'Water follows the ground. On a flat Houston lot, a few inches of settling next to the slab, a flowerbed built up higher than the lawn, or a patio poured with the wrong pitch can be enough to send runoff straight at the house. Over time the soil along the foundation stays wet while the rest of the yard dries.',
      'Grading fixes the shape of the problem. We re-establish fall away from the foundation, cut shallow swales that steer water around the house, and blend the new grade into beds, walks and fences. Where the ground alone can’t carry the water far enough, the grade feeds a drain, a catch basin or a dry creek bed. Every change is planned around where the water will end up.',
      'Houston clay swells when it’s wet and shrinks when it’s dry. Keeping water from pooling against the slab helps reduce those moisture swings next to the foundation. Your assessment shows where the grade is working against you, and the install scope spells out exactly what gets reshaped. Grading often works together with a French drain or downspout lines, and we plan them as one system so nothing is built twice.',
    ],
    signs: [
      'Soil slopes toward the house instead of away',
      'Water sheets across the yard toward the slab',
      'Beds or patios hold water against the foundation',
      'Low spots that stay wet after every storm',
      'Exposed slab edge or washed-out soil',
      'Runoff from a neighbor’s higher lot',
    ],
    howItWorks: [
      { title: 'Fall away from the slab', body: 'The ground next to the house is reshaped so it drops away from the foundation on every side.' },
      { title: 'Swales steer the flow', body: 'Shallow, grassed channels collect sheet flow and guide it around the house.' },
      { title: 'Grade feeds an outlet', body: 'Swales end at a drain, catch basin, dry creek or the street, not in another low spot.' },
      { title: 'Surfaces are restored', body: 'Sod, beds and edging are put back so the new grade blends into the yard.' },
    ],
    included: [
      'Grade plan for the problem areas',
      'Soil cut, fill and compaction around the slab',
      'Swales to steer runoff around the house',
      'Tie-ins to drains or catch basins where needed',
      'Bed edging and turf restoration',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Read the slope', body: 'Your assessment shows where the ground falls toward the house and where runoff enters the lot.' },
      { title: 'Plan the new grade', body: 'We decide what gets cut, filled and redirected, and where the water ends up, in a fixed scope.' },
      { title: 'Reshape and restore', body: 'Our crew regrades, compacts, ties in any drains and restores turf and beds.' },
    ],
    faqs: [
      { q: 'Isn’t grading just adding dirt?', a: 'No. Piling soil against the house can make things worse if it traps water or covers the slab edge. Good grading moves water somewhere useful, so it’s planned around an outlet.' },
      { q: 'Do I need grading or a French drain?', a: 'If the ground slopes the wrong way, grading fixes the cause. If water also soaks in from the soil or the lot is too flat to move it far, a drain carries it the rest of the way. Many yards need both.' },
      { q: 'Can grading help with my foundation?', a: 'Keeping water from pooling at the slab helps reduce the wet–dry swings in Houston clay next to the foundation. It doesn’t repair a foundation; that’s a job for a foundation specialist.' },
      { q: 'What about water from my neighbor’s yard?', a: 'A swale or drain along the property line can intercept that water before it reaches your house. Your plan shows where to catch it and where to send it.' },
    ],
    related: ['french-drain-installation-houston', 'dry-creek-bed-houston', 'downspout-catch-basin-houston'],
  },
  {
    slug: 'downspout-catch-basin-houston',
    name: 'Downspouts & catch basins',
    navName: 'Downspouts & catch basins',
    group: 'install',
    icon: 'i-downspout',
    photo: 'downspout-catch-basin',
    diagram: 'downspout',
    metaTitle: 'Downspout Drainage & Catch Basins in Houston',
    metaDescription:
      'Buried downspout lines and catch basins that carry roof water away from your Houston home’s slab. Planned for your property, installed by our own crew.',
    eyebrow: 'Downspouts & catch basins · Houston, TX',
    headline: ['Your roof sheds thousands', 'of gallons. Send them away.'],
    lede: 'Every inch of rain on every square foot of roof is 0.623 gallons, and all of it leaves through your downspouts. We pipe it underground and away from the slab.',
    summary: 'Capture roof water and pipe it underground, away from the slab.',
    intro: [
      'Most downspouts end a foot from the house. In a three-inch Houston rain, a 2,400 sq ft roof sheds about 4,500 gallons, and each downspout dumps its share right at the foundation. The soil there gets soaked, beds wash out, and water finds its way toward the slab, the garage and the patio. Gutters that overflow add even more water at the wall.',
      'A buried downspout system fixes the source. Each downspout connects to a catch basin or a solid pipe that runs underground on a steady slope to a safe outlet: the curb, a pop-up emitter in a lower part of the yard, or a sump basin. Catch basins along the way also collect water from low spots and beds. Each line is sized for the roof area it drains.',
      'Solid pipe matters here. Roof water should travel in a closed line until it’s far from the house, not leak out along the way. We plan the runs from your roof and your yard, then our crew installs, connects and water-tests every line. If you already have buried lines that back up, drain cleaning or hydro jetting may restore them before anything new is needed.',
    ],
    signs: [
      'Downspouts dump water right at the foundation',
      'Splash blocks wash out or shift',
      'Gutters overflow in heavy rain',
      'Beds below downspouts flood or erode',
      'Water reaches the garage or patio door',
      'Above-ground extensions you trip over or mow around',
    ],
    howItWorks: [
      { title: 'Downspouts connect below grade', body: 'Each downspout drops into an adapter or catch basin set at ground level.' },
      { title: 'Catch basins collect more', body: 'Grated basins also take water from low spots, beds and walkways along the run.' },
      { title: 'Solid pipe carries it', body: 'A closed, sloped line moves roof water underground without leaking it near the house.' },
      { title: 'It exits at an outlet', body: 'The line ends at the curb, a pop-up emitter or a sump basin, away from the slab.' },
    ],
    included: [
      'Downspout connections and adapters',
      'Catch basins with grates',
      'Solid buried pipe on a steady slope',
      'Outlet to the curb, an emitter or a sump',
      'Turf and bed restoration over the lines',
      'Water test of every downspout',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Count the water', body: 'Your assessment looks at roof size, downspout locations and where each one sends water today.' },
      { title: 'Plan the runs', body: 'We route each line to a basin and an outlet, and set a fixed install scope.' },
      { title: 'Connect and test', body: 'Our crew trenches, lays and connects the pipe, restores the yard and runs water down every downspout.' },
    ],
    faqs: [
      { q: 'How much water comes off my roof?', a: 'About 0.623 gallons per square foot per inch of rain. A 2,400 sq ft roof sheds roughly 4,500 gallons in a three-inch storm. The runoff calculator on our site runs the numbers for your roof.' },
      { q: 'Why solid pipe instead of perforated?', a: 'Roof water should stay in a closed line until it’s well away from the house. Perforated pipe would let it seep out along the way, often right where you don’t want it.' },
      { q: 'Can downspouts tie into a French drain?', a: 'They can share an outlet, but roof water is usually best kept in its own solid line. Your plan decides how the systems connect.' },
      { q: 'What keeps the lines from clogging?', a: 'Clean gutters and grated basins catch most debris. If a line slows over time, drain cleaning or hydro jetting clears it without digging.' },
    ],
    related: ['french-drain-installation-houston', 'channel-drain-houston', 'drain-cleaning-services-houston'],
  },
  {
    slug: 'channel-drain-houston',
    name: 'Channel & surface drains',
    navName: 'Channel & surface drains',
    group: 'install',
    icon: 'i-channel',
    photo: 'surface-drain',
    metaTitle: 'Channel & Surface Drains in Houston, TX',
    metaDescription:
      'Channel drains and surface drains for Houston patios, driveways and low spots. Standing water collected and piped to a safe outlet by our own crew.',
    eyebrow: 'Channel & surface drains · Houston, TX',
    headline: ['Low spots and patios', 'that finally drain.'],
    lede: 'Surface drains catch water where it pools. Channel drains catch it in a line across patios and driveways before it reaches the house.',
    summary: 'Clear standing water from low spots, patios and driveways.',
    intro: [
      'Some water problems are about hard surfaces. A patio poured with too little slope, a driveway that tips toward the garage, or a walkway that blocks water from leaving a bed can all hold standing water or send it toward a door. On Houston’s flat lots, there’s often no room to fix it by regrading alone. Water that sits at a threshold eventually finds its way inside.',
      'Surface drains and channel drains collect water at the surface. A surface drain is a grated basin set at a low spot in the lawn or a bed. A channel drain is a long, narrow trench with a grate, set flush with a patio, walkway or driveway so it catches water along its whole length. Both connect to solid pipe that carries the water to an outlet.',
      'Placement is everything: the grate has to sit at the true low point and the pipe has to keep falling all the way to the outlet. We plan both from your assessment, then our crew cuts in, sets and connects the drains and restores the surface around them. Drains can tie into new or existing downspout lines so everything leaves the lot through one outlet.',
    ],
    signs: [
      'Puddles that sit on the patio after rain',
      'Driveway runoff heading for the garage',
      'Low spots in the lawn that never dry',
      'Water pooling at a door threshold',
      'Beds boxed in by walks that hold water',
    ],
    howItWorks: [
      { title: 'Grates catch surface water', body: 'Water runs to a grate set at the low point or across the path of the flow.' },
      { title: 'Channels catch whole edges', body: 'A channel drain spans a patio or driveway edge and takes water along its full length.' },
      { title: 'Solid pipe moves it', body: 'Each drain connects to a sloped, closed line underground.' },
      { title: 'Water exits safely', body: 'The line ends at the curb, a pop-up emitter or a sump, away from the house.' },
    ],
    included: [
      'Surface drain basins with grates',
      'Channel drains for patios, walks and drives',
      'Solid buried pipe to the outlet',
      'Connection to existing drains where it fits',
      'Surface and turf restoration',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Find the low points', body: 'Your assessment shows where water stands, where it comes from and where it can leave.' },
      { title: 'Place the drains', body: 'We set grate locations, pipe routes and the outlet, and agree a fixed install scope.' },
      { title: 'Install and finish', body: 'Our crew cuts in and sets the drains, connects the pipe, restores the surface and tests it with water.' },
    ],
    faqs: [
      { q: 'What’s the difference between a channel drain and a surface drain?', a: 'A surface drain is a single grated basin at a low spot. A channel drain is a long, narrow grate that catches water along a line, like the edge of a patio or across a driveway.' },
      { q: 'Can you add a drain to an existing patio or driveway?', a: 'Often, yes. A channel drain can be cut into concrete along an edge or a joint. Your plan covers what gets cut and how it’s finished.' },
      { q: 'Do grates clog?', a: 'Leaves and mulch can cover them. A quick sweep keeps them open, and drain cleaning clears anything that gets into the line.' },
      { q: 'Will the grates handle a car?', a: 'Driveway channels use grates rated for vehicle traffic. Lawn and patio drains use lighter grates suited to foot traffic.' },
    ],
    related: ['downspout-catch-basin-houston', 'french-drain-installation-houston', 'sump-pump-installation-houston'],
  },
  {
    slug: 'dry-creek-bed-houston',
    name: 'Dry creek beds & swales',
    navName: 'Dry creek beds & swales',
    group: 'install',
    icon: 'i-creek',
    photo: 'dry-creek',
    metaTitle: 'Dry Creek Beds & Rock Swales in Houston',
    metaDescription:
      'Dry creek beds and rock swales that carry runoff across Houston yards in a channel that looks designed. Planned for your property, built by our own crew.',
    eyebrow: 'Dry creek beds & swales · Houston, TX',
    headline: ['Drainage you can see,', 'built to look designed.'],
    lede: 'A dry creek bed is a shallow, rock-lined channel that carries runoff across the yard. Dry most days, working hard in a storm.',
    summary: 'Carry runoff across the yard in a channel that looks designed.',
    intro: [
      'Some yards move a lot of water across the surface: runoff from a neighbor’s lot, sheet flow off a long roof, or a side yard that funnels every storm toward the back. Burying all of that in pipe isn’t always the best answer, and leaving it to run across the lawn cuts ruts and washes out beds. Mulch ends up in the street and soil ends up against the slab.',
      'A dry creek bed gives that water a defined, armored path. It’s a shaped swale lined with fabric and river rock, sized to carry runoff in a storm and look like a landscape feature the rest of the time. Larger stone holds the edges, smaller stone fills the bed, and the channel ends at a drain, an outlet or the street.',
      'Because it’s on the surface, a creek bed has to be graded with care: steady fall, no low spots that hold water, and edges that won’t erode. We design it with the rest of your drainage plan, and our crew builds it to look finished, not dumped. Where runoff needs to go under a walkway or into the street, the creek bed hands off to buried pipe.',
    ],
    signs: [
      'Runoff cuts ruts across the lawn',
      'Water sheets across from a higher lot',
      'Side yards that act like a gutter in storms',
      'Beds and mulch that wash away',
      'Areas where buried pipe isn’t practical',
    ],
    howItWorks: [
      { title: 'A shaped channel', body: 'The swale is graded with steady fall so water keeps moving and nothing ponds.' },
      { title: 'Fabric and stone line it', body: 'Fabric separates the soil, and river rock armors the bed against erosion.' },
      { title: 'Edges hold the shape', body: 'Larger stone along the sides keeps the channel defined and stops the banks washing out.' },
      { title: 'It ends at an outlet', body: 'The creek bed drains to a catch basin, a pipe, a pop-up emitter or the street.' },
    ],
    included: [
      'Channel route and grade planned with your yard',
      'Excavation and shaping of the swale',
      'Landscape fabric under the stone',
      'River rock and edge stone',
      'Connection to a drain or outlet',
      'Turf and bed restoration along the edges',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Trace the flow', body: 'Your assessment shows where surface water enters the yard and the path it wants to take.' },
      { title: 'Design the channel', body: 'We set the route, width, fall, stone and outlet, and agree a fixed install scope.' },
      { title: 'Build it to last', body: 'Our crew shapes the swale, lays fabric and stone, ties in the outlet and restores the yard around it.' },
    ],
    faqs: [
      { q: 'Is a dry creek bed just decoration?', a: 'No. It’s a drainage channel sized to carry runoff. It just happens to look like landscaping when it’s dry.' },
      { q: 'Does it hold standing water?', a: 'It shouldn’t. A properly graded creek bed keeps falling to its outlet, so it drains after the rain stops.' },
      { q: 'Can a dry creek bed replace a French drain?', a: 'They do different jobs. A creek bed carries surface runoff. A French drain also collects water from the soil. Some yards use both, with the creek bed feeding the drain.' },
      { q: 'What about mosquitoes?', a: 'Water that keeps moving and drains out doesn’t give mosquitoes time to breed. That’s one reason the grade has to be right.' },
    ],
    related: ['grading-drainage-houston', 'french-drain-installation-houston', 'channel-drain-houston'],
  },
  {
    slug: 'culvert-installation-houston',
    name: 'Culvert installation',
    navName: 'Culvert installation',
    group: 'install',
    icon: 'i-culvert',
    photo: 'culvert-installation',
    diagram: 'culvert',
    metaTitle: 'Driveway Culvert Installation in Houston',
    metaDescription:
      'Driveway culverts sized and set to the ditch flow line for Houston open-ditch streets. Planned for your property, installed by our own Houston crew.',
    eyebrow: 'Culvert installation · Houston, TX',
    headline: ['Culverts that keep', 'the ditch moving.'],
    lede: 'On an open-ditch street, the pipe under your driveway is part of the street’s drainage. Set it wrong and water backs up into your yard.',
    summary: 'Driveway culverts sized and set to the ditch so it keeps flowing.',
    intro: [
      'Many Houston-area neighborhoods drain to open roadside ditches instead of curb and gutter. Every driveway crosses that ditch over a culvert pipe, and every culvert along the street has to pass the same water. One undersized, crushed or badly set pipe acts like a dam, and the water backs up into the yards upstream. Because the ditch is shared, a bad culvert affects your neighbors too.',
      'Replacing a culvert is mostly about getting the levels right. The new pipe is sized to the ditch and set on the ditch’s flow line, so water passes straight through instead of ponding in front of it or dropping silt inside it. The pipe is bedded and backfilled in compacted lifts so the driveway above can carry a vehicle. The ends are finished so the bank doesn’t erode.',
      'Work in a public ditch or right-of-way can require a city or county permit, and rules vary by jurisdiction. We flag what applies to your street in your plan. Then our crew removes the old pipe, sets the new one and finishes the ends so the ditch flows cleanly. If your existing pipe is sound and only silted up, culvert cleaning may be all you need.',
    ],
    signs: [
      'Water backs up at your driveway after storms',
      'The culvert pipe is crushed, rusted or partly buried',
      'The driveway edge over the pipe is sinking',
      'Standing water in the ditch long after rain',
      'You’re widening or replacing a driveway over a ditch',
    ],
    howItWorks: [
      { title: 'Read the ditch', body: 'The flow line upstream and downstream sets the height the new pipe has to sit at.' },
      { title: 'Size the pipe', body: 'The culvert is matched to the ditch so it doesn’t choke the flow in a storm.' },
      { title: 'Bed and backfill it', body: 'The pipe sits on a prepared base and is backfilled in compacted lifts to carry traffic.' },
      { title: 'Finish the ends', body: 'Inlet and outlet are shaped so water enters and leaves without scouring the bank.' },
    ],
    included: [
      'Ditch grade and flow check',
      'Removal of the failed or undersized pipe',
      'New culvert pipe sized to the ditch',
      'Bedding and compacted backfill',
      'End finishing and ditch shaping at the driveway',
      'Permit guidance for your jurisdiction',
      '3-year parts & labor limited warranty',
    ],
    process: [
      { title: 'Review the ditch', body: 'Your assessment shows how water moves along your street and where the culvert holds it back.' },
      { title: 'Size and scope it', body: 'We set pipe size, length and grade, note any permit needs, and agree a fixed install scope.' },
      { title: 'Replace and finish', body: 'Our crew removes the old pipe, sets and backfills the new one, and finishes the ends.' },
    ],
    faqs: [
      { q: 'Who is responsible for my driveway culvert?', a: 'In many Houston-area open-ditch neighborhoods the homeowner is responsible for the culvert under their driveway, while the ditch itself may be maintained by the city or county. Rules vary, and your plan covers what applies to your street.' },
      { q: 'Why does the culvert’s height matter so much?', a: 'A pipe set too high acts like a dam and backs water up. One set too low fills with silt. Matching it to the ditch flow line keeps the whole street draining.' },
      { q: 'Do I need a permit?', a: 'Work in a public ditch or right-of-way can require a city or county permit. We flag it in your plan before work is scheduled.' },
      { q: 'Can my culvert be cleaned instead of replaced?', a: 'If the pipe is sound and just full of sediment, yes. Culvert cleaning restores flow without replacement. If it’s crushed, rusted through or set wrong, replacement is the lasting fix.' },
    ],
    related: ['culvert-cleaning-houston', 'stormwater-cleaning-houston', 'grading-drainage-houston'],
  },
  {
    slug: 'drain-cleaning-services-houston',
    name: 'Drain cleaning',
    navName: 'Drain cleaning',
    group: 'maintain',
    icon: 'i-grate',
    diagram: 'hydro-jet',
    metaTitle: 'Yard Drain Cleaning in Houston, TX',
    metaDescription:
      'Yard drain, catch basin and downspout line cleaning in Houston. Silt, leaves and roots cleared and lines flushed to the outlet, whoever installed them.',
    eyebrow: 'Drain cleaning · Houston, TX',
    headline: ['A clogged drain is', 'no drain at all.'],
    lede: 'Silt, leaves, mulch and roots slowly fill yard drains until the yard floods like the system isn’t there. We clear them and flush them to the outlet.',
    summary: 'Silt, leaves and roots cleared from yard drains and basins.',
    intro: [
      'Even a well-built drainage system slows down over time. Grass clippings and leaves wash into catch basins, silt settles in low sections of pipe, and roots find their way into joints. The first sign is usually a basin that holds water or a pop-up emitter that never pops up during a storm. Water that should leave the yard sits in the lawn instead.',
      'Drain cleaning restores the flow. We clear debris out of basins and grates, then clean the lines themselves: mechanically for light blockages, or with hydro jetting when roots and packed sediment need more. Then we flush the system and confirm water reaches the outlet at full flow. Pop-up emitters are checked and cleared so they open and close freely, and grates go back on clean.',
      'We clean drainage systems no matter who installed them. If we find a line that’s crushed, separated or sloped the wrong way, we’ll tell you plainly and include what it would take to fix in a written scope. A clean system before hurricane season starts on June 1 is one of the simplest ways to be ready for heavy rain, and it beats finding the clog in the middle of a storm.',
    ],
    signs: [
      'Catch basins hold water instead of draining',
      'Pop-up emitters stay closed during rain',
      'Gutters overflow even when they’re clean',
      'A drain that used to work now floods',
      'Water bubbling back up out of grates',
    ],
    howItWorks: [
      { title: 'Open the basins', body: 'Grates come off and leaves, mulch and silt are removed from every basin.' },
      { title: 'Clear the line', body: 'Light clogs are cleared mechanically; roots and packed silt get hydro jetting.' },
      { title: 'Flush to the outlet', body: 'Water is run through the system until it reaches the outlet at full flow.' },
      { title: 'Note what we find', body: 'Damaged or misgraded sections are flagged so you know what’s cleaning and what’s repair.' },
    ],
    included: [
      'Catch basin and grate clean-out',
      'Yard drain and downspout line clearing',
      'Hydro jetting where the blockage calls for it',
      'Pop-up emitter service',
      'Flush and flow check to the outlet',
      'Plain-English notes on any damaged sections',
    ],
    process: [
      { title: 'Inspect the problem', body: 'We check which drains are slow and inspect the inlets, lines and outlet at your property.' },
      { title: 'Scope the cleaning', body: 'We confirm what gets cleaned and how, and agree the scope before the crew comes out.' },
      { title: 'Clean and verify', body: 'Our crew clears the basins and lines, flushes the system and checks it at the outlet.' },
    ],
    faqs: [
      { q: 'How often should yard drains be cleaned?', a: 'It depends on your trees and soil. A good habit is checking grates and basins before hurricane season starts on June 1 and again after the heavy leaf drop in fall.' },
      { q: 'Do you clean drains you didn’t install?', a: 'Yes. We clean and service existing yard drainage systems no matter who built them.' },
      { q: 'What if cleaning doesn’t fix it?', a: 'Sometimes a line is crushed, separated or sloped wrong. We’ll tell you what we found and what a repair would involve, in writing, before anything else is done.' },
      { q: 'Can I clean my own drains?', a: 'Clearing grates and basins by hand helps a lot. Clearing buried lines usually needs a cable machine or a jetter.' },
    ],
    related: ['hydro-jetting-services-houston', 'stormwater-cleaning-houston', 'downspout-catch-basin-houston'],
  },
  {
    slug: 'stormwater-cleaning-houston',
    name: 'Stormwater cleaning',
    navName: 'Stormwater cleaning',
    group: 'maintain',
    icon: 'i-storm',
    diagram: 'yard',
    metaTitle: 'Stormwater Line & Inlet Cleaning in Houston',
    metaDescription:
      'Storm drain, inlet and stormwater line cleaning for Houston homes and small properties. Restore full capacity before hurricane season arrives.',
    eyebrow: 'Stormwater cleaning · Houston, TX',
    headline: ['Full capacity before', 'the heavy rain arrives.'],
    lede: 'A storm line half full of sediment has half its capacity, and you find out in the worst storm of the year. We clean inlets and lines back to full flow.',
    summary: 'Storm lines and inlets cleaned out before the heavy rain.',
    intro: [
      'Stormwater systems are built for the big storm, which means they sit idle most of the year collecting what washes in. Sediment settles in inlets and low sections of pipe, leaves pack the grates, and the system quietly loses capacity until a Gulf storm drops inches of rain in a few hours and the water has nowhere to go. Nobody notices until then.',
      'Stormwater cleaning puts that capacity back. We clear inlets and grates, clean the lines through to their outlet, and remove the sediment rather than pushing it further down. On residential lots and smaller commercial properties, that’s often the difference between a system that copes and one that backs up. Grates go back seated and clear, and we check that each outlet is open and not buried by soil or grass.',
      'The best time is before hurricane season starts on June 1, and again after a major storm washes new sediment in. If we find damaged pipe or a section that holds water, we note it and include the repair in a written scope. Public storm drains in the street belong to the city or county; we work on the inlets and lines on your property.',
    ],
    signs: [
      'Inlets or grates packed with leaves and silt',
      'Runoff pools at inlets after moderate rain',
      'Sediment visible at outlets or in the pipe',
      'It’s been years since the system was cleaned',
      'Hurricane season is coming',
    ],
    howItWorks: [
      { title: 'Clear the inlets', body: 'Grates and inlet boxes are opened and emptied of leaves, trash and silt.' },
      { title: 'Clean the lines', body: 'Pipes are cleaned through to the outlet with the right tool for the buildup.' },
      { title: 'Remove the sediment', body: 'Material is pulled out of the system, not just flushed further down the line.' },
      { title: 'Check the outlet', body: 'We confirm water leaves freely and note anything that needs repair.' },
    ],
    included: [
      'Inlet and grate clean-out',
      'Stormwater line cleaning',
      'Sediment and debris removal',
      'Outlet check',
      'Notes on damaged or low sections',
      'Pre-hurricane-season scheduling',
    ],
    process: [
      { title: 'Review the system', body: 'We inspect your property to locate the inlets, lines and outlets and identify where water is backing up.' },
      { title: 'Scope the work', body: 'We confirm which inlets and lines get cleaned and agree the scope.' },
      { title: 'Clean and confirm', body: 'Our crew clears inlets and lines, removes the sediment and checks the outlet.' },
    ],
    faqs: [
      { q: 'When is the best time for stormwater cleaning?', a: 'Before the Atlantic hurricane season starts on June 1, and again after any major storm that washes sediment into the system.' },
      { q: 'Do you work on commercial properties?', a: 'We focus on residential drainage and also serve smaller commercial properties. Call or text to talk through your site.' },
      { q: 'What’s the difference from drain cleaning?', a: 'Drain cleaning focuses on yard drains, basins and downspout lines. Stormwater cleaning covers larger inlets and storm lines that serve a whole property.' },
      { q: 'Do you clean city storm drains?', a: 'No. Public storm drains are maintained by the city or county. Keeping the inlet in front of your home clear of leaves still helps your street drain.' },
    ],
    related: ['drain-cleaning-services-houston', 'culvert-cleaning-houston', 'hydro-jetting-services-houston'],
  },
  {
    slug: 'culvert-cleaning-houston',
    name: 'Culvert cleaning',
    navName: 'Culvert cleaning',
    group: 'maintain',
    icon: 'i-ring',
    diagram: 'culvert',
    metaTitle: 'Driveway Culvert Cleaning in Houston, TX',
    metaDescription:
      'Silted-up driveway culverts cleared end to end so ditch water flows again. Houston culvert cleaning from a family-owned drainage team.',
    eyebrow: 'Culvert cleaning · Houston, TX',
    headline: ['See daylight through', 'your culvert again.'],
    lede: 'Driveway culverts fill up slowly, a little silt every storm. We clear them end to end and open up the inlet and outlet so the ditch can flow.',
    summary: 'Full flow restored under your driveway, end to end.',
    intro: [
      'On an open-ditch street, the culvert under your driveway passes every gallon that flows along the ditch. Each storm leaves a little sediment behind, grass grows in from the ends, and debris catches on whatever is already there. Eventually the pipe is half full and water backs up into the yard every time it rains. Neighbors upstream can feel it too.',
      'If the pipe itself is sound, cleaning restores it without the cost of replacement. We clear the culvert end to end, removing packed silt, debris and vegetation, using hydro jetting where the buildup is heavy. Then we open up the inlet and outlet so water can enter and leave the pipe freely. Material is removed, not just pushed further down the ditch.',
      'While we’re there we check the pipe’s condition. If it’s crushed, rusted through or set at the wrong height for the ditch, cleaning won’t last, and we’ll tell you so and outline what a replacement would involve. We also point out problems we can see along the ditch near your driveway, like a neighbor’s blocked pipe or a low spot that holds water, so you know whether cleaning your culvert will be enough on its own.',
    ],
    signs: [
      'You can’t see daylight through the culvert',
      'Water ponds on one side of the driveway',
      'Silt, grass or debris blocks the pipe ends',
      'The ditch drains slower than it used to',
      'Water sits in the ditch long after rain',
    ],
    howItWorks: [
      { title: 'Check the pipe', body: 'We confirm the culvert is sound enough to clean rather than replace.' },
      { title: 'Clear end to end', body: 'Silt and debris are removed through the full length, with hydro jetting where needed.' },
      { title: 'Open the ends', body: 'Inlet and outlet are cleared of grass and sediment so water enters and exits freely.' },
      { title: 'Confirm the flow', body: 'We check that water passes through and report the pipe’s condition.' },
    ],
    included: [
      'Full-length pipe clearing',
      'Hydro jetting for packed sediment',
      'Inlet and outlet clean-up',
      'Condition check of the pipe',
      'Replacement guidance if the pipe has failed',
    ],
    process: [
      { title: 'Inspect the culvert', body: 'We inspect both ends of the culvert and check the obstruction before choosing the cleaning method.' },
      { title: 'Confirm the approach', body: 'We decide whether it’s a cleaning job or a replacement and agree the scope.' },
      { title: 'Clear and check', body: 'Our crew clears the pipe, opens the ends and confirms the ditch flows through.' },
    ],
    faqs: [
      { q: 'How do I know if my culvert needs cleaning or replacing?', a: 'If the pipe is intact and just full of sediment, cleaning restores it. If it’s crushed, rusted through or set at the wrong height, replacement is the lasting fix. We tell you which after looking at it.' },
      { q: 'How often do culverts need cleaning?', a: 'It depends on how much sediment your ditch carries. Looking through the pipe before hurricane season is a simple check: if you can’t see daylight, it’s time.' },
      { q: 'Can I clean it myself?', a: 'Clearing grass and debris from the ends helps. Packed sediment inside the pipe usually needs a jetter.' },
      { q: 'Will cleaning fix flooding on my street?', a: 'It restores your culvert’s share of the ditch flow. If neighboring culverts or the ditch itself are blocked, water can still back up; we’ll point out what we see.' },
    ],
    related: ['culvert-installation-houston', 'hydro-jetting-services-houston', 'stormwater-cleaning-houston'],
  },
  {
    slug: 'hydro-jetting-services-houston',
    name: 'Hydro jetting',
    navName: 'Hydro jetting',
    group: 'maintain',
    icon: 'i-jet',
    diagram: 'hydro-jet',
    metaTitle: 'Hydro Jetting for Drain Lines in Houston',
    metaDescription:
      'Hydro jetting at 3,000–8,000 PSI clears roots, silt and buildup from Houston drain and stormwater lines without digging up your yard.',
    eyebrow: 'Hydro jetting · Houston, TX',
    headline: ['High-pressure water.', 'No digging.'],
    lede: 'A snake pokes a hole through a clog. Hydro jetting scours the pipe wall clean, cutting roots and flushing sediment out to the outlet.',
    summary: '3,000–8,000 PSI water clears roots and buildup. No digging.',
    intro: [
      'When a drain line is packed with roots, silt or mineral buildup, a cable machine usually just punches a path through the middle. Water flows again for a while, then the line clogs at the same spot. On a buried yard drain, the alternative used to be digging it up. Many of those lines can be cleaned instead, through a cleanout, catch basin or outlet.',
      'Hydro jetting cleans the full inside of the pipe. A specialized nozzle on a high-pressure hose sends water at 3,000 to 8,000 PSI, matched to the blockage and the condition of the pipe. Rear-facing jets scour the walls and pull the nozzle forward while a front jet cuts through roots and packed material, and everything is flushed out toward the outlet.',
      'Pressure is a judgment call. Sound pipe can take a strong clean, but a cracked or brittle line needs a gentler pass, or a repair instead. We check the line before jetting and tell you plainly if a section needs more than cleaning. Jetting works on French drains, downspout lines, storm lines and culverts, wherever we can get the hose into the pipe.',
    ],
    signs: [
      'Roots have grown into a drain line',
      'A line clogs again soon after being snaked',
      'Heavy sediment in French drains or storm lines',
      'Slow drainage across the whole system',
      'A drain that worked for years now backs up',
    ],
    howItWorks: [
      { title: 'Pressure matched to pipe', body: '3,000–8,000 PSI, set by the blockage and the condition of the line.' },
      { title: 'Rear jets scour the walls', body: 'Backward-facing jets clean the pipe wall and pull the nozzle up the line.' },
      { title: 'The front jet cuts', body: 'A forward jet breaks up roots and packed sediment ahead of the nozzle.' },
      { title: 'Debris flushes out', body: 'Everything loosened is carried out toward the outlet, leaving the full pipe diameter.' },
    ],
    included: [
      '3,000–8,000 PSI jetting matched to your line',
      'Root cutting and sediment removal',
      'Full-length flushing to the outlet',
      'Flow check after cleaning',
      'Notes on any damaged sections',
    ],
    process: [
      { title: 'Inspect the line', body: 'We inspect the slow line, trace its route and check the outlet before cleaning.' },
      { title: 'Choose the approach', body: 'We decide whether jetting is right for the pipe and agree the scope.' },
      { title: 'Jet and verify', body: 'Our crew jets the line, flushes it to the outlet and confirms full flow.' },
    ],
    faqs: [
      { q: 'Is hydro jetting safe for my pipes?', a: 'For sound pipe, yes. That’s why we match the pressure to the line instead of running everything at maximum. If a line is already broken, we’ll tell you before jetting it.' },
      { q: 'Hydro jetting or snaking: what’s the difference?', a: 'A snake punches a path through a clog. Jetting cleans the whole inside of the pipe, so roots and sediment are less likely to come right back.' },
      { q: 'Can you jet a French drain?', a: 'Yes, when there’s access to the pipe. Jetting is one of the main ways to restore a French drain that has slowed from silt or roots.' },
      { q: 'Will roots grow back?', a: 'Roots that found a way in once can return. Jetting clears them; repairing the joint or crack they came through is the longer-term fix.' },
    ],
    related: ['drain-cleaning-services-houston', 'stormwater-cleaning-houston', 'culvert-cleaning-houston'],
  },
  {
  "slug": "rootrerouter",
  "name": "Root Re-Router",
  "navName": "Root Re-Router",
  "group": "maintain",
  "icon": "i-ring",
  "photo": "root-rerouter",
  "metaTitle": "Root Re-Router Soil Treatment in Houston",
  "metaDescription": "Root Re-Router from Flood Mitigators: soil and root-zone treatment for Houston landscapes. Learn where it fits alongside drainage and landscape care.",
  "eyebrow": "Root Re-Router · Houston, TX",
  "headline": [
    "Healthier soil.",
    "A better root zone."
  ],
  "lede": "Root Re-Router is our soil and root-zone treatment for trees, turf and ornamental plants. Talk with the team about whether it belongs in your landscape-care plan.",
  "summary": "Soil and root-zone care for trees, turf and planted areas.",
  "intro": [
    "Healthy roots depend on the conditions around them: moisture, oxygen, soil structure and nutrients. Root Re-Router is a soil treatment offered by Flood Mitigators to support that root environment in Houston landscapes.",
    "Our current product information describes beneficial soil biology and improved access to moisture and nutrients. We assess the planted area and discuss the treatment, application and care that suit it.",
    "Root-zone care and drainage solve different problems. A treatment does not repair a broken pipe, remove a blockage or guarantee that roots will avoid a foundation. We look at drainage, soil moisture and the condition of the landscape together."
  ],
  "signs": [
    "Trees or planted areas showing stress",
    "Poor establishment of new turf or ornamental plants",
    "Uneven moisture around the root zone",
    "Questions about roots near drains or the foundation",
    "A landscape-care plan that needs soil-specific advice"
  ],
  "howItWorks": [
    {
      "title": "Review the landscape",
      "body": "Tell us about the trees, turf, soil conditions and problems you are seeing."
    },
    {
      "title": "Check the moisture pattern",
      "body": "Consider wet spots, dry areas and nearby drainage before choosing a treatment."
    },
    {
      "title": "Plan the application",
      "body": "The team explains where and how Root Re-Router would be applied."
    },
    {
      "title": "Coordinate ongoing care",
      "body": "Keep soil treatment, irrigation and drainage maintenance working together."
    }
  ],
  "included": [
    "A discussion of your landscape and root-zone concerns",
    "Review of moisture and drainage conditions",
    "Treatment recommendations appropriate to the planted area",
    "An explanation of application and follow-up care",
    "A separate scope for any drainage repair that is needed"
  ],
  "process": [
    {
      "title": "Describe the problem",
      "body": "Share photos and your property address with our team."
    },
    {
      "title": "Review the options",
      "body": "Discuss whether soil treatment, drainage work or further specialist advice is appropriate."
    },
    {
      "title": "Plan the work",
      "body": "Agree on the application and care instructions before service begins."
    }
  ],
  "faqs": [
    {
      "q": "Does Root Re-Router replace drainage work?",
      "a": "No. Soil treatment and drainage do different jobs. A blocked or damaged drain needs the appropriate cleaning or repair."
    },
    {
      "q": "Will it repair root damage to a pipe or foundation?",
      "a": "No. Existing pipe damage or structural concerns need their own assessment. We can discuss drainage work, and a qualified structural professional should review foundation damage."
    },
    {
      "q": "What plants is the service intended for?",
      "a": "Our product information discusses trees, turf and ornamental plants. Ask the team about suitability for your particular landscape."
    },
    {
      "q": "How do I get application and product details?",
      "a": "Call or text Flood Mitigators with your address, photos and the plants you want to treat. Ask for the current product and application information before scheduling."
    }
  ],
  "related": [
    "french-drain-installation-houston",
    "hydro-jetting-services-houston",
    "grading-drainage-houston"
  ]
},
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const installServices = services.filter((s) => s.group === 'install');
export const maintainServices = services.filter((s) => s.group === 'maintain');
export const servicePath = (s: Pick<Service, 'slug'>) => `/${s.slug}/`;
