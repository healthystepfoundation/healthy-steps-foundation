import { image, list, strings, text, textarea, video, media } from '../fields';
import type { ContentItem, MediaValue, PageSchema } from '../types';

export type HomeContent = {
  heroHeadline: string;
  heroLead: string;
  heroDonateLabel: string;
  heroDonateHref: string;
  heroTrustPoints: string[];
  heroImage: MediaValue;

  statsEyebrow: string;
  statsTitle: string;
  stats: ContentItem[];
  statsImage: MediaValue;

  videoEyebrow: string;
  videoTitle: string;
  /** Renamed from `videoLead` (2026-12-11) so the saved June wording stops shadowing the latest outreach. */
  eventLead: string;
  videoFile: MediaValue;
  videoPoster: MediaValue;
  videoCaptionTitle: string;
  videoCaptionMeta: string;

  galleryPhotos: ContentItem[];
};

const LATEST = '/images/events/2026-11-21-makerere-kikoni';

const defaults: HomeContent = {
  heroHeadline: 'Every Family Deserves to Be Whole',
  heroLead:
    'A faith-based organization partnering with families in Uganda to improve mental health wellness by providing holistic support across food, clothing, education, medical care, and vocational skills on a temporary basis.',
  heroDonateLabel: 'Donate Now',
  heroDonateHref: '/donate',
  heroTrustPoints: [
    'Faith-grounded',
    'Community-led',
    'Holistic family support',
    'Temporary emergency support',
  ],
  heroImage: media(
    '/images/field/food-relief-handoff.jpg',
    'A Healthy Steps Foundation volunteer handing a food relief bag to a community member in Wakiso, Uganda',
  ),

  statsEyebrow: 'Our Impact',
  statsTitle: 'Real numbers.\nReal families support programs.',
  stats: [
    { value: '1200', suffix: '+', label: 'Families Served' },
    { value: '6', suffix: '', label: 'Active Programs' },
    { value: '500', suffix: '+', label: 'Children in School' },
    { value: '3', suffix: '+', label: 'Years of Service' },
  ],
  statsImage: media(
    '/images/field/beneficiaries-women.jpg',
    'Three women smiling with their Healthy Steps Foundation food packages in Wakiso, Uganda',
  ),

  videoEyebrow: 'Healthy Steps In Action',
  videoTitle: 'Food distribution in Makerere Kikoni',
  // The latest outreach (21 Nov 2026). Its video arrived 2026-12-12 from the
  // client's Drive. Without a video, the first photo becomes the large lead
  // tile with the caption. The June outreach video stays in /public.
  eventLead:
    'On 21 November, families in Makerere Kikoni came together to receive food bags packed with maize flour, cooking oil and other staples. Our team registered each family by name and spent time with mothers and their children.',
  videoFile: media(`/videos/outreach-2026-11-21-makerere-kikoni.mp4`, ''),
  videoPoster: media(
    `${LATEST}/families-with-food-bags.jpg`,
    'Women and mothers standing in a line with their green Healthy Steps food bags in front of the Healthy Steps banner',
  ),
  videoCaptionTitle: 'Food Distribution',
  videoCaptionMeta: 'Makerere Kikoni, Uganda · 21 November 2026 · 1:26',

  // The video's still image (families-with-food-bags) is left out here so it is
  // not shown twice; eight photos beside the video fill three rows of four.
  galleryPhotos: [
    { photo: media(`${LATEST}/volunteer-hugs-mother.jpg`, 'A Healthy Steps volunteer in a yellow T-shirt hugging a mother who carries her baby on her back and a food bag in her hand') },
    { photo: media(`${LATEST}/mother-baby-food-bag.jpg`, 'A smiling mother carrying her baby on her back and a green food bag beside the Healthy Steps banner') },
    { photo: media(`${LATEST}/group-by-banner.jpg`, 'Families gathered by the Healthy Steps banner, each holding a food bag') },
    { photo: media(`${LATEST}/team-speaking-with-mothers.jpg`, 'A Healthy Steps team member talking with three women in the courtyard') },
    { photo: media(`${LATEST}/registration-line.jpg`, 'Families queueing across the courtyard while team members check names on the list') },
    { photo: media(`${LATEST}/walking-home.jpg`, 'Women walking home up a dirt road carrying their green food bags') },
    { photo: media(`${LATEST}/food-bag-contents.jpg`, 'The contents of a food bag laid out: maize flour, cooking oil and other staples') },
    { photo: media(`${LATEST}/handing-bag-to-child.jpg`, 'A volunteer handing a food bag down the steps to a small boy and his mother') },
  ],
};

export const homeSchema: PageSchema<HomeContent> = {
  slug: 'home',
  label: 'Homepage',
  group: 'Pages',
  description: 'Hero, impact numbers, video and photo gallery.',
  path: '/',
  defaults,
  groups: [
    {
      id: 'hero',
      label: 'Hero',
      description: 'The full-screen photo and headline at the top.',
      fields: [
        text('heroHeadline', 'Headline'),
        textarea('heroLead', 'Introduction paragraph', { rows: 5 }),
        text('heroDonateLabel', 'Main button label'),
        text('heroDonateHref', 'Main button link'),
        strings('heroTrustPoints', 'Small tags', 'tag', { input: 'text' }),
        image('heroImage', 'Background photo'),
      ],
    },
    {
      id: 'stats',
      label: 'Impact numbers',
      removable: true,
      fields: [
        text('statsEyebrow', 'Heading'),
        textarea('statsTitle', 'Text under the heading', {
          rows: 2,
          help: 'Shown below the heading, smaller and not bold. Press Enter to break it onto a second line.',
        }),
        list('stats', 'The numbers', {
          itemNoun: 'number',
          titleKey: 'label',
          min: 1,
          max: 4,
          help: 'Up to four. They sit in one row under the photo (two per row on a phone). Plain digits count up on scroll; anything else is shown as written. Change a number here and save to update the homepage.',
          blank: { value: '', suffix: '', label: '' },
          fields: [
            text('value', 'Number', { placeholder: 'e.g. 1200' }),
            text('suffix', 'After the number', { placeholder: 'e.g. +' }),
            text('label', 'What it counts', { placeholder: 'e.g. Families Served' }),
          ],
        }),
        image('statsImage', 'Photo'),
      ],
    },
    {
      id: 'video',
      label: 'Video',
      removable: true,
      fields: [
        text('videoEyebrow', 'Heading'),
        text('videoTitle', 'Text under the heading', {
          help: 'Shown below the heading, smaller and not bold.',
        }),
        textarea('eventLead', 'Body text', {
          rows: 4,
          help: 'A sentence or two about the latest outreach shown in the photos below.',
        }),
        video('videoFile', 'Video file', {
          help: 'To show photos only, remove this Video part of the section: the first photo in the gallery then becomes the large tile and carries the caption.',
        }),
        image('videoPoster', 'Still image shown before play'),
        text('videoCaptionTitle', 'Caption on the large tile'),
        text('videoCaptionMeta', 'Caption small print', { placeholder: 'e.g. Wakiso, Uganda · 1:44' }),
      ],
    },
    {
      id: 'gallery',
      label: 'Photo gallery',
      description: 'The photo mosaic shown with the video in the Videos and Pictures section.',
      removable: true,
      fields: [
        list('galleryPhotos', 'Photos', {
          itemNoun: 'photo',
          titleKey: 'size',
          min: 1,
          help: 'Photos appear as equal-sized tiles in the order listed. Visitors tap a photo to see it full size.',
          blank: { photo: { src: '', alt: '' } },
          fields: [image('photo', 'Photo')],
        }),
      ],
    },
  ],
};
