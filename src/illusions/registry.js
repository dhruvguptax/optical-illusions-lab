import Ebbinghaus from './Ebbinghaus'
import CafeWall from './CafeWall'
import ColorAssimilation from './ColorAssimilation'
import MullerLyer from './MullerLyer'
import HermannGrid from './HermannGrid'
import PonzoIllusion from './PonzoIllusion'

const illusions = {
    'muller-lyer': {
        id: 'muller-lyer',
        title: 'Müller-Lyer Illusion',
        description: 'Two lines of equal length appear different because of inward vs outward arrow fins at their ends. The fins trick your brain into extending or shortening the perceived line length.',
        component: MullerLyer,
        accentColor: 'cyan',
    },
    'hermann-grid': {
        id: 'hermann-grid',
        title: 'Hermann Grid Illusion',
        description: 'Ghostly gray dots appear at the intersections of white grid lines between black squares. When you look directly at an intersection, the dot vanishes. This is caused by lateral inhibition in your retinal ganglion cells.',
        component: HermannGrid,
        accentColor: 'pink',
    },
    'ponzo': {
        id: 'ponzo',
        title: 'Ponzo Illusion',
        description: 'Two identical horizontal lines placed between converging rails appear to be different lengths. The top line looks longer because your brain interprets the converging lines as depth cues, like railway tracks receding into the distance.',
        component: PonzoIllusion,
        accentColor: 'emerald',
    },
    'ebbinghaus': {
        id: 'ebbinghaus',
        title: 'Ebbinghaus Illusion',
        description: 'A circle surrounded by larger circles appears smaller than an identical circle surrounded by smaller ones. Your brain judges size relative to nearby objects.',
        component: Ebbinghaus,
        accentColor: 'violet',
    },
    'cafe-wall': {
        id: 'cafe-wall',
        title: 'Café Wall Illusion',
        description: 'Parallel horizontal lines appear to slope and converge due to offset rows of alternating dark and light tiles with thin mortar lines between them.',
        component: CafeWall,
        accentColor: 'cyan',
    },
    'color-assimilation': {
        id: 'color-assimilation',
        title: 'Color Assimilation Illusion',
        description: 'Identical background colors appear different when overlaid with colored line patterns. The brain blends the stripe color into the background perception.',
        component: ColorAssimilation,
        accentColor: 'amber',
    },
}

export const illusionList = Object.values(illusions)

export default illusions
