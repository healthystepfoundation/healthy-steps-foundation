import { image, list, text, textarea, video, media } from '../fields';
import type { ContentItem, FieldGroup, ListField, MediaValue, PageSchema } from '../types';

/**
 * The Gallery page: one "chapter" per outreach, each an optional video plus a
 * photo grid.
 *
 * The chapters are fixed slots rather than a list of events because a list row
 * cannot hold a list of its own (the editor's lists are one level deep). The
 * page sorts the slots by date, newest first, so staff never have to shuffle
 * content between slots: to feature a new outreach, overwrite the oldest slot.
 * Adding a slot means adding its keys here and its number to `EVENT_SLOTS`.
 */
export const EVENT_SLOTS = [1, 2, 3, 4] as const;
export type EventSlot = (typeof EVENT_SLOTS)[number];

export type GalleryContent = {
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroImage: MediaValue;

  event1Title: string;
  event1Date: string;
  event1Place: string;
  event1Text: string;
  event1Video: MediaValue;
  event1Poster: MediaValue;
  event1VideoCaption: string;
  event1Photos: ContentItem[];

  event2Title: string;
  event2Date: string;
  event2Place: string;
  event2Text: string;
  event2Video: MediaValue;
  event2Poster: MediaValue;
  event2VideoCaption: string;
  event2Photos: ContentItem[];

  event3Title: string;
  event3Date: string;
  event3Place: string;
  event3Text: string;
  event3Video: MediaValue;
  event3Poster: MediaValue;
  event3VideoCaption: string;
  event3Photos: ContentItem[];

  event4Title: string;
  event4Date: string;
  event4Place: string;
  event4Text: string;
  event4Video: MediaValue;
  event4Poster: MediaValue;
  event4VideoCaption: string;
  event4Photos: ContentItem[];
};

const HV = '/images/events/2026-10-10-humble-vessel';
const UW = '/images/events/2026-10-03-ujumbe-wa-upendo';
const MK = '/images/events/2026-11-21-makerere-kikoni';
const UW2 = '/images/events/2026-11-14-ujumbe-wa-upendo';

function photos(entries: [string, string][]): ContentItem[] {
  return entries.map(([src, alt]) => ({ photo: media(src, alt) }));
}

const defaults: GalleryContent = {
  heroEyebrow: 'Gallery',
  heroTitle: 'Moments from our outreaches',
  heroLead:
    'Photographs and video from our time with families and children in Uganda. Tap any photo to see it full size.',
  heroImage: media(
    `${HV}/girls-celebrate.jpg`,
    'Girls in school uniform raising their new gift bags in celebration at the Healthy Steps back-to-school outreach',
  ),

  event1Title: 'Back to School at Humble Vessel Medical Center',
  event1Date: '2026-10-10',
  event1Place: 'Humble Vessel Medical Center',
  event1Text:
    'The second of our three back-to-school outreaches was held with Humble Vessel Medical Center. Children went home with new backpacks, families received blankets and gift bags, the medical team spoke with mothers, and volunteers braided hair.',
  event1Video: media('/videos/outreach-2026-10-10-humble-vessel.mp4', ''),
  event1Poster: media(
    `${HV}/boy-backpack-thumbs-up.jpg`,
    'A smiling boy giving a thumbs up while holding his new black backpack',
  ),
  event1VideoCaption: 'Humble Vessel outreach · 1:00',
  event1Photos: photos([
    [`${HV}/humble-vessel-sign.jpg`, 'A mother holding her toddler and giving a thumbs up in front of the Humble Vessel Medical Center sign'],
    [`${HV}/boy-backpack-thumbs-up.jpg`, 'A smiling boy giving a thumbs up while holding his new black backpack'],
    [`${HV}/blanket-mother-daughter.jpg`, 'A mother smiling at her young daughter as she holds a new yellow blanket'],
    [`${HV}/mothers-clapping.jpg`, 'Mothers seated with their babies, clapping along during the outreach'],
    [`${HV}/hair-braiding.jpg`, 'A volunteer braiding a young girl’s hair'],
    [`${HV}/volunteer-with-toddler.jpg`, 'A Healthy Steps volunteer crouching beside a toddler holding a colourful blanket'],
    [`${HV}/gathering-wide.jpg`, 'Families seated in a long line along the clinic wall, waiting for the outreach to begin'],
    [`${HV}/nurse-speaking.jpg`, 'A medical team member in blue scrubs speaking to the gathered families'],
    [`${HV}/boy-new-backpack.jpg`, 'A boy in a blue jacket smiling with his new backpack'],
    [`${HV}/mother-baby-sling.jpg`, 'A smiling mother carrying her baby on her back in a blue sling'],
    [`${HV}/team-and-nurse.jpg`, 'Two Healthy Steps team members and a medical team member addressing the families'],
    [`${HV}/nurse-with-child.jpg`, 'A nurse handing something to a young boy'],
    [`${HV}/girl-pink-backpack.jpg`, 'A girl walking beside her mother wearing a new pink backpack'],
    [`${HV}/volunteer-with-family.jpg`, 'A Healthy Steps volunteer sitting with a mother and her children outside the clinic'],
    [`${HV}/girls-celebrate.jpg`, 'Girls in school uniform raising their new gift bags in celebration'],
    [`${HV}/children-gift-bags.jpg`, 'Children opening their gift bags among the trees'],
    [`${HV}/mother-baby-gifts.jpg`, 'A mother holding her baby and a gift bag outside the clinic'],
    [`${HV}/girl-blanket.jpg`, 'A girl carrying a new folded blanket in her arms'],
  ]),

  event2Title: 'Back to School with Ujumbe Wa Upendo',
  event2Date: '2026-10-03',
  event2Place: 'Ujumbe Wa Upendo',
  event2Text:
    'Our first back-to-school outreach of the season was hosted with Ujumbe Wa Upendo, whose name means "Message of Love". Children received backpacks, notebooks and gift bags, volunteers braided hair, and families were welcomed to a medical camp.',
  event2Video: media('/videos/outreach-2026-10-03-ujumbe-wa-upendo.mp4', ''),
  event2Poster: media(
    `${UW}/notebooks-thumbs-up.jpg`,
    'Children smiling and giving a thumbs up as they hold up their new notebooks',
  ),
  event2VideoCaption: 'Ujumbe Wa Upendo outreach · 2:48',
  event2Photos: photos([
    [`${UW}/notebooks-thumbs-up.jpg`, 'Children smiling and giving a thumbs up as they hold up their new notebooks'],
    [`${UW}/boys-laughing.jpg`, 'Two boys laughing together as they look at their gifts'],
    [`${UW}/braiding-smile.jpg`, 'A girl smiling while a volunteer braids her hair'],
    [`${UW}/children-new-backpacks.jpg`, 'A large group of children waving and wearing their new backpacks'],
    [`${UW}/two-boys-bags.jpg`, 'Two young boys sitting side by side holding their gift bags'],
    [`${UW}/team-welcome.jpg`, 'Healthy Steps team members welcoming the children seated under the tent'],
    [`${UW}/mothers-and-children.jpg`, 'Mothers and children sitting together and smiling with their gift bags'],
    [`${UW}/boy-blue-backpack.jpg`, 'A small boy holding up his new blue backpack'],
    [`${UW}/gathering-tent.jpg`, 'Children gathered on colourful mats under the outreach tent'],
    [`${UW}/volunteer-handing-gift.jpg`, 'A Healthy Steps volunteer handing a gift to a boy'],
    [`${UW}/mother-smiling.jpg`, 'A smiling mother with her children and their gift bags'],
    [`${UW}/hair-braiding.jpg`, 'A volunteer carefully braiding a young girl’s hair'],
    [`${UW}/volunteer-laughing.jpg`, 'A Healthy Steps volunteer laughing as she hands out gifts'],
    [`${UW}/backpacks-raised.jpg`, 'Children holding their new backpacks up high outside the house'],
    [`${UW}/volunteer-with-boy.jpg`, 'A volunteer handing a gift bag to a young boy on the porch'],
    [`${UW}/children-gift-bags.jpg`, 'Children looking inside their new gift bags'],
    [`${UW}/little-boy.jpg`, 'A little boy playing with a small toy'],
    [`${UW}/team.jpg`, 'The Healthy Steps team together under the outreach tent'],
  ]),

  // Slots 3 and 4 hold the November food distributions. The Makerere Kikoni
  // video arrived 2026-12-12 (Drive, compressed to 720p); slot 4 has no video,
  // so that chapter shows the story and photos only.
  event3Title: 'Food Distribution at Makerere Kikoni',
  event3Date: '2026-11-21',
  event3Place: 'Makerere Kikoni',
  event3Text:
    'Families in Makerere Kikoni came together to receive food bags packed with maize flour, cooking oil and other staples. Our team registered each family by name and spent time with mothers and their children as the bags were handed out.',
  event3Video: media('/videos/outreach-2026-11-21-makerere-kikoni.mp4', ''),
  event3Poster: media(
    `${MK}/families-with-food-bags.jpg`,
    'Women and mothers standing in a line with their green Healthy Steps food bags in front of the Healthy Steps banner',
  ),
  event3VideoCaption: 'Makerere Kikoni outreach · 1:26',
  event3Photos: photos([
    [`${MK}/families-with-food-bags.jpg`, 'Women and mothers standing in a line with their green Healthy Steps food bags in front of the Healthy Steps banner'],
    [`${MK}/volunteer-hugs-mother.jpg`, 'A Healthy Steps volunteer in a yellow T-shirt hugging a mother who carries her baby on her back and a food bag in her hand'],
    [`${MK}/mother-baby-food-bag.jpg`, 'A smiling mother carrying her baby on her back and a green food bag beside the Healthy Steps banner'],
    [`${MK}/group-by-banner.jpg`, 'Families gathered by the Healthy Steps banner, each holding a food bag'],
    [`${MK}/team-speaking-with-mothers.jpg`, 'A Healthy Steps team member talking with three women in the courtyard'],
    [`${MK}/registration-line.jpg`, 'Families queueing across the courtyard while team members check names on the list'],
    [`${MK}/walking-home.jpg`, 'Women walking home up a dirt road carrying their green food bags'],
    [`${MK}/volunteer-with-mother.jpg`, 'A Healthy Steps volunteer smiling beside a mother holding her child and a food bag'],
    [`${MK}/team-laughing.jpg`, 'Two Healthy Steps team members sharing a laugh during the outreach'],
    [`${MK}/food-bag-contents.jpg`, 'The contents of a food bag laid out: maize flour, cooking oil and other staples'],
    [`${MK}/mother-carrying-baby.jpg`, 'A young mother carrying her baby on her back in a sling'],
    [`${MK}/packing-food-bags.jpg`, 'Team members preparing rows of food bags on the veranda'],
    [`${MK}/checking-the-list.jpg`, 'Women checking their names on the registration list'],
    [`${MK}/handing-bag-to-child.jpg`, 'A volunteer handing a food bag down the steps to a small boy and his mother'],
    [`${MK}/food-bags-ready.jpg`, 'Rows of packed green food bags waiting on the veranda before the outreach'],
  ]),

  event4Title: 'Food Distribution with Ujumbe Wa Upendo',
  event4Date: '2026-11-14',
  event4Place: 'Ujumbe Wa Upendo',
  event4Text:
    'We returned to Ujumbe Wa Upendo for a food distribution. The team began in prayer, families were registered by name, and food bags with maize flour and other staples were handed out to each household.',
  event4Video: media('', ''),
  event4Poster: media(
    `${UW2}/girl-praying.jpg`,
    'A girl with her hands together in prayer among the gathered families',
  ),
  event4VideoCaption: '',
  event4Photos: photos([
    [`${UW2}/girl-praying.jpg`, 'A girl with her hands together in prayer among the gathered families'],
    [`${UW2}/team-prayer.jpg`, 'The Healthy Steps team standing arm in arm in prayer before the outreach'],
    [`${UW2}/gathering-at-gate.jpg`, 'Families gathered outside the Ujumbe Wa Upendo gate while the team addresses them'],
    [`${UW2}/calling-names.jpg`, 'A team member reading names from the list to a large crowd in the street'],
    [`${UW2}/crowd-at-tent.jpg`, 'A large crowd of families waiting in the courtyard beside the outreach tent'],
    [`${UW2}/bags-from-car.jpg`, 'A team member lifting green food bags out of a car boot'],
    [`${UW2}/team-with-families.jpg`, 'Healthy Steps team members standing with families holding their food bags in the street'],
    [`${UW2}/prayer-children.jpg`, 'Children and mothers bowing their heads in prayer outside Ujumbe Wa Upendo'],
    [`${UW2}/flour-packet.jpg`, 'A team member holding up a packet of maize flour from the food bags'],
    [`${UW2}/team-with-recipient.jpg`, 'Two team members smiling with a man holding his food bag'],
    [`${UW2}/woman-two-bags.jpg`, 'A young woman lifting two full food bags'],
    [`${UW2}/team-at-car.jpg`, 'Team members unloading food bags from the car'],
    [`${UW2}/seated-under-tent.jpg`, 'Women seated on plastic chairs under the outreach tent'],
    [`${UW2}/carrying-bags.jpg`, 'Team members carrying food bags out to the waiting families'],
    [`${UW2}/handing-over-bag.jpg`, 'A team member handing a food bag to a woman carrying her child'],
  ]),
};

type PhotoKey = `event${EventSlot}Photos`;

function photoList(key: PhotoKey): ListField<PhotoKey> {
  return list(key, 'Photos', {
    itemNoun: 'photo',
    titleKey: 'photo',
    min: 1,
    help: 'Shown in this order. The first photo is shown large, the first nine show straight away, and the rest appear when a visitor taps "Show all". Visitors can open any photo full size.',
    blank: { photo: { src: '', alt: '' } },
    fields: [image('photo', 'Photo')],
  });
}

const dateHelp =
  'Year first, then month, then day, for example 2026-10-10 for 10 October 2026. Outreaches are shown newest first, by this date.';

/** One editor section per outreach slot. Every slot has the same fields. */
function eventGroup<N extends EventSlot>(n: N): FieldGroup<keyof GalleryContent & string> {
  const placeholderDate = defaults[`event${n}Date`];
  return {
    id: `event${n}`,
    label: `Outreach ${n}`,
    description:
      n === 1
        ? 'The page shows outreaches newest first, by date, whatever slot they are in. To feature a new outreach, overwrite the oldest one. Leave the video empty if there is none.'
        : undefined,
    removable: true,
    fields: [
      text(`event${n}Title`, 'Outreach name'),
      text(`event${n}Date`, 'Date', { placeholder: placeholderDate, help: dateHelp }),
      text(`event${n}Place`, 'Where it was held'),
      textarea(`event${n}Text`, 'What happened', { rows: 4 }),
      video(`event${n}Video`, 'Video file (optional)'),
      image(`event${n}Poster`, 'Still image shown before the video plays'),
      text(`event${n}VideoCaption`, 'Caption on the video', { placeholder: 'e.g. Humble Vessel outreach · 1:00' }),
      photoList(`event${n}Photos`),
    ],
  };
}

export const gallerySchema: PageSchema<GalleryContent> = {
  slug: 'gallery',
  label: 'Gallery',
  description: 'Photos and videos from recent outreaches.',
  group: 'Pages',
  path: '/gallery',
  defaults,
  groups: [
    {
      id: 'hero',
      label: 'Hero',
      fields: [
        text('heroEyebrow', 'Heading'),
        text('heroTitle', 'Text under the heading'),
        textarea('heroLead', 'Introduction paragraph', { rows: 3 }),
        image('heroImage', 'Background photo'),
      ],
    },
    ...EVENT_SLOTS.map((n) => eventGroup(n)),
  ],
};
