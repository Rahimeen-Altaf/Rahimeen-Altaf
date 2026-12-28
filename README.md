<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/name-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/name-light.svg" alt="Rahimeen Altaf, Full-Stack Developer" width="100%">
</picture>

I'm a full-stack developer from Karachi. I started on the front end, then got curious about what was on the other end of the request, so now I build both.

My GitHub status says "creating bugs". The rest of the job is finding them before anyone else does.

[What I build](#what-i-build) · [Built to be configured](#built-to-be-configured) · [Before it goes out](#before-it-goes-out) · [What I use](#what-i-use) · [Activity](#activity)

## What I build

Mostly web apps, front and back: React or Next.js, with Express or NestJS behind it. When a small project has to leave the browser, I wrap it instead of writing it again.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/platforms-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/platforms-light.svg" alt="One web app goes to the browser as it is, to phones through Capacitor and to Windows through Electron" width="100%">
</picture>

When it needs to be a proper mobile app, I use React Native. My final year project was one, and I'm building another now.

A lot of it is live, too. I use sockets whenever two screens have to agree with each other: a chat, a notification, or a controller driving a display.

JavaScript is the everyday part, but not the only one. I've also built APIs in C# with ASP.NET Core, and worked in Python and Java.

Then there are the less usual ones:

<details>
<summary><b>An AI photo booth</b></summary>
<br>

You talk, and it sums up what you said. You pick an AI background, and it generates your picture.

</details>

<details>
<summary><b>Traffic games for children</b></summary>
<br>

They can play with buttons, or with their hands in the air.

</details>

<details>
<summary><b>A big screen with two ways to control it</b></summary>
<br>

Tap on a controller, or point at the screen from across the room. Sockets keep the two in step, so whatever changes on one shows up on the other straight away.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/live-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/live-light.svg" alt="A controller and a hand gesture both change the same big screen, kept in step over a socket" width="100%">
</picture>

</details>

## Built to be configured

Every project I build has a platform config behind it. The people who run the app decide how it looks, what's on each page, which languages it speaks, who can do what, and which features exist at all. None of that needs a developer or a new release.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/config-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/config-light.svg" alt="A platform config panel. Changing the theme, page order, language, access and features changes the app beside it." width="100%">
</picture>

The furthest I've taken it is a full CMS, where even the page layouts are settings.

<details>
<summary><b>What's inside it</b></summary>
<br>

| | |
|:--|:--|
| **Pages** | A drag-and-drop builder. A page is a list of blocks saved as data, so a new layout needs no new code. |
| **Theme** | Colours, type, corners and logo, down to details like the scrollbar. |
| **Languages** | English and Arabic, with the layout itself changing direction. |
| **Access** | Roles made of small permissions. Nobody can hand out more access than they have. |
| **History** | An audit log that records which field changed, not only that something did. |
| **Mistakes** | Deleted things go to a trash first, and can be restored. |

</details>

## Before it goes out

- [x] Only the right people can see it, and only the right people can change it
- [x] Skipping the screen and calling the API directly gets you nowhere
- [x] Unit tests cover the rules, integration tests cover the parts talking to each other
- [x] It still works after someone changes every setting
- [x] The pipeline builds and deploys it, not my laptop
- [ ] No bugs left

## What I use

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/stack-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/stack-light.svg" alt="TypeScript, JavaScript, C#, Python, Java, HTML, CSS. React, Next.js, Redux, Tailwind, MUI, Bootstrap. Node.js, Express, NestJS, .NET, Socket.IO. MongoDB, PostgreSQL, SQL Server, Firebase. React Native, Expo, Capacitor, Electron, Android. DigitalOcean, AWS, Nginx, Linux, Git. Vitest, Postman, Swagger." width="100%">
</picture>

## Activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/stats-dark.svg">
  <img src="https://raw.githubusercontent.com/Rahimeen-Altaf/Rahimeen-Altaf/main/assets/stats-light.svg" alt="My GitHub contributions over the last year, by week" width="100%">
</picture>

Most of this is in private repositories. [A small script](scripts/build.mjs) updates the chart every night.

## Contact

[Portfolio](https://rahimeen.vercel.app) · [LinkedIn](https://www.linkedin.com/in/rahimeen-abbasi)
