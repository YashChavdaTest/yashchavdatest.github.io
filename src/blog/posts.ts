import RediscoveringJoy from './RediscoveringJoy.astro';
import RediscoveringJoyCover from './images/RediscoveringJoyCover.png';
import ManualWork from './ManualWork.astro';
import ManualWorkCover from './images/ManualWorkCover.png';
import QaDebt from './QaDebt.astro';
import LeadingTesting from './LeadingTesting.astro';
import ChatGptGuide from './ChatGptGuide.astro';
import ChatGptGuideCover from './images/ChatGptGuideCover.jpg';
import ProductChallenge from './ProductChallenge.astro';
import AiAgents from './AiAgents.astro';
import StartingABlog from './StartingABlog.astro';

// Publication dates and canonical URLs come from the public Hashnode pages.
export const posts = [
  {
    title: 'I Thought Technology Had Stopped Exciting Me. Then I Deleted Instagram.',
    subtitle: 'Two weeks without Instagram, and building things is starting to feel good again.',
    description:
      'From automating tests with Selenium to building AI workflows, I had lost the excitement. Two weeks without Instagram, I’m starting to enjoy building again.',
    original: 'https://yashchavda.hashnode.dev/instagram-break-rediscovering-joy-of-building',
    published: '2026-10-16T08:02:31.674Z',
    modified: '2026-10-16T08:05:30.691Z',
    Body: RediscoveringJoy,
    cover: RediscoveringJoyCover,
  },
  {
    title: 'Stop Being Proud of Doing Things Manually. AI Has Changed the Rules.',
    subtitle:
      'We have work to deliver and bills to pay. Nobody is handing out medals for doing everything the hard way.',
    description:
      'A blunt take on using AI in software engineering and QA: automate repetitive work, build better workflows, and stay responsible for what you ship.',
    original:
      'https://yashchavda.hashnode.dev/stop-being-proud-of-doing-things-manually-ai-has-changed-the-rules',
    published: '2026-10-13T14:52:20.850Z',
    modified: '2026-10-13T14:52:20.850Z',
    Body: ManualWork,
    cover: ManualWorkCover,
  },
  {
    title: 'QA Debt: Unseen Threats That Can Impact Your Project',
    description:
      'Discover the unseen impact of QA debt on your project and learn effective strategies to mitigate risks and enhance software reliability',
    original: 'https://yashchavda.hashnode.dev/qa-debt-unseen-threats-that-can-impact-your-project',
    published: '2025-09-24T06:09:10.196Z',
    Body: QaDebt,
  },
  {
    title: 'Why QA Engineers Must Lead the Testing Process',
    description:
      'QA engineers ensure quality and strategy by leading testing, collaborating effectively in Agile environments for optimal software delivery',
    original: 'https://yashchavda.hashnode.dev/why-qa-engineers-must-lead-the-testing-process',
    published: '2025-09-19T09:32:57.282Z',
    Body: LeadingTesting,
  },
  {
    title: 'Stop Wasting Your $20 ChatGPT Subscription: A QA Engineer’s Guide',
    description:
      'Maximize your ChatGPT subscription with this guide, exploring essential features for QA engineers to enhance productivity and testing efficiency',
    original:
      'https://yashchavda.hashnode.dev/stop-wasting-your-20-chatgpt-subscription-a-qa-engineers-guide',
    published: '2025-09-18T07:56:54.759Z',
    Body: ChatGptGuide,
    cover: ChatGptGuideCover,
  },
  {
    title: 'What I Learned From Failing My 30-Day Product Challenge',
    description:
      'I tried to build a product in 30 days and failed halfway. Here’s what went wrong, what I learned, and why I’m still working on it — but with a lean MVP',
    original:
      'https://yashchavda.hashnode.dev/what-i-learned-from-failing-my-30-day-product-challenge',
    published: '2025-09-10T06:38:57.214Z',
    Body: ProductChallenge,
  },
  {
    title: 'AI Agents in 2025: The Next Frontier',
    description:
      'AI agents in 2025 will surpass chatbots, offering advanced capabilities and significantly impacting industries with their transformative potential',
    original: 'https://yashchavda.hashnode.dev/ai-agents-in-2025-the-next-frontier',
    published: '2025-08-27T18:00:45.832Z',
    Body: AiAgents,
  },
  {
    title: 'Why I Waited So Long to Start a Blog (And Why I’m Finally Doing It)',
    description:
      'Discover why I took years to start my blog, overcame perfectionism, and finally embraced the beauty of imperfection',
    original:
      'https://yashchavda.hashnode.dev/why-i-waited-so-long-to-start-a-blog-and-why-im-finally-doing-it',
    published: '2025-08-22T15:17:48.420Z',
    Body: StartingABlog,
  },
]
  .sort((a, b) => b.published.localeCompare(a.published))
  .map((post) => {
    const slug = new URL(post.original).pathname.slice(1);
    return { ...post, slug, href: `/blog/${slug}/` };
  });

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
