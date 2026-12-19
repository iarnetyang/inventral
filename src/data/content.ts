export type Service = { id: string; name: string; line: string; body: string; tags: string[] }

export const services: Service[] = [
  { id: 'software', name: 'Software Development', line: 'Custom software built around how your business runs.', body: 'We start with the process, then design the system that fits it: tools for operations, back-office work and the jobs that off-the-shelf software handles badly.', tags: ['Business systems', 'Internal tools', 'Maintenance and improvement'] },
  { id: 'websites', name: 'Website Development', line: 'Fast, clear websites that represent you well.', body: 'Company sites and campaign pages that load quickly, read clearly on any screen and are easy for your team to keep current.', tags: ['Company sites', 'Landing pages', 'Performance and accessibility'] },
  { id: 'webapps', name: 'Web Applications', line: 'Browser-based products people use every day.', body: 'Dashboards, portals and platforms with real workflows behind them, designed so that new users understand them without training.', tags: ['Dashboards', 'Customer portals', 'Platforms'] },
  { id: 'ai', name: 'Artificial Intelligence', line: 'Practical AI where it earns its place.', body: 'We look for the repetitive, data-heavy parts of your work where AI can help, and we build around what it does well and where a person should stay in charge.', tags: ['Assistants', 'Data insight', 'Task automation'] },
  { id: 'iot', name: 'IoT & Smart Technology', line: 'Connected devices, sensors and automation.', body: 'Systems that sense what is happening in a building, a site or a process, and present it in a form people can act on.', tags: ['Sensor networks', 'Monitoring dashboards', 'Automation'] },
  { id: 'it', name: 'IT & Digital Solutions', line: 'Technology set-up that keeps work moving.', body: 'Advice and implementation for organisations moving their work online: choosing tools, connecting systems and putting sensible foundations in place.', tags: ['Digital transformation', 'Systems set-up', 'Process automation'] },
  { id: 'research', name: 'Research & Innovation', line: 'Early experiments on what may matter next.', body: 'Small, honest experiments with emerging technology. Some become products, some become lessons, all of them inform the work we do for clients.', tags: ['Prototyping', 'Emerging technology', 'Feasibility studies'] },
]

export type Person = { name: string; role: string; bio: string; photo?: string; placeholder?: boolean }

/**
 * Five founding team profiles. Confirmed profiles include Iarn Etyang, Warren Okong'o, Humphrey Omukaga and Abigael Chepngetich.
 * Replace each placeholder entry with real details (and remove `placeholder`).
 */
export const team: Person[] = [
  { name: 'Iarn Etyang', role: 'Founder and Chief Executive Officer', bio: 'Iarn leads Inventral Tech and sets its direction across both sides of the company: the technology it builds for clients and the products it develops for itself.', photo: '/iarn-etyang.png' },
  { name: "Warren Okong'o", role: 'Front-end Developer', bio: 'Warren builds the interfaces that make Inventral Tech’s websites and digital products clear, responsive and useful.', photo: '/warren-okongo.jpg' },
  { name: 'Humphrey Omukaga', role: 'Marketing Lead', bio: 'Humphrey leads the marketing work that helps Inventral Tech communicate its ideas, products and solutions clearly.', photo: '/humphrey-omukaga.jpg' },
  { name: 'Abigael Chepngetich', role: 'Front-end Developer', bio: 'Abigael helps create clear, responsive interfaces for Inventral Tech’s websites and digital products.', photo: '/abigael-chepngetich.jpeg' },
  { name: 'Founding team member', role: 'Role to be added', bio: 'Profile coming soon.', placeholder: true },
]

export const values = [
  { name: 'Usefulness first', body: 'A clever idea has to earn its place by making something easier for a real person.' },
  { name: 'Honesty about progress', body: 'We say what works, what does not yet, and what we are still learning.' },
  { name: 'Care in the craft', body: 'Details are part of the product: spacing, speed, wording, and how it feels on a cheap phone.' },
  { name: 'Ownership', body: 'We build products of our own, so we know what it costs to keep software alive.' },
  { name: 'Curiosity', body: 'We keep a small amount of time for questions that have no client attached to them.' },
]

export const process = [
  { name: 'Discover', body: 'We learn the problem, the people it affects and what a good outcome looks like.' },
  { name: 'Design', body: 'We shape the solution and show you what it will look like before we commit to building it.' },
  { name: 'Build', body: 'We deliver in stages, so you review working pieces as they arrive rather than at the end.' },
  { name: 'Launch and improve', body: 'We release, explain how it works, and keep improving it with what real use teaches us.' },
]
