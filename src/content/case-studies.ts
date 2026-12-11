// The full case studies. Every statement comes from reading the project's code; limits are listed as plainly
// as features. Numbers are counts from the code (routes, tests), never usage or business results.
import type { CaseStudy } from './types.ts';

export const ruppyKhata: CaseStudy = {
  overview: 'Ruppy Khata is a digital ledger for money owed between people and small businesses. Create a bill, share it by QR code, let the other side review it, and settle up. It runs as a native Android app and as a web app for every other device.',
  problem: 'Much everyday credit in India is still written in a notebook, or khata, that only one side can see. Entries are forgotten, amounts are disputed, and instalments and shared bills get worked out again every month.',
  objectives: [
    'Give both sides of a debt the same record.',
    'Handle the arrangements people really make: one-off, itemised, split, instalment and recurring.',
    'Stay useful on a weak connection.',
    'Protect financial records in the database itself, not only in the app.',
  ],
  contribution: 'I founded Ruppy Khata and work across all of it: the Kotlin Android app, the Next.js web app, the Express API, and the PostgreSQL schema with its security rules.',
  architecture: {
    text: 'Both clients share one API. The web app reaches it through its own Next.js layer, which checks each request first. The API validates the request, then opens a database transaction as the person asking, so the database can decide what they may see.',
    flow: [
      { title: 'Android and web', text: 'Kotlin, Next.js', icon: 'phone' },
      { title: 'Request checks', text: 'Limits, replay, validation', icon: 'shield' },
      { title: 'Express API', text: 'Bills, settlements, accounts', icon: 'server' },
      { title: 'Access policies', text: 'Row-level security', icon: 'layers' },
      { title: 'PostgreSQL', text: 'The ledger itself', icon: 'database' },
    ],
  },
  technologies: [
    { choice: 'Kotlin and Jetpack Compose', reason: 'Scanning, fingerprints and offline storage work best natively, and Android is where most of the intended users are.' },
    { choice: 'Next.js', reason: 'One web app covers iPhones and computers without a second native codebase.' },
    { choice: 'PostgreSQL', reason: 'Money needs transactions and strict relationships. It can also enforce who sees which row.' },
    { choice: 'Express and Zod', reason: 'Express keeps the order of security checks visible, and Zod describes what each request may contain.' },
    { choice: 'Redis', reason: 'Rate limits and replay checks need fast counters that every server process can share and that expire by themselves.' },
  ],
  implementation: [
    'The Android app is layered: Compose screens on top, business rules in the middle, and data underneath from either the API or the on-device Room database.',
    'Simple, detailed, EMI, subscription and split bills each have their own form, but follow one path from draft to settlement.',
    'Invoices become PDFs on the phone itself. A QR code lets the other person open a bill without typing anything.',
    'The web interface is available in 20 languages.',
  ],
  data: [
    'Users, bills, settlements, subscriptions and activity live in PostgreSQL, and the schema is built by numbered migrations that are applied in order.',
    'PostgreSQL row-level security policies for access control and data isolation. Each request tells the database who is asking, and the policies decide which rows exist for that person.',
    'A settlement carries a unique key. If a weak connection makes the phone send it twice, the second copy changes nothing.',
  ],
  challenges: [
    { title: 'Paying twice by accident', text: 'Phones retry when the network drops. Unique request keys, plus tests that send payments at the same moment, make sure one tap means one payment.' },
    { title: 'A stolen session', text: 'Refresh tokens change on every use. If an old one reappears, the session is ended. A short grace period keeps a dropped connection from looking like theft.' },
    { title: 'Short PINs', text: 'A PIN is easy to guess if you can guess quickly. Slow Argon2id hashing, limited attempts and lockouts take that speed away.' },
    { title: 'Making the rules hard to bypass', text: 'Access policies are pointless if the API connects as an administrator. It uses a restricted account, and in production refuses to start with any other.' },
  ],
  security: [
    'PostgreSQL row-level security policies for access control and data isolation.',
    'Access tokens signed with Ed25519, with refresh tokens that rotate on every use.',
    'PINs hashed with Argon2id, and a biometric lock on Android.',
    'Every request validated, rate limited and checked against replay.',
    'Separate roles for customers, staff and administrators.',
  ],
  testing: 'The API has Jest suites for sign-in, permissions and payments, including some that run against a real PostgreSQL database and some that fire concurrent requests. The web app’s request checks have Vitest suites, and the Android app has unit tests for its rules and calculations.',
  deployment: 'The API, the web app and the public website are deployed separately, so one can change without the others.',
  limitations: [
    'iPhone users get the web app. There is no native iOS app.',
    'Android and the web share no code, so each feature is built twice.',
    'No end-to-end suite yet covers both apps together.',
  ],
  lessons: [
    'The most important rule belongs closest to the data.',
    'On mobile networks a retry is normal, so anything involving money has to expect one.',
    'Security that signs people out on a bad connection will be switched off. It has to survive real life.',
  ],
};

export const peerlearn: CaseStudy = {
  overview: 'PeerLearn brings a cohort’s quizzes, courses and group projects into one application. Learners can race each other through a live quiz, follow a course at their own pace, or join a project team and pick up tasks.',
  problem: 'A study group usually lives in three places: a quiz tool, a course site and a project board. None of them knows about the others, so nobody sees a learner’s whole progress, and the social part of learning gets lost between tabs.',
  objectives: [
    'Put practice, theory and project work behind one account.',
    'Run quizzes live, so a host can see every participant as it happens.',
    'Let project owners recruit, assign and review work inside the platform.',
    'Make the API refuse anything a user hasn’t been given the right to do.',
  ],
  contribution: 'I designed and built PeerLearn on my own: the React client, the Express API, the MongoDB models, the live quiz rooms and the API test suite.',
  architecture: {
    text: 'The client talks to one Node.js process in two ways: REST for everything stored, WebSockets for anything live. Both check the same signed token, and every REST request passes the same chain of guards before it reaches a route.',
    flow: [
      { title: 'React client', text: 'Pages, state, live socket', icon: 'browser' },
      { title: 'Request guards', text: 'Headers, origins, rate limits', icon: 'shield' },
      { title: 'Sign-in gate', text: 'Closed unless listed as public', icon: 'code' },
      { title: 'Routes and rooms', text: 'REST modules, Socket.io', icon: 'server' },
      { title: 'MongoDB', text: 'Mongoose models', icon: 'database' },
    ],
  },
  technologies: [
    { choice: 'TypeScript in strict mode', reason: 'The client and API share ideas such as rooms, results and roles. Strict types catch a mismatch at build time rather than mid-quiz.' },
    { choice: 'Express 5', reason: 'Middleware order is the security model here, and Express keeps that order visible in one file.' },
    { choice: 'Socket.io', reason: 'Live rooms need reconnection and per-room broadcasts. Socket.io has both, so the code can focus on quiz rules.' },
    { choice: 'MongoDB with Mongoose', reason: 'Courses, quizzes and submissions are nested documents that are read whole, which suits a document store.' },
    { choice: 'Zustand', reason: 'Little state is truly global, so a small store beats a large framework.' },
  ],
  implementation: [
    'The API is split into 18 route modules, one per resource, and the app itself is created by a function. Tests can start a fresh copy without opening a port.',
    'Sign-in is closed by default. Instead of protecting routes one at a time, the gate blocks everything except a short public list, so a new route that someone forgets to protect is still protected.',
    'A live room has a host and participants. The server checks which one is speaking on every event, so a participant can’t start a quiz or end someone else’s.',
  ],
  data: [
    'Users, courses, cohorts, discussions, quizzes, rooms, results, projects, applications and tasks are separate collections joined by id.',
    'Updates pass through a list of allowed fields. A request that tries to set its own role or owner has those fields dropped.',
    'Routes follow the resource: /courses/:id/enroll, /projects/:id/apply, /tasks/:id/status. Each answers only to the person it belongs to.',
  ],
  challenges: [
    { title: 'Knowing who is who in a live room', text: 'A socket stays open long after sign-in. The token is checked during the handshake and the role again on each event, so a connection can’t quietly gain powers.' },
    { title: 'Query injection through JSON', text: 'MongoDB reads keys that start with $ as commands. A guard ahead of the routes rejects any request body that contains one.' },
    { title: 'Testing against a real database', text: 'Mocks would hide the bugs that matter. The suite uses a throwaway local MongoDB and refuses to run against any other host.' },
  ],
  security: [
    'Passwords are hashed with bcrypt and tokens pinned to one signing algorithm.',
    'The server won’t start with a missing or weak signing secret.',
    'People can read only their own records; hosts and owners are checked per room, project and task.',
    'Sign-in is rate limited, request bodies are capped and allowed origins are listed by name.',
    'Continuous integration scans each push for secrets and audits production dependencies.',
  ],
  testing: 'The API has 71 automated tests in Vitest, sending real HTTP requests and opening real sockets. They cover forged tokens, every protected route, attempts to read another user’s data, injection, oversized bodies and live-room permissions.',
  deployment: 'The client builds to static files and the API to a single Node.js process, so each can be hosted where it fits. They are released together because they share sign-in rules.',
  limitations: [
    'Quiz scores are worked out in the browser. Marking belongs on the server.',
    'The sign-in token is kept in browser storage; a protected cookie would be safer.',
    'Room timers live in memory, so the API runs as one instance.',
    'The client has no automated tests yet.',
  ],
  lessons: [
    'Closing everything and opening a few routes is easier to reason about than the reverse.',
    'Security tests are the most useful documentation of who may do what.',
    'Real-time features are mostly about what happens when someone disconnects.',
  ],
  gallery: [
    { kind: 'screenshot', file: 'peerlearn-courses', alt: 'PeerLearn course catalogue with search, filters and course cards showing level and lesson count.', caption: 'The course catalogue' },
    { kind: 'screenshot', file: 'peerlearn-quiz-rooms', alt: 'PeerLearn live quiz page with one panel to join a room by code and another to create a room.', caption: 'Joining or hosting a live quiz' },
  ],
};

export const kubernetesPipeline: CaseStudy = {
  overview: 'This project takes a React application and gives it everything that comes after “it works on my machine”: a small container image, an automated pipeline, a Kubernetes deployment that scales under load, and dashboards that show it happening.',
  problem: 'Putting an application in a container is the easy part. The questions that follow are harder. How does a new version replace the old one without downtime? What happens when traffic doubles? Who finds out when it breaks?',
  objectives: [
    'Build one small, repeatable image from source.',
    'Release new versions without taking the old one down first.',
    'Scale on real load, and scale back when it passes.',
    'See the state of the system and be warned before it fails.',
  ],
  contribution: 'I built the editor application, the container image, the Kubernetes manifests, the GitHub Actions workflow, the monitoring setup and the scripts that start, load-test and remove the whole environment.',
  architecture: {
    text: 'A push to the main branch is built by GitHub Actions. When deployment is switched on, the image goes to Docker Hub under the commit’s name and a runner on the cluster’s machine rolls it out.',
    flow: [
      { title: 'Push to main', text: 'A commit on GitHub', icon: 'code' },
      { title: 'GitHub Actions', text: 'Install, build, package', icon: 'cycle' },
      { title: 'Docker Hub', text: 'Image tagged by commit', icon: 'box' },
      { title: 'Kubernetes', text: 'Rolling update, 2–10 pods', icon: 'layers' },
      { title: 'Monitoring', text: 'Prometheus and Grafana', icon: 'server' },
    ],
  },
  technologies: [
    { choice: 'Multi-stage Docker build', reason: 'Node.js is needed to build the app but not to serve it. The final image holds only nginx and static files.' },
    { choice: 'Kubernetes on Minikube', reason: 'A real Kubernetes API with no cloud bill. The manifests stay standard.' },
    { choice: 'Helm for monitoring', reason: 'The community Prometheus stack is better tested than anything assembled by hand.' },
    { choice: 'React Flow', reason: 'It handles dragging and connecting nodes, which leaves the editor code to deal with what the nodes mean.' },
  ],
  implementation: [
    'The Deployment declares readiness and liveness checks, so Kubernetes sends traffic to a pod only once it answers.',
    'An autoscaler keeps between 2 and 10 pods, adding more when average CPU passes 50% or memory passes 70%. It scales up quickly and down slowly, to avoid bouncing.',
    'A small exporter runs beside nginx and turns its status page into metrics that Prometheus can read.',
    'One script builds the environment from nothing. A second puts it under load so the scaling can be watched.',
  ],
  data: [
    'The application is a visual editor whose graph lives in the browser, so there is no database.',
    'Configuration is the data that matters here: manifests, scaling rules, dashboards and alerts are all files in the repository.',
  ],
  challenges: [
    { title: 'A dashboard with no data', text: 'Prometheus was pointed at nginx’s plain status page, which it can’t read. Adding an exporter beside nginx gave it numbers in a format it understands.' },
    { title: 'Deploying to a cluster GitHub can’t reach', text: 'Minikube runs on a private machine. A self-hosted runner deploys from inside, and that step stays off until someone switches it on.' },
    { title: 'Scaling that doesn’t flap', text: 'With no cooling-off period, an autoscaler can remove pods it needs again a minute later. Here it waits five quiet minutes before removing any.' },
  ],
  security: [
    'Workflow steps are pinned to exact versions and given read-only access.',
    'Containers can’t gain extra privileges and don’t receive cluster credentials.',
    'Metrics are reachable only inside the cluster.',
    'The Grafana password is generated during setup rather than stored in the code.',
  ],
  testing: 'Each push installs and builds the application. The manifests were checked against the Kubernetes 1.30 schemas and the image by running it and requesting its health page. There are no unit tests for the editor yet.',
  deployment: 'The target is a single-node Minikube cluster. Publishing and deployment are off by default, and switched on with a repository variable once credentials and a runner exist.',
  limitations: [
    'One node can show scaling, but not survive a machine failure.',
    'The nginx container still runs as root; an unprivileged image is the next step.',
    'The editor uses Create React App, which is no longer maintained.',
    'The corrected metrics setup hasn’t been run again on a cluster.',
  ],
  lessons: [
    'Monitoring needs testing too. An empty graph looks a lot like a quiet system.',
    'Most of a deployment’s reliability comes from its health checks.',
    'Defaults should be safe: a pipeline that deploys should have to be asked.',
  ],
};

export const awsInfrastructure: CaseStudy = {
  overview: 'Two servers on AWS, one running an application and one watching it, created and configured entirely from code. Terraform builds the machines; Ansible turns them into something useful.',
  problem: 'A server set up by hand is a server nobody can rebuild. The steps live in someone’s memory, the firewall rules drift, and the second environment never quite matches the first.',
  objectives: [
    'Create the whole environment with one command and remove it with another.',
    'Keep creating servers separate from configuring them.',
    'Pass addresses between the two tools without copying anything by hand.',
    'Start from closed, and open only what is needed.',
  ],
  contribution: 'I wrote the Terraform module, the Ansible roles and playbooks, the generated inventory and the validation workflow.',
  architecture: {
    text: 'Terraform creates two Ubuntu servers in an existing network, each behind its own firewall rules, and writes an inventory file with their addresses. Ansible reads that file and configures each machine by its role.',
    flow: [
      { title: 'Terraform', text: 'Servers and firewall rules', icon: 'code' },
      { title: 'Inventory', text: 'Generated, never typed', icon: 'layers' },
      { title: 'Ansible', text: 'Firewall, Docker, Nagios', icon: 'cycle' },
      { title: 'App server', text: 'Application in Docker', icon: 'box' },
      { title: 'Monitoring server', text: 'Checks over the private network', icon: 'server' },
    ],
  },
  technologies: [
    { choice: 'Terraform', reason: 'It shows what will change before changing it, which matters when a change can delete a server.' },
    { choice: 'Ansible', reason: 'It needs nothing installed on the servers except SSH and Python, and can be run again safely.' },
    { choice: 'Both, rather than one', reason: 'Terraform is good at what exists, Ansible at what’s inside it. Splitting them keeps each simple.' },
    { choice: 'Nagios Core', reason: 'Building it from source shows every moving part of a monitoring system.' },
  ],
  implementation: [
    'One Terraform module describes “a server and its firewall”, used twice with different rules.',
    'Terraform fills a template with the new addresses. That file becomes Ansible’s inventory, so the two tools can’t disagree.',
    'Three Ansible roles handle the firewall, Docker and Nagios. A single playbook runs them in order.',
  ],
  data: [
    'There is no application database. The important data is Terraform’s state, its record of what exists.',
    'Inputs are typed and validated: the network, key pair and allowed addresses must be given, and an address range that means “everyone” is rejected.',
  ],
  challenges: [
    { title: 'SSH open to the world', text: 'The first version allowed SSH from anywhere. Access now has to be listed by address, and the configuration won’t apply without it.' },
    { title: 'Passwords in automation', text: 'The monitoring password is read from the environment, passed without appearing in a command line and hidden from the logs.' },
    { title: 'Changes that replace servers', text: 'Turning on disk encryption makes AWS recreate a machine. The documentation says to read the plan first, and why.' },
  ],
  security: [
    'SSH is limited to named addresses, with “everyone” rejected by validation.',
    'Disks are encrypted and the metadata service requires signed requests (IMDSv2).',
    'Monitoring traffic stays on the private network.',
    'Every push is scanned for leaked secrets.',
  ],
  testing: 'A workflow checks formatting, validates the Terraform configuration and checks the Ansible syntax on every push, without needing AWS credentials. There are no automated tests against real infrastructure.',
  deployment: 'Run from an engineer’s machine: one command to plan, one to apply and one to configure. The environment can be destroyed and recreated at will.',
  limitations: [
    'State is stored locally, so only one person can work on it safely.',
    'Most monitoring checks measure the monitoring server; only ping, SSH and HTTP reach the application.',
    'The monitoring page is served over plain HTTP and needs TLS.',
  ],
  lessons: [
    'Generating the inventory removed a whole class of copy-and-paste mistakes.',
    'Validation rules are the cheapest security control there is.',
    'Being able to delete everything without worry is the real test of infrastructure as code.',
  ],
};

export const geoAttendance: CaseStudy = {
  overview: 'A mobile application that lets people mark attendance only when they are where they are meant to be. Administrators draw zones on a map; staff check in when their phone’s location is inside one, and precise enough to trust.',
  problem: 'A “check in” button proves nothing about where someone is. Location sounds like the answer, but phones are often wrong: indoors, a reading can be a hundred metres out.',
  objectives: [
    'Allow check-in only inside an approved zone.',
    'Treat a poor location reading as no reading.',
    'Tell people exactly why they can’t check in, and what to do.',
    'Give administrators, supervisors and staff their own views.',
  ],
  contribution: 'I built the mobile application: role-based navigation, location handling, zone checks, secure sign-in storage and the attendance history. The server it talks to is a separate codebase.',
  architecture: {
    text: 'Screens ask two small hooks where the phone is and whether that counts. Network calls go through one client that attaches the sign-in token and renews it when it expires.',
    flow: [
      { title: 'Role screens', text: 'Admin, supervisor, staff', icon: 'phone' },
      { title: 'Location hook', text: 'Permission, reading, timeout', icon: 'cycle' },
      { title: 'Geofence hook', text: 'Distance and accuracy', icon: 'layers' },
      { title: 'API client', text: 'Tokens and renewal', icon: 'shield' },
      { title: 'Attendance API', text: 'A separate service', icon: 'server' },
    ],
  },
  technologies: [
    { choice: 'Expo and React Native', reason: 'One codebase for both platforms, with location, maps and secure storage already maintained.' },
    { choice: 'TypeScript', reason: 'Three roles with different screens mean plenty of chances to pass the wrong thing. Types catch it.' },
    { choice: 'Haversine distance', reason: 'It measures distance on a curved surface in a few lines, and is accurate well beyond the size of a zone.' },
    { choice: 'SecureStore', reason: 'Sign-in tokens belong in the phone’s encrypted storage.' },
  ],
  implementation: [
    'A check-in asks for a high-accuracy reading and gives up after 15 seconds rather than leaving someone staring at a spinner.',
    'The button stays disabled unless the reading is within 50 metres of certainty and the phone is inside the zone.',
    'A gauge shows accuracy as it improves, so people can step towards a window instead of guessing.',
    'When a request is refused because a token expired, the client renews it and tries again without the user noticing.',
  ],
  data: [
    'A zone is a centre point and a radius. A check-in sends the position, its accuracy and the zone.',
    'History is drawn as a calendar heatmap. The last 100 attempts are also kept on the phone to help explain failures.',
  ],
  challenges: [
    { title: 'Phones that guess', text: 'A position without its accuracy is misleading. Accuracy became a rule of its own rather than a detail.' },
    { title: 'Explaining a refusal', text: 'Location off, permission denied, too far away and too imprecise are four different problems. Each has its own message.' },
    { title: 'Tokens expiring mid-action', text: 'Renewal happens in one place, so no screen has to think about it.' },
  ],
  security: [
    'Tokens are kept in encrypted storage on the device.',
    'Location is sent only when someone taps the button, and only while the app is open.',
    'The check on the phone is for the user’s benefit. The server has to repeat it, because a phone can be made to lie.',
  ],
  testing: 'Continuous integration installs the locked dependencies and checks every type. There are no automated tests yet.',
  deployment: 'Expo’s build service produces development, preview and production packages for Android, each with its own settings.',
  limitations: [
    'An app that fakes location can fool the phone’s check.',
    'Readings indoors often can’t reach 50 metres.',
    'Failed check-ins aren’t sent again later.',
    'There are no automated tests.',
  ],
  lessons: [
    'Sensor data needs error bars. Accuracy is as important as position.',
    'Most of the work in a location feature is explaining why it said no.',
    'Anything checked only on the phone is a courtesy, not a control.',
  ],
};
